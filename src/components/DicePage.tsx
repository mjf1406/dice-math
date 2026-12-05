import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import { AgainstCalculator } from "@/components/calculators/AgainstCalculator";
import { ComplexCalculator } from "@/components/calculators/ComplexCalculator";
import { FaceCountCalculator } from "@/components/calculators/FaceCountCalculator";
import { GreaterCalculator } from "@/components/calculators/GreaterCalculator";
import { KeepCalculator } from "@/components/calculators/KeepCalculator";
import { SpecificCalculator } from "@/components/calculators/SpecificCalculator";
import { SumCalculator } from "@/components/calculators/SumCalculator";
import { UntilCalculator } from "@/components/calculators/UntilCalculator";
import { LandingPage } from "@/components/home/LandingPage";
import { useCalculatorPath } from "@/components/layout/calculator-path-context";
import { Badge } from "@/components/ui/badge";
import { CALCULATORS, HOME_PATH, type CalculatorPath } from "@/lib/calculatorRoutes";

export function DicePage() {
  const { path } = useCalculatorPath();
  if (path === HOME_PATH) {
    return <LandingPage />;
  }
  return <CalculatorView path={path} />;
}

function CalculatorView({ path }: { path: CalculatorPath }) {
  const { t, i18n } = useTranslation("dice");
  const { t: tLanding } = useTranslation("landing");
  const route = CALCULATORS.find((item) => item.path === path) ?? CALCULATORS[0];

  useEffect(() => {
    document.title = t(route.titleKey);
  }, [i18n.language, route.titleKey, t]);

  return (
    <div className="mx-auto flex w-full max-w-screen-2xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex max-w-3xl flex-col gap-2">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-semibold tracking-tight">{t(route.titleKey)}</h1>
          <Badge variant={route.origin}>
            {route.origin === "human" ? tLanding("humanBadge") : tLanding("aiBadge")}
          </Badge>
        </div>
        <p className="text-muted-foreground">{t(route.descriptionKey)}</p>
      </div>
      {path === "/one-face" ? <SpecificCalculator /> : null}
      {path === "/one-die-high" ? <GreaterCalculator /> : null}
      {path === "/how-many" ? <ComplexCalculator /> : null}
      {path === "/this-face" ? <FaceCountCalculator /> : null}
      {path === "/total" ? <SumCalculator /> : null}
      {path === "/keep-or-drop" ? <KeepCalculator /> : null}
      {path === "/against" ? <AgainstCalculator /> : null}
      {path === "/until" ? <UntilCalculator /> : null}
    </div>
  );
}
