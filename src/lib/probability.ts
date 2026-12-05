export type ComplexMode = "atLeast" | "exactly";

export type ComplexInput = {
  O: number;
  K: number;
  N: number;
  S: number;
  mode: ComplexMode;
};

export type SuccessPoint = {
  k: number;
  exactly: number;
  atLeast: number;
};

/** Chance a specific face shows at least once in n rolls of a d-sided die. */
export function singleSpecificOutcomeProbCalc(d: number, n: number): number {
  return 1 - ((d - 1) / d) ** n;
}

/** Chance at least one of n dice shows o or higher. */
export function singleSpecificOutcomeOrGreaterProbCalc(d: number, n: number, o: number): number {
  return 1 - ((d - (d - o + 1)) / d) ** n;
}

function logChoose(n: number, k: number): number {
  const terms = Math.min(k, n - k);
  let sum = 0;
  for (let i = 0; i < terms; i += 1) {
    sum += Math.log(n - i) - Math.log(i + 1);
  }
  return sum;
}

/** Chance of exactly k successes. One success has probability p. */
export function binomialTerm(n: number, k: number, p: number): number {
  if (k < 0 || k > n) return 0;
  if (p <= 0) return k === 0 ? 1 : 0;
  if (p >= 1) return k === n ? 1 : 0;
  const logProbability = logChoose(n, k) + k * Math.log(p) + (n - k) * Math.log(1 - p);
  return Math.exp(logProbability);
}

function clampProbability(value: number): number {
  if (value < 0) return 0;
  if (value > 1) return 1;
  return value;
}

/**
 * Chance of k outcomes of O or greater on N dice with S sides.
 * `exactly` is one binomial term. `atLeast` sums that term from K through N.
 * The binomial coefficient is n! / (k! · (n − k)!).
 */
export function calcProbComplex(
  O: number,
  K: number,
  N: number,
  S: number,
  mode: ComplexMode,
): number {
  const p = (S - O + 1) / S;
  if (mode === "exactly") return binomialTerm(N, K, p);

  let sum = 0;
  for (let successes = K; successes <= N; successes += 1) {
    sum += binomialTerm(N, successes, p);
  }
  return clampProbability(sum);
}

export function successSeries(O: number, N: number, S: number): SuccessPoint[] {
  const p = (S - O + 1) / S;
  const exactly = Array.from({ length: N + 1 }, (_, k) => binomialTerm(N, k, p));
  const series: SuccessPoint[] = Array.from({ length: N + 1 }, () => ({
    k: 0,
    exactly: 0,
    atLeast: 0,
  }));
  let tail = 0;
  for (let k = N; k >= 0; k -= 1) {
    tail += exactly[k] ?? 0;
    series[k] = { k, exactly: exactly[k] ?? 0, atLeast: clampProbability(tail) };
  }
  return series;
}

/** Click handler for the complicated calculator. */
export function calculateMoreComplexProbability(input: ComplexInput) {
  return {
    probability: calcProbComplex(input.O, input.K, input.N, input.S, input.mode),
    series: successSeries(input.O, input.N, input.S),
  };
}

/**
 * Chance that one chosen face shows on exactly k dice, or on at least k dice.
 * Every face has the same chance, so the face number is not an input. One die
 * shows the face with probability 1/d.
 */
export function calcFaceCount(d: number, n: number, k: number, mode: ComplexMode): number {
  const p = 1 / d;
  if (mode === "exactly") return binomialTerm(n, k, p);

  let sum = 0;
  for (let successes = k; successes <= n; successes += 1) {
    sum += binomialTerm(n, successes, p);
  }
  return clampProbability(sum);
}

/** One point per success count, from 0 through n, for a single face. */
export function faceCountSeries(d: number, n: number): SuccessPoint[] {
  const p = 1 / d;
  const exactly = Array.from({ length: n + 1 }, (_, k) => binomialTerm(n, k, p));
  const series: SuccessPoint[] = Array.from({ length: n + 1 }, () => ({
    k: 0,
    exactly: 0,
    atLeast: 0,
  }));
  let tail = 0;
  for (let k = n; k >= 0; k -= 1) {
    tail += exactly[k] ?? 0;
    series[k] = { k, exactly: exactly[k] ?? 0, atLeast: clampProbability(tail) };
  }
  return series;
}

const MAX_FACE_COUNT_DIGITS = 24;
const FACE_COUNT_SIGNIFICANT_DIGITS = 6;

