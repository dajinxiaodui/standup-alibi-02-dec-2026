// Entry for u-lively-coyote-81-standup-alibi-sprint-7a5a6101: writes one
// short excuse for missing the morning standup to /output/entry.txt.
// Deterministic, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original sentence: an excuse for missing the morning standup.
// Creative choice: the twist escalates from a toddler prank to the police
// being called, so the payoff lands inside the sentence and the detail
// (the Paw Patrol theme at full volume) makes it concrete and vivid.
// Revision after first run: "called the police on me" instead of "called
// the police" - the extra "on me" puts the speaker personally in trouble,
// which sharpens the payoff without breaking the one-breath flow.
const line =
  "I missed standup because my toddler set my alarm to the Paw Patrol theme at full volume, and the neighbours called the police on me before I could find the off switch.";

// Gate: entry.txt must be UTF-8 text of 1 to 180 characters, not only
// whitespace - an entry outside the gate is never judged.
assert.ok(line.length >= 1 && line.length <= 180, `entry.txt gate is 1-180 characters; this excuse is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
