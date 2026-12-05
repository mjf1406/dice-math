import { MoonIcon, SunIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useTheme } from "@/components/theme/theme-context";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { t } = useTranslation("common");
  const { theme, setTheme } = useTheme();

  const isDark =
    theme === "dark" ||
    (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={t("toggleTheme")}
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </Button>
  );
}
