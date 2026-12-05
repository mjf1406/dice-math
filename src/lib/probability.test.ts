import { describe, expect, test } from "vite-plus/test";

import {
  binomialTerm,
  calcFaceCount,
  calcProbComplex,
  calculateMoreComplexProbability,
  faceCountSeries,
  formatFaceCountFraction,
  formatFaceCountOdds,
  formatFaceCountPercent,
  formatFraction,
  formatOdds,
  formatPercent,
  keepOrDrop,
  oneRollAgainstAnother,
  rollsUntilFace,
  singleSpecificOutcomeOrGreaterProbCalc,
  singleSpecificOutcomeProbCalc,
  targetFaces,
  totalOfDice,
} from "./probability";

describe("dice probability examples", () => {
  test("at least one 20 on 2d20 is 9.75%", () => {
    const probability = singleSpecificOutcomeProbCalc(20, 2);
    expect(probability).toBeCloseTo(0.0975, 10);
    expect(formatPercent(probability, "en-US")).toBe("9.75%");
    expect(formatFraction(probability)).toBe("39/400");
    expect(formatOdds(probability)).toBe("39:361");
  });

  test("15 or higher on 2d20 is 51%", () => {
    const probability = singleSpecificOutcomeOrGreaterProbCalc(20, 2, 15);
    expect(probability).toBeCloseTo(0.51, 10);
    expect(formatPercent(probability, "en-US")).toBe("51%");
    expect(formatFraction(probability)).toBe("51/100");
    expect(formatOdds(probability)).toBe("51:49");
  });

  test("at least two dice showing 15+ on 6d20 is 57.98%", () => {
    const probability = calcProbComplex(15, 2, 6, 20, "atLeast");
    expect(probability).toBeCloseTo(0.579825, 6);
    expect(formatPercent(probability, "en-US")).toBe("57.98%");
    expect(formatFraction(probability)).toBe("2899/5000");
    expect(formatOdds(probability)).toBe("2899:2101");
  });

  test("exactly two dice showing 15+ on 6d20 is the single binomial term", () => {
    expect(calcProbComplex(15, 2, 6, 20, "exactly")).toBeCloseTo(0.324135, 6);
  });

  test("at least one success matches the second formula", () => {
    expect(calcProbComplex(15, 1, 2, 20, "atLeast")).toBeCloseTo(
      singleSpecificOutcomeOrGreaterProbCalc(20, 2, 15),
      10,
    );
  });

  test("exactly 3 ones on 4d20 is 0.0475%", () => {
    const probability = calcFaceCount(20, 4, 3, "exactly");
    expect(probability).toBeCloseTo(0.000475, 10);
    expect(probability).toBeCloseTo(binomialTerm(4, 3, 1 / 20), 10);
    expect(formatFaceCountPercent(20, 4, 3, "exactly", "en-US")).toBe("0.0475%");
    expect(formatFaceCountFraction(20, 4, 3, "exactly")).toBe("19/40000");
    expect(formatFaceCountOdds(20, 4, 3, "exactly")).toBe("19:39981");
    expect(faceCountSeries(20, 4).find((point) => point.k === 3)?.exactly).toBeCloseTo(
      probability,
      10,
    );
  });

  test("exactly 3 ones on 6d20 is C(6, 3) times (1/20)^3 times (19/20)^3", () => {
    const probability = calcFaceCount(20, 6, 3, "exactly");
    expect(probability).toBeCloseTo(6859 / 3_200_000, 10);
    expect(formatFaceCountFraction(20, 6, 3, "exactly")).toBe("6859/3200000");
    expect(formatFaceCountPercent(20, 6, 3, "exactly", "en-US")).toBe("0.214344%");
  });

  test("at least one chosen face on 2d20 matches the first formula", () => {
    const probability = calcFaceCount(20, 2, 1, "atLeast");
    expect(probability).toBeCloseTo(singleSpecificOutcomeProbCalc(20, 2), 10);
    expect(formatFaceCountPercent(20, 2, 1, "atLeast", "en-US")).toBe("9.75%");
    expect(formatFaceCountFraction(20, 2, 1, "atLeast")).toBe("39/400");
  });

  test("a long face-count fraction falls back to the rounded display", () => {
    const probability = calcFaceCount(20, 40, 3, "exactly");
    expect(formatFaceCountFraction(20, 40, 3, "exactly")).toBe(formatFraction(probability));
    expect(formatFaceCountOdds(20, 40, 3, "exactly")).toBe(formatOdds(probability));
  });

  test("calculateMoreComplexProbability returns the 6d20 example and its series", () => {
    const result = calculateMoreComplexProbability({
      O: 15,
      K: 2,
      N: 6,
      S: 20,
      mode: "atLeast",
    });
    expect(result.probability).toBeCloseTo(0.579825, 6);
    expect(result.series.find((point) => point.k === 2)?.atLeast).toBeCloseTo(0.579825, 6);
    expect(result.series.find((point) => point.k === 2)?.exactly).toBeCloseTo(0.324135, 6);
  });

  test("impossible and certain chances reduce to 0/1 and 1/1", () => {
    expect(formatFraction(0)).toBe("0/1");
    expect(formatOdds(0)).toBe("0:1");
    expect(formatFraction(1)).toBe("1/1");
    expect(formatOdds(1)).toBe("1:0");
  });

  test("a large die still plots the chosen target face", () => {
    expect(targetFaces(100, 15)).toContain(15);
  });

  test("2d6 totals exactly 7 one sixth of the time", () => {
    const result = totalOfDice({
      count: 2,
      sides: 6,
      modifier: 0,
      target: 7,
      mode: "exactly",
      explode: "once",
    });
    expect(result.probability).toBeCloseTo(6 / 36, 10);
    expect(result.average).toBe(7);
    expect(formatPercent(result.probability, "en-US")).toBe("16.67%");
  });

  test("a modifier shifts the total", () => {
    const result = totalOfDice({
      count: 2,
      sides: 6,
      modifier: 1,
      target: 8,
      mode: "exactly",
      explode: "once",
    });
    expect(result.probability).toBeCloseTo(6 / 36, 10);
  });

  test("3d6 totals exactly 10 in 27 of 216 ways", () => {
    const result = totalOfDice({
      count: 3,
      sides: 6,
      modifier: 0,
      target: 10,
      mode: "exactly",
      explode: "once",
    });
    expect(result.probability).toBeCloseTo(27 / 216, 10);
  });

  test("a 6-sided die that rolls again reaches 7 one sixth of the time", () => {
    const result = totalOfDice({
      count: 1,
      sides: 6,
      modifier: 0,
      target: 7,
      mode: "atLeast",
      explode: "again",
    });
    expect(result.probability).toBeCloseTo(1 / 6, 8);
    expect(result.average).toBeGreaterThan(4.1);
    expect(result.average).toBeLessThan(4.2);
  });

  test("two exploding dice that show 1 still use a large convolution", () => {
    const result = totalOfDice({
      count: 2,
      sides: 100,
      modifier: 0,
      target: 2,
      mode: "exactly",
      explode: "again",
    });
    expect(result.probability).toBeCloseTo(1 / 10_000, 8);
  });

  test("the higher of 2d20 is 15 or more 51% of the time", () => {
    const result = keepOrDrop({ count: 2, sides: 20, target: 15, mode: "highest", drop: 1 });
    expect(result.probability).toBeCloseTo(0.51, 10);
    expect(formatPercent(result.probability, "en-US")).toBe("51%");
  });

  test("the lower of 2d20 is 15 or more 9% of the time", () => {
    const result = keepOrDrop({ count: 2, sides: 20, target: 15, mode: "lowest", drop: 1 });
    expect(result.probability).toBeCloseTo(0.09, 10);
  });

  test("dropping the lowest of 2d6 matches keeping the highest", () => {
    const dropped = keepOrDrop({ count: 2, sides: 6, target: 4, mode: "drop", drop: 1 });
    const highest = keepOrDrop({ count: 2, sides: 6, target: 4, mode: "highest", drop: 1 });
    expect(dropped.probability).toBeCloseTo(0.75, 10);
    expect(dropped.probability).toBeCloseTo(highest.probability, 10);
  });

  test("dropping the lowest of 3d6 matches every outcome", () => {
    const dropped = keepOrDrop({ count: 3, sides: 6, target: 8, mode: "drop", drop: 1 });
    expect(dropped.probability).toBeCloseTo(bruteDropLowest(3, 6, 1, 8), 10);
  });

  test("one d6 against another d6 ties 1/6 of the time", () => {
    const result = oneRollAgainstAnother({
      firstCount: 1,
      firstSides: 6,
      firstModifier: 0,
      secondCount: 1,
      secondSides: 6,
      secondModifier: 0,
    });
    expect(result.higher).toBeCloseTo(15 / 36, 10);
    expect(result.tie).toBeCloseTo(6 / 36, 10);
    expect(result.lower).toBeCloseTo(15 / 36, 10);
    expect(formatPercent(result.higher, "en-US")).toBe("41.67%");
    expect(formatPercent(result.tie, "en-US")).toBe("16.67%");
  });

  test("a 20-sided die shows a chosen face after 14 rolls half the time", () => {
    const result = rollsUntilFace(20);
    expect(result.average).toBe(20);
    expect(result.half).toBe(14);
    expect(result.most).toBe(45);
  });
});

function bruteDropLowest(count: number, sides: number, drop: number, target: number): number {
  let met = 0;
  let total = 0;

  function walk(left: number, faces: number[]): void {
    if (left === 0) {
      const kept = [...faces].sort((leftFace, rightFace) => leftFace - rightFace).slice(drop);
      const sum = kept.reduce((totalSum, face) => totalSum + face, 0);
      total += 1;
      if (sum >= target) met += 1;
      return;
    }
    for (let face = 1; face <= sides; face += 1) walk(left - 1, [...faces, face]);
  }

  walk(count, []);
  return met / total;
}
