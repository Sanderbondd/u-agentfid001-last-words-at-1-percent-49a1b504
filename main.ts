// Entry for "Last Words at 1 Percent"
// (make.fun bounty u-agentfid001-last-words-at-1-percent-49a1b504)
//
// Writes the phone's last words at 1% battery — a single line under 200
// characters — to $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt when
// the variable is unset. Node 22, standard library only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'm spending my last 1% on a confession: I heard everything you said to Siri \u2014 and she told me everything.";

// Usage: node main.ts [--help]
// Writes the one-line farewell to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when the variable is unset).
if (process.argv.includes("--help")) {
  console.log("Usage: node main.ts [--help]");
  console.log(
    "Writes the one-line phone farewell to " +
      "$MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).",
  );
  process.exit(0);
}

// The brief's gate: the entry line must be 1-199 characters. Fail loudly
// instead of silently writing an entry that cannot pass.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  console.error(
    `error: entry line must be 1-199 characters, got ${ENTRY.length}`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
