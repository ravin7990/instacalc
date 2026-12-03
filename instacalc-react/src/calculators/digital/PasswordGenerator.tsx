import { useEffect, useState } from "react";
import type { SeoRecord } from "@/data/seo";
import {
  DEFAULT_PASSWORD_OPTIONS,
  crackEstimate,
  generatePassword,
  passwordAlphabet,
  passwordEntropyBits,
  passwordStrength,
  type PasswordOptions,
} from "@/engines/password";
import { digitalCopy, numberFormat } from "@/i18n/digital-tools-copy";
import { TextToolShell } from "./TextToolShell";

/** Password Generator — a random password with a stated entropy budget. */

type SetKey = "lowercase" | "uppercase" | "digits" | "symbols";

const SETS: Array<{ key: SetKey; label: string }> = [
  { key: "lowercase", label: "a–z" },
  { key: "uppercase", label: "A–Z" },
  { key: "digits", label: "0–9" },
  { key: "symbols", label: "!@#$" },
];

export default function PasswordGenerator({ seo }: { seo: SeoRecord }) {
  const [options, setOptions] = useState<PasswordOptions>(DEFAULT_PASSWORD_OPTIONS);
  const [version, setVersion] = useState(0);
  const [password, setPassword] = useState("");

  const copy = digitalCopy(seo.locale);
  const c = copy.password;
  const chrome = copy.common;
  const nf = numberFormat(seo.locale);

  // Generated after mount rather than during render: the prerenderer has no
  // entropy source, and a random value in the server HTML could never match the
  // value the browser draws during hydration.
  useEffect(() => {
    setPassword(generatePassword(options));
  }, [options, version]);

  const pool = passwordAlphabet(options);
  const bits = passwordEntropyBits(options.length, pool.length);
  const strength = passwordStrength(bits);

  const toggleSet = (key: SetKey) => {
    setOptions((current) => {
      const next = { ...current, [key]: !current[key] };
      // Turning off the last set would leave nothing to draw from.
      if (!next.lowercase && !next.uppercase && !next.digits && !next.symbols) return current;
      return next;
    });
  };

  return (
    <TextToolShell
      seo={seo}
      eyebrow={chrome.eyebrow}
      anchor="password-generator"
      points={c.points}
      hint={c.hint}
      inputContent={
        <>
          <div className="field-head">
            <label htmlFor="password-length">{c.lengthLabel}</label>
            <span className="field-preview-badge">{c.lengthBadge(options.length)}</span>
          </div>
          <input
            id="password-length"
            type="range"
            min={8}
            max={64}
            step={1}
            value={options.length}
            aria-label={c.lengthLabel}
            aria-describedby="password-length-hint"
            onChange={(e) => setOptions((current) => ({ ...current, length: Number(e.target.value) }))}
          />
          <p className="field-hint" id="password-length-hint">
            {c.lengthHint(nf.format(pool.length))}
          </p>

          <div className="chips-wrap">
            {SETS.map((set) => (
              <button
                key={set.key}
                type="button"
                className={options[set.key] ? "chip active" : "chip"}
                aria-pressed={options[set.key]}
                onClick={() => toggleSet(set.key)}
              >
                {set.label}
              </button>
            ))}
            <button
              type="button"
              className={options.avoidAmbiguous ? "chip active" : "chip"}
              aria-pressed={options.avoidAmbiguous}
              onClick={() =>
                setOptions((current) => ({ ...current, avoidAmbiguous: !current.avoidAmbiguous }))
              }
            >
              {c.noLookAlikes}
            </button>
          </div>

          <div className="chips-wrap">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setVersion((current) => current + 1)}
            >
              {c.generate}
            </button>
          </div>
        </>
      }
      output={{ label: c.outputLabel, value: password }}
      hero={{ label: c.heroLabel, value: chrome.strength[strength.tone] }}
      tiles={[
        { label: c.tiles.entropy, value: `${nf.format(Math.round(bits))}` },
        { label: c.tiles.pool, value: nf.format(pool.length) },
        { label: c.tiles.crack, value: chrome.crack(crackEstimate(bits)) },
        { label: c.tiles.length, value: nf.format(options.length) },
      ]}
      summaryText={password}
      notes={
        <section className="section">
          <div className="container prose">
            <h2>{c.notes.title}</h2>
            {c.notes.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </section>
      }
    />
  );
}
