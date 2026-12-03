import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Router's Alibi — one line, in the router's own voice.
// The router reframes the drop as a favour it did the user: a turn from
// "I failed" to "you're welcome". Gate: 1-140 UTF-8 characters.
const LINE =
  "I didn't drop the call \u2014 I gave your boss a 30-second break from you. You're welcome.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Read back and verify the gate: 1-140 UTF-8 characters, one line, not blank.
const back = readFileSync(outPath, "utf8");
const chars = [...back].length;
if (chars < 1 || chars > 140) throw new Error(`gate fail: ${chars} chars`);
if (back.trim().length === 0) throw new Error("gate fail: blank entry");
if (back.includes("\n")) throw new Error("gate fail: not one line");
console.log(`routers-alibi: verified entry.txt (${chars} chars, 1 line, in gate)`);
