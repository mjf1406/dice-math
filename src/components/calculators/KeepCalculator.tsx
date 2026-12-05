import { useForm } from "@tanstack/react-form";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { CalculatorColumns } from "@/components/calculators/CalculatorColumns";
import { Formula } from "@/components/calculators/Formula";
import { KEEP_FORMULA } from "@/components/calculators/formulas";
import { HowTo } from "@/components/calculators/HowTo";
import { NumberField } from "@/components/calculators/NumberField";
import { OutcomeLineChart } from "@/components/calculators/OutcomeCharts";
import { ProbabilityReadout } from "@/components/calculators/ProbabilityReadout";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  createKeepSchema,
  MAX_DICE,
  MAX_DROP_DICE,
  MAX_DROP_SIDES,
  MAX_SIDES,
  MIN_DICE,
  MIN_SIDES,
  zodFieldErrors,
  type KeepFormMessages,
} from "@/lib/diceFormSchema";
import { fieldErrorMessage } from "@/lib/field-error";
import { getLanguageOption, isAppLanguage } from "@/lib/languages";
import {
  dropBounds,
  formatPercent,
  keepOrDrop,
  type KeepMode,
  type MassPoint,
} from "@/lib/probability";

const defaultValues: {
  n: number;
  d: number;
  o: number;
  drop: number;
  mode: KeepMode;
} = { n: 2, d: 20, o: 15, drop: 1, mode: "highest" };

function messagesFrom(t: (key: string) => string): KeepFormMessages {
  return {
    invalidInteger: t("invalidInteger"),
    rollsRange: t("rollsRange"),
    sidesRange: t("sidesRange"),
    targetRange: t("targetRange"),
    successesRange: t("successesRange"),
    dropRange: t("dropRange"),
    dropRollsRange: t("dropRollsRange"),
    dropSidesRange: t("dropSidesRange"),
    totalRange: t("totalRange"),
  };
}

function isKeepMode(value: string): value is KeepMode {
  return value === "highest" || value === "lowest" || value === "drop";
}

function clampDrop(value: typeof defaultValues): typeof defaultValues {
  const n = Math.min(Math.max(value.n, 2), MAX_DROP_DICE);
  const d = Math.min(Math.max(value.d, MIN_SIDES), MAX_DROP_SIDES);
  const drop = Math.min(Math.max(value.drop, 1), n - 1);
  const bounds = dropBounds(n, d, drop);
  const o = Math.min(Math.max(value.o, bounds.min), bounds.max);
  return { ...value, n, d, drop, o, mode: "drop" };
}

function toResult(value: typeof defaultValues): {
  target: number;
  probability: number;
  series: MassPoint[];
  mode: KeepMode;
} {
  const calculated = keepOrDrop({
    count: value.n,
    sides: value.d,
    target: value.o,
    mode: value.mode,
    drop: value.drop,
  });
  return { target: value.o, mode: value.mode, ...calculated };
}

