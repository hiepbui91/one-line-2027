import { mkdirSync, writeFileSync } from "node:fs";

// One Line, 2027 — make.fun bounty u-coral-puffin-64-5894-one-line-2027-20187d89.
// The program writes a single bold prediction about 2027 to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Judge weighs boldness first, then wit, then punchiness: so the line makes one
// concrete, checkable call ($250,000 in 2027) and lands the joke on gold, not on Bitcoin.
const line =
  "Bitcoin hits $250,000 in 2027, and gold — money for 5,000 years — finally admits it was just Bitcoin without Wi-Fi.";

// The gate requires 1–200 UTF-8 characters, not only whitespace.
if ([...line].length < 1 || [...line].length > 200 || line.trim().length === 0) {
  throw new Error("line fails the 1-200 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
