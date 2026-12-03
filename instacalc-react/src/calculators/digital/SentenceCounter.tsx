import { useMemo, useState } from "react";
import type { SeoRecord } from "@/data/seo";
import { analyzeSentences, analyzeText } from "@/engines/text";
import { digitalCopy, numberFormat } from "@/i18n/digital-tools-copy";
import { TextToolShell } from "./TextToolShell";

/** Sentence Counter — how many sentences, and how long each one is. */

export default function SentenceCounter({ seo }: { seo: SeoRecord }) {
  const [text, setText] = useState("");
  const stats = useMemo(() => analyzeSentences(text), [text]);
  const textStats = useMemo(() => analyzeText(text), [text]);

  const copy = digitalCopy(seo.locale);
  const c = copy.sentence;
  const chrome = copy.common;
  const nf = numberFormat(seo.locale);
  const nf1 = numberFormat(seo.locale, 1);

  const buckets = useMemo(() => {
    const countIn = (min: number, max: number) =>
      stats.lengths.filter((length) => length >= min && length <= max).length;
    return [
      countIn(1, 10),
      countIn(11, 20),
      countIn(21, 30),
      countIn(31, Number.MAX_SAFE_INTEGER),
    ];
  }, [stats]);

  return (
    <TextToolShell
      seo={seo}
      eyebrow={chrome.eyebrow}
      anchor="sentence-counter"
      points={c.points}
      inputLabel={c.inputLabel}
      badge={stats.sentences ? c.badge(stats.sentences) : undefined}
      placeholder={c.placeholder}
      hint={c.hint}
      value={text}
      onChange={setText}
      hero={{ label: c.heroLabel, value: nf.format(stats.sentences) }}
      tiles={[
        { label: c.tiles.words, value: nf.format(stats.words) },
        {
          label: c.tiles.average,
          value: stats.sentences ? nf1.format(stats.averageWords) : "0",
        },
        { label: c.tiles.longest, value: chrome.words(stats.longest) },
        { label: c.tiles.shortest, value: chrome.words(stats.shortest) },
        { label: c.tiles.characters, value: nf.format(textStats.characters) },
        { label: c.tiles.readingTime, value: chrome.duration(textStats.readingSeconds) },
      ]}
      extraResults={
        <>
          <h3 className="field-hint">{c.breakdownTitle}</h3>
          <ul className="kv-list">
            {c.buckets.map((label, index) => (
              <li key={label}>
                <span className="kv-key">{label}</span>
                <span className="kv-value">{nf.format(buckets[index])}</span>
              </li>
            ))}
            <li>
              <span className="kv-key">{c.longLabel}</span>
              <span className="kv-value">{nf.format(stats.longSentences)}</span>
            </li>
          </ul>
        </>
      }
      summaryText={
        stats.sentences
          ? [
              `${c.summary.sentences}: ${nf.format(stats.sentences)}`,
              `${c.summary.words}: ${nf.format(stats.words)}`,
              `${c.summary.average}: ${nf1.format(stats.averageWords)}`,
              `${c.summary.longest}: ${chrome.words(stats.longest)}`,
            ].join("\n")
          : ""
      }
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
