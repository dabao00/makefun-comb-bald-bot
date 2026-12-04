import { mkdirSync, writeFileSync } from "node:fs";

// Final line: a map sold to a homing pigeon — the bird that never needs
// directions. The pitch stays dead straight (pocket map, $4.99, a backup
// plan) and the laugh lands in the last few words, when the pigeon's
// famously reliable instincts are caught taking the scenic route. It
// avoids the comb/bald-man retread entirely: a fresh absurd pair with a
// real price, a real reason and a nudge a buyer could act on. 137 chars,
// limit 199.
const ENTRY =
  "Our pocket street map, only $4.99 — because even a homing pigeon deserves a backup plan for the days its instincts take the scenic route.";

const CHAR_LIMIT = 199;
const entryLen = [...ENTRY].length;
if (ENTRY.trim().length === 0 || entryLen > CHAR_LIMIT || ENTRY.includes("\n") || ENTRY !== ENTRY.trim()) {
  console.error(
    `Invalid entry: ${entryLen} chars (limit ${CHAR_LIMIT}), must be a non-blank single line within the limit.`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
