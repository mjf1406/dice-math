import {
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  BarChart,
  Line,
  LineChart,
  ReferenceLine,
  XAxis,
  YAxis,
} from "recharts";

import {
  ChartContainer,
  ChartLegend,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
  type ChartSeriesIcon,
} from "@/components/ui/chart";
import type { ComplexMode, SuccessPoint } from "@/lib/probability";

const CHART_MARGIN = { top: 8, right: 8, left: 0, bottom: 0 };
const AXIS_X_PADDING = { left: 16, right: 16 };
const AXIS_Y_PADDING = { top: 12, bottom: 12 };

type LinePoint = { x: number; probability: number };

function lineDot(color: string, pointCount: number) {
  const radius = pointCount > 48 ? 2.5 : 3.5;
  return { r: radius, fill: color, stroke: color, strokeWidth: 0 };
}

function withSeriesIcon(item: ChartConfig[string], icon: ChartSeriesIcon) {
  return { ...item, icon };
}

function selectedMarker(label: string): ChartConfig[string] {
  return { label, color: "var(--primary)", icon: "marker" };
}

function isHighlighted(point: SuccessPoint, mode: ComplexMode, selected: number) {
  return mode === "exactly" ? point.k === selected : point.k >= selected;
}

export function OutcomeLineChart({
  data,
  selected,
  markerLabel,
  config,
  formatValue,
  formatLabel,
  extraMarkers = [],
}: {
  data: LinePoint[];
  selected: number;
  markerLabel: string;
  config: ChartConfig;
  formatValue: (value: number) => string;
  formatLabel: (value: number) => string;
  extraMarkers?: Array<{ x: number; label: string; color: string }>;
}) {
  const legendConfig: ChartConfig = Object.fromEntries(
    Object.entries(config).map(([key, item]) => [key, withSeriesIcon(item, "line")]),
  );
  legendConfig.selected = selectedMarker(markerLabel);
  for (const [index, marker] of extraMarkers.entries()) {
    legendConfig[`marker-${index}`] = { label: marker.label, color: marker.color, icon: "marker" };
  }

  return (
    <div className="flex flex-col gap-3">
      <ChartContainer config={config} className="aspect-[4/3]">
        <LineChart data={data} margin={CHART_MARGIN}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="x"
            padding={AXIS_X_PADDING}
            tickLine={false}
            axisLine={false}
            tickMargin={8}
          />
          <YAxis
            domain={[0, 1]}
            padding={AXIS_Y_PADDING}
            width={56}
            tickLine={false}
            axisLine={false}
            tickFormatter={formatValue}
          />
          <ChartTooltip
            content={
              <ChartTooltipContent
                valueFormatter={formatValue}
                labelFormatter={(label) => formatLabel(Number(label))}
              />
            }
          />
          <Line
            type="monotone"
            dataKey="probability"
            stroke="var(--color-probability)"
            strokeWidth={2}
            dot={lineDot("var(--color-probability)", data.length)}
            activeDot={{ r: 5 }}
          />
          <ReferenceLine x={selected} stroke="var(--primary)" />
          {extraMarkers.map((marker) => (
            <ReferenceLine key={marker.x} x={marker.x} stroke={marker.color} />
          ))}
        </LineChart>
      </ChartContainer>
      <ChartLegend config={legendConfig} />
    </div>
  );
}

export function SuccessChart({
  data,
  selected,
  markerLabel,
  mode,
  config,
  formatValue,
  formatLabel,
}: {
  data: SuccessPoint[];
  selected: number;
  markerLabel: string;
  mode: ComplexMode;
  config: ChartConfig;
  formatValue: (value: number) => string;
  formatLabel: (value: number) => string;
}) {
  const useBars = data.length <= 41;
  const hasOther = useBars && data.some((point) => !isHighlighted(point, mode, selected));
  const unselectedFill = config.other ? "var(--color-other)" : "var(--chart-2)";
  const legendConfig: ChartConfig = {};
  if (config.exactly) {
    legendConfig.exactly = withSeriesIcon(config.exactly, useBars ? "bar" : "line");
  }
  if (hasOther && config.other) {
    legendConfig.other = withSeriesIcon(config.other, "bar");
  }
  if (config.atLeast) {
    legendConfig.atLeast = withSeriesIcon(config.atLeast, "line");
  }
  legendConfig.selected = selectedMarker(markerLabel);

  return (
    <div className="flex flex-col gap-3">
      <ChartContainer config={config} className="aspect-[4/3]">
        <ComposedChart data={data} margin={CHART_MARGIN}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="k"
            padding={AXIS_X_PADDING}
            tickLine={false}
            axisLine={false}
            tickMargin={8}
          />
          <YAxis
            domain={[0, 1]}
            padding={AXIS_Y_PADDING}
            width={56}
            tickLine={false}
            axisLine={false}
            tickFormatter={formatValue}
          />
          <ChartTooltip
            content={
              <ChartTooltipContent
                valueFormatter={formatValue}
                labelFormatter={(label) => formatLabel(Number(label))}
              />
            }
          />
          {useBars ? (
            <Bar dataKey="exactly" radius={4}>
              {data.map((point) => {
                const highlighted = isHighlighted(point, mode, selected);
                return (
                  <Cell
                    key={point.k}
                    fill={highlighted ? "var(--color-exactly)" : unselectedFill}
                  />
                );
              })}
            </Bar>
          ) : (
            <Line
              type="monotone"
              dataKey="exactly"
              stroke="var(--color-exactly)"
              strokeWidth={2}
              dot={lineDot("var(--color-exactly)", data.length)}
              activeDot={{ r: 5 }}
            />
          )}
          <Line
            type="monotone"
            dataKey="atLeast"
            stroke="var(--color-atLeast)"
            strokeWidth={2}
            dot={lineDot("var(--color-atLeast)", data.length)}
            activeDot={{ r: 5 }}
          />
          <ReferenceLine x={selected} stroke="var(--primary)" />
        </ComposedChart>
      </ChartContainer>
      <ChartLegend config={legendConfig} />
    </div>
  );
}

type BarPoint = { key: string; name: string; probability: number };

export function OutcomeBarChart({
  data,
  config,
  formatValue,
}: {
  data: BarPoint[];
  config: ChartConfig;
  formatValue: (value: number) => string;
}) {
  const legendConfig = Object.fromEntries(
    Object.entries(config).map(([key, item]) => [key, withSeriesIcon(item, "bar")]),
  );

  return (
    <div className="flex flex-col gap-3">
      <ChartContainer config={config} className="aspect-[4/3]">
        <BarChart data={data} margin={CHART_MARGIN}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} interval={0} />
          <YAxis
            domain={[0, 1]}
            padding={AXIS_Y_PADDING}
            width={56}
            tickLine={false}
            axisLine={false}
            tickFormatter={formatValue}
          />
          <ChartTooltip
            content={
              <ChartTooltipContent
                valueFormatter={formatValue}
                labelFormatter={(label) => String(label ?? "")}
              />
            }
          />
          <Bar dataKey="probability" radius={4}>
            {data.map((point) => (
              <Cell key={point.key} fill={`var(--color-${point.key})`} />
            ))}
          </Bar>
        </BarChart>
      </ChartContainer>
      <ChartLegend config={legendConfig} />
    </div>
  );
}
