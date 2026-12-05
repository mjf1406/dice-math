import { createContext, useContext } from "react";

import type { AppPath } from "@/lib/calculatorRoutes";

export type CalculatorPathValue = {
  path: AppPath;
  navigate: (href: string) => void;
};

export const CalculatorPathContext = createContext<CalculatorPathValue | null>(null);

export function useCalculatorPath(): CalculatorPathValue {
  const value = useContext(CalculatorPathContext);
  if (!value) {
    throw new Error("useCalculatorPath must be used within a CalculatorPathProvider.");
  }
  return value;
}
