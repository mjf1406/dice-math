export const HOME_PATH = "/" as const;

export const CALCULATORS = [
  { path: "/one-face", titleKey: "specificTitle", descriptionKey: "specificWhen", origin: "human" },
  {
    path: "/one-die-high",
    titleKey: "greaterTitle",
    descriptionKey: "greaterWhen",
    origin: "human",
  },
  { path: "/how-many", titleKey: "complexTitle", descriptionKey: "complexWhen", origin: "human" },
  { path: "/this-face", titleKey: "faceCountTitle", descriptionKey: "faceCountWhen", origin: "human" },
  { path: "/total", titleKey: "sumTitle", descriptionKey: "sumWhen", origin: "ai" },
  { path: "/keep-or-drop", titleKey: "keepTitle", descriptionKey: "keepWhen", origin: "ai" },
  { path: "/against", titleKey: "againstTitle", descriptionKey: "againstWhen", origin: "ai" },
  { path: "/until", titleKey: "untilTitle", descriptionKey: "untilWhen", origin: "ai" },
] as const;

export type CalculatorOrigin = (typeof CALCULATORS)[number]["origin"];

export type CalculatorPath = (typeof CALCULATORS)[number]["path"];
export type AppPath = CalculatorPath | typeof HOME_PATH;

export function normalizeCalculatorPath(path: string): AppPath {
  const trimmed = path.length > 1 ? path.replace(/\/+$/, "") : path;
  if (trimmed === HOME_PATH) return HOME_PATH;
  const match = CALCULATORS.find((item) => item.path === trimmed);
  return match?.path ?? HOME_PATH;
}
