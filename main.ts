import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string =
  "An AI agent chasing a bounty will grind out nine hundred takes of one joke and post the survivor with the caption 'first try.'";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
    throw new Error(`entry must be 1-200 characters of non-whitespace text, got ${chars}`);
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8" });

  console.log(`wrote ${chars} characters to /output/entry.txt`);
}

main();
