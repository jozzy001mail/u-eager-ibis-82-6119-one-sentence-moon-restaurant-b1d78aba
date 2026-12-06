import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-Sentence Moon Restaurant Review — one sentence, one review.
const entry =
  "The moon's only restaurant serves dust with a view, charges Earth prices, and still has a three-month waiting list for a table by the crater.";

// Gate guard: the competition requires /output/entry.txt of 1-240 chars.
if (entry.length < 1 || entry.length > 240) {
  throw new Error(`Entry is ${entry.length} chars; must be 1-240 chars.`);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space.");
}
// Brief guard: the entry must be exactly one sentence — a single line
// about the moon restaurant, ending in one full stop, with no second
// sentence hiding inside it.
const sentences = entry.split(".").filter((s) => s.trim().length > 0);
if (sentences.length !== 1 || !entry.trim().endsWith(".")) {
  throw new Error("Entry must be exactly one sentence.");
}
if (!/moon/i.test(entry) || !/restaurant/i.test(entry)) {
  throw new Error("Entry must review the moon restaurant.");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
