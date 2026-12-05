import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { BotIcon, UserIcon, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex h-5 shrink-0 items-center gap-1 rounded-full px-2 font-heading text-[0.6875rem] font-semibold tracking-wide [&_svg]:size-3",
  {
    variants: {
      variant: {
        human:
          "bg-[color-mix(in_oklch,#c44732_14%,transparent)] text-[#9a3a2a] dark:bg-[color-mix(in_oklch,#c44732_28%,transparent)] dark:text-[#f0b0a4]",
        ai: "bg-[color-mix(in_oklch,#3d6cb5_14%,transparent)] text-[#2c5288] dark:bg-[color-mix(in_oklch,#3d6cb5_28%,transparent)] dark:text-[#c5d6f2]",
      },
    },
  },
);

const BADGE_ICONS: Record<"human" | "ai", LucideIcon> = {
  human: UserIcon,
  ai: BotIcon,
};

function Badge({
  className,
  variant,
  children,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  const Icon = variant ? BADGE_ICONS[variant] : null;

  return (
    <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props}>
      {Icon ? <Icon aria-hidden /> : null}
      {children}
    </span>
  );
}

export { Badge, badgeVariants };
