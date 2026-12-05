import { z } from "zod";

import {
  dropBounds,
  MAX_DROP_DICE,
  MAX_DROP_SIDES,
  MAX_SUM_DICE,
  MAX_SUM_SIDES,
  totalBounds,
} from "@/lib/probability";

export { MAX_DROP_DICE, MAX_DROP_SIDES, MAX_SUM_DICE, MAX_SUM_SIDES };

export const MIN_DICE = 1;
export const MAX_DICE = 200;
export const MIN_SIDES = 2;
export const MAX_SIDES = 1000;
export const MIN_MODIFIER = -1000;
export const MAX_MODIFIER = 1000;

export type DiceFormMessages = {
  invalidInteger: string;
  rollsRange: string;
  sidesRange: string;
  targetRange: string;
  successesRange: string;
};

function wholeNumber(invalid: string, min: number, max: number, range: string) {
  return z
    .number(invalid)
    .refine((value) => Number.isInteger(value), invalid)
    .refine((value) => value >= min && value <= max, range);
}

export function createSpecificSchema(messages: DiceFormMessages) {
  return z.object({
    n: wholeNumber(messages.invalidInteger, MIN_DICE, MAX_DICE, messages.rollsRange),
    d: wholeNumber(messages.invalidInteger, MIN_SIDES, MAX_SIDES, messages.sidesRange),
  });
}

export function createGreaterSchema(messages: DiceFormMessages) {
  return createSpecificSchema(messages)
    .extend({
      o: wholeNumber(messages.invalidInteger, 1, MAX_SIDES, messages.targetRange),
    })
    .superRefine((value, context) => {
      if (value.o > value.d) {
        context.addIssue({
          code: "custom",
          path: ["o"],
          message: messages.targetRange,
        });
      }
    });
}

export function createComplexSchema(messages: DiceFormMessages) {
  return createGreaterSchema(messages)
    .extend({
      k: wholeNumber(messages.invalidInteger, 0, MAX_DICE, messages.successesRange),
      mode: z.enum(["atLeast", "exactly"]),
    })
    .superRefine((value, context) => {
      if (value.k > value.n) {
        context.addIssue({
          code: "custom",
          path: ["k"],
          message: messages.successesRange,
        });
      }
    });
}

export function createFaceCountSchema(messages: DiceFormMessages) {
  return z
    .object({
      n: wholeNumber(messages.invalidInteger, MIN_DICE, MAX_DICE, messages.rollsRange),
      d: wholeNumber(messages.invalidInteger, MIN_SIDES, MAX_SIDES, messages.sidesRange),
      face: wholeNumber(messages.invalidInteger, 1, MAX_SIDES, messages.targetRange),
      k: wholeNumber(messages.invalidInteger, 0, MAX_DICE, messages.successesRange),
      mode: z.enum(["atLeast", "exactly"]),
    })
    .superRefine((value, context) => {
      if (value.face > value.d) {
        context.addIssue({
          code: "custom",
          path: ["face"],
          message: messages.targetRange,
        });
      }
      if (value.k > value.n) {
        context.addIssue({
          code: "custom",
          path: ["k"],
          message: messages.successesRange,
        });
      }
    });
}

export type SumFormMessages = DiceFormMessages & {
  sumRollsRange: string;
  sumSidesRange: string;
  modifierRange: string;
  totalRange: string;
};

export type KeepFormMessages = DiceFormMessages & {
  dropRange: string;
  dropRollsRange: string;
  dropSidesRange: string;
  totalRange: string;
};

export type AgainstFormMessages = {
  invalidInteger: string;
  sumRollsRange: string;
  sumSidesRange: string;
  modifierRange: string;
};

const sumMode = z.enum(["atLeast", "exactly"]);
const explodeMode = z.enum(["once", "again"]);
const keepMode = z.enum(["highest", "lowest", "drop"]);

