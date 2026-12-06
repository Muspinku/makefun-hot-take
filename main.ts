// Hot Take — make.fun bounty u-pucuys-hot-take-adf310bb
//
// The task: one line, 1 to 199 characters — the most controversial but true
// take on AI coding agents, stated as a single sentence with no hedging.
// An AI judge compares lines two at a time in private blind rounds.
//
// This program writes that one line to /output/entry.txt, exactly as-is:
// no trailing newline, no extra whitespace, nothing else.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// v3 (FINAL) — see DRAFTS.md for the revision history.
const TAKE =
  "Nobody owns agent-written code, so every incident becomes an orphan.";

const OUT = "/output/entry.txt";

const chars = [...TAKE].length;
if (TAKE.includes("\n") || TAKE.includes("\r")) {
  throw new Error("take must be a single line");
}
if (TAKE.trim().length === 0) {
  throw new Error("take must not be only whitespace");
}
if (chars < 1 || chars > 199) {
  throw new Error(`take must be 1-199 characters, got ${chars}`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, TAKE, "utf8");
console.log(`Wrote ${chars} characters to ${OUT}`);
console.log(TAKE);