function bigintGcd(a: bigint, b: bigint): bigint {
  let left = a < 0n ? -a : a;
  let right = b < 0n ? -b : b;
  while (right !== 0n) {
    const next = left % right;
    left = right;
    right = next;
  }
  return left;
}

function binomialBig(n: number, k: number): bigint {
  if (k < 0 || k > n) return 0n;
  const terms = Math.min(k, n - k);
  let result = 1n;
  for (let i = 0; i < terms; i += 1) {
    result = (result * BigInt(n - i)) / BigInt(i + 1);
  }
  return result;
}

function powBig(base: number, exp: number): bigint {
  if (exp <= 0) return 1n;
  let result = 1n;
  let value = BigInt(base);
  let remaining = exp;
  while (remaining > 0) {
    if (remaining % 2 === 1) result *= value;
    remaining = Math.floor(remaining / 2);
    if (remaining > 0) value *= value;
  }
  return result;
}

function pow10(exp: number): bigint {
  return 10n ** BigInt(exp);
}

function digitLength(value: bigint): number {
  if (value === 0n) return 1;
  return (value < 0n ? -value : value).toString().length;
}

/** Reduced numerator and denominator. Null when either part is longer than 24 digits. */
export function exactFaceCountFraction(
  d: number,
  n: number,
  k: number,
  mode: ComplexMode,
): { numerator: bigint; denominator: bigint } | null {
  if (!Number.isInteger(d) || !Number.isInteger(n) || !Number.isInteger(k)) return null;
  if (d < 2 || n < 0 || k < 0) return null;

  const denominator = powBig(d, n);
  let numerator = 0n;
  const last = mode === "exactly" ? k : n;
  for (let successes = k; successes <= last; successes += 1) {
    numerator += binomialBig(n, successes) * powBig(d - 1, n - successes);
  }
  const divisor = bigintGcd(numerator, denominator);
  const reducedNumerator = numerator / divisor;
  const reducedDenominator = denominator / divisor;
  if (
    digitLength(reducedNumerator) > MAX_FACE_COUNT_DIGITS ||
    digitLength(reducedDenominator) > MAX_FACE_COUNT_DIGITS
  ) {
    return null;
  }
  return { numerator: reducedNumerator, denominator: reducedDenominator };
}

function floorLog10Ratio(numerator: bigint, denominator: bigint): number {
  const magnitude = numerator.toString().length - denominator.toString().length;
  if (magnitude >= 0) {
    if (numerator < denominator * pow10(magnitude)) return magnitude - 1;
    return magnitude;
  }
  if (numerator * pow10(-magnitude) < denominator) return magnitude - 1;
  return magnitude;
}

function significantDigits(
  numerator: bigint,
  denominator: bigint,
  significant: number,
): { digits: string; exponent: number } {
  let exponent = floorLog10Ratio(numerator, denominator);
  const shift = exponent - significant + 1;
  let rounded: bigint;
  if (shift >= 0) {
    const divisor = denominator * pow10(shift);
    const quotient = numerator / divisor;
    const remainder = numerator % divisor;
    rounded = quotient + (remainder * 2n >= divisor ? 1n : 0n);
  } else {
    const scaled = numerator * pow10(-shift);
    const quotient = scaled / denominator;
    const remainder = scaled % denominator;
    rounded = quotient + (remainder * 2n >= denominator ? 1n : 0n);
  }
  let digits = rounded.toString();
  if (digits.length > significant) {
    exponent += 1;
    digits = `1${"0".repeat(significant - 1)}`;
  }
  return { digits, exponent };
}

function splitSignificant(
  digits: string,
  exponent: number,
): { integerDigits: string; fractionalDigits: string } {
  if (exponent >= 0) {
    const integerLength = exponent + 1;
    if (digits.length <= integerLength) {
      return { integerDigits: digits.padEnd(integerLength, "0"), fractionalDigits: "" };
    }
    return {
      integerDigits: digits.slice(0, integerLength),
      fractionalDigits: digits.slice(integerLength).replace(/0+$/, ""),
    };
  }
  const fractionalDigits = `${"0".repeat(-exponent - 1)}${digits}`.replace(/0+$/, "");
  return { integerDigits: "0", fractionalDigits };
}

function formatDecimalString(
  integerDigits: string,
  fractionalDigits: string,
  locale: string,
): string {
  const integer = new Intl.NumberFormat(locale, {
    useGrouping: true,
    maximumFractionDigits: 0,
  }).format(BigInt(integerDigits));
  if (!fractionalDigits) return integer;
  const separator =
    new Intl.NumberFormat(locale).formatToParts(1.1).find((part) => part.type === "decimal")
      ?.value ?? ".";
  return `${integer}${separator}${fractionalDigits}`;
}

