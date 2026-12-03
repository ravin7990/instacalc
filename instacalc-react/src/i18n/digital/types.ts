import type { CrackEstimate } from "@/engines/password";

export type StrengthTone = "weak" | "fair" | "good" | "strong";
export type LoremUnitKey = "paragraphs" | "sentences" | "words";

export interface ToolNoteSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ToolNotes {
  title: string;
  paragraphs: string[];
  sections?: ToolNoteSection[];
}

export interface DigitalCommon {
  eyebrow: string;
  results: string;
  copyResults: string;
  copied: string;
  clear: string;
  words: (n: number) => string;
  sentences: (n: number) => string;
  paragraphs: (n: number) => string;
  characters: (n: number) => string;
  duration: (seconds: number) => string;
  crack: (estimate: CrackEstimate) => string;
  strength: Record<StrengthTone, string>;
}

export interface WordCounterCopy {
  points: string[];
  inputLabel: string;
  placeholder: string;
  hint: string;
  badge: (n: number) => string;
  heroLabel: string;
  tiles: {
    characters: string;
    noSpaces: string;
    sentences: string;
    paragraphs: string;
    lines: string;
    avgWordLength: string;
    readingTime: string;
    speakingTime: string;
  };
  longestWordLabel: string;
  summary: {
    words: string;
    characters: string;
    readingTime: string;
    speakingTime: string;
  };
  notes: ToolNotes;
}

export interface CharacterCounterCopy {
  points: string[];
  inputLabel: string;
  placeholder: string;
  hint: string;
  badge: (n: number) => string;
  heroLabel: string;
  tiles: {
    noSpaces: string;
    letters: string;
    digits: string;
    punctuation: string;
    words: string;
    sentences: string;
    paragraphs: string;
  };
  limitsTitle: string;
  limits: {
    xPost: string;
    xPremium: string;
    sms: string;
    seoTitle: string;
    seoDesc: string;
    instagram: string;
    linkedin: string;
  };
  remaining: (n: string) => string;
  over: (n: string) => string;
  summary: {
    characters: string;
    noSpaces: string;
    words: string;
    sentences: string;
  };
  notes: ToolNotes;
}

export interface CaseConverterCopy {
  points: string[];
  inputLabel: string;
  placeholder: string;
  hint: string;
  badge: (n: number) => string;
  modes: {
    upper: string;
    lower: string;
    title: string;
    sentence: string;
    camel: string;
    snake: string;
    kebab: string;
  };
  outputLabel: (modeLabel: string) => string;
  heroLabel: string;
  tiles: {
    words: string;
    noSpaces: string;
    lines: string;
  };
  summaryPrefix: (modeLabel: string) => string;
  notes: ToolNotes;
}

export interface DuplicateRemoverCopy {
  points: string[];
  inputLabel: string;
  placeholder: string;
  hint: string;
  badge: (uniqueCount: string) => string;
  ignoreCase: string;
  sortLines: string;
  outputLabel: string;
  heroLabel: string;
  tiles: {
    uniqueKept: string;
    linesIn: string;
    wordsOut: string;
  };
  summary: {
    linesIn: string;
    uniqueLines: string;
    duplicatesRemoved: string;
  };
  notes: ToolNotes;
}

export interface SentenceToolCopy {
  points: string[];
  inputLabel: string;
  placeholder: string;
  hint: string;
  badge: (n: number) => string;
  heroLabel: string;
  tiles: {
    words: string;
    average: string;
    longest: string;
    shortest: string;
    characters: string;
    readingTime: string;
  };
  breakdownTitle: string;
  buckets: [string, string, string, string];
  longLabel: string;
  summary: { sentences: string; words: string; average: string; longest: string };
  notes: ToolNotes;
}

export interface PasswordToolCopy {
  points: string[];
  hint: string;
  lengthLabel: string;
  lengthBadge: (n: number) => string;
  lengthHint: (pool: string) => string;
  noLookAlikes: string;
  generate: string;
  outputLabel: string;
  heroLabel: string;
  tiles: { entropy: string; pool: string; crack: string; length: string };
  notes: ToolNotes;
}

export interface LoremToolCopy {
  points: string[];
  amountLabel: string;
  units: Record<LoremUnitKey, string>;
  badge: (n: number, unit: LoremUnitKey) => string;
  startChip: string;
  hint: string;
  outputLabel: string;
  heroLabel: string;
  tiles: { characters: string; paragraphs: string; sentences: string; noSpaces: string };
  notes: ToolNotes;
}

export interface DigitalCopy {
  common: DigitalCommon;
  wordCounter: WordCounterCopy;
  characterCounter: CharacterCounterCopy;
  caseConverter: CaseConverterCopy;
  duplicateRemover: DuplicateRemoverCopy;
  sentence: SentenceToolCopy;
  password: PasswordToolCopy;
  lorem: LoremToolCopy;
}
