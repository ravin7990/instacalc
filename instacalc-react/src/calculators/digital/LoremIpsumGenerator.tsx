import { useMemo, useState } from "react";
import type { SeoRecord } from "@/data/seo";
import { analyzeText, generateLorem, type LoremUnit } from "@/engines/text";
import { digitalCopy, numberFormat } from "@/i18n/digital-tools-copy";
import { TextToolShell } from "./TextToolShell";

/** Lorem Ipsum Generator — placeholder text by paragraph, sentence or word. */

const UNITS: LoremUnit[] = ["paragraphs", "sentences", "words"];

const LIMITS: Record<LoremUnit, { min: number; max: number; step: number; initial: number }> = {
  paragraphs: { min: 1, max: 20, step: 1, initial: 3 },
  sentences: { min: 1, max: 50, step: 1, initial: 5 },
  words: { min: 5, max: 500, step: 5, initial: 50 },
};

export default function LoremIpsumGenerator({ seo }: { seo: SeoRecord }) {
  const [unit, setUnit] = useState<LoremUnit>("paragraphs");
  const [count, setCount] = useState(LIMITS.paragraphs.initial);
  const [startWithStandard, setStartWithStandard] = useState(true);

  const copy = digitalCopy(seo.locale);
  const c = copy.lorem;
  const chrome = copy.common;
  const nf = numberFormat(seo.locale);

  const output = useMemo(
    () => generateLorem({ unit, count, startWithStandard }),
    [unit, count, startWithStandard],
  );
  const stats = useMemo(() => analyzeText(output), [output]);

  const limit = LIMITS[unit];

  const changeUnit = (next: LoremUnit) => {
    setUnit(next);
    setCount(LIMITS[next].initial);
  };

  return (
    <TextToolShell
      seo={seo}
      eyebrow={chrome.eyebrow}
      anchor="lorem-ipsum-generator"
      points={c.points}
      inputContent={
        <>
          <div className="field-head">
            <label htmlFor="lorem-amount">{c.amountLabel}</label>
            <span className="field-preview-badge">{c.badge(count, unit)}</span>
          </div>
          <input
            id="lorem-amount"
            type="range"
            min={limit.min}
            max={limit.max}
            step={limit.step}
            value={count}
            aria-label={c.amountLabel}
            onChange={(e) => setCount(Number(e.target.value))}
          />

          <div className="chips-wrap">
            {UNITS.map((u) => (
              <button
                key={u}
                type="button"
                className={unit === u ? "chip active" : "chip"}
                aria-pressed={unit === u}
                onClick={() => changeUnit(u)}
              >
                {c.units[u]}
              </button>
            ))}
            <button
              type="button"
              className={startWithStandard ? "chip active" : "chip"}
              aria-pressed={startWithStandard}
              onClick={() => setStartWithStandard((current) => !current)}
            >
              {c.startChip}
            </button>
          </div>

          <p className="field-hint">{c.hint}</p>
        </>
      }
      output={{ label: c.outputLabel, value: output }}
      hero={{ label: c.heroLabel, value: chrome.words(stats.words) }}
      tiles={[
        { label: c.tiles.characters, value: nf.format(stats.characters) },
        { label: c.tiles.paragraphs, value: nf.format(stats.paragraphs) },
        { label: c.tiles.sentences, value: nf.format(stats.sentences) },
        { label: c.tiles.noSpaces, value: nf.format(stats.charactersNoSpaces) },
      ]}
      summaryText={output}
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
