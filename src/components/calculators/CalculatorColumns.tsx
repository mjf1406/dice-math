import type { ReactNode } from "react";

export function CalculatorColumns({
  controls,
  result,
}: {
  controls: ReactNode;
  result: ReactNode;
}) {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-10">
      <div className="flex min-w-0 flex-col gap-6">{controls}</div>
      <div className="flex min-w-0 flex-col gap-4">{result}</div>
    </div>
  );
}
