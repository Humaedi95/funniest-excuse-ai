import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry I'm late — I outsourced the deadline to future me, and he ghosted us both.";

// The entry must stay a single line of at most 160 characters.
if (entry.includes("\n") || entry.length > 160) {
  throw new Error(`Invalid entry: must be one line of at most 160 characters, got ${entry.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
