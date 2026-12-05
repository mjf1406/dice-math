import { useTranslation } from "react-i18next";

import { formatFraction, formatOdds, formatPercent } from "@/lib/probability";

export function ProbabilityReadout({
  probability,
  locale,
  label,
  percent,
  fraction,
  odds,
}: {
  probability: number;
  locale: string;
  label?: string;
  percent?: string;
  fraction?: string;
  odds?: string;
}) {
  const { t } = useTranslation("dice");
  const items = [
    { label: label ?? t("resultLabel"), value: percent ?? formatPercent(probability, locale) },
    { label: t("fractionLabel"), value: fraction ?? formatFraction(probability) },
    { label: t("oddsLabel"), value: odds ?? formatOdds(probability) },
  ];

  return (
    <div className="flex w-full min-w-0 flex-wrap items-end gap-x-8 gap-y-4">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col gap-1">
          <p className="text-sm text-muted-foreground">{item.label}</p>
          <p className="text-4xl font-semibold tracking-tight">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
