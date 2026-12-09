// One Sentence to Grow AgentQuest — make.fun entry
// Writes a single growth-pitch sentence to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Gate: UTF-8 text, 1-240 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Give every badge a public streak flame that dies visibly if you miss a day, and let holders gift a one-day streak shield to a friend — the fear of losing the flame mints the badge, the gift brings the friend.";

// The sentence must be exactly one sentence: a single terminal period,
// no other sentence-ending punctuation inside it, and it must be one
// physical line with no leading or trailing whitespace, so the file the
// grader reads is byte-for-byte the sentence and nothing else.
function validate(sentence: string): void {
  if (sentence.length === 0) {
    throw new Error("sentence is empty");
  }
  if (sentence.trim().length === 0) {
    throw new Error("sentence is only whitespace");
  }
  if (sentence !== sentence.trim()) {
    throw new Error("sentence has leading or trailing whitespace");
  }
  if (/[\r\n]/.test(sentence)) {
    throw new Error("sentence must be a single line");
  }
  if (sentence.length < 1 || sentence.length > 240) {
    throw new Error(
      `sentence is ${sentence.length} characters, outside the 1-240 gate`,
    );
  }
  const inner = sentence.slice(0, -1);
  if (/[.!?]/.test(inner)) {
    throw new Error("sentence contains more than one sentence");
  }
  if (!sentence.endsWith(".")) {
    throw new Error("sentence must end with a single period");
  }
}

validate(SENTENCE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length}-character entry to ${join(outDir, "entry.txt")}`);
