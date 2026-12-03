import { describe, expect, it } from "vitest";
import {
  analyzeSentences,
  analyzeText,
  convertCase,
  formatDuration,
  generateLorem,
  removeDuplicateLines,
  splitSentences,
} from "@/engines/text";

describe("analyzeText", () => {
  it("counts an empty document as zeroes", () => {
    const s = analyzeText("");
    expect(s.words).toBe(0);
    expect(s.characters).toBe(0);
    expect(s.sentences).toBe(0);
    expect(s.paragraphs).toBe(0);
    expect(s.lines).toBe(0);
  });

  it("counts contractions and hyphenated words once", () => {
    // Five words: don't, count, state-of-the-art, twice, 42
    const s = analyzeText("Don't count state-of-the-art twice 42");
    expect(s.words).toBe(5);
  });

  it("separates characters with and without spaces", () => {
    const s = analyzeText("hello world");
    expect(s.characters).toBe(11);
    expect(s.charactersNoSpaces).toBe(10);
  });

  it("counts letters, digits and punctuation separately", () => {
    const s = analyzeText("abc 12!?");
    expect(s.letters).toBe(3);
    expect(s.digits).toBe(2);
    expect(s.punctuation).toBe(2);
  });

  it("treats text without a terminator as one sentence", () => {
    expect(analyzeText("hello world").sentences).toBe(1);
    expect(analyzeText("One. Two! Three?").sentences).toBe(3);
  });

  it("counts paragraphs by blank-line breaks but lines by newline", () => {
    const s = analyzeText("first line\nsecond line\n\nsecond paragraph");
    expect(s.lines).toBe(4);
    expect(s.paragraphs).toBe(2);
  });

  it("derives reading time at 225 words per minute", () => {
    const words = Array.from({ length: 450 }, () => "word").join(" ");
    const s = analyzeText(words);
    expect(s.readingSeconds).toBe(120);
    expect(s.speakingSeconds).toBeCloseTo(Math.round((450 / 130) * 60), 5);
  });

  it("reports the longest word and average word length", () => {
    const s = analyzeText("a bb ccc");
    expect(s.longestWord).toBe("ccc");
    expect(s.averageWordLength).toBeCloseTo(2, 5);
  });

  it("normalizes CRLF and counts composite emojis as single graphemes", () => {
    const s = analyzeText("Hi\r\n👨‍👩‍👧‍👦🇮🇳");
    expect(s.characters).toBe(5);
    expect(s.charactersNoSpaces).toBe(4);
    expect(s.lines).toBe(2);
  });

  it("keeps Arabic harakat, Devanagari matras, and decimals as whole words", () => {
    expect(analyzeText("مَرْحَبًا بِكُمْ").words).toBe(2);
    expect(analyzeText("नमस्ते दुनिया").words).toBe(2);
    expect(analyzeText("Pi is 3.14 and price is 1,250.50").words).toBe(7);
  });

  it("segments unspaced Japanese sentences into multiple words", () => {
    const s = analyzeText("今日はいい天気です。");
    expect(s.words).toBeGreaterThan(1);
    expect(s.readingSeconds).toBeGreaterThanOrEqual(1);
  });
});

describe("formatDuration", () => {
  it("formats seconds, minutes and hours", () => {
    expect(formatDuration(0)).toBe("0 sec");
    expect(formatDuration(45)).toBe("45 sec");
    expect(formatDuration(120)).toBe("2 min");
    expect(formatDuration(130)).toBe("2 min 10 sec");
    expect(formatDuration(3900)).toBe("1 hr 5 min");
  });
});

describe("convertCase", () => {
  it("upper-cases and lower-cases", () => {
    expect(convertCase("Hello World", "upper")).toBe("HELLO WORLD");
    expect(convertCase("Hello World", "lower")).toBe("hello world");
  });

  it("capitalises every word for Title Case", () => {
    expect(convertCase("the quick brown fox", "title")).toBe("The Quick Brown Fox");
  });

  it("capitalises only sentence starts for Sentence case", () => {
    expect(convertCase("HELLO THERE. how ARE you?", "sentence")).toBe("Hello there. How are you?");
  });

  it("builds identifier cases from words", () => {
    expect(convertCase("Hello big World", "camel")).toBe("helloBigWorld");
    expect(convertCase("Hello big World", "snake")).toBe("hello_big_world");
    expect(convertCase("Hello big World", "kebab")).toBe("hello-big-world");
  });

  it("handles contractions and ALL CAPS in Title Case", () => {
    expect(convertCase("THE QUICK FOX", "title")).toBe("The Quick Fox");
    expect(convertCase("don't stop believing", "title")).toBe("Don't Stop Believing");
  });

  it("splits camelCase boundaries, multi-line lists, and apostrophes in identifier modes", () => {
    expect(convertCase("userProfileName", "snake")).toBe("user_profile_name");
    expect(convertCase("HTMLParser", "kebab")).toBe("html-parser");
    expect(convertCase("don't stop\nsecond line", "camel")).toBe("dontStop\nsecondLine");
  });
});

