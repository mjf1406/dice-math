import { AppSidebar } from "@/components/layout/AppSidebar";
import { CalculatorPathProvider } from "@/components/layout/CalculatorPath";
import { useCalculatorPath } from "@/components/layout/calculator-path-context";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { DicePage } from "@/components/DicePage";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { HOME_PATH } from "@/lib/calculatorRoutes";

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <CalculatorPathProvider>
          <AppFrame />
        </CalculatorPathProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

function AppFrame() {
  const { path } = useCalculatorPath();

  if (path === HOME_PATH) {
    return (
      <div className="flex min-h-svh w-full flex-col bg-background">
        <DicePage />
        <SiteFooter />
      </div>
    );
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b bg-background px-4">
          <SidebarTrigger />
        </header>
        <DicePage />
        <SiteFooter />
      </SidebarInset>
    </SidebarProvider>
  );
}
