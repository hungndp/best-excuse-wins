// Best Excuse Wins — program/v1 entry.
// Writes one deadline excuse to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP =
  "Sorry I missed the deadline — I moved it to Friday in my head, told the team,";
const TWIST = " and my boss moved his holiday for it.";
const LINE = SETUP + TWIST;

function writeEntry(dir: string, text: string): string {
  // Gate: one sentence, 1–140 characters, not only whitespace.
  const chars = [...text].length;
  if (chars < 1 || chars > 140 || text.trim().length === 0) {
    throw new Error(`entry out of gate: ${chars} chars`);
  }
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  return target;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = writeEntry(outDir, LINE);
// Read back and confirm the written file is exactly the line.
if (readFileSync(target, "utf8") !== LINE) {
  throw new Error("entry.txt read-back mismatch");
}
