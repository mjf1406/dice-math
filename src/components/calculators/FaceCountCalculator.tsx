import { useForm } from "@tanstack/react-form";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { CalculatorColumns } from "@/components/calculators/CalculatorColumns";
import { Formula } from "@/components/calculators/Formula";
import { FACE_COUNT_FORMULA, faceCountFormula } from "@/components/calculators/formulas";
import { HowTo } from "@/components/calculators/HowTo";
import { NumberField } from "@/components/calculators/NumberField";
import { SuccessChart } from "@/components/calculators/OutcomeCharts";
import { ProbabilityReadout } from "@/components/calculators/ProbabilityReadout";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  createFaceCountSchema,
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
  calcFaceCount,
  faceCountSeries,
  formatFaceCountFraction,
  formatFaceCountOdds,
  formatFaceCountPercent,
  formatPercent,
  type ComplexMode,
  type SuccessPoint,
} from "@/lib/probability";

const defaultValues: {
  n: number;
  d: number;
  face: number;
  k: number;
  mode: ComplexMode;
} = { n: 4, d: 20, face: 1, k: 3, mode: "exactly" };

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
  n: number;
  d: number;
  k: number;
  mode: ComplexMode;
  probability: number;
  series: SuccessPoint[];
} {
  return {
    n: value.n,
    d: value.d,
    k: value.k,
    mode: value.mode,
    probability: calcFaceCount(value.d, value.n, value.k, value.mode),
    series: faceCountSeries(value.d, value.n),
  };
}

export function FaceCountCalculator() {
  const { t, i18n } = useTranslation("dice");
  const messagesRef = useRef(messagesFrom(t));
  messagesRef.current = messagesFrom(t);
  const [result, setResult] = useState(() => toResult(defaultValues));
  const locale = getLanguageOption(isAppLanguage(i18n.language) ? i18n.language : "en").htmlLang;

  function validate(value: typeof defaultValues) {
    const parsed = createFaceCountSchema(messagesRef.current).safeParse(value);
    return parsed.success ? undefined : zodFieldErrors(parsed.error);
  }

  function commit(value: typeof defaultValues) {
    const parsed = createFaceCountSchema(messagesRef.current).safeParse(value);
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
              <p className="text-sm text-muted-foreground">{t("faceCountPlain")}</p>
              <HowTo>
                <p>{t("faceCountLead")}</p>
                <Formula formula={FACE_COUNT_FORMULA} />
                <p>{t("faceCountExample")}</p>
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
                        id="face-count-n"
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
                        id="face-count-d"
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
                  <form.Field name="face">
                    {(field) => (
                      <NumberField
                        id="face-count-face"
                        label={t("faceLabel")}
                        value={field.state.value}
                        min={1}
                        max={MAX_SIDES}
                        error={fieldErrorMessage(field.state.meta.errors)}
                        onBlur={field.handleBlur}
                        onChange={(next) => {
                          field.handleChange(next);
                          commit({ ...form.state.values, face: next });
                        }}
                      />
                    )}
                  </form.Field>
                  <form.Field name="k">
                    {(field) => (
                      <NumberField
                        id="face-count-k"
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
              <Formula formula={faceCountFormula(result.d, result.n, result.k, result.mode)} />
              <ProbabilityReadout
                probability={result.probability}
                locale={locale}
                percent={formatFaceCountPercent(result.d, result.n, result.k, result.mode, locale)}
                fraction={formatFaceCountFraction(result.d, result.n, result.k, result.mode)}
                odds={formatFaceCountOdds(result.d, result.n, result.k, result.mode)}
              />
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
