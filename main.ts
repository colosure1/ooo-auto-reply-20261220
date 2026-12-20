// Out-of-office auto-reply entry: one line, 200 characters or fewer.
// The joke: the inbox is left unattended together with the sender's
// confidence, and the word URGENT only upgrades how fast future-me
// gets to ignore the message.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Out of office: I have left my inbox unattended with my confidence. Urgent? Add 'URGENT' so future me can ignore it with priority.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry ready: ${line.length} characters`);
