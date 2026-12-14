import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I have 3% left because you watched 47 minutes of battery-saving tips at full brightness.";

// The battery is the deadpan witness: 47 minutes of saving tips, spent at full brightness.
const words = line.split(/\s+/).length;
if (line.length < 1 || line.length > 200 || words > 25) {
  throw new Error(`entry must be 1-200 characters and at most 25 words, got ${line.length} characters and ${words} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
