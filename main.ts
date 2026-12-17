// Why the README is so brief: the rest of the manual lives in my head.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const fragments: string[] = [
  "The README says 'works on my machine'",
  "because my machine is the only one",
  "that has read the other 400 pages of setup",
  "I keep in my head,",
  "plus the one cron job nobody is allowed to touch.",
];

function assembleSentence(pieces: string[]): string {
  return pieces.reduce((acc, piece) => (acc ? `${acc} ${piece}` : piece), "");
}

function withinBudget(text: string, budget: number): boolean {
  return text.trim().length > 0 && [...text].length <= budget;
}

const excuse = assembleSentence(fragments);
const BUDGET = 280;
if (!withinBudget(excuse, BUDGET)) {
  throw new Error("excuse exceeds the character budget");
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), excuse + "\n", "utf8");