function formatRatioPercent(numerator: bigint, denominator: bigint, locale: string): string {
  if (numerator <= 0n || denominator <= 0n) {
    return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(0)}%`;
  }
  if (numerator >= denominator) {
    return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(100)}%`;
  }
  const { digits, exponent } = significantDigits(
    numerator * 100n,
    denominator,
    FACE_COUNT_SIGNIFICANT_DIGITS,
  );
  const { integerDigits, fractionalDigits } = splitSignificant(digits, exponent);
  return `${formatDecimalString(integerDigits, fractionalDigits, locale)}%`;
}

function formatFloatPercent(probability: number, locale: string): string {
  if (!(probability > 0)) {
    return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(0)}%`;
  }
  if (probability >= 1) {
    return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(100)}%`;
  }
  const percent = Number((probability * 100).toPrecision(FACE_COUNT_SIGNIFICANT_DIGITS));
  const exponent = Math.floor(Math.log10(Math.abs(percent)));
  const places = Math.max(0, FACE_COUNT_SIGNIFICANT_DIGITS - exponent - 1);
  return `${new Intl.NumberFormat(locale, {
    maximumFractionDigits: places,
    minimumFractionDigits: 0,
  }).format(percent)}%`;
}

export function formatFaceCountPercent(
  d: number,
  n: number,
  k: number,
  mode: ComplexMode,
  locale: string,
): string {
  const exact = exactFaceCountFraction(d, n, k, mode);
  if (exact) return formatRatioPercent(exact.numerator, exact.denominator, locale);
  return formatFloatPercent(calcFaceCount(d, n, k, mode), locale);
}

export function formatFaceCountFraction(
  d: number,
  n: number,
  k: number,
  mode: ComplexMode,
): string {
  const exact = exactFaceCountFraction(d, n, k, mode);
  if (!exact) return formatFraction(calcFaceCount(d, n, k, mode));
  return `${exact.numerator.toString()}/${exact.denominator.toString()}`;
}

export function formatFaceCountOdds(
  d: number,
  n: number,
  k: number,
  mode: ComplexMode,
): string {
  const exact = exactFaceCountFraction(d, n, k, mode);
  if (!exact) return formatOdds(calcFaceCount(d, n, k, mode));
  return `${exact.numerator.toString()}:${(exact.denominator - exact.numerator).toString()}`;
}

export function specificOutcomeSeries(
  d: number,
  through: number,
): Array<{ x: number; probability: number }> {
  const last = Math.max(through, 20);
  return Array.from({ length: last }, (_, index) => {
    const n = index + 1;
    return { x: n, probability: singleSpecificOutcomeProbCalc(d, n) };
  });
}

/** Faces to plot. Above 40 sides, keep a readable sample that still includes o. */
export function targetFaces(d: number, o: number): number[] {
  if (d <= 40) {
    return Array.from({ length: d }, (_, index) => index + 1);
  }

  const faces = new Set<number>([1, o, d]);
  const samples = 40;
  for (let index = 0; index < samples; index += 1) {
    faces.add(1 + Math.round((index * (d - 1)) / (samples - 1)));
  }
  return [...faces].sort((left, right) => left - right);
}

export function greaterOutcomeSeries(d: number, n: number, o: number) {
  return targetFaces(d, o).map((face) => ({
    x: face,
    probability: singleSpecificOutcomeOrGreaterProbCalc(d, n, face),
  }));
}

function gcd(a: number, b: number): number {
  let left = Math.abs(a);
  let right = Math.abs(b);
  while (right !== 0) {
    const next = left % right;
    left = right;
    right = next;
  }
  return left;
}

/** Numerator and denominator of the same rounding used by formatPercent. */
function roundedParts(probability: number): { numerator: number; denominator: number } {
  const scaled = Math.round(probability * 10000);
  const clamped = Math.min(10000, Math.max(0, scaled));
  const divisor = gcd(clamped, 10000);
  return { numerator: clamped / divisor, denominator: 10000 / divisor };
}

export function formatPercent(probability: number, locale: string): string {
  const percent = Math.round(probability * 10000) / 100;
  return `${new Intl.NumberFormat(locale, {
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(percent)}%`;
}

