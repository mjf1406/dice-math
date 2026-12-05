import { DicesIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-foreground", className)}>
      <DicesIcon className="size-7 shrink-0" aria-hidden />
      <span className="font-heading text-lg font-semibold tracking-tight">Dice Math</span>
    </span>
  );
}
