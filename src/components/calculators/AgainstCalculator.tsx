import { useForm } from "@tanstack/react-form";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { CalculatorColumns } from "@/components/calculators/CalculatorColumns";
import { Formula } from "@/components/calculators/Formula";
import { AGAINST_FORMULA } from "@/components/calculators/formulas";
import { HowTo } from "@/components/calculators/HowTo";
import { NumberField } from "@/components/calculators/NumberField";
import { OutcomeBarChart } from "@/components/calculators/OutcomeCharts";
import { ProbabilityReadout } from "@/components/calculators/ProbabilityReadout";
import { Card, CardContent } from "@/components/ui/card";
import { FieldGroup, FieldLegend, FieldSet } from "@/components/ui/field";
import {
  createAgainstSchema,
  MAX_MODIFIER,
  MAX_SUM_DICE,
  MAX_SUM_SIDES,
  MIN_DICE,
  MIN_MODIFIER,
  MIN_SIDES,
  zodFieldErrors,
  type AgainstFormMessages,
} from "@/lib/diceFormSchema";
import { fieldErrorMessage } from "@/lib/field-error";
import { getLanguageOption, isAppLanguage } from "@/lib/languages";
import { formatPercent, oneRollAgainstAnother } from "@/lib/probability";

const defaultValues = {
  firstCount: 1,
  firstSides: 6,
  firstModifier: 0,
  secondCount: 1,
  secondSides: 6,
  secondModifier: 0,
};

function messagesFrom(t: (key: string) => string): AgainstFormMessages {
  return {
    invalidInteger: t("invalidInteger"),
    sumRollsRange: t("sumRollsRange"),
    sumSidesRange: t("sumSidesRange"),
    modifierRange: t("modifierRange"),
  };
}

function toResult(value: typeof defaultValues) {
  return oneRollAgainstAnother({
    firstCount: value.firstCount,
    firstSides: value.firstSides,
    firstModifier: value.firstModifier,
    secondCount: value.secondCount,
    secondSides: value.secondSides,
    secondModifier: value.secondModifier,
  });
}

export function AgainstCalculator() {
  const { t, i18n } = useTranslation("dice");
  const messagesRef = useRef(messagesFrom(t));
  messagesRef.current = messagesFrom(t);
  const [result, setResult] = useState(() => toResult(defaultValues));
  const locale = getLanguageOption(isAppLanguage(i18n.language) ? i18n.language : "en").htmlLang;

  function validate(value: typeof defaultValues) {
    const parsed = createAgainstSchema(messagesRef.current).safeParse(value);
    return parsed.success ? undefined : zodFieldErrors(parsed.error);
  }

  function commit(value: typeof defaultValues) {
    const parsed = createAgainstSchema(messagesRef.current).safeParse(value);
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

  function sideFields(
    title: string,
    countName: "firstCount" | "secondCount",
    sidesName: "firstSides" | "secondSides",
    modifierName: "firstModifier" | "secondModifier",
  ) {
    return (
      <FieldSet>
        <FieldLegend>{title}</FieldLegend>
        <FieldGroup className="grid gap-6 sm:grid-cols-3">
          <form.Field name={countName}>
            {(field) => (
              <NumberField
                id={`against-${countName}`}
                label={t("rollsLabel")}
                value={field.state.value}
                min={MIN_DICE}
                max={MAX_SUM_DICE}
                error={fieldErrorMessage(field.state.meta.errors)}
                onBlur={field.handleBlur}
                onChange={(next) => {
                  field.handleChange(next);
                  commit({ ...form.state.values, [countName]: next });
                }}
              />
            )}
          </form.Field>
          <form.Field name={sidesName}>
            {(field) => (
              <NumberField
                id={`against-${sidesName}`}
                label={t("sidesLabel")}
                value={field.state.value}
                min={MIN_SIDES}
                max={MAX_SUM_SIDES}
                error={fieldErrorMessage(field.state.meta.errors)}
                onBlur={field.handleBlur}
                onChange={(next) => {
                  field.handleChange(next);
                  commit({ ...form.state.values, [sidesName]: next });
                }}
              />
            )}
          </form.Field>
          <form.Field name={modifierName}>
            {(field) => (
              <NumberField
                id={`against-${modifierName}`}
                label={t("modifierLabel")}
                value={field.state.value}
                min={MIN_MODIFIER}
                max={MAX_MODIFIER}
                error={fieldErrorMessage(field.state.meta.errors)}
                onBlur={field.handleBlur}
                onChange={(next) => {
                  field.handleChange(next);
                  commit({ ...form.state.values, [modifierName]: next });
                }}
              />
            )}
          </form.Field>
        </FieldGroup>
      </FieldSet>
    );
  }

  return (
    <Card>
      <CardContent>
        <CalculatorColumns
          controls={
            <>
              <p className="text-sm text-muted-foreground">{t("againstPlain")}</p>
              <HowTo>
                <p>{t("againstLead")}</p>
                <Formula formula={AGAINST_FORMULA} />
                <p>{t("againstExample")}</p>
              </HowTo>
              <form
                className="flex flex-col gap-6"
                onSubmit={(event) => {
                  event.preventDefault();
                  void form.handleSubmit();
                }}
              >
                {sideFields(t("firstRoll"), "firstCount", "firstSides", "firstModifier")}
                {sideFields(t("secondRoll"), "secondCount", "secondSides", "secondModifier")}
              </form>
            </>
          }
          result={
            <div className="flex min-w-0 flex-col gap-4" aria-live="polite">
              <ProbabilityReadout
                label={t("higherLabel")}
                probability={result.higher}
                locale={locale}
              />
              <ProbabilityReadout label={t("tieLabel")} probability={result.tie} locale={locale} />
              <ProbabilityReadout
                label={t("lowerLabel")}
                probability={result.lower}
                locale={locale}
              />
              <OutcomeBarChart
                data={[
                  { key: "higher", name: t("higherLabel"), probability: result.higher },
                  { key: "tie", name: t("tieLabel"), probability: result.tie },
                  { key: "lower", name: t("lowerLabel"), probability: result.lower },
                ]}
                formatValue={(value) => formatPercent(value, locale)}
                config={{
                  higher: { label: t("higherLabel"), color: "var(--chart-1)" },
                  tie: { label: t("tieLabel"), color: "var(--chart-2)" },
                  lower: { label: t("lowerLabel"), color: "var(--chart-4)" },
                }}
              />
            </div>
          }
        />
      </CardContent>
    </Card>
  );
}