export function formatFraction(probability: number): string {
  const { numerator, denominator } = roundedParts(probability);
  return `${numerator}/${denominator}`;
}

export function formatOdds(probability: number): string {
  const { numerator, denominator } = roundedParts(probability);
  return `${numerator}:${denominator - numerator}`;
}

export function formatDecimal(value: number, locale: string): string {
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(value);
}

export const MAX_EXPLOSIONS = 10;
export const MAX_SUM_DICE = 40;
export const MAX_SUM_SIDES = 100;
export const MAX_DROP_DICE = 12;
export const MAX_DROP_SIDES = 12;

export type ExplodeMode = "once" | "again";
export type KeepMode = "highest" | "lowest" | "drop";

export type MassPoint = { x: number; probability: number };

export function totalBounds(
  count: number,
  sides: number,
  modifier: number,
  explode: ExplodeMode,
): { min: number; max: number } {
  const rolls = explode === "again" ? MAX_EXPLOSIONS + 1 : 1;
  return { min: count + modifier, max: count * sides * rolls + modifier };
}

export function dropBounds(
  count: number,
  sides: number,
  drop: number,
): { min: number; max: number } {
  const kept = count - drop;
  return { min: kept, max: kept * sides };
}

function normalSum(count: number, sides: number): Float64Array {
  const max = count * sides;
  let dp = new Float64Array(max + 1);
  dp[0] = 1;
  for (let die = 0; die < count; die += 1) {
    const next = new Float64Array(max + 1);
    const limit = (die + 1) * sides;
    let window = 0;
    for (let sum = die + 1; sum <= limit; sum += 1) {
      window += dp[sum - 1] ?? 0;
      const dropIndex = sum - sides - 1;
      if (dropIndex >= 0) window -= dp[dropIndex] ?? 0;
      next[sum] = window / sides;
    }
    dp = next;
  }
  return dp;
}

function explodingDie(sides: number, extras: number): Float64Array {
  const max = sides * (extras + 1);
  let dist = new Float64Array(max + 1);
  for (let face = 1; face <= sides; face += 1) dist[face] = 1 / sides;

  for (let extra = 1; extra <= extras; extra += 1) {
    const next = new Float64Array(max + 1);
    for (let face = 1; face < sides; face += 1) next[face] += 1 / sides;
    for (let value = 0; value < dist.length; value += 1) {
      const chance = dist[value] ?? 0;
      if (chance === 0) continue;
      next[sides + value] += chance / sides;
    }
    dist = next;
  }
  return dist;
}

function explodingMean(sides: number, extras: number): number {
  let mean = (sides + 1) / 2;
  for (let extra = 0; extra < extras; extra += 1) {
    mean = (sides + 1) / 2 + mean / sides;
  }
  return mean;
}

function convolveDirect(left: Float64Array, right: Float64Array): Float64Array {
  const out = new Float64Array(left.length + right.length - 1);
  for (let i = 0; i < left.length; i += 1) {
    const chance = left[i] ?? 0;
    if (chance === 0) continue;
    for (let j = 0; j < right.length; j += 1) {
      const other = right[j] ?? 0;
      if (other === 0) continue;
      out[i + j] += chance * other;
    }
  }
  return out;
}

function nextPow2(value: number): number {
  let size = 1;
  while (size < value) size <<= 1;
  return size;
}

function fft(real: Float64Array, imag: Float64Array, invert: boolean): void {
  const size = real.length;
  for (let i = 1, j = 0; i < size; i += 1) {
    let bit = size >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      const realSwap = real[i] ?? 0;
      real[i] = real[j] ?? 0;
      real[j] = realSwap;
      const imagSwap = imag[i] ?? 0;
      imag[i] = imag[j] ?? 0;
      imag[j] = imagSwap;
    }
  }

  for (let length = 2; length <= size; length <<= 1) {
    const angle = ((2 * Math.PI) / length) * (invert ? -1 : 1);
    const stepReal = Math.cos(angle);
    const stepImag = Math.sin(angle);
    for (let start = 0; start < size; start += length) {
      let weightReal = 1;
      let weightImag = 0;
      const half = length >> 1;
      for (let offset = 0; offset < half; offset += 1) {
        const evenIndex = start + offset;
        const oddIndex = evenIndex + half;
        const oddReal = real[oddIndex] ?? 0;
        const oddImag = imag[oddIndex] ?? 0;
        const mixedReal = oddReal * weightReal - oddImag * weightImag;
        const mixedImag = oddReal * weightImag + oddImag * weightReal;
        const evenReal = real[evenIndex] ?? 0;
        const evenImag = imag[evenIndex] ?? 0;
        real[evenIndex] = evenReal + mixedReal;
        imag[evenIndex] = evenImag + mixedImag;
        real[oddIndex] = evenReal - mixedReal;
        imag[oddIndex] = evenImag - mixedImag;
        const nextReal = weightReal * stepReal - weightImag * stepImag;
        weightImag = weightReal * stepImag + weightImag * stepReal;
        weightReal = nextReal;
      }
    }
  }

  if (invert) {
    for (let index = 0; index < size; index += 1) {
      real[index] = (real[index] ?? 0) / size;
      imag[index] = (imag[index] ?? 0) / size;
    }
  }
}

