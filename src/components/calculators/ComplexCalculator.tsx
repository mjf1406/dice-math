import { useForm } from "@tanstack/react-form";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { CalculatorColumns } from "@/components/calculators/CalculatorColumns";
import { Formula } from "@/components/calculators/Formula";
import { COMPLEX_FORMULA } from "@/components/calculators/formulas";
import { HowTo } from "@/components/calculators/HowTo";
import { NumberField } from "@/components/calculators/NumberField";
import { SuccessChart } from "@/components/calculators/OutcomeCharts";
import { ProbabilityReadout } from "@/components/calculators/ProbabilityReadout";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  createComplexSchema,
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
  calculateMoreComplexProbability,
  formatPercent,
  type ComplexMode,
  type SuccessPoint,
} from "@/lib/probability";

const defaultValues: {
  n: number;
  d: number;
  o: number;
  k: number;
  mode: ComplexMode;
} = { n: 6, d: 20, o: 15, k: 2, mode: "atLeast" };

function messagesFrom(t: (key: string) => string): DiceFormMessages {
  return {
    invalidInteger: t("invalidInteger"),
    rollsRange: t("rollsRange"),
    sidesRange: t("sidesRange"),
    targetRange: t("targetRange"),
    successesRange: t("successesRange"),
  };
}

function isMode(value: string): value is ComplexMode {
  return value === "atLeast" || value === "exactly";
}

function toResult(value: typeof defaultValues): {
  k: number;
  mode: ComplexMode;
  probability: number;
  series: SuccessPoint[];
} {
  const calculated = calculateMoreComplexProbability({
    O: value.o,
    K: value.k,
    N: value.n,
    S: value.d,
    mode: value.mode,
  });
  return {
    k: value.k,
    mode: value.mode,
    probability: calculated.probability,
    series: calculated.series,
  };
}

export function ComplexCalculator() {
  const { t, i18n } = useTranslation("dice");
  const messagesRef = useRef(messagesFrom(t));
  messagesRef.current = messagesFrom(t);
  const [result, setResult] = useState(() => toResult(defaultValues));
  const locale = getLanguageOption(isAppLanguage(i18n.language) ? i18n.language : "en").htmlLang;

  function validate(value: typeof defaultValues) {
    const parsed = createComplexSchema(messagesRef.current).safeParse(value);
    return parsed.success ? undefined : zodFieldErrors(parsed.error);
  }

  function commit(value: typeof defaultValues) {
    const parsed = createComplexSchema(messagesRef.current).safeParse(value);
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
              <p className="text-sm text-muted-foreground">{t("complexPlain")}</p>
              <HowTo>
                <p>{t("complexLead")}</p>
                <Formula formula={COMPLEX_FORMULA} />
                <p>{t("complexExample")}</p>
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
                        id="complex-n"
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
                        id="complex-d"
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
                        id="complex-o"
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
                  <form.Field name="k">
                    {(field) => (
                      <NumberField
                        id="complex-k"
                        label={t("successesLabel")}
                        value={field.state.value}
                        min={0}
                        max={MAX_DICE}
                        error={fieldErrorMessage(field.state.meta.errors)}
                        onBlur={field.handleBlur}
                        onChange={(next) => {
                          field.handleChange(next);
                          commit({ ...form.state.values, k: next });
                        }}
                      />
                    )}
                  </form.Field>
                  <form.Field name="mode">
                    {(field) => {
                      const error = fieldErrorMessage(field.state.meta.errors);
                      return (
                        <Field data-invalid={error ? true : undefined}>
                          <FieldLabel>{t("modeLabel")}</FieldLabel>
                          <ToggleGroup
                            variant="outline"
                            spacing={0}
                            value={[field.state.value]}
                            onValueChange={(values) => {
                              const next = values.find((item) => isMode(item));
                              if (!next || !isMode(next)) return;
                              field.handleChange(next);
                              commit({ ...form.state.values, mode: next });
                            }}
                          >
                            <ToggleGroupItem value="atLeast">{t("atLeast")}</ToggleGroupItem>
                            <ToggleGroupItem value="exactly">{t("exactly")}</ToggleGroupItem>
                          </ToggleGroup>
                          {error ? <FieldError>{error}</FieldError> : null}
                        </Field>
                      );
                    }}
                  </form.Field>
                </FieldGroup>
              </form>
            </>
          }
          result={
            <div className="flex min-w-0 flex-col gap-4" aria-live="polite">
              <ProbabilityReadout probability={result.probability} locale={locale} />
              <SuccessChart
                data={result.series}
                selected={result.k}
                markerLabel={t("successesLabel")}
                mode={result.mode}
                formatValue={(value) => formatPercent(value, locale)}
                formatLabel={(value) => `${t("chartSuccesses")} ${value}`}
                config={{
                  exactly: { label: t("chartExactly"), color: "var(--chart-4)" },
                  other: { label: t("chartOther"), color: "var(--chart-2)" },
                  atLeast: { label: t("chartAtLeast"), color: "var(--chart-1)" },
                }}
              />
              <p className="text-center text-xs text-muted-foreground">{t("chartSuccesses")}</p>
            </div>
          }
        />
      </CardContent>
    </Card>
  );
}
