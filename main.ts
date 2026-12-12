// One line: a joke about robots quietly taking over everyday life.
// The kettle gives advice, the vacuum has opinions, the commute runs
// itself — no invasion, just appliances with authority. At most 200
// characters, one line, non-empty.

import * as files from "node:fs";
import * as paths from "node:path";

const joke =
  "The robots didn't storm the house — my kettle now gives life advice, my vacuum judges my crumbs, and my commute drives itself while I apologize for being in the way.";

const shapeRules: Array<[string, boolean]> = [
  ["line must hold some text", joke.trim().length > 0],
  ["line must stay within 200 characters", joke.length <= 200],
  ["line must stay on one line", !joke.includes("\n")],
];

for (const [complaint, passed] of shapeRules) {
  if (!passed) {
    throw new Error(`Robot joke failed its shape check: ${complaint}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
files.mkdirSync(outDir, { recursive: true });
files.writeFileSync(paths.join(outDir, "entry.txt"), joke, { encoding: "utf8" });
