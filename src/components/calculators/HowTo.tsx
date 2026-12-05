import { ChevronDownIcon } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { buttonVariants } from "@/components/ui/button-variants";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

export function HowTo({ children }: { children: ReactNode }) {
  const { t } = useTranslation("dice");

  return (
    <Collapsible defaultOpen={false}>
      <CollapsibleTrigger className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "w-fit")}>
        <ChevronDownIcon className="in-data-open:rotate-180" />
        {t("formula")}
      </CollapsibleTrigger>
      <CollapsibleContent className="flex flex-col gap-3 pt-3 text-sm text-muted-foreground">
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}
