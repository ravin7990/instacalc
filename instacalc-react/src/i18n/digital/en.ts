import type { CrackEstimate } from "@/engines/password";
import { numberFormat } from "./format";
import type { DigitalCopy } from "./types";

const enDuration = (seconds: number): string => {
  const s = Math.max(0, Math.round(seconds));
  if (s < 60) return `${s} sec`;
  const m = Math.floor(s / 60);
  const rest = s % 60;
  if (m < 60) return rest ? `${m} min ${rest} sec` : `${m} min`;
  const h = Math.floor(m / 60);
  const restMin = m % 60;
  return restMin ? `${h} hr ${restMin} min` : `${h} hr`;
};

const enCrack = ({ value, unit }: CrackEstimate): string => {
  if (unit === "instant") return "instantly";
  if (unit === "universe") return "longer than the universe has existed";
  if (unit === "thousandYears") return `${value} thousand years`;
  if (unit === "millionYears") return `${value} million years`;
  return `${value} ${unit}`;
};

export const en: DigitalCopy = {
  common: {
    eyebrow: "Digital Tools",
    results: "Results",
    copyResults: "Copy results",
    copied: "Copied",
    clear: "Clear",
    words: (n) => `${numberFormat("en").format(n)} words`,
    sentences: (n) => `${numberFormat("en").format(n)} sentences`,
    paragraphs: (n) => `${numberFormat("en").format(n)} paragraphs`,
    characters: (n) => `${numberFormat("en").format(n)} characters`,
    duration: enDuration,
    crack: enCrack,
    strength: { weak: "Weak", fair: "Fair", good: "Good", strong: "Strong" },
  },
  wordCounter: {
    points: [
      "Live online word counter & character count",
      "Estimated reading time and speaking time",
      "Sentences, paragraphs, lines & longest word",
      "Runs locally — your text is never uploaded",
    ],
    inputLabel: "Paste or type your text",
    placeholder: "Type or paste your essay, article, blog post or speech here…",
    hint: "Everything is counted on this device — your text is never sent to a server.",
    badge: (n) => `${numberFormat("en").format(n)} words`,
    heroLabel: "Words",
    tiles: {
      characters: "Characters",
      noSpaces: "Characters without spaces",
      sentences: "Sentences",
      paragraphs: "Paragraphs",
      lines: "Lines",
      avgWordLength: "Average word length",
      readingTime: "Reading time",
      speakingTime: "Speaking time",
    },
    longestWordLabel: "Longest word",
    summary: {
      words: "Words",
      characters: "Characters",
      readingTime: "Reading time",
      speakingTime: "Speaking time",
    },
    notes: {
      title: "How this free online word counter works",
      paragraphs: [
        "Whether you are checking a university essay word count, drafting an SEO blog post, or timing a presentation script, this free online word counter updates every metric as you type. Contractions such as “don’t” and hyphenated terms such as “state-of-the-art” count as one word, matching standard editorial word processors.",
      ],
      sections: [
        {
          heading: "Word count guidelines for essays, SEO articles and speeches",
          paragraphs: [
            "Different formats have practical length targets. Knowing your word count alongside estimated reading time (225 words per minute) and speaking time (130 words per minute) helps you pace content before publishing or presenting.",
          ],
          bullets: [
            "Short blog posts & news updates: 500–800 words (about 2–4 minutes reading time).",
            "In-depth SEO guides & essays: 1,200–2,500 words for comprehensive topic coverage.",
            "5-minute keynote or TED-style talk: roughly 650 spoken words at 130 WPM.",
            "College admissions & scholarship essays: commonly capped at 500 or 650 words.",
          ],
        },
        {
          heading: "Word counter vs character counter",
          paragraphs: [
            "A word counter tracks complete words, sentences, paragraphs and reading duration, which matters for essays, articles and scripts. When you need strict byte or symbol limits—such as X/Twitter posts, SMS alerts or SEO title tags—check characters with and without spaces.",
          ],
        },
      ],
    },
  },
  characterCounter: {
    points: [
      "Count characters with and without spaces",
      "Letters, digits and punctuation breakdown",
      "Live limits for X/Twitter, SMS and SEO tags",
      "Runs 100% locally in your browser",
    ],
    inputLabel: "Your text",
    placeholder: "Type or paste the text you want to measure…",
    hint: "Everything is counted on this device — your text is never sent to a server.",
    badge: (n) => `${numberFormat("en").format(n)} characters`,
    heroLabel: "Characters",
    tiles: {
      noSpaces: "Characters without spaces",
      letters: "Letters",
      digits: "Digits",
      punctuation: "Punctuation and symbols",
      words: "Words",
      sentences: "Sentences",
      paragraphs: "Paragraphs",
    },
    limitsTitle: "Popular character limits",
    limits: {
      xPost: "X / Twitter post",
      xPremium: "X / Twitter post (Premium)",
      sms: "SMS message",
      seoTitle: "SEO page title",
      seoDesc: "SEO meta description",
      instagram: "Instagram caption",
      linkedin: "LinkedIn post",
    },
    remaining: (n) => `${n} left`,
    over: (n) => `${n} over`,
    summary: {
      characters: "Characters",
      noSpaces: "Characters without spaces",
      words: "Words",
      sentences: "Sentences",
    },
    notes: {
      title: "Characters with spaces vs without spaces explained",
      paragraphs: [
        "This online character counter measures every character including spaces, tabs, emojis and line breaks, as well as the character count without spaces. Both numbers matter because forms, CMS editors and social platforms enforce different rules.",
      ],
      sections: [
        {
          heading: "Recommended SEO title and meta description lengths",
          paragraphs: [
            "Search engines truncate titles and snippets that run past pixel and character thresholds. Keeping your meta tags concise improves click-through rate in search results.",
          ],
          bullets: [
            "SEO title tag: 50–60 characters so the full headline stays visible on desktop and mobile.",
            "Meta description: 145–160 characters to summarize page value without cut-offs.",
            "Standard SMS segment: 160 GSM characters (70 characters if Unicode emojis are included).",
            "X (Twitter) standard post: 280 characters; Instagram bio: 150 characters; LinkedIn post: 3,000 characters.",
          ],
        },
        {
          heading: "Why letters, digits and punctuation are tracked separately",
          paragraphs: [
            "When preparing database fields, form inputs or academic abstracts that exclude whitespace or punctuation, having separate counts for letters, digits and symbols lets you verify constraints in a single paste.",
          ],
        },
      ],
    },
  },
  caseConverter: {
    points: [
      "UPPERCASE, lowercase, Title Case & Sentence case",
      "camelCase, snake_case and kebab-case for code",
      "Original text stays untouched in its own box",
      "Copy converted text in one click",
    ],
    inputLabel: "Your text",
    placeholder: "Type or paste the text you want to convert…",
    hint: "The converted text appears separately, so your original wording is never overwritten.",
    badge: (n) => `${numberFormat("en").format(n)} words`,
    modes: {
      upper: "UPPERCASE",
      lower: "lowercase",
      title: "Title Case",
      sentence: "Sentence case",
      camel: "camelCase",
      snake: "snake_case",
      kebab: "kebab-case",
    },
    outputLabel: (modeLabel) => `Converted to ${modeLabel}`,
    heroLabel: "Output characters",
    tiles: {
      words: "Words",
      noSpaces: "Characters without spaces",
      lines: "Lines",
    },
    summaryPrefix: (modeLabel) => `Converted text (${modeLabel}):`,
    notes: {
      title: "Which letter case should you use?",
      paragraphs: [
        "A free online case converter saves retyping accidentally capitalized paragraphs (such as Caps Lock mistakes) and instantly formats headings, URLs and programming identifiers.",
      ],
      sections: [
        {
          heading: "Editorial cases: UPPERCASE, lowercase, Title Case and Sentence case",
          paragraphs: [
            "Use UPPERCASE sparingly for short badges, acronyms or warnings. Use lowercase for handles, tags and clean data normalization. Title Case capitalizes the first letter of each word for headlines, blog titles and product names, while Sentence case capitalizes only the first letter after terminal punctuation for natural body copy.",
          ],
        },
        {
          heading: "Developer cases: camelCase, snake_case and kebab-case",
          paragraphs: [
            "Code and URL slugs rely on separator conventions rather than spaces:",
          ],
          bullets: [
            "camelCase: standard for JavaScript, TypeScript and Java variable or method names.",
            "snake_case: common in Python functions, environment variables and SQL database columns.",
            "kebab-case: ideal for SEO-friendly URL slugs, CSS class names and static filenames.",
          ],
        },
      ],
    },
  },
  duplicateRemover: {
    points: [
      "Remove duplicate lines online in one click",
      "Keeps the first occurrence in original order",
      "Automatically drops blank lines & trims spaces",
      "Handles thousands of lines privately in browser",
    ],
    inputLabel: "Your list",
    placeholder: "Paste one item per line…\ne.g.\nDelhi\nMumbai\nDelhi",
    hint: "Lines are compared after trimming and collapsing spaces. The comparison is case-sensitive, so “apple” and “Apple” are both kept.",
    badge: (unique) => `${unique} unique`,
    ignoreCase: "Ignore case",
    sortLines: "Sort A–Z",
    outputLabel: "Unique lines",
    heroLabel: "Duplicates removed",
    tiles: {
      uniqueKept: "Unique lines kept",
      linesIn: "Lines in the list",
      wordsOut: "Words in the result",
    },
    summary: {
      linesIn: "Lines in",
      uniqueLines: "Unique lines",
      duplicatesRemoved: "Duplicates removed",
    },
    notes: {
      title: "When to use a duplicate line remover",
      paragraphs: [
        "Cleaning up an email or mailing list exported from a spreadsheet, deduplicating invoice IDs, merging SEO keyword lists from multiple tools, or tidying CSV columns before import is instant when you paste one entry per line.",
      ],
      sections: [
        {
          heading: "How deduplication preserves order and cleans whitespace",
          paragraphs: [
            "Instead of sorting alphabetically and scrambling your sequence, this tool keeps the very first occurrence of each line in its original position and strips out blank lines plus stray leading or trailing spaces. Case sensitivity is preserved so distinct proper nouns or codes stay intact.",
          ],
        },
      ],
    },
  },
  sentence: {
    points: [
      "Counts sentences as you type",
      "Shows the length of every sentence",
      "Flags sentences of 25 words or more",
      "Your text never leaves the browser",
    ],
    inputLabel: "Paste or type your text",
    placeholder: "Type or paste your paragraph, essay or article here…",
    hint: "A sentence ends with a full stop, question mark or exclamation mark. Common abbreviations such as “Dr.” and initials do not split a sentence.",
    badge: (n) => `${numberFormat("en").format(n)} sentences`,
    heroLabel: "Sentences",
    tiles: {
      words: "Words",
      average: "Average words per sentence",
      longest: "Longest sentence",
      shortest: "Shortest sentence",
      characters: "Characters",
      readingTime: "Reading time",
    },
    breakdownTitle: "Sentence length breakdown",
    buckets: ["1–10 words", "11–20 words", "21–30 words", "31 words or more"],
    longLabel: "25 words or more (hard to read)",
    summary: {
      sentences: "Sentences",
      words: "Words",
      average: "Average words per sentence",
      longest: "Longest sentence",
    },
    notes: {
      title: "What counts as a good sentence length?",
      paragraphs: [
        "Most readability formulas — Flesch, Gunning Fog, the plain-language guidance used by government sites — treat average sentence length as the strongest single signal of difficulty. Aim for an average between 15 and 20 words. Once sentences pass about 25 words, readers start losing the thread before the full stop arrives, which is why this tool counts them separately.",
        "A long average is usually a structural problem rather than a vocabulary one: two ideas joined by “and”, or a clause stacked on a clause. Splitting them costs nothing. Very short sentences are not a problem on their own — a run of them just reads as choppy, so mix lengths deliberately.",
        "The counter follows the punctuation, so a heading or a list item without a terminator still counts as one sentence, and a decimal point or an abbreviation such as “etc.” does not start a new one. Text is processed in your browser, so nothing you paste is uploaded.",
      ],
    },
  },
  password: {
    points: [
      "Cryptographically random, generated on your device",
      "8 to 64 characters, with or without symbols",
      "Entropy and offline crack time shown live",
      "Nothing is sent to a server or stored",
    ],
    hint: "Drawn from the browser's cryptographic random number generator, so the same password is never produced twice.",
    lengthLabel: "Password length",
    lengthBadge: (n) => `${numberFormat("en").format(n)} characters`,
    lengthHint: (pool) =>
      `Each extra character multiplies the number of possibilities by the size of the character pool (${pool} here).`,
    noLookAlikes: "No look-alikes",
    generate: "Generate new password",
    outputLabel: "Your password",
    heroLabel: "Strength",
    tiles: {
      entropy: "Entropy",
      pool: "Characters allowed",
      crack: "Time to crack",
      length: "Length",
    },
    notes: {
      title: "How strong is a strong password?",
      paragraphs: [
        "Strength comes from unpredictability, not from swapping letters for symbols in a word. A password drawn at random from 94 characters has about 6.6 bits of entropy per character, so 16 characters is roughly 105 bits — far beyond anything an attacker can search, even with dedicated hardware. A memorable phrase with two substitutions is usually well under half that.",
        "Length is the cheapest upgrade: adding four characters to a 12-character password multiplies the search space by about 620,000. Use at least 12 characters for everyday accounts and 16 or more for email, banking and your password-manager master password, where a compromise unlocks everything else.",
        "Turn on “No look-alikes” when a password has to be read aloud or retyped on a phone keypad; it removes O/0, l/1/I and similar pairs. Symbols enlarge the pool but some sites still reject them, so it is safe to switch them off and lengthen the password instead. Every password here is generated in your browser and never transmitted, but store it in a password manager rather than reusing it.",
      ],
    },
  },
  lorem: {
    points: [
      "Paragraphs, sentences or an exact word count",
      "Starts with the classic Lorem ipsum opening",
      "Copy the whole block in one click",
      "Plain text, no markup, no sign-up",
    ],
    amountLabel: "How much text?",
    units: { paragraphs: "paragraphs", sentences: "sentences", words: "words" },
    badge: (n, unit) => `${numberFormat("en").format(n)} ${unit}`,
    startChip: "Start with “Lorem ipsum…”",
    hint: "Paragraphs run three to five sentences; the rest of the text is filled from the standard lorem ipsum vocabulary.",
    outputLabel: "Generated text",
    heroLabel: "Words generated",
    tiles: {
      characters: "Characters",
      paragraphs: "Paragraphs",
      sentences: "Sentences",
      noSpaces: "Characters without spaces",
    },
    notes: {
      title: "Why designers use lorem ipsum",
      paragraphs: [
        "Placeholder text looks like prose without being readable, so a reviewer judges the layout — line length, leading, contrast — instead of the copy. That is the whole point: the moment real words appear, someone starts editing them.",
        "Paragraphs are the useful unit when you are filling a page or an article template. Sentences suit a card, a pull quote or a testimonial slot, and an exact word count is what you need when a design must hold a fixed amount of text. Keep the block short enough that the placeholder never hides the fact that copy is still missing — a single paragraph per slot is usually enough.",
      ],
    },
  },
};