function convolveFft(left: Float64Array, right: Float64Array): Float64Array {
  const size = nextPow2(left.length + right.length - 1);
  const real = new Float64Array(size);
  const imag = new Float64Array(size);
  const rightReal = new Float64Array(size);
  const rightImag = new Float64Array(size);
  real.set(left);
  rightReal.set(right);
  fft(real, imag, false);
  fft(rightReal, rightImag, false);
  for (let index = 0; index < size; index += 1) {
    const aReal = real[index] ?? 0;
    const aImag = imag[index] ?? 0;
    const bReal = rightReal[index] ?? 0;
    const bImag = rightImag[index] ?? 0;
    real[index] = aReal * bReal - aImag * bImag;
    imag[index] = aReal * bImag + aImag * bReal;
  }
  fft(real, imag, true);
  const length = left.length + right.length - 1;
  const out = new Float64Array(length);
  let mass = 0;
  for (let index = 0; index < length; index += 1) {
    const chance = real[index] ?? 0;
    const cleaned = chance < 1e-12 ? 0 : chance;
    out[index] = cleaned;
    mass += cleaned;
  }
  if (mass > 0) {
    for (let index = 0; index < length; index += 1) out[index] = (out[index] ?? 0) / mass;
  }
  return out;
}

function convolve(left: Float64Array, right: Float64Array): Float64Array {
  if (left.length * right.length <= 250_000) return convolveDirect(left, right);
  return convolveFft(left, right);
}

function repeatDistribution(die: Float64Array, count: number): Float64Array {
  let result: Float64Array<ArrayBufferLike> = new Float64Array([1]);
  let base: Float64Array<ArrayBufferLike> = die;
  let left = count;
  while (left > 0) {
    if (left & 1) result = convolve(result, base);
    left >>= 1;
    if (left > 0) base = convolve(base, base);
  }
  return result;
}

function diceSum(count: number, sides: number, explode: ExplodeMode): Float64Array {
  if (explode === "once") return normalSum(count, sides);
  return repeatDistribution(explodingDie(sides, MAX_EXPLOSIONS), count);
}

function massInRange(
  dist: Float64Array,
  modifier: number,
  target: number,
  mode: ComplexMode,
): number {
  let sum = 0;
  for (let index = 0; index < dist.length; index += 1) {
    const total = index + modifier;
    const matches = mode === "exactly" ? total === target : total >= target;
    if (matches) sum += dist[index] ?? 0;
  }
  return clampProbability(sum);
}

export function distributionSeries(
  dist: Float64Array,
  modifier: number,
  focus: number,
  maxPoints = 80,
): MassPoint[] {
  let low = 0;
  let high = dist.length - 1;
  while (low < high && (dist[low] ?? 0) === 0) low += 1;
  while (high > low && (dist[high] ?? 0) === 0) high -= 1;

  const indexes: number[] = [];
  const span = high - low + 1;
  if (span <= maxPoints) {
    for (let index = low; index <= high; index += 1) indexes.push(index);
  } else {
    const picked = new Set<number>();
    for (let step = 0; step < maxPoints; step += 1) {
      picked.add(low + Math.round((step * (high - low)) / (maxPoints - 1)));
    }
    const focusIndex = focus - modifier;
    if (focusIndex >= low && focusIndex <= high) picked.add(focusIndex);
    indexes.push(...[...picked].sort((left, right) => left - right));
  }

  return indexes.map((index) => ({
    x: index + modifier,
    probability: dist[index] ?? 0,
  }));
}

