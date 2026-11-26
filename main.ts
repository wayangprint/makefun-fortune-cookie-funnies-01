// Fortune Cookie Funnies for Engineers — one-line entry writer.
//
// The entry is produced by a small four-stage pipeline, each stage its own
// function so the flow is easy to follow and to test in isolation:
//
//   1. buildLine      — normalise the raw fortune into one clean line.
//   2. validateLine   — enforce the competition gate (1-120 chars, no
//                        line breaks) before anything is written.
//   3. writeLine      — persist the validated line as entry.txt.
//   4. main           — wire the stages together, then echo the line.
//
// The fortune is a single fixed string: the same bytes go to stdout and to
// entry.txt on every run. Nothing here reads the clock, the network, or any
// random source, so repeated runs cannot drift apart, and validation runs
// before the write, so a bad line can never leave a stale file behind.
//
// Where the file lands (decided inside writeLine, in priority order):
//   - MAKEFUN_OUTPUT_DIR when that variable is set (the grading sandbox
//     sets it to /output, and per-run scratch dirs are used while
//     verifying determinism), otherwise /output when that directory
//     already exists (the grading sandbox case), otherwise next to this
//     script (entry.txt in the repo folder, local runs only). The script
//     folder is never written when an output folder is available: the
//     grading sandbox mounts the repository read-only, so a write there
//     would throw and fail the run.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The fortune itself. Kept as one literal so the entry bytes are obvious
// at a glance; buildLine only ever collapses stray whitespace, it never
// adds, removes, or reorders words.
const FORTUNE_TEXT =
  "The bug you cannot reproduce will demo itself perfectly in front of your manager.";

// Stage 1 — build. Collapse any run of whitespace (spaces, tabs, newlines
// inside the literal) to a single space and trim both ends, so the result
// is one clean line with no trailing newline ever written.
function buildLine(rawFortune: string): string {
  return rawFortune.replace(/\s+/g, " ").trim();
}

// Stage 2 — validate. The competition gate: exactly one line of 1-120
// characters. Throws before any file is touched, so a rejected line
// produces no output at all instead of a half-written entry.
function validateLine(candidate: string): void {
  if (candidate.length < 1 || candidate.length > 120) {
    throw new Error(
      `entry must be 1-120 characters, got ${candidate.length}`,
    );
  }
  if (/[\r\n]/.test(candidate)) {
    throw new Error("entry must be a single line with no line breaks");
  }
}

// Stage 3a — locate the output folder. An explicit environment override
// wins; otherwise the sandbox's /output wins when present; otherwise the
// directory holding this script is the local fallback.
function resolveOutputDirectory(): string {
  const override = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
  if (override.length > 0) {
    return override;
  }
  if (existsSync("/output")) {
    return "/output";
  }
  return new URL(".", import.meta.url).pathname;
}

// Stage 3b — write. Creates the folder when needed and writes the line
// exactly as validated, with no trailing newline appended.
function writeLine(validatedLine: string): void {
  const folder = resolveOutputDirectory();
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "entry.txt"), validatedLine, "utf8");
}

// Stage 4 — orchestrate: build, validate, write, then echo the entry to
// stdout so the run's result is visible in the log as well as on disk.
function main(): void {
  const entryLine = buildLine(FORTUNE_TEXT);
  validateLine(entryLine);
  writeLine(entryLine);
  console.log(entryLine);
}

main();
