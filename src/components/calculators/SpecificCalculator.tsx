import { useForm } from "@tanstack/react-form";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { CalculatorColumns } from "@/components/calculators/CalculatorColumns";
import { Formula } from "@/components/calculators/Formula";
import { SPECIFIC_FORMULA } from "@/components/calculators/formulas";
import { HowTo } from "@/components/calculators/HowTo";
import { NumberField } from "@/components/calculators/NumberField";
import { OutcomeLineChart } from "@/components/calculators/OutcomeCharts";
import { ProbabilityReadout } from "@/components/calculators/ProbabilityReadout";
import { Card, CardContent } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import {
  createSpecificSchema,
  MAX_DICE,
  MAX_SIDES,
  MIN_DICE,
  MIN_SIDES,
  zodFieldErrors,
  type DiceFormMessages,
} from "@/lib/diceFormSchema";
import { fieldErrorMessage } from "@/lib/field-error";
import { getLanguageOption, isAppLanguage } from "@/lib/languages";
import {
  formatPercent,
  singleSpecificOutcomeProbCalc,
  specificOutcomeSeries,
} from "@/lib/probability";

const defaultValues = { n: 2, d: 20 };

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
  return {
    ...value,
    probability: singleSpecificOutcomeProbCalc(value.d, value.n),
  };
}

export function SpecificCalculator() {
  const { t, i18n } = useTranslation("dice");
  const messagesRef = useRef(messagesFrom(t));
  messagesRef.current = messagesFrom(t);
  const [result, setResult] = useState(() => toResult(defaultValues));
  const locale = getLanguageOption(isAppLanguage(i18n.language) ? i18n.language : "en").htmlLang;

  function validate(value: typeof defaultValues) {
    const parsed = createSpecificSchema(messagesRef.current).safeParse(value);
    return parsed.success ? undefined : zodFieldErrors(parsed.error);
  }

  function commit(value: typeof defaultValues) {
    const parsed = createSpecificSchema(messagesRef.current).safeParse(value);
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

  return (
    <Card>
      <CardContent>
        <CalculatorColumns
          controls={
            <>
              <p className="text-sm text-muted-foreground">{t("specificPlain")}</p>
              <HowTo>
                <p>{t("specificLead")}</p>
                <Formula formula={SPECIFIC_FORMULA} />
                <p>{t("specificExample")}</p>
              </HowTo>
              <form
                className="flex flex-col gap-6"
                onSubmit={(event) => {
                  event.preventDefault();
                  void form.handleSubmit();
                }}
              >
                <FieldGroup className="grid gap-6 sm:grid-cols-2">
                  <form.Field name="n">
                    {(field) => (
                      <NumberField
                        id="specific-n"
                        label={t("rollsLabel")}
                        value={field.state.value}
                        min={MIN_DICE}
                        max={MAX_DICE}
                        error={fieldErrorMessage(field.state.meta.errors)}
                        onBlur={field.handleBlur}
                        onChange={(next) => {
                          field.handleChange(next);
                          commit({ ...form.state.values, n: next });
                        }}
                      />
                    )}
                  </form.Field>
                  <form.Field name="d">
                    {(field) => (
                      <NumberField
                        id="specific-d"
                        label={t("sidesLabel")}
                        value={field.state.value}
                        min={MIN_SIDES}
                        max={MAX_SIDES}
                        error={fieldErrorMessage(field.state.meta.errors)}
                        onBlur={field.handleBlur}
                        onChange={(next) => {
                          field.handleChange(next);
                          commit({ ...form.state.values, d: next });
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
              <ProbabilityReadout probability={result.probability} locale={locale} />
              <OutcomeLineChart
                data={specificOutcomeSeries(result.d, result.n)}
                selected={result.n}
                markerLabel={t("rollsLabel")}
                formatValue={(value) => formatPercent(value, locale)}
                formatLabel={(value) => `${t("chartDiceCount")} ${value}`}
                config={{
                  probability: { label: t("chartProbability"), color: "var(--chart-1)" },
                }}
              />
              <p className="text-center text-xs text-muted-foreground">{t("chartDiceCount")}</p>
            </div>
          }
        />
      </CardContent>
    </Card>
  );
}
