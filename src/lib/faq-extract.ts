// src/lib/faq-extract.ts
// Extracts FAQ Q/A pairs from blog-style content so FAQPage JSON-LD can be
// generated from the SAME text that renders visibly on the page (no
// invented questions or answers).

export interface ExtractedFAQ {
  question: string;
  answer: string;
}

const stripMarkdown = (text: string): string =>
  text
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1") // links -> anchor text
    .replace(/\*\*([^*]+)\*\*/g, "$1") // bold
    .replace(/__([^_]+)__/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/^\s*#{1,6}\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();

/**
 * Content conventions supported:
 *   [H2] Frequently Asked Questions      (legacy marker)
 *   ## Frequently Asked Questions        (markdown heading)
 * followed by pairs of either:
 *   **Question ending in ?**
 *   Answer paragraph(s) until the next bold question or the next heading
 * or heading-style questions:
 *   [H3] Question ending in ?            (or ### Question?)
 *   Answer paragraph(s) until the next heading or the end of the section
 *
 * The FAQ SECTION itself ends at the next H1/H2 heading (or end of content) —
 * NOT at H3, because heading-style questions are H3 and must stay inside.
 */
export function extractFaqsFromContent(content: string): ExtractedFAQ[] {
  if (!content) return [];

  // Section: from the FAQ heading to the next H1/H2 heading or end of string.
  // NOTE: `$` must not match at line ends — anchor to true end-of-string via
  // `(?![\s\S])`, otherwise multiline truncates the section after line 1.
  const sectionMatch = content.match(
    /^(?:\[H[12]\]|#{1,2})\s+[^\n]*Frequently Asked Questions[^\n]*\r?\n([\s\S]*?)(?=^(?:\[H[12]\]|#{1,2})\s+|$(?![\s\S]))/im
  );
  if (!sectionMatch) return [];

  const section = sectionMatch[1];
  const pairs: ExtractedFAQ[] = [];

  // Pattern A: bold questions — **Question?** followed by answer text.
  const pairRe = /\*\*([^*\n]+?\?)\*\*\s*\r?\n+([\s\S]*?)(?=\r?\n\s*\*\*[^*\n]+?\*\*|$(?![\s\S]))/g;
  let match: RegExpExecArray | null;
  while ((match = pairRe.exec(section)) !== null) {
    const question = stripMarkdown(match[1]);
    const answer = stripMarkdown(match[2]);
    if (question && answer) pairs.push({ question, answer });
  }
  if (pairs.length > 0) return pairs;

  // Pattern B: heading-style questions — [H3] Question? / ### Question?,
  // with the answer running until the next heading or the end of the section.
  const headingPairRe = /^(?:\[H[123]\]|#{1,6})\s+([^\n]+?\?)\s*\r?\n+([\s\S]*?)(?=^(?:\[H[123]\]|#{1,6})\s+|$(?![\s\S]))/gm;
  while ((match = headingPairRe.exec(section)) !== null) {
    const question = stripMarkdown(match[1]);
    const answer = stripMarkdown(match[2]);
    if (question && answer) pairs.push({ question, answer });
  }

  return pairs;
}
