import { describe, expect, it } from "vitest";
import {
  DEFAULT_PASSWORD_OPTIONS,
  crackTime,
  generatePassword,
  passwordAlphabet,
  passwordEntropyBits,
  passwordStrength,
  type PasswordOptions,
} from "@/engines/password";

/** Deterministic stand-in for the CSPRNG: cycles through the given values. */
function sequence(values: number[]) {
  let index = 0;
  return (maxExclusive: number) => values[index++ % values.length] % maxExclusive;
}

const ALL_ON: PasswordOptions = { ...DEFAULT_PASSWORD_OPTIONS, avoidAmbiguous: false };

describe("passwordAlphabet", () => {
  it("joins only the selected sets", () => {
    const alphabet = passwordAlphabet({
      ...ALL_ON,
      uppercase: false,
      symbols: false,
    });
    expect(alphabet).toMatch(/^[a-z0-9]+$/);
    expect(alphabet).toHaveLength(26 + 10);
  });

  it("drops look-alike characters on request", () => {
    const alphabet = passwordAlphabet({ ...ALL_ON, avoidAmbiguous: true });
    expect(alphabet).not.toMatch(/[Il1O0o|`'"{}[\]]/);
  });
});

describe("generatePassword", () => {
  it("returns a password of the requested length", () => {
    const password = generatePassword({ ...ALL_ON, length: 24 }, sequence([3, 7, 11, 13]));
    expect(password).toHaveLength(24);
  });

  it("draws at least one character from every selected set", () => {
    const password = generatePassword(ALL_ON, sequence([1, 2, 3, 4, 5, 6, 7]));
    expect(password).toMatch(/[a-z]/);
    expect(password).toMatch(/[A-Z]/);
    expect(password).toMatch(/[0-9]/);
    expect(password).toMatch(/[^A-Za-z0-9]/);
  });

  it("keeps only the requested sets", () => {
    const password = generatePassword(
      { ...ALL_ON, uppercase: false, symbols: false, length: 20 },
      sequence([1, 2, 3]),
    );
    expect(password).toMatch(/^[a-z0-9]{20}$/);
  });

  it("honours the look-alike filter", () => {
    const password = generatePassword(
      { ...ALL_ON, avoidAmbiguous: true, length: 40 },
      sequence([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]),
    );
    expect(password).not.toMatch(/[Il1O0o|`'"{}[\]]/);
  });

  it("never returns a length shorter than the selected sets", () => {
    const password = generatePassword({ ...ALL_ON, length: 2 }, sequence([0, 1, 2, 3, 4]));
    expect(password).toHaveLength(4);
  });

  it("returns an empty string when no set is selected", () => {
    const password = generatePassword(
      { length: 16, lowercase: false, uppercase: false, digits: false, symbols: false, avoidAmbiguous: false },
      sequence([0]),
    );
    expect(password).toBe("");
  });

  it("produces different passwords as the random stream advances", () => {
    const first = generatePassword({ ...ALL_ON, length: 16 });
    const second = generatePassword({ ...ALL_ON, length: 16 });
    expect(first).not.toBe(second);
  });
});

describe("passwordEntropyBits", () => {
  it("is length times log2 of the pool", () => {
    expect(passwordEntropyBits(16, 94)).toBeCloseTo(16 * Math.log2(94), 5);
    expect(passwordEntropyBits(0, 94)).toBe(0);
    expect(passwordEntropyBits(16, 1)).toBe(0);
  });
});

describe("passwordStrength", () => {
  it("bands the entropy into four labels", () => {
    expect(passwordStrength(20).label).toBe("Weak");
    expect(passwordStrength(50).label).toBe("Fair");
    expect(passwordStrength(70).label).toBe("Good");
    expect(passwordStrength(120).label).toBe("Strong");
  });
});

describe("crackTime", () => {
  it("reports instantly for a tiny space", () => {
    expect(crackTime(10)).toBe("instantly");
  });

  it("scales through minutes, days and years", () => {
    expect(crackTime(40)).toContain("minute");
    expect(crackTime(60)).toContain("year");
  });

  it("caps the long tail instead of printing an exponent", () => {
    expect(crackTime(200)).toBe("longer than the universe has existed");
  });
});