export function KeepCalculator() {
  const { t, i18n } = useTranslation("dice");
  const messagesRef = useRef(messagesFrom(t));
  messagesRef.current = messagesFrom(t);
  const [result, setResult] = useState(() => toResult(defaultValues));
  const locale = getLanguageOption(isAppLanguage(i18n.language) ? i18n.language : "en").htmlLang;

  function validate(value: typeof defaultValues) {
    const parsed = createKeepSchema(messagesRef.current).safeParse(value);
    return parsed.success ? undefined : zodFieldErrors(parsed.error);
  }

  function commit(value: typeof defaultValues) {
    const parsed = createKeepSchema(messagesRef.current).safeParse(value);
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
              <p className="text-sm text-muted-foreground">{t("keepPlain")}</p>
              <HowTo>
                <p>{t("keepLead")}</p>
                <Formula formula={KEEP_FORMULA} />
                <p>{t("keepExample")}</p>
              </HowTo>
              <form
                className="flex flex-col gap-6"
                onSubmit={(event) => {
                  event.preventDefault();
                  void form.handleSubmit();
                }}
              >
                <form.Subscribe selector={(state) => state.values}>
                  {(values) => {
                    const dropping = values.mode === "drop";
                    const totalLimit = dropping
                      ? dropBounds(values.n, values.d, values.drop)
                      : { min: 1, max: values.d };
                    return (
                      <FieldGroup className="grid gap-6 sm:grid-cols-2">
                        <form.Field name="n">
                          {(field) => (
                            <NumberField
                              id="keep-n"
                              label={t("rollsLabel")}
                              value={field.state.value}
                              min={dropping ? 2 : MIN_DICE}
                              max={dropping ? MAX_DROP_DICE : MAX_DICE}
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
                              id="keep-d"
                              label={t("sidesLabel")}
                              value={field.state.value}
                              min={MIN_SIDES}
                              max={dropping ? MAX_DROP_SIDES : MAX_SIDES}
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
                              id="keep-o"
                              label={dropping ? t("totalLabel") : t("targetLabel")}
                              value={field.state.value}
                              min={totalLimit.min}
                              max={totalLimit.max}
                              error={fieldErrorMessage(field.state.meta.errors)}
                              onBlur={field.handleBlur}
                              onChange={(next) => {
                                field.handleChange(next);
                                commit({ ...form.state.values, o: next });
                              }}
                            />
                          )}
                        </form.Field>
                        {dropping ? (
                          <form.Field name="drop">
                            {(field) => (
                              <NumberField
                                id="keep-drop"
                                label={t("dropLabel")}
                                value={field.state.value}
                                min={1}
                                max={Math.max(values.n - 1, 1)}
                                error={fieldErrorMessage(field.state.meta.errors)}
                                onBlur={field.handleBlur}
                                onChange={(next) => {
                                  field.handleChange(next);
                                  commit({ ...form.state.values, drop: next });
                                }}
                              />
                            )}
                          </form.Field>
                        ) : null}
                        <form.Field name="mode">
                          {(field) => {
                            const error = fieldErrorMessage(field.state.meta.errors);
                            return (
                              <Field
                                className="sm:col-span-2"
                                data-invalid={error ? true : undefined}
                              >
                                <FieldLabel>{t("keepModeLabel")}</FieldLabel>
                                <ToggleGroup
                                  variant="outline"
                                  spacing={0}
                                  value={[field.state.value]}
                                  onValueChange={(nextValues) => {
                                    const next = nextValues.find((item) => isKeepMode(item));
                                    if (!next || !isKeepMode(next)) return;
                                    const nextValue =
                                      next === "drop"
                                        ? clampDrop({ ...form.state.values, mode: next })
                                        : { ...form.state.values, mode: next };
                                    field.handleChange(next);
                                    form.setFieldValue("n", nextValue.n);
                                    form.setFieldValue("d", nextValue.d);
                                    form.setFieldValue("o", nextValue.o);
                                    form.setFieldValue("drop", nextValue.drop);
                                    commit(nextValue);
                                  }}
                                >
                                  <ToggleGroupItem value="highest">
                                    {t("keepHighest")}
                                  </ToggleGroupItem>
                                  <ToggleGroupItem value="lowest">
                                    {t("keepLowest")}
                                  </ToggleGroupItem>
                                  <ToggleGroupItem value="drop">{t("dropLowest")}</ToggleGroupItem>
                                </ToggleGroup>
                                {error ? <FieldError>{error}</FieldError> : null}
                              </Field>
                            );
                          }}
                        </form.Field>
                      </FieldGroup>
                    );
                  }}
                </form.Subscribe>
              </form>
            </>
          }
          result={
            <div className="flex min-w-0 flex-col gap-4" aria-live="polite">
              <ProbabilityReadout probability={result.probability} locale={locale} />
              <OutcomeLineChart
                data={result.series}
                selected={result.target}
                markerLabel={result.mode === "drop" ? t("totalLabel") : t("targetLabel")}
                formatValue={(value) => formatPercent(value, locale)}
                formatLabel={(value) =>
                  `${result.mode === "drop" ? t("chartTotal") : t("chartTarget")} ${value}`
                }
                config={{
                  probability: { label: t("chartProbability"), color: "var(--chart-1)" },
                }}
              />
              <p className="text-center text-xs text-muted-foreground">
                {result.mode === "drop" ? t("chartTotal") : t("chartTarget")}
              </p>
            </div>
          }
        />
      </CardContent>
    </Card>
  );
}
