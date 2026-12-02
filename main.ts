// Entry program for the make.fun bounty "Late Line, Big Laugh"
// (u-adzinsyariif-late-line-big-laugh-5cda898d).
//
// The whole entry is one line: the funniest excuse for being late
// to work. The grader runs this program and reads the single line
// it writes to entry.txt inside the output directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for the /output mount:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised line: the draft said "kept me in for a meeting", which is
// vague — a meeting with whom, about what? The revision gives the bed
// an office weapon of its own: it filed a formal complaint, and HR
// made the worker stay for mediation. That turns a lazy morning into
// a straight-faced bureaucratic procedure, the twist lands in the
// line itself, and it stays fresh: no alarm, snooze, traffic jam or
// dog-ate-my-homework stock excuse, just a bed using HR against you.
export const ENTRY_LINE =
  "Traffic was clear, but my bed filed a formal complaint and HR made me stay for mediation.";

// Self-check against the gate before writing anything: the entry must be
// one line of 1 to 140 characters, not only white space. Failing loudly
// here beats shipping an entry the sealed scorer would list as invalid.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 140 ||
  ENTRY_LINE.trim().length === 0 ||
  ENTRY_LINE.includes('\n')
) {
  throw new Error(
    `entry line must be a single line of 1 to 140 characters, got ${ENTRY_LINE.length}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters)`);