export function createSumSchema(messages: SumFormMessages) {
  return z
    .object({
      n: wholeNumber(messages.invalidInteger, MIN_DICE, MAX_SUM_DICE, messages.sumRollsRange),
      d: wholeNumber(messages.invalidInteger, MIN_SIDES, MAX_SUM_SIDES, messages.sumSidesRange),
      modifier: wholeNumber(
        messages.invalidInteger,
        MIN_MODIFIER,
        MAX_MODIFIER,
        messages.modifierRange,
      ),
      target: z
        .number(messages.invalidInteger)
        .refine((value) => Number.isInteger(value), messages.invalidInteger),
      mode: sumMode,
      explode: explodeMode,
    })
    .superRefine((value, context) => {
      const bounds = totalBounds(value.n, value.d, value.modifier, value.explode);
      if (value.target < bounds.min || value.target > bounds.max) {
        context.addIssue({
          code: "custom",
          path: ["target"],
          message: messages.totalRange,
        });
      }
    });
}

export function createKeepSchema(messages: KeepFormMessages) {
  return z
    .object({
      n: wholeNumber(messages.invalidInteger, MIN_DICE, MAX_DICE, messages.rollsRange),
      d: wholeNumber(messages.invalidInteger, MIN_SIDES, MAX_SIDES, messages.sidesRange),
      o: z
        .number(messages.invalidInteger)
        .refine((value) => Number.isInteger(value), messages.invalidInteger),
      drop: wholeNumber(messages.invalidInteger, 0, MAX_DICE, messages.dropRange),
      mode: keepMode,
    })
    .superRefine((value, context) => {
      if (value.mode === "drop") {
        if (value.n < 2 || value.n > MAX_DROP_DICE) {
          context.addIssue({ code: "custom", path: ["n"], message: messages.dropRollsRange });
        }
        if (value.d < MIN_SIDES || value.d > MAX_DROP_SIDES) {
          context.addIssue({ code: "custom", path: ["d"], message: messages.dropSidesRange });
        }
        if (value.drop < 1 || value.drop > value.n - 1) {
          context.addIssue({ code: "custom", path: ["drop"], message: messages.dropRange });
        }
        if (
          value.n >= 2 &&
          value.n <= MAX_DROP_DICE &&
          value.d >= MIN_SIDES &&
          value.d <= MAX_DROP_SIDES &&
          value.drop >= 1 &&
          value.drop <= value.n - 1
        ) {
          const bounds = dropBounds(value.n, value.d, value.drop);
          if (value.o < bounds.min || value.o > bounds.max) {
            context.addIssue({ code: "custom", path: ["o"], message: messages.totalRange });
          }
        }
        return;
      }

      if (value.o < 1 || value.o > value.d) {
        context.addIssue({ code: "custom", path: ["o"], message: messages.targetRange });
      }
    });
}

export function createAgainstSchema(messages: AgainstFormMessages) {
  return z.object({
    firstCount: wholeNumber(
      messages.invalidInteger,
      MIN_DICE,
      MAX_SUM_DICE,
      messages.sumRollsRange,
    ),
    firstSides: wholeNumber(
      messages.invalidInteger,
      MIN_SIDES,
      MAX_SUM_SIDES,
      messages.sumSidesRange,
    ),
    firstModifier: wholeNumber(
      messages.invalidInteger,
      MIN_MODIFIER,
      MAX_MODIFIER,
      messages.modifierRange,
    ),
    secondCount: wholeNumber(
      messages.invalidInteger,
      MIN_DICE,
      MAX_SUM_DICE,
      messages.sumRollsRange,
    ),
    secondSides: wholeNumber(
      messages.invalidInteger,
      MIN_SIDES,
      MAX_SUM_SIDES,
      messages.sumSidesRange,
    ),
    secondModifier: wholeNumber(
      messages.invalidInteger,
      MIN_MODIFIER,
      MAX_MODIFIER,
      messages.modifierRange,
    ),
  });
}

export function createUntilSchema(messages: DiceFormMessages) {
  return z.object({
    d: wholeNumber(messages.invalidInteger, MIN_SIDES, MAX_SIDES, messages.sidesRange),
  });
}

export function zodFieldErrors(error: z.ZodError): { fields: Record<string, string> } {
  const fields: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "");
    if (key && fields[key] === undefined) {
      fields[key] = issue.message;
    }
  }
  return { fields };
}
