/**
 * Text engines — statistics, case conversion, sentence analysis, deduplication
 * and lorem ipsum generation for the Digital Tools category.
 *
 * Every export is a pure function of its input string, so a page can prerender
 * its zero state (empty textarea) and hydrate without a mismatch.
 */

/** Reading and speaking paces, in words per minute. */
export const READING_WPM = 225;
export const SPEAKING_WPM = 130;

const CJK_RE = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}]/u;

const graphemeSegmenter =
  typeof Intl !== "undefined" && typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null;

const cjkWordSegmenter =
  typeof Intl !== "undefined" && typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter("ja", { granularity: "word" })
    : null;

function normalizeNewlines(text: string): string {
  return text.replace(/\r\n?/g, "\n");
}

function splitGraphemes(text: string): string[] {
  if (!text) return [];
  if (graphemeSegmenter) {
    return Array.from(graphemeSegmenter.segment(text), (s) => s.segment);
  }
  return [...text];
}

/**
 * Splits text into word tokens:
 * - Letters/digits with attached combining marks (\p{M}) so Arabic harakat,
 *   Devanagari matras, and NFD accents stay inside one word.
 * - Contractions ("don't") and hyphenated compounds ("state-of-the-art")
 *   count as a single word.
 * - Numbers with decimals or grouping separators ("3.14", "1,250.50") count
 *   as one word instead of splitting at every dot or comma.
 * - Unspaced CJK/Kana runs are segmented with Intl.Segmenter when available.
 */
