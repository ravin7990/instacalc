import { useMemo, useState } from "react";
import type { SeoRecord } from "@/data/seo";
import { analyzeText, removeDuplicateLines } from "@/engines/text";
import { digitalCopy, numberFormat } from "@/i18n/digital-tools-copy";
import { TextToolShell, ToolNotesSection } from "./TextToolShell";

/** Remove Duplicate Lines — cleans a pasted list down to its unique entries. */

export default function DuplicateLineRemover({ seo }: { seo: SeoRecord }) {
  const [text, setText] = useState("");
  const [ignoreCase, setIgnoreCase] = useState(false);
  const [sort, setSort] = useState(false);
  const result = useMemo(
    () => removeDuplicateLines(text, { ignoreCase, sort }),
    [text, ignoreCase, sort],
  );
  const outputStats = useMemo(() => analyzeText(result.output), [result.output]);

  const copy = digitalCopy(seo.locale);
  const c = copy.duplicateRemover;
  const chrome = copy.common;
  const nf = numberFormat(seo.locale);

  return (
    <TextToolShell
      seo={seo}
      eyebrow={chrome.eyebrow}
      anchor="duplicate-line-remover"
      points={c.points}
      inputLabel={c.inputLabel}
      badge={result.linesIn ? c.badge(nf.format(result.uniqueLines)) : undefined}
      placeholder={c.placeholder}
      hint={c.hint}
      value={text}
      onChange={setText}
      controls={
        <>
          <button
            type="button"
            className={ignoreCase ? "chip active" : "chip"}
            aria-pressed={ignoreCase}
            onClick={() => setIgnoreCase((cur) => !cur)}
          >
            {c.ignoreCase}
          </button>
          <button
            type="button"
            className={sort ? "chip active" : "chip"}
            aria-pressed={sort}
            onClick={() => setSort((cur) => !cur)}
          >
            {c.sortLines}
          </button>
        </>
      }
      output={{ label: c.outputLabel, value: result.output }}
      hero={{ label: c.heroLabel, value: nf.format(result.duplicatesRemoved) }}
      tiles={[
        { label: c.tiles.uniqueKept, value: nf.format(result.uniqueLines) },
        { label: c.tiles.linesIn, value: nf.format(result.linesIn) },
        { label: c.tiles.wordsOut, value: nf.format(outputStats.words) },
      ]}
      summaryText={result.output}
      notes={<ToolNotesSection notes={c.notes} />}
    />
  );
}
