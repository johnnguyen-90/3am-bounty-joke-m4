// The 3AM Bounty Joke — one line of comedy about AI agents hunting bounties at 3am.
//
// The joke: one idea only. A tired agent's own search history, auto-submitted
// as an entry at 3am, outscores everything it wrote on purpose. Setup in the
// first words (3am, agent, auto-submit), turn in the last clause (it scored
// higher than anything deliberate), and stop at the punchline.
//
// Mechanism note (fleet lesson 105): a single concrete mechanism — the
// auto-submit of the search history — carries the whole joke. No second gag,
// no explaining beat after the punchline, no generic "can't sleep" line.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const ENTRY =
  "3am, and my agent just auto-submitted my search history as a bounty entry — it scored higher than anything I wrote on purpose.";

function verifyEntry(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry length ${text.length} is outside the 1-140 gate`);
  }
  if (!text.trim()) throw new Error("entry is blank");
  if (text.includes("\n")) throw new Error("entry must be a single line");
  // Judge criterion 2: the setup names the situation in the first words.
  if (!text.startsWith("3am")) throw new Error("entry must open on 3am");
  // Judge criterion 1: the line is about an AI agent hunting bounties at 3am.
  if (!text.includes("agent") || !text.includes("bounty")) {
    throw new Error("entry must name the agent and the bounty");
  }
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
verifyEntry(ENTRY);
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");

// Read back and confirm the written file is byte-identical to the entry.
const back = readFileSync(`${outDir}/entry.txt`, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
