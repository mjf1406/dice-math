import type { ComplexMode } from "@/lib/probability";

export type DiceFormula = {
  latex: string;
  wolfram: string;
};

export const SPECIFIC_FORMULA: DiceFormula = {
  latex: String.raw`P(d, n) = 1 - \left(\frac{d - 1}{d}\right)^{n}`,
  wolfram: "P(d, n) = 1 - ((d - 1)/d)^n",
};

export const GREATER_FORMULA: DiceFormula = {
  latex: String.raw`P(d, n, o) = 1 - \left(\frac{d - (d - o + 1)}{d}\right)^{n}`,
  wolfram: "P(d, n, o) = 1 - ((d - (d - o + 1))/d)^n",
};

export const SUM_FORMULA: DiceFormula = {
  latex: String.raw`P(d, n, m, t) = [x^{t - m}]\left(\frac{x(1 - x^{d})}{d(1 - x)}\right)^{n}`,
  wolfram: "P(d, n, m, t) = SeriesCoefficient[((x - x^(d + 1))/(d*(1 - x)))^n, {x, 0, t - m}]",
};

export const KEEP_FORMULA: DiceFormula = {
  latex: String.raw`P(d, n, o) = 1 - \left(\frac{o - 1}{d}\right)^{n}`,
  wolfram: "P(d, n, o) = 1 - ((o - 1)/d)^n",
};

export const AGAINST_FORMULA: DiceFormula = {
  latex: String.raw`P(A > B) = \sum_{a > b} P(A = a)\, P(B = b)`,
  wolfram: "P(A > B) = sum of P(A = a) * P(B = b) for every a greater than b",
};

export const COMPLEX_FORMULA: DiceFormula = {
  latex: String.raw`P(d, n, o, k) = \left(\frac{d - o + 1}{d}\right)^{k} \times \left(\frac{o - 1}{d}\right)^{n - k} \times \frac{n!}{k!\,(n - k)!}`,
  wolfram: "P(d, n, o, k) = ((d - o + 1)/d)^k * ((o - 1)/d)^(n - k) * n!/(k!*(n - k)!)",
};

export const FACE_COUNT_FORMULA: DiceFormula = {
  latex: String.raw`P(d, n, k) = \binom{n}{k} \times \left(\frac{1}{d}\right)^{k} \times \left(\frac{d - 1}{d}\right)^{n - k}`,
  wolfram: "P(d, n, k) = Binomial[n, k] * (1/d)^k * ((d - 1)/d)^(n - k)",
};

/** The binomial term with the current dice count, sides, and successes filled in. */
export function faceCountFormula(d: number, n: number, k: number, mode: ComplexMode): DiceFormula {
  if (mode === "atLeast") {
    return {
      latex: String.raw`\sum_{i=${k}}^{${n}} \binom{${n}}{i} \times \left(\frac{1}{${d}}\right)^{i} \times \left(\frac{${d - 1}}{${d}}\right)^{${n}-i}`,
      wolfram: `Sum[Binomial[${n}, i] * (1/${d})^i * (${d - 1}/${d})^(${n} - i), {i, ${k}, ${n}}]`,
    };
  }

  const latexParts = [`\\binom{${n}}{${k}}`];
  const wolframParts = [`Binomial[${n}, ${k}]`];
  if (k !== 0) {
    latexParts.push(`\\left(\\frac{1}{${d}}\\right)^{${k}}`);
    wolframParts.push(`(1/${d})^${k}`);
  }
  if (n - k !== 0) {
    latexParts.push(`\\left(\\frac{${d - 1}}{${d}}\\right)^{${n - k}}`);
    wolframParts.push(`(${d - 1}/${d})^${n - k}`);
  }
  return {
    latex: latexParts.join(" \\times "),
    wolfram: wolframParts.join(" * "),
  };
}