describe("splitSentences", () => {
  it("splits on terminal punctuation", () => {
    expect(splitSentences("One. Two! Three?")).toEqual(["One.", "Two!", "Three?"]);
  });

  it("keeps a sentence without a terminator as one sentence", () => {
    expect(splitSentences("hello world")).toEqual(["hello world"]);
  });

  it("does not split after a title or a single initial", () => {
    expect(splitSentences("Dr. Rao wrote it. J. K. Rowling agreed.")).toEqual([
      "Dr. Rao wrote it.",
      "J. K. Rowling agreed.",
    ]);
  });

  it("keeps a closing quote with its sentence", () => {
    expect(splitSentences('He said "go." She left.')).toEqual(['He said "go."', "She left."]);
  });

  it("returns nothing for blank input", () => {
    expect(splitSentences("   \n\n ")).toEqual([]);
  });

  it("protects decimals, URLs, emails, and dotted abbreviations", () => {
    expect(
      splitSentences("Pi is 3.14 today. Visit instacalc.in or e.g. mail hi@instacalc.in."),
    ).toEqual(["Pi is 3.14 today.", "Visit instacalc.in or e.g. mail hi@instacalc.in."]);
  });

  it("splits Japanese and Arabic sentence terminators", () => {
    expect(splitSentences("これは一文目です。二文目ですか？")).toEqual([
      "これは一文目です。",
      "二文目ですか？",
    ]);
    expect(splitSentences("كيف حالك؟ أنا بخير.")).toEqual(["كيف حالك؟", "أنا بخير."]);
  });

  it("does not count trailing emojis or punctuation-only fragments as extra sentences", () => {
    expect(splitSentences("Pi is 3.14. Don't stop! 👨‍👩‍👧‍👦")).toEqual([
      "Pi is 3.14.",
      "Don't stop! 👨‍👩‍👧‍👦",
    ]);
    expect(splitSentences("🔥 !!!")).toEqual([]);
  });
});

describe("analyzeSentences", () => {
  it("reports lengths, average and extremes", () => {
    const stats = analyzeSentences("One two. Three four five six. Seven.");
    expect(stats.sentences).toBe(3);
    expect(stats.words).toBe(7);
    expect(stats.lengths).toEqual([2, 4, 1]);
    expect(stats.longest).toBe(4);
    expect(stats.shortest).toBe(1);
    expect(stats.averageWords).toBeCloseTo(7 / 3, 5);
  });

  it("flags sentences of 25 words or more", () => {
    const long = `${Array.from({ length: 26 }, () => "word").join(" ")}. Short one.`;
    expect(analyzeSentences(long).longSentences).toBe(1);
  });

  it("agrees with the word counter's sentence total", () => {
    const text = "Dr. Smith tested it. It failed twice! Did that matter?";
    expect(analyzeSentences(text).sentences).toBe(analyzeText(text).sentences);
  });

  it("returns zeroes for empty text", () => {
    const stats = analyzeSentences("");
    expect(stats.sentences).toBe(0);
    expect(stats.longest).toBe(0);
    expect(stats.averageWords).toBe(0);
  });
});

describe("generateLorem", () => {
  it("starts a paragraph count with the canonical opening", () => {
    const text = generateLorem({ unit: "paragraphs", count: 1 });
    expect(text.startsWith("Lorem ipsum dolor sit amet, consectetur adipiscing elit")).toBe(true);
  });

  it("returns the requested number of paragraphs", () => {
    const text = generateLorem({ unit: "paragraphs", count: 3 });
    expect(text.split("\n\n")).toHaveLength(3);
  });

  it("returns the requested number of sentences", () => {
    expect(splitSentences(generateLorem({ unit: "sentences", count: 4 }))).toHaveLength(4);
  });

  it("returns exactly the requested number of words", () => {
    const text = generateLorem({ unit: "words", count: 37 });
    expect(text.split(" ")).toHaveLength(37);
    expect(text.startsWith("Lorem ipsum")).toBe(true);
  });

  it("can skip the canonical opening", () => {
    const text = generateLorem({ unit: "paragraphs", count: 1, startWithStandard: false });
    expect(text.startsWith("Lorem ipsum")).toBe(false);
    expect(text.length).toBeGreaterThan(0);
  });

  it("is deterministic for the same options", () => {
    const options = { unit: "sentences" as const, count: 5 };
    expect(generateLorem(options)).toBe(generateLorem(options));
  });

  it("returns an empty string for a zero count", () => {
    expect(generateLorem({ unit: "words", count: 0 })).toBe("");
  });
});

describe("removeDuplicateLines", () => {
  it("keeps the first occurrence in place and counts what it removed", () => {
    const result = removeDuplicateLines("apple\nbanana\napple\ncherry\nbanana");
    expect(result.output).toBe("apple\nbanana\ncherry");
    expect(result.linesIn).toBe(5);
    expect(result.uniqueLines).toBe(3);
    expect(result.duplicatesRemoved).toBe(2);
  });

  it("drops blank lines and ignores surrounding whitespace", () => {
    const result = removeDuplicateLines("  apple  \n\n apple\n\nbanana\n");
    expect(result.output).toBe("apple\nbanana");
    expect(result.linesIn).toBe(3);
    expect(result.duplicatesRemoved).toBe(1);
  });

  it("keeps lines that differ only by case", () => {
    const result = removeDuplicateLines("Apple\napple");
    expect(result.uniqueLines).toBe(2);
  });

  it("returns nothing for empty input", () => {
    expect(removeDuplicateLines("").output).toBe("");
    expect(removeDuplicateLines("\n\n").uniqueLines).toBe(0);
  });

  it("supports ignoreCase and alphabetical sorting options", () => {
    const res = removeDuplicateLines("banana\nApple\napple\ncherry", {
      ignoreCase: true,
      sort: true,
    });
    expect(res.output).toBe("Apple\nbanana\ncherry");
    expect(res.duplicatesRemoved).toBe(1);
  });
});
