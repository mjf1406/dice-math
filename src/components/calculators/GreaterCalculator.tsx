import { useForm } from "@tanstack/react-form";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { CalculatorColumns } from "@/components/calculators/CalculatorColumns";
import { Formula } from "@/components/calculators/Formula";
import { GREATER_FORMULA } from "@/components/calculators/formulas";
import { HowTo } from "@/components/calculators/HowTo";
import { NumberField } from "@/components/calculators/NumberField";
import { OutcomeLineChart } from "@/components/calculators/OutcomeCharts";
import { ProbabilityReadout } from "@/components/calculators/ProbabilityReadout";
import { Card, CardContent } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import {
  createGreaterSchema,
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
  greaterOutcomeSeries,
  singleSpecificOutcomeOrGreaterProbCalc,
} from "@/lib/probability";

const defaultValues = { n: 2, d: 20, o: 15 };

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
    probability: singleSpecificOutcomeOrGreaterProbCalc(value.d, value.n, value.o),
  };
}

export function GreaterCalculator() {
  const { t, i18n } = useTranslation("dice");
  const messagesRef = useRef(messagesFrom(t));
  messagesRef.current = messagesFrom(t);
  const [result, setResult] = useState(() => toResult(defaultValues));
  const locale = getLanguageOption(isAppLanguage(i18n.language) ? i18n.language : "en").htmlLang;

  function validate(value: typeof defaultValues) {
    const parsed = createGreaterSchema(messagesRef.current).safeParse(value);
    return parsed.success ? undefined : zodFieldErrors(parsed.error);
  }

  function commit(value: typeof defaultValues) {
    const parsed = createGreaterSchema(messagesRef.current).safeParse(value);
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
              <p className="text-sm text-muted-foreground">{t("greaterPlain")}</p>
              <HowTo>
                <p>{t("greaterLead")}</p>
                <Formula formula={GREATER_FORMULA} />
                <p>{t("greaterExample")}</p>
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
                        id="greater-n"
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
                        id="greater-d"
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
                  <form.Field name="o">
                    {(field) => (
                      <NumberField
                        id="greater-o"
                        label={t("targetLabel")}
                        value={field.state.value}
                        min={1}
                        max={MAX_SIDES}
                        error={fieldErrorMessage(field.state.meta.errors)}
                        onBlur={field.handleBlur}
                        onChange={(next) => {
                          field.handleChange(next);
                          commit({ ...form.state.values, o: next });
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
                data={greaterOutcomeSeries(result.d, result.n, result.o)}
                selected={result.o}
                markerLabel={t("targetLabel")}
                formatValue={(value) => formatPercent(value, locale)}
                formatLabel={(value) => `${t("chartTarget")} ${value}`}
                config={{
                  probability: { label: t("chartProbability"), color: "var(--chart-1)" },
                }}
              />
              <p className="text-center text-xs text-muted-foreground">{t("chartTarget")}</p>
            </div>
          }
        />
      </CardContent>
    </Card>
  );
}
