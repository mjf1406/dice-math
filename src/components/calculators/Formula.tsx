import katex from "katex";
import { CheckIcon, CopyIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import "katex/dist/katex.min.css";

import type { DiceFormula } from "@/components/calculators/formulas";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Formula({ formula }: { formula: DiceFormula }) {
  const html = katex.renderToString(formula.latex, {
    throwOnError: true,
    displayMode: true,
  });

  return (
    <div className="flex items-center gap-2">
      <div
        className="min-w-0 flex-1 overflow-x-auto text-foreground [&_.katex-display]:my-0"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <FormulaCopyMenu formula={formula} />
    </div>
  );
}

function FormulaCopyMenu({ formula }: { formula: DiceFormula }) {
  const { t } = useTranslation("dice");
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current != null) window.clearTimeout(timer.current);
    };
  }, []);

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      setCopied(false);
      return;
    }
    setCopied(true);
    if (timer.current != null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="secondary"
            size="icon-sm"
            className="shrink-0"
            aria-label={copied ? t("copied") : t("copyFormula")}
          />
        }
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={() => void copy(formula.latex)}>
            {t("copyLatex")}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => void copy(formula.wolfram)}>
            {t("copyWolfram")}
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
