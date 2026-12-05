import { useForm } from "@tanstack/react-form";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { CalculatorColumns } from "@/components/calculators/CalculatorColumns";
import { Formula } from "@/components/calculators/Formula";
import { SPECIFIC_FORMULA } from "@/components/calculators/formulas";
import { HowTo } from "@/components/calculators/HowTo";
import { NumberField } from "@/components/calculators/NumberField";
import { OutcomeLineChart } from "@/components/calculators/OutcomeCharts";
import { Card, CardContent } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import {
  createUntilSchema,
  MAX_SIDES,
  MIN_SIDES,
  zodFieldErrors,
  type DiceFormMessages,
} from "@/lib/diceFormSchema";
import { fieldErrorMessage } from "@/lib/field-error";
import { getLanguageOption, isAppLanguage } from "@/lib/languages";
import { formatPercent, rollsUntilFace, specificOutcomeSeries } from "@/lib/probability";

const defaultValues = { d: 20 };

function messagesFrom(t: (key: string) => string): DiceFormMessages {
  return {
    invalidInteger: t("invalidInteger"),
    rollsRange: t("rollsRange"),
    sidesRange: t("sidesRange"),
    targetRange: t("targetRange"),
    successesRange: t("successesRange"),
  };
}

function toResult(value: typeof defaultValues) {
  return { d: value.d, ...rollsUntilFace(value.d) };
}

export function UntilCalculator() {
  const { t, i18n } = useTranslation("dice");
  const messagesRef = useRef(messagesFrom(t));
  messagesRef.current = messagesFrom(t);
  const [result, setResult] = useState(() => toResult(defaultValues));
  const locale = getLanguageOption(isAppLanguage(i18n.language) ? i18n.language : "en").htmlLang;
  const numberFormat = new Intl.NumberFormat(locale);

  function validate(value: typeof defaultValues) {
    const parsed = createUntilSchema(messagesRef.current).safeParse(value);
    return parsed.success ? undefined : zodFieldErrors(parsed.error);
  }

  function commit(value: typeof defaultValues) {
    const parsed = createUntilSchema(messagesRef.current).safeParse(value);
    if (!parsed.success) return;
    setResult(toResult(parsed.data));
  }

  const form = useForm({
    defaultValues,
    validators: {
      onChange: ({ value }) => validate(value),
      onBlur: ({ value }) => validate(value),
      onSubmit: ({ value }) => validate(value),
    },
    onSubmit: ({ value }) => {
      commit(value);
    },
  });

  const counts = [
    { label: t("averageRolls"), value: numberFormat.format(result.average) },
    { label: t("rollsForHalf"), value: numberFormat.format(result.half) },
    { label: t("rollsForMost"), value: numberFormat.format(result.most) },
  ];

  return (
    <Card>
      <CardContent>
        <CalculatorColumns
          controls={
            <>
              <p className="text-sm text-muted-foreground">{t("untilPlain")}</p>
              <HowTo>
                <p>{t("untilLead")}</p>
                <Formula formula={SPECIFIC_FORMULA} />
                <p>{t("untilExample")}</p>
              </HowTo>
              <form
                className="flex flex-col gap-6"
                onSubmit={(event) => {
                  event.preventDefault();
                  void form.handleSubmit();
                }}
              >
                <FieldGroup>
                  <form.Field name="d">
                    {(field) => (
                      <NumberField
                        id="until-d"
                        label={t("sidesLabel")}
                        value={field.state.value}
                        min={MIN_SIDES}
                        max={MAX_SIDES}
                        error={fieldErrorMessage(field.state.meta.errors)}
                        onBlur={field.handleBlur}
                        onChange={(next) => {
                          field.handleChange(next);
                          commit({ d: next });
                        }}
                      />
                    )}
                  </form.Field>
                </FieldGroup>
              </form>
            </>
          }
          result={
            <div className="flex min-w-0 flex-col gap-4" aria-live="polite">
              <div className="flex w-full min-w-0 flex-wrap items-end gap-x-8 gap-y-4">
                {counts.map((item) => (
                  <div key={item.label} className="flex flex-col gap-1">
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    <p className="text-4xl font-semibold tracking-tight">{item.value}</p>
                  </div>
                ))}
              </div>
              <OutcomeLineChart
                data={specificOutcomeSeries(result.d, result.most)}
                selected={result.half}
                markerLabel={t("rollsForHalf")}
                extraMarkers={[
                  { x: result.most, label: t("rollsForMost"), color: "var(--chart-4)" },
                ]}
                formatValue={(value) => formatPercent(value, locale)}
                formatLabel={(value) => `${t("chartRolls")} ${value}`}
                config={{
                  probability: { label: t("chartProbability"), color: "var(--chart-1)" },
                }}
              />
              <p className="text-center text-xs text-muted-foreground">{t("chartRolls")}</p>
            </div>
          }
        />
      </CardContent>
    </Card>
  );
}
