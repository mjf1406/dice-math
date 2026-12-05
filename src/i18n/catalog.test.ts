import { describe, expect, test } from "vite-plus/test";

import { COMPLEX_FORMULA, faceCountFormula } from "@/components/calculators/formulas";
import { LANGUAGE_OPTIONS, type AppLanguage } from "@/lib/languages";

import de from "./resources/de";
import en from "./resources/en";
import es from "./resources/es";
import fr from "./resources/fr";
import it from "./resources/it";
import ja from "./resources/ja";
import ko from "./resources/ko";
import nl from "./resources/nl";
import pt from "./resources/pt";
import ru from "./resources/ru";
import th from "./resources/th";
import uk from "./resources/uk";
import zhs from "./resources/zhs";
import zht from "./resources/zht";
import type { TranslationCatalog } from "./resources/en";

type LocaleResources = {
  [Namespace in keyof TranslationCatalog]?: {
    [Key in keyof TranslationCatalog[Namespace]]?: unknown;
  };
};

const LOCALE_RESOURCES: Record<Exclude<AppLanguage, "engb">, LocaleResources> = {
  en,
  ja,
  ko,
  th,
  zhs,
  zht,
  es,
  fr,
  it,
  de,
  nl,
  pt,
  ru,
  uk,
};

const REQUIRED_KEYS = (
  Object.entries(en) as Array<[keyof TranslationCatalog, Record<string, string>]>
).flatMap(([namespace, keys]) => Object.keys(keys).map((key) => [namespace, key] as const));

function assertNonEmptyString(value: unknown, label: string): void {
  expect(typeof value, label).toBe("string");
  expect((value as string).trim().length, label).toBeGreaterThan(0);
}

describe("dice locale catalogs", () => {
  test("every LANGUAGE_OPTIONS locale (except engb) has the required keys", () => {
    for (const { value } of LANGUAGE_OPTIONS) {
      if (value === "engb") {
        continue;
      }
      const resources = LOCALE_RESOURCES[value];
      expect(resources, `missing resource module for locale "${value}"`).toBeDefined();
      for (const [namespace, key] of REQUIRED_KEYS) {
        const ns = resources[namespace];
        assertNonEmptyString(ns?.[key as keyof typeof ns], `${value}.${namespace}.${key}`);
      }
    }
  });

  test("the complicated formula keeps the factorial in one fraction", () => {
    expect(COMPLEX_FORMULA.latex).toContain(String.raw`\frac{n!}{k!\,(n - k)!}`);
    expect(COMPLEX_FORMULA.latex).not.toContain("n! / k!");
    expect(COMPLEX_FORMULA.wolfram).toBe(
      "P(d, n, o, k) = ((d - o + 1)/d)^k * ((o - 1)/d)^(n - k) * n!/(k!*(n - k)!)",
    );
    expect(COMPLEX_FORMULA.wolfram).not.toContain("\\");
    expect(en.dice.complexExample).toContain("n! / (k! · (n − k)!)");
  });

  test("the face-count formula fills in 4d20 and 6d20", () => {
    const four = faceCountFormula(20, 4, 3, "exactly");
    expect(four.latex).toContain(String.raw`\binom{4}{3}`);
    expect(four.latex).toContain(String.raw`\left(\frac{1}{20}\right)^{3}`);
    expect(four.latex).toContain(String.raw`\left(\frac{19}{20}\right)^{1}`);
    expect(four.wolfram).toBe("Binomial[4, 3] * (1/20)^3 * (19/20)^1");

    const six = faceCountFormula(20, 6, 3, "exactly");
    expect(six.latex).toContain(String.raw`\binom{6}{3}`);
    expect(six.latex).toContain(String.raw`\left(\frac{19}{20}\right)^{3}`);

    expect(faceCountFormula(20, 4, 4, "exactly").latex).not.toContain("19");
    expect(faceCountFormula(20, 4, 0, "exactly").latex).not.toContain(String.raw`\frac{1}{20}`);
    expect(faceCountFormula(20, 4, 3, "atLeast").latex).toContain(String.raw`\sum_{i=3}^{4}`);
  });
});