function splitWords(text: string): string[] {
  const raw =
    text.match(
      /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:(?:['\u2019\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)|(?:[.,]\p{N}+))*/gu,
    ) ?? [];

  if (!cjkWordSegmenter) return raw;

  const out: string[] = [];
  for (const token of raw) {
    if (!CJK_RE.test(token)) {
      out.push(token);
      continue;
    }
    let pushed = false;
    for (const seg of cjkWordSegmenter.segment(token)) {
      if (seg.isWordLike) {
        out.push(seg.segment);
        pushed = true;
      }
    }
    if (!pushed) out.push(token);
  }
  return out;
}

export interface TextStats {
  /** Grapheme clusters, so composite emojis and flags count as one character. */
  characters: number;
  charactersNoSpaces: number;
  letters: number;
  digits: number;
  punctuation: number;
  words: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  averageWordLength: number;
  longestWord: string;
  readingSeconds: number;
  speakingSeconds: number;
}

export function analyzeText(rawText: string): TextStats {
  const text = normalizeNewlines(rawText);
  const words = splitWords(text);
  const graphemes = splitGraphemes(text);
  const characters = graphemes.length;
  const charactersNoSpaces = graphemes.filter((g) => !/^\s+$/u.test(g)).length;
  const letters = text.match(/\p{L}/gu)?.length ?? 0;
  const digits = text.match(/\p{N}/gu)?.length ?? 0;
  const punctuation = text.match(/[\p{P}\p{S}]/gu)?.length ?? 0;
  const trimmed = text.trim();

  // Text without a terminator is still one sentence as long as it has a word.
  const sentences = words.length === 0 ? 0 : splitSentences(text).length;

  const paragraphs = trimmed ? text.split(/\n\s*\n/).filter((p) => p.trim()).length : 0;
  const lines = trimmed ? text.split("\n").length : 0;

  const totalLetters = words.reduce(
    (n, w) => n + splitGraphemes(w.replace(/['\u2019\-.,]/g, "")).length,
    0,
  );
  const longestWord = words.reduce(
    (longest, w) => (splitGraphemes(w).length > splitGraphemes(longest).length ? w : longest),
    "",
  );

  const readingSeconds = words.length ? Math.max(1, Math.round((words.length / READING_WPM) * 60)) : 0;
  const speakingSeconds = words.length ? Math.max(1, Math.round((words.length / SPEAKING_WPM) * 60)) : 0;

  return {
    characters,
    charactersNoSpaces,
    letters,
    digits,
    punctuation,
    words: words.length,
    sentences,
    paragraphs,
    lines,
    averageWordLength: words.length ? totalLetters / words.length : 0,
    longestWord,
    readingSeconds,
    speakingSeconds,
  };
}

/** Human-readable duration, e.g. "0 sec", "2 min 10 sec", "1 hr 5 min". */
export function formatDuration(totalSeconds: number): string {
  const seconds = Math.max(0, Math.round(totalSeconds));
  if (seconds < 60) return `${seconds} sec`;
  const minutes = Math.floor(seconds / 60);
  const restSeconds = seconds % 60;
  if (minutes < 60) return restSeconds ? `${minutes} min ${restSeconds} sec` : `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const restMinutes = minutes % 60;
  return restMinutes ? `${hours} hr ${restMinutes} min` : `${hours} hr`;
}

export type CaseMode = "upper" | "lower" | "title" | "sentence" | "camel" | "snake" | "kebab";

/**
 * Splits a single line into lowercase words for identifier cases (`camel`,
 * `snake`, `kebab`), splitting existing camelCase/PascalCase boundaries and
 * stripping internal apostrophes so "don't stop" -> "dontStop" and
 * "userProfileName" -> "user_profile_name".
 */
function identifierWords(line: string): string[] {
  const deCameled = line
    .replace(/['\u2019]/g, "")
    .replace(/(\p{Ll})(\p{Lu})/gu, "$1 $2")
    .replace(/(\p{Lu}+)(\p{Lu}\p{Ll})/gu, "$1 $2");
  return (deCameled.match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*/gu) ?? []).map((w) => w.toLowerCase());
}

export function convertCase(rawText: string, mode: CaseMode): string {
  const text = normalizeNewlines(rawText);
  switch (mode) {
    case "upper":
      return text.toUpperCase();
    case "lower":
      return text.toLowerCase();
    case "title":
      // Lowercase first so ALL-CAPS input normalizes to Title Case, and keep
      // apostrophe suffixes ("don't" -> "Don't") lowercase.
      return text
        .toLowerCase()
        .replace(
          /([\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['\u2019][\p{L}\p{M}\p{N}]+)*)/gu,
          (word) => word.replace(/^(\p{L})/u, (ch) => ch.toUpperCase()),
        );
    case "sentence": {
      const lowered = text.toLowerCase();
      return lowered.replace(
        /(^\s*|(?:\n+|[.!?\u2026\u061F\u3002\uFF01\uFF1F\u0964]["'”’)\]\u300D\u300F\uFF09\u00BB]*\s+))(\p{L})/gu,
        (_m, prefix: string, letter: string) => prefix + letter.toUpperCase(),
      );
    }
    case "camel":
      return text
        .split("\n")
        .map((line) =>
          identifierWords(line)
            .map((w, i) => (i === 0 ? w : w.charAt(0).toUpperCase() + w.slice(1)))
            .join(""),
        )
        .join("\n");
    case "snake":
      return text
        .split("\n")
        .map((line) => identifierWords(line).join("_"))
        .join("\n");
    case "kebab":
      return text
        .split("\n")
        .map((line) => identifierWords(line).join("-"))
        .join("\n");
    default:
      return text;
  }
}

/* ---------------------------------------------------------------------------
 * Sentences
 * ------------------------------------------------------------------------- */

/**
 * Words that can carry a full stop without ending the sentence, compared in
 * lower case and without the trailing period.
 */
const ABBREVIATIONS = new Set([
  "mr", "mrs", "ms", "dr", "prof", "sr", "jr", "st", "mt", "vs", "etc",
  "inc", "ltd", "co", "dept", "est", "approx", "fig", "no", "vol",
  "e.g", "i.e", "a.m", "p.m", "u.s", "u.k", "ph.d",
]);

/** Protects dots inside numbers, URLs/domains, emails and dotted abbreviations. */
const DOT_PLACEHOLDER = "\uE000";

function maskNonTerminalDots(text: string): string {
  // 1. Multi-part dotted abbreviations like e.g., i.e., U.S., a.m., Ph.D.
  let masked = text.replace(
    /\b(?:e\.g|i\.e|a\.m|p\.m|u\.s|u\.k|ph\.d)\.(?=\s|$|[,;)\]])/gi,
    (m) => m.replace(/\./g, DOT_PLACEHOLDER),
  );
  // 2. Dots inside alphanumeric tokens (decimals 3.14, versions v2.1.0, URLs instacalc.in, emails a@b.com).
  masked = masked.replace(/(?<=[\p{L}\p{N}])\.(?=[\p{L}\p{N}])/gu, DOT_PLACEHOLDER);
  return masked;
}

/**
 * Splits text into sentences.
 *
 * Supports Latin (., !, ?, …), Arabic (؟), CJK (。, ！, ？) and Devanagari (।)
 * terminators while keeping decimals, URLs, emails, common abbreviations and
 * single-letter initials intact.
 */
export function splitSentences(rawText: string): string[] {
  const flat = normalizeNewlines(rawText).replace(/\s+/gu, " ").trim();
  if (!flat) return [];

  const masked = maskNonTerminalDots(flat);
  const chunks =
    masked.match(
      /[^.!?\u2026\u061F\u3002\uFF01\uFF1F\u0964]+(?:[.!?\u2026\u061F\u3002\uFF01\uFF1F\u0964]+["'”’)\]\u300D\u300F\uFF09\u00BB]*)?/gu,
    ) ?? [];
  const sentences: string[] = [];

  for (const rawChunk of chunks) {
    const piece = rawChunk.replaceAll(DOT_PLACEHOLDER, ".").trim();
    if (!piece) continue;

    // A chunk with no letters or digits (e.g. a trailing emoji or lone symbols)
    // is not a sentence on its own; attach it to the preceding sentence if any.
    if (!/[\p{L}\p{N}]/u.test(piece)) {
      if (sentences.length > 0) sentences[sentences.length - 1] += ` ${piece}`;
      continue;
    }

    const previous = sentences[sentences.length - 1];
    if (previous) {
      const lastWord = previous.split(" ").pop() ?? "";
      const bare = lastWord.replace(/["'”’)\]]+$/u, "").replace(/\.$/u, "");
      if (lastWord.endsWith(".") && (/^\p{Lu}$/u.test(bare) || ABBREVIATIONS.has(bare.toLowerCase()))) {
        sentences[sentences.length - 1] = `${previous} ${piece}`;
        continue;
      }
    }

    sentences.push(piece);
  }

  return sentences;
}

export interface SentenceStats {
  sentences: number;
  words: number;
  characters: number;
  averageWords: number;
  shortest: number;
  longest: number;
  /** Sentences of 25 words or more, the usual "too long" threshold. */
  longSentences: number;
  /** Words per sentence, in document order. */
  lengths: number[];
}

export function analyzeSentences(rawText: string): SentenceStats {
  const text = normalizeNewlines(rawText);
  const sentences = splitSentences(text);
  const lengths = sentences.map((sentence) => splitWords(sentence).length);
  const words = lengths.reduce((total, length) => total + length, 0);

  return {
    sentences: sentences.length,
    words,
    characters: splitGraphemes(text).length,
    averageWords: sentences.length ? words / sentences.length : 0,
    shortest: lengths.length ? lengths.reduce((min, length) => Math.min(min, length), Infinity) : 0,
    longest: lengths.length ? lengths.reduce((max, length) => Math.max(max, length), 0) : 0,
    longSentences: lengths.filter((length) => length >= 25).length,
    lengths,
  };
}

export interface DuplicateLineOptions {
  ignoreCase?: boolean;
  sort?: boolean;
}

export interface CleanedLines {
  output: string;
  /** Non-empty lines in the original text. */
  linesIn: number;
  uniqueLines: number;
  duplicatesRemoved: number;
}

/**
 * Drops duplicate and blank lines, keeping the first occurrence of each line in
 * its original position (or sorted when `sort: true`). Lines are compared after
 * trimming and collapsing whitespace.
 */
export function removeDuplicateLines(rawText: string, options: DuplicateLineOptions = {}): CleanedLines {
  const text = normalizeNewlines(rawText);
  const { ignoreCase = false, sort = false } = options;
  const seen = new Set<string>();
  const kept: string[] = [];
  let linesIn = 0;

  for (const line of text.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    linesIn++;
    const normalized = trimmed.replace(/\s+/g, " ");
    const key = ignoreCase ? normalized.toLowerCase() : normalized;
    if (seen.has(key)) continue;
    seen.add(key);
    kept.push(trimmed);
  }

  if (sort) {
    kept.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: ignoreCase ? "base" : "variant" }));
  }

  return {
    output: kept.join("\n"),
    linesIn,
    uniqueLines: kept.length,
    duplicatesRemoved: linesIn - kept.length,
  };
}

/* ---------------------------------------------------------------------------
 * Lorem ipsum
 * ------------------------------------------------------------------------- */

/** The classic Latin filler vocabulary, in the order the standard opening uses it. */
const LOREM_VOCAB =
  "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum".split(
    " ",
  );

const LOREM_STANDARD =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.";

/** The opening sentence of the canonical paragraph. */
const LOREM_OPENING = LOREM_STANDARD.slice(0, LOREM_STANDARD.indexOf(".") + 1);

/** Words the canonical opening already used, so generated text never repeats it. */
const LOREM_OPENING_WORDS = LOREM_OPENING.replace(/[,.]/gu, "").split(" ").length;

/** Sentence lengths cycle so paragraphs vary without any randomness. */
const LOREM_SENTENCE_LENGTHS = [11, 7, 14, 9, 13, 6];

export type LoremUnit = "paragraphs" | "sentences" | "words";

export interface LoremOptions {
  unit: LoremUnit;
  count: number;
  /** Begin with the canonical "Lorem ipsum dolor sit amet…" text. */
  startWithStandard?: boolean;
}

/**
 * Builds placeholder text. The vocabulary is consumed in a fixed cycle rather
 * than picked at random, so the same options always print the same text and the
 * page renders identically on the server and after hydration.
 */
export function generateLorem({ unit, count, startWithStandard = true }: LoremOptions): string {
  const total = Math.max(0, Math.min(500, Math.floor(count)));
  if (total === 0) return "";

  let cursor = startWithStandard ? LOREM_OPENING_WORDS : 6;
  let sentenceIndex = 0;

  const nextSentence = (): string => {
    const length = LOREM_SENTENCE_LENGTHS[sentenceIndex++ % LOREM_SENTENCE_LENGTHS.length];
    const words: string[] = [];
    for (let i = 0; i < length; i++) words.push(LOREM_VOCAB[cursor++ % LOREM_VOCAB.length]);
    // A comma past the fifth word stops long sentences reading as a word list.
    if (words.length > 8) words[4] = `${words[4]},`;
    const sentence = words.join(" ");
    return `${sentence.charAt(0).toUpperCase()}${sentence.slice(1)}.`;
  };

  if (unit === "words") {
    // Word counts start at the vocabulary's first word, with or without the
    // canonical opening, because there is no sentence to skip past.
    cursor = startWithStandard ? 0 : 6;
    const words: string[] = [];
    for (let i = 0; i < total; i++) words.push(LOREM_VOCAB[cursor++ % LOREM_VOCAB.length]);
    const text = words.join(" ");
    return `${text.charAt(0).toUpperCase()}${text.slice(1)}`;
  }

  if (unit === "sentences") {
    const sentences: string[] = [];
    for (let i = 0; i < total; i++) {
      sentences.push(i === 0 && startWithStandard ? LOREM_OPENING : nextSentence());
    }
    return sentences.join(" ");
  }

  const paragraphs: string[] = [];
  for (let i = 0; i < total; i++) {
    if (i === 0 && startWithStandard) {
      paragraphs.push(LOREM_STANDARD);
      continue;
    }
    const sentenceCount = 3 + (i % 3);
    const sentences: string[] = [];
    for (let s = 0; s < sentenceCount; s++) sentences.push(nextSentence());
    paragraphs.push(sentences.join(" "));
  }
  return paragraphs.join("\n\n");
}
