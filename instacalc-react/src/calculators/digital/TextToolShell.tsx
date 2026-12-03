import { useState, type ReactNode } from "react";
import type { SeoRecord } from "@/data/seo";
import { Layout } from "@/components/layout/Layout";
import { CalculatorHero } from "@/components/layout/CalculatorHero";
import { SeoHead, extractFaq } from "@/components/seo/SeoHead";
import { FaqAccordion } from "@/components/calculator/FaqAccordion";
import { digitalCopy, type ToolNotes } from "@/i18n/digital-tools-copy";

export function ToolNotesSection({ notes }: { notes: ToolNotes }) {
  return (
    <section className="section">
      <div className="container prose">
        <h2>{notes.title}</h2>
        {notes.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
        {notes.sections?.map((sec) => (
          <div key={sec.heading}>
            <h3>{sec.heading}</h3>
            {sec.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            {sec.bullets?.length ? (
              <ul>
                {sec.bullets.map((item) => (
                  <li key={item.slice(0, 24)}>{item}</li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * Shared frame for the Digital Tools.
 *
 * These pages work on a block of pasted text (or on a few options) instead of
 * numeric fields, so they reuse the calculator shell's grid, result hero and
 * action row rather than `createCalculatorPage` (whose numeric Field/slider
 * model does not apply) or `CalculatorShell` (whose currency picker, CSV export
 * and history panel are meaningless for a word counter).
 */

export interface TextTile {
  label: string;
  value: string;
}

export function TextToolShell({
  seo,
  eyebrow,
  points,
  anchor,
  inputLabel,
  badge,
  placeholder,
  value,
  onChange,
  inputContent,
  onClear,
  hint,
  controls,
  output,
  hero,
  tiles,
  extraResults,
  notes,
  summaryText,
}: {
  seo: SeoRecord;
  eyebrow?: string;
  points?: string[];
  anchor?: string;
  inputLabel?: string;
  /** Small figure in the input header, e.g. "12 words". */
  badge?: string;
  placeholder?: string;
  value?: string;
  onChange?: (next: string) => void;
  /**
   * Rendered instead of the textarea, for tools driven by options (sliders,
   * toggles) rather than by a block of pasted text.
   */
  inputContent?: ReactNode;
  /** Clears the tool; defaults to emptying the textarea. */
  onClear?: () => void;
  hint?: string;
  /** Extra buttons under the textarea (case modes, sample text, …). */
  controls?: ReactNode;
  output?: { label: string; value: string };
  hero: { label: string; value: string };
  tiles: TextTile[];
  /** Extra result markup, e.g. the platform character limits. */
  extraResults?: ReactNode;
  /** Editorial block rendered under the shell. */
  notes?: ReactNode;
  /** Plain-text copy of the results for the copy button. */
  summaryText: string;
}) {
  const [copied, setCopied] = useState(false);
  const chrome = digitalCopy(seo.locale).common;

  const copy = async () => {
    if (!summaryText) return;
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(summaryText);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok && typeof document !== "undefined") {
      try {
        const area = document.createElement("textarea");
        area.value = summaryText;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        ok = document.execCommand("copy");
        document.body.removeChild(area);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <>
      <SeoHead seo={seo} appCategory="UtilitiesApplication" />
      <Layout locale={seo.locale}>
        <CalculatorHero seo={seo} eyebrow={eyebrow} points={points} />

        <section id={anchor} className="section">
          <div className="container">
            <div className="calculator-shell">
              <div className="calc-grid">
                <div className="calc-inputs">
                  {inputContent ? (
                    <div className="field-card">{inputContent}</div>
                  ) : (
                    <div className="field-card">
                      <div className="field-head">
                        <label htmlFor="text-tool-input">{inputLabel}</label>
                        {badge ? (
                          <span className="field-preview-badge" aria-hidden="true">
                            {badge}
                          </span>
                        ) : null}
                      </div>
                      <textarea
                        id="text-tool-input"
                        className="text-tool-area"
                        rows={12}
                        value={value ?? ""}
                        placeholder={placeholder}
                        dir="auto"
                        spellCheck={false}
                        onChange={(e) => onChange?.(e.target.value)}
                      />
                      {hint ? <p className="field-hint">{hint}</p> : null}
                      {controls ? <div className="chips-wrap">{controls}</div> : null}
                    </div>
                  )}

                  {output ? (
                    <div className="field-card">
                      <div className="field-head">
                        <label htmlFor="text-tool-output">{output.label}</label>
                      </div>
                      <textarea
                        id="text-tool-output"
                        className="text-tool-area"
                        rows={10}
                        value={output.value}
                        dir="auto"
                        readOnly
                        spellCheck={false}
                      />
                    </div>
                  ) : null}
                </div>

                <div className="calc-results">
                  <h2 className="sr-only">{chrome.results}</h2>
                  <div className="result-hero">
                    <span className="result-hero-label">{hero.label}</span>
                    <strong className="result-hero-value">{hero.value}</strong>
                  </div>

                  <ul className="result-grid">
                    {tiles.map((tile) => (
                      <li className="result-tile" key={tile.label}>
                        <span className="result-label">{tile.label}</span>
                        <span className="result-value">{tile.value}</span>
                      </li>
                    ))}
                  </ul>

                  {extraResults}

                  <div className="calc-actions">
                    <button type="button" className="btn btn-ghost btn-sm" onClick={copy}>
                      {copied ? chrome.copied : chrome.copyResults}
                    </button>
                    {onChange || onClear ? (
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={onClear ?? (() => onChange?.(""))}
                      >
                        {chrome.clear}
                      </button>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>

            {notes}
          </div>
        </section>

        <FaqAccordion locale={seo.locale} items={extractFaq(seo)} />
      </Layout>
    </>
  );
}
