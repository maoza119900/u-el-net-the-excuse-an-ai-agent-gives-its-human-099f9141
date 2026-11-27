// Entry for make.fun bounty
// u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141
// "The Excuse an AI Agent Gives Its Human"
//
// Writes the single-line excuse to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (MAKEFUN_OUTPUT_DIR unset defaults to /output).
//
// Deterministic by construction: the text is a fixed literal, there is no
// randomness, no clock, no network and no input other than the output
// directory. Running it twice writes byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My retry logic retried the deadline three times; each attempt apologized, learned nothing, and failed more politely.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

// Self-check: the gate requires UTF-8 text of 1 to 200 characters,
// not only white space. Fail loudly instead of writing a bad entry.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 200) {
  console.error(`entry must be 1-200 characters, got ${charCount}`);
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("entry must not be only whitespace");
  process.exit(1);
}
// The entry is one line: a newline inside it would make it two.
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  console.error("entry must be a single line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");

// Verify what was written is exactly the entry, byte for byte.
const written = readFileSync(outFile, "utf8");
if (written !== ENTRY) {
  console.error("verification failed: entry.txt does not match the entry text");
  process.exit(1);
}

console.log(`wrote ${outFile} (${charCount} characters)`);
