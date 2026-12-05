import { useEffect, type MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import {
  ArrowUpIcon,
  DicesIcon,
  HashIcon,
  HourglassIcon,
  LayersIcon,
  SigmaIcon,
  SwordsIcon,
  Dice1Icon,
  type LucideIcon,
} from "lucide-react";

import { useCalculatorPath } from "@/components/layout/calculator-path-context";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CALCULATORS, type CalculatorOrigin, type CalculatorPath } from "@/lib/calculatorRoutes";
import { isPlainClick } from "@/lib/isPlainClick";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const CALCULATOR_LOOK: Record<CalculatorPath, { accent: string; icon: LucideIcon }> = {
  "/one-face": { accent: "#c44732", icon: DicesIcon },
  "/one-die-high": { accent: "#c4a035", icon: ArrowUpIcon },
  "/how-many": { accent: "#3d6cb5", icon: HashIcon },
  "/this-face": { accent: "#5b3d86", icon: Dice1Icon },
  "/total": { accent: "#2f6f4e", icon: SigmaIcon },
  "/keep-or-drop": { accent: "#8f3d2c", icon: LayersIcon },
  "/against": { accent: "#7a2e2e", icon: SwordsIcon },
  "/until": { accent: "#3d6c8f", icon: HourglassIcon },
};

const fanLinkClass =
  "rounded-lg outline-none transition-transform hover:z-20 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

type OpenPath = (event: MouseEvent<HTMLAnchorElement>, href: string) => void;

function SampleCard({
  accent,
  name,
  meta,
  mark,
}: {
  accent: string;
  name: string;
  meta: string;
  mark: string;
}) {
  return (
    <article className="flex w-[clamp(5.75rem,22vw,10.5rem)] flex-col gap-2 rounded-xl border border-border bg-card p-3 shadow-xl sm:p-4">
      <span className="h-1.5 w-8 rounded-full" style={{ background: accent }} />
      <p className="font-heading text-sm font-semibold">{name}</p>
      <p className="text-xs text-muted-foreground">{meta}</p>
      <p className="font-heading text-2xl font-semibold tracking-tight">{mark}</p>
    </article>
  );
}

function CalculatorLink({
  path,
  title,
  body,
  accent,
  icon: Icon,
  origin,
  badge,
  onOpen,
}: {
  path: CalculatorPath;
  title: string;
  body: string;
  accent: string;
  icon: LucideIcon;
  origin: CalculatorOrigin;
  badge: string;
  onOpen: OpenPath;
}) {
  return (
    <a
      href={path}
      onClick={(event) => onOpen(event, path)}
      className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-5 outline-none transition-colors hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="flex items-center justify-between gap-3">
        <span className="h-1.5 w-10 rounded-full" style={{ background: accent }} />
        <Badge variant={origin}>{badge}</Badge>
      </span>
      <span className="flex items-center gap-2 font-heading text-lg font-semibold">
        <Icon aria-hidden className="size-4 shrink-0" />
        {title}
      </span>
      <span className="text-sm text-muted-foreground">{body}</span>
    </a>
  );
}

export function LandingPage() {
  const { t } = useTranslation("landing");
  const { t: tDice } = useTranslation("dice");
  const { navigate } = useCalculatorPath();

  useEffect(() => {
    document.title = SITE.name;
  }, []);

  function openPath(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    navigate(href);
  }

  const steps = [
    { title: t("stepPick"), body: t("stepPickBody") },
    { title: t("stepEnter"), body: t("stepEnterBody") },
    { title: t("stepRead"), body: t("stepReadBody") },
  ];

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-14 px-4 py-10 sm:px-6 sm:py-14">
      <section className="relative overflow-hidden rounded-3xl border border-border bg-muted/40 px-5 py-10 sm:px-10 sm:py-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-16 -right-10 size-64 rounded-full bg-[radial-gradient(circle,rgba(196,71,50,0.22),transparent_68%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-20 left-10 size-64 rounded-full bg-[radial-gradient(circle,rgba(61,108,181,0.18),transparent_70%)]"
        />
        <div className="relative grid items-center gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="flex min-w-0 max-w-xl flex-col gap-5">
            <p className="font-heading text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
              {t("kicker")}
            </p>
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              {t("title")}
            </h1>
            <p className="text-base text-muted-foreground">{t("lead")}</p>
            <div>
              <Button
                size="lg"
                className="h-10 px-4 text-sm"
                nativeButton={false}
                render={<a href="/one-face" onClick={(event) => openPath(event, "/one-face")} />}
              >
                {t("openFirst")}
              </Button>
            </div>
          </div>
          <div className="mx-auto min-w-0">
            <div className="flex items-end justify-center px-1">
              <a
                href="/one-face"
                onClick={(event) => openPath(event, "/one-face")}
                className={cn(fanLinkClass, "relative origin-bottom -rotate-6")}
              >
                <SampleCard
                  accent={CALCULATOR_LOOK["/one-face"].accent}
                  name={t("sampleOneFace")}
                  meta={t("sampleOneFaceMeta")}
                  mark={t("sampleOneFaceMark")}
                />
              </a>
              <a
                href="/one-die-high"
                onClick={(event) => openPath(event, "/one-die-high")}
                className={cn(fanLinkClass, "relative z-10 -mx-3 origin-bottom sm:-mx-4")}
              >
                <SampleCard
                  accent={CALCULATOR_LOOK["/one-die-high"].accent}
                  name={t("sampleHigh")}
                  meta={t("sampleHighMeta")}
                  mark={t("sampleHighMark")}
                />
              </a>
              <a
                href="/total"
                onClick={(event) => openPath(event, "/total")}
                className={cn(fanLinkClass, "relative origin-bottom rotate-6")}
              >
                <SampleCard
                  accent={CALCULATOR_LOOK["/total"].accent}
                  name={t("sampleTotal")}
                  meta={t("sampleTotalMeta")}
                  mark={t("sampleTotalMark")}
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-5">
        <h2 className="font-heading text-2xl font-semibold">{t("choose")}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {CALCULATORS.map((calculator) => {
            const look = CALCULATOR_LOOK[calculator.path];
            return (
              <CalculatorLink
                key={calculator.path}
                path={calculator.path}
                title={tDice(calculator.titleKey)}
                body={tDice(calculator.descriptionKey)}
                accent={look.accent}
                icon={look.icon}
                origin={calculator.origin}
                badge={calculator.origin === "human" ? t("humanBadge") : t("aiBadge")}
                onOpen={openPath}
              />
            );
          })}
        </div>
      </section>

      <section>
        <ol className="grid gap-8 border-t border-border pt-8 sm:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-2">
              <span className="font-heading text-sm font-semibold text-muted-foreground">
                0{index + 1}
              </span>
              <h2 className="font-heading text-xl font-semibold">{step.title}</h2>
              <p className="text-sm text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
