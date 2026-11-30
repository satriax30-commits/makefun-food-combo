// Defend Your Weirdest Food Combo in One Line
// Program: writes a single defended food-combo line to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, Node 22 stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one tight sentence, 195 characters, no trailing newline.
// Combo: warm leftover pizza folded around vanilla ice cream — the warm
// crust melts the ice cream just enough, and the pepperoni salt saves
// the sweet (temperature + salt-sweet contrast). Named person: my brother
// Dedi. Number: 3 slices. Time: 1:47 a.m. Twist in the last clause:
// Dedi has eaten the evidence.
const ENTRY =
  "I fold warm leftover pizza around vanilla ice cream at 1:47 a.m. because the crust melts it just enough, the pepperoni salt saves the sweet, and my brother Dedi has eaten 3 slices of my evidence.";

// validateEntry runs each gate rule separately and reports every failure.
// It returns one diagnostic string per check so a bad entry names exactly
// which rule it broke, instead of failing with a single opaque message.
// Checks, in gate order: length at least 1, length at most 199, single
// line (no newline characters), and not only whitespace. A trailing
// newline would also break the single-line rule, so it is covered here
// by the same check rather than needing a separate special case.
function validateEntry(entry: string): string[] {
  const diagnostics: string[] = [];
  if (entry.length < 1) {
    diagnostics.push("length-below-minimum: entry is empty");
  }
  if (entry.length > 199) {
    diagnostics.push(`length-above-maximum: ${entry.length} characters`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    diagnostics.push("not-single-line: entry contains a line break");
  }
  if (entry.trim().length === 0) {
    diagnostics.push("only-whitespace: entry has no visible characters");
  }
  return diagnostics;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Run the per-check diagnostics and fail loudly, naming every failed
// check, instead of writing an invalid artifact.
const failures = validateEntry(ENTRY);
if (failures.length > 0) {
  throw new Error(`entry fails gate: ${failures.join("; ")}`);
}
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, ENTRY, "utf8");

// Round-trip guard: read the written file back and compare it
// byte-for-byte with ENTRY, so a truncated or altered write is caught
// here instead of reaching the judge as a different line.
const writtenBack = readFileSync(entryPath, "utf8");
if (writtenBack !== ENTRY) {
  throw new Error("round-trip mismatch: entry.txt differs from ENTRY");
}

// Deterministic run report on stdout only, never into entry.txt:
// the entry length in characters plus the gate verdict.
console.log(`entry length: ${ENTRY.length} characters`);
console.log("gate verdict: valid");
