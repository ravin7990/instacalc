import { useMemo, useState } from "react";
import type { SeoRecord } from "@/data/seo";
import { analyzeText, convertCase, type CaseMode } from "@/engines/text";
import { digitalCopy, numberFormat } from "@/i18n/digital-tools-copy";
import { TextToolShell, ToolNotesSection } from "./TextToolShell";

/** Case Converter — the same text, rewritten in the seven cases people ask for. */

const MODE_ORDER: CaseMode[] = ["upper", "lower", "title", "sentence", "camel", "snake", "kebab"];

export default function CaseConverter({ seo }: { seo: SeoRecord }) {
  const [text, setText] = useState("");
  const [mode, setMode] = useState<CaseMode>("upper");

  const copy = digitalCopy(seo.locale);
  const c = copy.caseConverter;
  const chrome = copy.common;
  const nf = numberFormat(seo.locale);

  const output = useMemo(() => convertCase(text, mode), [text, mode]);
  const stats = useMemo(() => analyzeText(output), [output]);
  const inputWords = useMemo(() => (text ? analyzeText(text).words : 0), [text]);

  const activeLabel = c.modes[mode];

  return (
    <TextToolShell
      seo={seo}
      eyebrow={chrome.eyebrow}
      anchor="case-converter"
      points={c.points}
      inputLabel={c.inputLabel}
      badge={text ? c.badge(inputWords) : undefined}
      placeholder={c.placeholder}
      hint={c.hint}
      value={text}
      onChange={setText}
      controls={
        <>
          {MODE_ORDER.map((id) => (
            <button
              key={id}
              type="button"
              className={mode === id ? "chip active" : "chip"}
              aria-pressed={mode === id}
              onClick={() => setMode(id)}
            >
              {c.modes[id]}
            </button>
          ))}
        </>
      }
      output={{ label: c.outputLabel(activeLabel), value: output }}
      hero={{ label: c.heroLabel, value: nf.format(stats.characters) }}
      tiles={[
        { label: c.tiles.words, value: nf.format(stats.words) },
        { label: c.tiles.noSpaces, value: nf.format(stats.charactersNoSpaces) },
        { label: c.tiles.lines, value: nf.format(stats.lines) },
      ]}
      summaryText={output}
      notes={<ToolNotesSection notes={c.notes} />}
    />
  );
}
