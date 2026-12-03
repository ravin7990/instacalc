import { useMemo, useState } from "react";
import type { SeoRecord } from "@/data/seo";
import { analyzeText } from "@/engines/text";
import { digitalCopy, numberFormat } from "@/i18n/digital-tools-copy";
import { TextToolShell, ToolNotesSection } from "./TextToolShell";

/**
 * Word Counter and Character Counter.
 *
 * Both tools read the same statistics and differ only in which figure leads, so
 * one component serves both URLs (including localized slugs) and picks the
 * emphasis from the path.
 */
export default function TextCounter({ seo }: { seo: SeoRecord }) {
  const [text, setText] = useState("");
  const stats = useMemo(() => analyzeText(text), [text]);
  const countingCharacters =
    seo.path.includes("charactercounter") || seo.path.includes("contador-de-caracteres");

  const copy = digitalCopy(seo.locale);
  const chrome = copy.common;
  const nf = numberFormat(seo.locale);
  const nf1 = numberFormat(seo.locale, 1);

  if (countingCharacters) {
    const c = copy.characterCounter;
    const totalChars = nf.format(stats.characters);
    const noSpaces = nf.format(stats.charactersNoSpaces);
    const words = nf.format(stats.words);
    const sentences = nf.format(stats.sentences);

    const limits = [
      { label: c.limits.xPost, max: 280 },
      { label: c.limits.xPremium, max: 25000 },
      { label: c.limits.sms, max: 160 },
      { label: c.limits.seoTitle, max: 60 },
      { label: c.limits.seoDesc, max: 160 },
      { label: c.limits.instagram, max: 2200 },
      { label: c.limits.linkedin, max: 3000 },
    ];

    return (
      <TextToolShell
        seo={seo}
        eyebrow={chrome.eyebrow}
        anchor="character-counter"
        points={c.points}
        inputLabel={c.inputLabel}
        badge={c.badge(stats.characters)}
        placeholder={c.placeholder}
        hint={c.hint}
        value={text}
        onChange={setText}
        hero={{ label: c.heroLabel, value: totalChars }}
        tiles={[
          { label: c.tiles.noSpaces, value: noSpaces },
          { label: c.tiles.letters, value: nf.format(stats.letters) },
          { label: c.tiles.digits, value: nf.format(stats.digits) },
          { label: c.tiles.punctuation, value: nf.format(stats.punctuation) },
          { label: c.tiles.words, value: words },
          { label: c.tiles.sentences, value: sentences },
          { label: c.tiles.paragraphs, value: nf.format(stats.paragraphs) },
        ]}
        extraResults={
          <>
            <h3 className="field-hint">{c.limitsTitle}</h3>
            <ul className="kv-list">
              {limits.map((limit) => {
                const remaining = limit.max - stats.characters;
                return (
                  <li key={limit.label}>
                    <span className="kv-key">
                      {limit.label} ({nf.format(limit.max)})
                    </span>
                    <span className="kv-value">
                      {remaining >= 0
                        ? c.remaining(nf.format(remaining))
                        : c.over(nf.format(-remaining))}
                    </span>
                  </li>
                );
              })}
            </ul>
          </>
        }
        summaryText={[
          `${c.summary.characters}: ${totalChars}`,
          `${c.summary.noSpaces}: ${noSpaces}`,
          `${c.summary.words}: ${words}`,
          `${c.summary.sentences}: ${sentences}`,
        ].join("\n")}
        notes={<ToolNotesSection notes={c.notes} />}
      />
    );
  }

  const w = copy.wordCounter;
  const totalWords = nf.format(stats.words);
  const totalChars = nf.format(stats.characters);
  const reading = chrome.duration(stats.readingSeconds);
  const speaking = chrome.duration(stats.speakingSeconds);

  return (
    <TextToolShell
      seo={seo}
      eyebrow={chrome.eyebrow}
      anchor="word-counter"
      points={w.points}
      inputLabel={w.inputLabel}
      badge={w.badge(stats.words)}
      placeholder={w.placeholder}
      hint={w.hint}
      value={text}
      onChange={setText}
      hero={{ label: w.heroLabel, value: totalWords }}
      tiles={[
        { label: w.tiles.characters, value: totalChars },
        { label: w.tiles.noSpaces, value: nf.format(stats.charactersNoSpaces) },
        { label: w.tiles.sentences, value: nf.format(stats.sentences) },
        { label: w.tiles.paragraphs, value: nf.format(stats.paragraphs) },
        { label: w.tiles.lines, value: nf.format(stats.lines) },
        { label: w.tiles.avgWordLength, value: stats.words ? nf1.format(stats.averageWordLength) : "0" },
        { label: w.tiles.readingTime, value: reading },
        { label: w.tiles.speakingTime, value: speaking },
      ]}
      extraResults={
        stats.longestWord ? (
          <ul className="kv-list">
            <li>
              <span className="kv-key">{w.longestWordLabel}</span>
              <span className="kv-value">{stats.longestWord}</span>
            </li>
          </ul>
        ) : null
      }
      summaryText={[
        `${w.summary.words}: ${totalWords}`,
        `${w.summary.characters}: ${totalChars}`,
        `${w.summary.readingTime}: ${reading}`,
        `${w.summary.speakingTime}: ${speaking}`,
      ].join("\n")}
      notes={<ToolNotesSection notes={w.notes} />}
    />
  );
}
