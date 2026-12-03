/**
 * Password engine — random passwords with a stated entropy budget.
 *
 * Generation takes an injected `RandomInt` so tests can drive it from a fixed
 * sequence; the default reads the platform CSPRNG (never `Math.random` when one
 * is available).
 */

const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const DIGITS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{};:,.?/";

/** Characters that are easy to confuse when read aloud or retyped. */
const AMBIGUOUS = new Set("Il1O0o|`'\"{}[]".split(""));

export interface PasswordOptions {
  length: number;
  lowercase: boolean;
  uppercase: boolean;
  digits: boolean;
  symbols: boolean;
  /** Drop look-alike characters such as O/0 and l/1/I. */
  avoidAmbiguous: boolean;
}

export const DEFAULT_PASSWORD_OPTIONS: PasswordOptions = {
  length: 16,
  lowercase: true,
  uppercase: true,
  digits: true,
  symbols: true,
  avoidAmbiguous: false,
};

/** The selected character sets, kept separate so each can be guaranteed once. */
function setsOf(options: PasswordOptions): string[] {
  const sets = [
    options.lowercase ? LOWERCASE : "",
    options.uppercase ? UPPERCASE : "",
    options.digits ? DIGITS : "",
    options.symbols ? SYMBOLS : "",
  ].filter((set) => set.length > 0);

  if (!options.avoidAmbiguous) return sets;
  return sets.map((set) => [...set].filter((char) => !AMBIGUOUS.has(char)).join(""));
}

/** Every character a password may be drawn from, for the entropy estimate. */
export function passwordAlphabet(options: PasswordOptions): string {
  return setsOf(options).join("");
}

/** A uniform integer in [0, maxExclusive). Injected in tests. */
export type RandomInt = (maxExclusive: number) => number;

function secureRandomInt(maxExclusive: number): number {
  if (maxExclusive <= 1) return 0;
  const source = typeof globalThis.crypto?.getRandomValues === "function" ? globalThis.crypto : null;
  if (!source) return Math.floor(Math.random() * maxExclusive);

  // Rejection sampling: `%` alone would favour the low end of the range.
  const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
  const buffer = new Uint32Array(1);
  let value = 0;
  do {
    source.getRandomValues(buffer);
    value = buffer[0];
  } while (value >= limit);
  return value % maxExclusive;
}

export function generatePassword(
  options: PasswordOptions,
  nextInt: RandomInt = secureRandomInt,
): string {
  const sets = setsOf(options);
  if (sets.length === 0) return "";

  const length = Math.max(sets.length, Math.min(128, Math.floor(options.length)));

  // One character from every selected set first, so "include numbers" is a
  // promise rather than a probability.
  const characters = sets.map((set) => set[nextInt(set.length)]);
  const pool = sets.join("");
  while (characters.length < length) characters.push(pool[nextInt(pool.length)]);

  // Shuffle, so the guaranteed characters are not always at the start.
  for (let i = characters.length - 1; i > 0; i--) {
    const j = nextInt(i + 1);
    [characters[i], characters[j]] = [characters[j], characters[i]];
  }

  return characters.join("");
}

/** Shannon entropy of a random password, in bits. */
export function passwordEntropyBits(length: number, poolSize: number): number {
  if (poolSize <= 1 || length <= 0) return 0;
  return length * Math.log2(poolSize);
}

export interface PasswordStrength {
  label: "Weak" | "Fair" | "Good" | "Strong";
  tone: "weak" | "fair" | "good" | "strong";
}

export function passwordStrength(bits: number): PasswordStrength {
  if (bits < 40) return { label: "Weak", tone: "weak" };
  if (bits < 60) return { label: "Fair", tone: "fair" };
  if (bits < 80) return { label: "Good", tone: "good" };
  return { label: "Strong", tone: "strong" };
}

export type CrackUnit =
  | "instant"
  | "seconds"
  | "minutes"
  | "hours"
  | "days"
  | "years"
  | "thousandYears"
  | "millionYears"
  | "universe";

/** A rounded duration, kept structured so each locale can phrase it. */
export interface CrackEstimate {
  /** Quantity of `unit`; 0 for the open-ended units. */
  value: number;
  unit: CrackUnit;
}

/**
 * How long an offline attacker grinding a billion guesses a second would need.
 * The half-way point is used because a search is expected to find the password
 * halfway through the space.
 */
export function crackEstimate(bits: number, guessesPerSecond = 1e9): CrackEstimate {
  const seconds = 2 ** Math.min(bits, 1024) / (2 * guessesPerSecond);
  if (seconds < 1) return { value: 0, unit: "instant" };
  if (seconds < 60) return { value: Math.round(seconds), unit: "seconds" };
  if (seconds < 3600) return { value: Math.round(seconds / 60), unit: "minutes" };
  if (seconds < 86400) return { value: Math.round(seconds / 3600), unit: "hours" };
  if (seconds < 31557600) return { value: Math.round(seconds / 86400), unit: "days" };

  const years = seconds / 31557600;
  if (years < 1000) return { value: Math.round(years), unit: "years" };
  if (years < 1e6) return { value: Math.round(years / 1000), unit: "thousandYears" };
  if (years < 1e9) return { value: Math.round(years / 1e6), unit: "millionYears" };
  return { value: 0, unit: "universe" };
}

/** The English phrasing of `crackEstimate`. */
export function crackTime(bits: number, guessesPerSecond = 1e9): string {
  const { value, unit } = crackEstimate(bits, guessesPerSecond);
  switch (unit) {
    case "instant":
      return "instantly";
    case "seconds":
      return `${value} seconds`;
    case "minutes":
      return `${value} minutes`;
    case "hours":
      return `${value} hours`;
    case "days":
      return `${value} days`;
    case "years":
      return `${value} years`;
    case "thousandYears":
      return `${value} thousand years`;
    case "millionYears":
      return `${value} million years`;
    default:
      return "longer than the universe has existed";
  }
}
