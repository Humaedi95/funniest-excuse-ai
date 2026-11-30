import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry I'm late — I outsourced the work to myself, and I ghosted me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
