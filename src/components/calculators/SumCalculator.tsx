import { useForm } from "@tanstack/react-form";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { CalculatorColumns } from "@/components/calculators/CalculatorColumns";
import { Formula } from "@/components/calculators/Formula";
import { SUM_FORMULA } from "@/components/calculators/formulas";
import { HowTo } from "@/components/calculators/HowTo";
import { NumberField } from "@/components/calculators/NumberField";
import { OutcomeLineChart } from "@/components/calculators/OutcomeCharts";
import { ProbabilityReadout } from "@/components/calculators/ProbabilityReadout";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  createSumSchema,
  MAX_MODIFIER,
  MAX_SUM_DICE,
  MAX_SUM_SIDES,
  MIN_DICE,
  MIN_MODIFIER,
  MIN_SIDES,
  zodFieldErrors,
  type SumFormMessages,
} from "@/lib/diceFormSchema";
import { fieldErrorMessage } from "@/lib/field-error";
import { getLanguageOption, isAppLanguage } from "@/lib/languages";
import {
  formatDecimal,
  formatPercent,
  totalBounds,
  totalOfDice,
  type ComplexMode,
  type ExplodeMode,
  type MassPoint,
} from "@/lib/probability";

const defaultValues: {
  n: number;
  d: number;
  modifier: number;
  target: number;
  mode: ComplexMode;
  explode: ExplodeMode;
} = { n: 2, d: 6, modifier: 0, target: 7, mode: "exactly", explode: "once" };

function messagesFrom(t: (key: string) => string): SumFormMessages {
  return {
    invalidInteger: t("invalidInteger"),
    rollsRange: t("rollsRange"),
    sidesRange: t("sidesRange"),
    targetRange: t("targetRange"),
    successesRange: t("successesRange"),
    sumRollsRange: t("sumRollsRange"),
    sumSidesRange: t("sumSidesRange"),
    modifierRange: t("modifierRange"),
    totalRange: t("totalRange"),
  };
}

function isMode(value: string): value is ComplexMode {
  return value === "atLeast" || value === "exactly";
}

function isExplode(value: string): value is ExplodeMode {
  return value === "once" || value === "again";
}

function toResult(value: typeof defaultValues): {
  target: number;
  probability: number;
  average: number;
  series: MassPoint[];
} {
  const calculated = totalOfDice({
    count: value.n,
    sides: value.d,
    modifier: value.modifier,
    target: value.target,
    mode: value.mode,
    explode: value.explode,
  });
  return { target: value.target, ...calculated };
}

export function SumCalculator() {
  const { t, i18n } = useTranslation("dice");
  const messagesRef = useRef(messagesFrom(t));
  messagesRef.current = messagesFrom(t);
  const [result, setResult] = useState(() => toResult(defaultValues));
  const locale = getLanguageOption(isAppLanguage(i18n.language) ? i18n.language : "en").htmlLang;

  function validate(value: typeof defaultValues) {
    const parsed = createSumSchema(messagesRef.current).safeParse(value);
    return parsed.success ? undefined : zodFieldErrors(parsed.error);
  }

  function commit(value: typeof defaultValues) {
    const parsed = createSumSchema(messagesRef.current).safeParse(value);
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
              <p className="text-sm text-muted-foreground">{t("sumPlain")}</p>
              <HowTo>
                <p>{t("sumLead")}</p>
                <Formula formula={SUM_FORMULA} />
                <p>{t("sumExample")}</p>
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
                        id="sum-n"
                        label={t("rollsLabel")}
                        value={field.state.value}
                        min={MIN_DICE}
                        max={MAX_SUM_DICE}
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
                        id="sum-d"
                        label={t("sidesLabel")}
                        value={field.state.value}
                        min={MIN_SIDES}
                        max={MAX_SUM_SIDES}
                        error={fieldErrorMessage(field.state.meta.errors)}
                        onBlur={field.handleBlur}
                        onChange={(next) => {
                          field.handleChange(next);
                          commit({ ...form.state.values, d: next });
                        }}
                      />
                    )}
                  </form.Field>
                  <form.Field name="modifier">
                    {(field) => (
                      <NumberField
                        id="sum-m"
                        label={t("modifierLabel")}
                        value={field.state.value}
                        min={MIN_MODIFIER}
                        max={MAX_MODIFIER}
                        error={fieldErrorMessage(field.state.meta.errors)}
                        onBlur={field.handleBlur}
                        onChange={(next) => {
                          field.handleChange(next);
                          commit({ ...form.state.values, modifier: next });
                        }}
                      />
                    )}
                  </form.Field>
                  <form.Subscribe
                    selector={(state) =>
                      `${state.values.n}|${state.values.d}|${state.values.modifier}|${state.values.explode}`
                    }
                  >
                    {(key) => {
                      const [count, sides, modifier, explode] = key.split("|");
                      const bounds = totalBounds(
                        Number(count),
                        Number(sides),
                        Number(modifier),
                        explode === "again" ? "again" : "once",
                      );
                      return (
                        <form.Field name="target">
                          {(field) => (
                            <NumberField
                              id="sum-t"
                              label={t("totalLabel")}
                              value={field.state.value}
                              min={bounds.min}
                              max={bounds.max}
                              error={fieldErrorMessage(field.state.meta.errors)}
                              onBlur={field.handleBlur}
                              onChange={(next) => {
                                field.handleChange(next);
                                commit({ ...form.state.values, target: next });
                              }}
                            />
                          )}
                        </form.Field>
                      );
                    }}
                  </form.Subscribe>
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
                            <ToggleGroupItem value="atLeast">{t("atLeastTotal")}</ToggleGroupItem>
                            <ToggleGroupItem value="exactly">{t("exactlyTotal")}</ToggleGroupItem>
                          </ToggleGroup>
                          {error ? <FieldError>{error}</FieldError> : null}
                        </Field>
                      );
                    }}
                  </form.Field>
                  <form.Field name="explode">
                    {(field) => {
                      const error = fieldErrorMessage(field.state.meta.errors);
                      return (
                        <Field data-invalid={error ? true : undefined}>
                          <FieldLabel>{t("rollLabel")}</FieldLabel>
                          <ToggleGroup
                            variant="outline"
                            spacing={0}
                            value={[field.state.value]}
                            onValueChange={(values) => {
                              const next = values.find((item) => isExplode(item));
                              if (!next || !isExplode(next)) return;
                              field.handleChange(next);
                              commit({ ...form.state.values, explode: next });
                            }}
                          >
                            <ToggleGroupItem value="once">{t("countOnce")}</ToggleGroupItem>
                            <ToggleGroupItem value="again">{t("rollAgain")}</ToggleGroupItem>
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
              <p className="text-sm text-muted-foreground">
                {t("averageLabel")}: {formatDecimal(result.average, locale)}
              </p>
              <OutcomeLineChart
                data={result.series}
                selected={result.target}
                markerLabel={t("totalLabel")}
                formatValue={(value) => formatPercent(value, locale)}
                formatLabel={(value) => `${t("chartTotal")} ${value}`}
                config={{
                  probability: { label: t("chartProbability"), color: "var(--chart-1)" },
                }}
              />
              <p className="text-center text-xs text-muted-foreground">{t("chartTotal")}</p>
            </div>
          }
        />
      </CardContent>
    </Card>
  );
}
