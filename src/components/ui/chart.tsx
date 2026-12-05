import * as React from "react";
import * as RechartsPrimitive from "recharts";

import { cn } from "@/lib/utils";

export type ChartSeriesIcon = "line" | "bar" | "marker";

export type ChartConfig = Record<
  string,
  { label?: React.ReactNode; color?: string; icon?: ChartSeriesIcon }
>;

const ChartContext = React.createContext<{ config: ChartConfig } | null>(null);

function useChart() {
  const context = React.useContext(ChartContext);
  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />");
  }
  return context;
}

function ChartContainer({
  id,
  className,
  children,
  config,
  ...props
}: React.ComponentProps<"div"> & {
  config: ChartConfig;
  children: React.ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>["children"];
}) {
  const uniqueId = React.useId();
  const chartId = `chart-${id ?? uniqueId.replace(/:/g, "")}`;

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-slot="chart"
        data-chart={chartId}
        className={cn(
          "flex aspect-video w-full justify-center text-xs [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-surface]:outline-hidden",
          className,
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <RechartsPrimitive.ResponsiveContainer>{children}</RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
}

function ChartStyle({ id, config }: { id: string; config: ChartConfig }) {
  const entries = Object.entries(config).filter(([, item]) => item.color);
  if (entries.length === 0) return null;

  const css = entries.map(([key, item]) => `  --color-${key}: ${item.color};`).join("\n");

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `[data-chart=${id}] {\n${css}\n}`,
      }}
    />
  );
}

const ChartTooltip = RechartsPrimitive.Tooltip;

type ChartTooltipContentProps = {
  active?: boolean;
  payload?: Array<{ dataKey?: unknown; value?: unknown; name?: unknown }>;
  label?: React.ReactNode;
  valueFormatter?: (value: number) => string;
  labelFormatter?: (label: React.ReactNode) => React.ReactNode;
};

function ChartTooltipContent({
  active,
  payload,
  label,
  valueFormatter,
  labelFormatter,
}: ChartTooltipContentProps) {
  const { config } = useChart();
  if (!active || !payload?.length) return null;

  return (
    <div className="grid min-w-36 gap-1.5 rounded-lg bg-popover px-2.5 py-1.5 text-xs text-popover-foreground shadow-xl ring-1 ring-foreground/10">
      <div className="font-medium">
        {labelFormatter ? labelFormatter(label) : String(label ?? "")}
      </div>
      {payload.map((item) => {
        const key = String(item.dataKey ?? "");
        const numeric = typeof item.value === "number" ? item.value : Number(item.value);
        const fallback =
          typeof item.value === "string" || typeof item.value === "number" ? item.value : "";
        return (
          <div key={key} className="flex items-center justify-between gap-3">
            <span className="text-muted-foreground">
              {config[key]?.label ?? (typeof item.name === "string" ? item.name : key)}
            </span>
            <span className="font-medium">
              {Number.isFinite(numeric) && valueFormatter ? valueFormatter(numeric) : fallback}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function ChartLegendSwatch({ icon, color }: { icon?: ChartSeriesIcon; color?: string }) {
  if (icon === "line") {
    return (
      <svg width="18" height="10" viewBox="0 0 18 10" aria-hidden="true" className="shrink-0">
        <line x1="1" y1="5" x2="17" y2="5" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <circle cx="9" cy="5" r="3.25" fill={color} />
      </svg>
    );
  }

  if (icon === "bar") {
    return (
      <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true" className="shrink-0">
        <rect x="1" y="1" width="8" height="10" rx="1.5" fill={color} />
      </svg>
    );
  }

  if (icon === "marker") {
    return (
      <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true" className="shrink-0">
        <line x1="5" y1="1" x2="5" y2="11" stroke={color} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="size-2 shrink-0 rounded-full"
      style={{ background: color }}
    />
  );
}

function ChartLegend({
  className,
  config: configProp,
  ...props
}: React.ComponentProps<"div"> & { config?: ChartConfig }) {
  const context = React.useContext(ChartContext);
  const config = configProp ?? context?.config;
  if (!config) return null;

  return (
    <div
      className={cn("flex flex-wrap items-center gap-4 text-xs text-muted-foreground", className)}
      {...props}
    >
      {Object.entries(config).map(([key, item]) => (
        <span key={key} className="flex items-center gap-2">
          <ChartLegendSwatch icon={item.icon} color={item.color} />
          {item.label}
        </span>
      ))}
    </div>
  );
}

export { ChartContainer, ChartLegend, ChartTooltip, ChartTooltipContent };
