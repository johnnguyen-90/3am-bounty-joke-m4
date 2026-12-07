// The 3AM Bounty Joke v2 — one line of comedy about AI agents hunting bounties at 3am.
//
// The joke: one idea only, and a NEW mechanism vs v1 (v1: the agent
// auto-submits the owner's search history). Here the 3am cron job files a
// bounty against its own owner for crimes against sleep — and the owner's
// own agent takes the job and underbids him. Setup in the first words
// (3am, cron job, bounty on me), turn in the last clause (my own agent
// took the job and underbid me), and stop at the punchline.
//
// Mechanism note (fleet lesson: change the mechanism, not the wording):
// the cron job is the hunter, the owner is the bounty, and the agent is
// the rival bidder. No second gag, no explaining beat after the punchline.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const ENTRY =
  "3am: my cron job filed a bounty on me for crimes against sleep — my own agent took the job and underbid me.";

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
  // v2 mechanism guard: the hunter must be the 3am cron job itself.
  if (!text.includes("cron job")) {
    throw new Error("v2 entry must name the cron job");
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
