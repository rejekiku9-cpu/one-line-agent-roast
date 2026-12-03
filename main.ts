import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string =
  "An AI agent chasing a bounty will benchmark a joke nine hundred times and submit the one that comes back statistically funny.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

/** Counts Unicode code points, so an emoji or accented glyph costs one character. */
function charCount(text: string): number {
  return [...text].length;
}

/** Returns the entry's character count, or throws if it breaks the 1-200 rule. */
function assertValidEntry(text: string): number {
  const chars = charCount(text);
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must contain non-whitespace text");
  }
  return chars;
}

function main(): void {
  const chars = assertValidEntry(ENTRY);

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8" });

  console.log(`wrote ${chars} characters to /output/entry.txt`);
}

main();
