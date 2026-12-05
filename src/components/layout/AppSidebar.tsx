import { useEffect, type MouseEvent } from "react";
import { useTranslation } from "react-i18next";

import { Logo } from "@/components/brand/Logo";
import { LanguageSelect } from "@/components/i18n/LanguageSelect";
import { useCalculatorPath } from "@/components/layout/calculator-path-context";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { useSidebar } from "@/components/ui/sidebar-context";
import { CALCULATORS } from "@/lib/calculatorRoutes";
import { isPlainClick } from "@/lib/isPlainClick";
import { SITE } from "@/lib/site";

const linkClassName = "h-auto whitespace-normal";

export function AppSidebar() {
  const { t } = useTranslation("dice");
  const { t: tNav } = useTranslation("nav");
  const { t: tCommon } = useTranslation("common");
  const { path, navigate } = useCalculatorPath();
  const { setOpenMobile } = useSidebar();

  useEffect(() => {
    setOpenMobile(false);
  }, [path, setOpenMobile]);

  function openCalculator(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    event.stopPropagation();
    navigate(href);
    setOpenMobile(false);
  }

  return (
    <Sidebar collapsible="offcanvas">
      <SidebarHeader>
        <a
          href="/"
          className="flex rounded-md px-2 py-1 outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
          onClick={(event) => openCalculator(event, "/")}
        >
          <Logo />
        </a>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{tNav("calculators")}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {CALCULATORS.map((calculator) => (
                <SidebarMenuItem key={calculator.path}>
                  <SidebarMenuButton
                    isActive={path === calculator.path}
                    className={linkClassName}
                    render={
                      <a
                        href={calculator.path}
                        onClick={(event) => openCalculator(event, calculator.path)}
                      />
                    }
                  >
                    <span>{t(calculator.titleKey)}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className={linkClassName}
              render={<a href={SITE.githubUrl} target="_blank" rel="noopener noreferrer" />}
            >
              <span>{tCommon("github")}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="flex items-center gap-2 px-2">
          <ThemeToggle />
          <LanguageSelect triggerClassName="w-full min-w-0" />
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
