import { useTranslation } from "react-i18next";

import { Logo } from "@/components/brand/Logo";
import { LanguageSelect } from "@/components/i18n/LanguageSelect";
import { useCalculatorPath } from "@/components/layout/calculator-path-context";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { HOME_PATH } from "@/lib/calculatorRoutes";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  const { t } = useTranslation("common");
  const { path } = useCalculatorPath();
  const year = new Date().getFullYear();
  const atHome = path === HOME_PATH;

  return (
    <footer className="mx-auto flex w-full flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
      <a href="/" className="inline-flex rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <Logo />
      </a>
      <a
        href={SITE.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        {t("github")}
      </a>
      <div className="flex flex-col items-start gap-3 sm:items-end">
        <p className="text-sm text-muted-foreground">{t("copyright", { year })}</p>
        <div className="flex items-center gap-2">
          {atHome ? <ThemeToggle /> : null}
          <LanguageSelect triggerClassName="w-auto min-w-40" />
        </div>
      </div>
    </footer>
  );
}
