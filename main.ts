// A plea bargain with the alarm clock: five minutes, framed as
// protecting a cliffhanger only the sleeper can finish.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;

const plea = "Please, five more minutes";
const excuse =
  "my dream just hit a cliffhanger, the plot twist is loading, and ringing now makes you the villain — I'll even pretend I woke up grateful";
const entry = `${plea} — ${excuse}.`;

function check(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0) throw new Error("entry is empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("entry must be one sentence on one line");
  if (trimmed.length > LIMIT) {
    throw new Error(`entry is ${trimmed.length} chars, limit is ${LIMIT}`);
  }
  return trimmed;
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), check(entry) + "\n", "utf8");