export function totalOfDice(input: {
  count: number;
  sides: number;
  modifier: number;
  target: number;
  mode: ComplexMode;
  explode: ExplodeMode;
}): { probability: number; average: number; series: MassPoint[] } {
  const dist = diceSum(input.count, input.sides, input.explode);
  const oneDie =
    input.explode === "again" ? explodingMean(input.sides, MAX_EXPLOSIONS) : (input.sides + 1) / 2;
  return {
    probability: massInRange(dist, input.modifier, input.target, input.mode),
    average: input.count * oneDie + input.modifier,
    series: distributionSeries(dist, input.modifier, input.target),
  };
}

function faceEquals(count: number, sides: number, face: number, highest: boolean): number {
  if (highest) {
    return (face / sides) ** count - ((face - 1) / sides) ** count;
  }
  const atMost = (sides - face + 1) / sides;
  const below = (sides - face) / sides;
  return atMost ** count - below ** count;
}

function meetsTarget(count: number, sides: number, target: number, highest: boolean): number {
  if (highest) return 1 - ((target - 1) / sides) ** count;
  return ((sides - target + 1) / sides) ** count;
}

function multinomial(counts: number[]): number {
  let ways = 1;
  let used = 0;
  for (const shown of counts) {
    for (let index = 1; index <= shown; index += 1) {
      used += 1;
      ways = (ways * used) / index;
    }
  }
  return ways;
}

function dropLowestDistribution(count: number, sides: number, drop: number): Float64Array {
  const dist = new Float64Array((count - drop) * sides + 1);
  const counts = new Array<number>(sides).fill(0);
  const outcomes = sides ** count;

  function walk(face: number, left: number): void {
    if (face === sides - 1) {
      counts[face] = left;
      const ways = multinomial(counts);
      let remaining = drop;
      let sum = 0;
      for (let value = 1; value <= sides; value += 1) {
        const shown = counts[value - 1] ?? 0;
        const dropped = Math.min(shown, remaining);
        remaining -= dropped;
        sum += (shown - dropped) * value;
      }
      dist[sum] += ways / outcomes;
      return;
    }
    for (let shown = 0; shown <= left; shown += 1) {
      counts[face] = shown;
      walk(face + 1, left - shown);
    }
  }

  walk(0, count);
  return dist;
}

export function keepOrDrop(input: {
  count: number;
  sides: number;
  target: number;
  mode: KeepMode;
  drop: number;
}): { probability: number; series: MassPoint[] } {
  if (input.mode === "drop") {
    const dist = dropLowestDistribution(input.count, input.sides, input.drop);
    return {
      probability: massInRange(dist, 0, input.target, "atLeast"),
      series: distributionSeries(dist, 0, input.target),
    };
  }

  const highest = input.mode === "highest";
  return {
    probability: meetsTarget(input.count, input.sides, input.target, highest),
    series: targetFaces(input.sides, input.target).map((face) => ({
      x: face,
      probability: faceEquals(input.count, input.sides, face, highest),
    })),
  };
}

export function oneRollAgainstAnother(input: {
  firstCount: number;
  firstSides: number;
  firstModifier: number;
  secondCount: number;
  secondSides: number;
  secondModifier: number;
}): { higher: number; tie: number; lower: number } {
  const first = normalSum(input.firstCount, input.firstSides);
  const second = normalSum(input.secondCount, input.secondSides);
  let higher = 0;
  let tie = 0;
  let lower = 0;
  for (let firstIndex = 0; firstIndex < first.length; firstIndex += 1) {
    const firstChance = first[firstIndex] ?? 0;
    if (firstChance === 0) continue;
    const firstTotal = firstIndex + input.firstModifier;
    for (let secondIndex = 0; secondIndex < second.length; secondIndex += 1) {
      const secondChance = second[secondIndex] ?? 0;
      if (secondChance === 0) continue;
      const chance = firstChance * secondChance;
      const secondTotal = secondIndex + input.secondModifier;
      if (firstTotal > secondTotal) higher += chance;
      else if (firstTotal === secondTotal) tie += chance;
      else lower += chance;
    }
  }
  return {
    higher: clampProbability(higher),
    tie: clampProbability(tie),
    lower: clampProbability(lower),
  };
}

export function rollsToReach(sides: number, chance: number): number {
  const miss = (sides - 1) / sides;
  let rolls = 0;
  let stillMissing = 1;
  while (1 - stillMissing < chance) {
    stillMissing *= miss;
    rolls += 1;
  }
  return rolls;
}

export function rollsUntilFace(sides: number): { average: number; half: number; most: number } {
  return {
    average: sides,
    half: rollsToReach(sides, 0.5),
    most: rollsToReach(sides, 0.9),
  };
}
