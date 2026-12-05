import { useTranslation } from "react-i18next";

import { LanguageFlag } from "@/components/i18n/LanguageFlag";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppLanguage } from "@/i18n/language-context";
import { getLanguageOption, isAppLanguage, LANGUAGE_OPTIONS } from "@/lib/languages";
import { cn } from "@/lib/utils";

export function LanguageSelect({ triggerClassName }: { triggerClassName?: string } = {}) {
  const { t } = useTranslation("common");
  const { language, setLanguage, isSaving } = useAppLanguage();
  const selected = getLanguageOption(language);

  return (
    <Select
      value={language}
      disabled={isSaving}
      onValueChange={(next) => {
        if (next != null && isAppLanguage(next)) {
          setLanguage(next);
        }
      }}
    >
      <SelectTrigger aria-label={t("chooseLanguage")} className={cn("w-44", triggerClassName)}>
        <SelectValue>
          <span className="flex items-center gap-2">
            <LanguageFlag countryCode={selected.countryCode} />
            <span lang={selected.htmlLang}>{selected.label}</span>
          </span>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {LANGUAGE_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            <span className="flex items-center gap-2">
              <LanguageFlag countryCode={option.countryCode} />
              <span lang={option.htmlLang}>{option.label}</span>
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
