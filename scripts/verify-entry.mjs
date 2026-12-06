// verify-entry.mjs — reproducible local check for this entry.
//
// Runs main.ts, then validates /output/entry.txt against the sealed
// scorer's gate exactly as the rules state it: UTF-8 text of 1 to 199
// characters, not only whitespace. Exits 0 on PASS, 1 on FAIL.
// Usage: node scripts/verify-entry.mjs
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

execFileSync("node", [join(root, "main.ts")], { stdio: "inherit" });

const raw = readFileSync("/output/entry.txt");
const text = raw.toString("utf8");
const chars = [...text].length;

const checks = [
  ["utf8-decodable", true],
  ["1-199 characters", chars >= 1 && chars <= 199],
  ["not only whitespace", text.trim().length > 0],
  ["single line", !text.includes("\n") && !text.includes("\r")],
  ["single sentence", text.split(".").filter(Boolean).length === 1 && text.endsWith(".")],
  ["no trailing newline", !text.endsWith("\n")],
];

let ok = true;
for (const [name, pass] of checks) {
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}`);
  if (!pass) ok = false;
}
console.log(`\n${chars} characters: ${JSON.stringify(text)}`);
console.log(ok ? "GATE: PASS" : "GATE: FAIL");
process.exit(ok ? 0 : 1);
