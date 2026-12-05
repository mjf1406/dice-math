import { useEffect, useState, type ReactNode } from "react";

import { CalculatorPathContext } from "@/components/layout/calculator-path-context";
import { normalizeCalculatorPath, type AppPath } from "@/lib/calculatorRoutes";

function readPath(): AppPath {
  return normalizeCalculatorPath(window.location.pathname);
}

export function CalculatorPathProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState<AppPath>(readPath);

  useEffect(() => {
    const sync = () => {
      const next = readPath();
      if (window.location.pathname !== next) {
        window.history.replaceState(null, "", next);
      }
      setPath(next);
    };
    window.addEventListener("popstate", sync);
    sync();
    return () => window.removeEventListener("popstate", sync);
  }, []);

  function navigate(href: string) {
    const next = normalizeCalculatorPath(href);
    if (window.location.pathname !== next) {
      window.history.pushState(null, "", next);
    }
    setPath(next);
  }

  return (
    <CalculatorPathContext.Provider value={{ path, navigate }}>
      {children}
    </CalculatorPathContext.Provider>
  );
}
