// Craft notes:
// The alarm clock speaks like a weary assistant who has already handled
// your morning for you: boss notified, calendar notified, even the cold
// floor outside the blanket has been informed. Listing the floor among
// the stakeholders is the surreal beat that sells the blanket's gravity.
// The final twist blames last night-you, the eternal traitor who makes
// promises morning-you must pay for — so the clock is not the villain,
// it is merely enforcing a contract you signed with yourself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GATE = 139;

// Beats: the count, the notifications, the verdict, the betrayal.
const beats: string[] = [
  "Fifth snooze.",
  "I've told your boss, your calendar",
  "and the cold floor outside this blanket:",
  "you're not coming.",
  "Last night-you promised.",
];

const line = beats.join(" ");

if (line.trim().length === 0) throw new Error("entry line is empty");
// Revision pass: also reject a stray carriage return, so the alarm
// clock's final text is one line, like last night-you promised.
if (line.includes("\r")) throw new Error("entry must not contain CR");
if (line.includes("\n")) throw new Error("entry must be a single line");
if (line.length + 1 > GATE) {
  throw new Error(`entry is ${line.length + 1} chars incl. newline, gate is ${GATE}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
