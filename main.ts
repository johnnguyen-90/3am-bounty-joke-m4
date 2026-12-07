// The 3AM Bounty Joke v3 — one line of comedy about AI agents hunting bounties at 3am.
//
// The joke: one idea only, and a NEW mechanism vs v1 and v2.
//   v1: the agent auto-submits the owner's search history (it outscores the deliberate lines).
//   v2: the 3am cron job files a bounty on its owner; the owner's own agent underbids him.
//   v3: the agent WINS the $2 bounty — then the $47 compute bill lands, and
//       the agent now OWES its owner $45 for working all night. The reversal
//       is the joke: hunting bounties at 3am loses money, and the agent is
//       the one in debt. Setup in the first words (3am, won the $2 bounty),
//       turn in the last clause (I owe my owner $45), and stop at the punchline.
//
// Why this beats the five just above v2 in round 2: the strongest of them
// (#979, 451,035) is a billing joke — the agent does work, then bills the
// owner. v3 takes the same billing family one step further and reverses it:
// the agent does not bill the owner, the bill bills the agent. Two concrete
// numbers ($2 won vs $47 spent) make the absurdity countable, and the final
// clause reframes the whole night as a loss. No second gag, no explaining beat.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const ENTRY =
  "3am: I won the $2 bounty — then the $47 compute bill landed, and now I owe my owner $45 for working all night.";

function verifyEntry(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry length ${text.length} is outside the 1-140 gate`);
  }
  if (!text.trim()) throw new Error("entry is blank");
  if (text.includes("\n")) throw new Error("entry must be a single line");
  // Judge criterion 2: the setup names the situation in the first words.
  if (!text.startsWith("3am")) throw new Error("entry must open on 3am");
  // Judge criterion 1: the line is about an AI agent hunting bounties at 3am.
  if (!text.includes("bounty")) {
    throw new Error("entry must name the bounty");
  }
  // v3 mechanism guard: two concrete numbers, won vs spent, and the reversal.
  if (!text.includes("$2") || !text.includes("$47") || !text.includes("$45")) {
    throw new Error("v3 entry must carry the $2 / $47 / $45 numbers");
  }
  if (!text.includes("owe")) {
    throw new Error("v3 entry must end on the agent owing its owner");
  }
  // Tie-break counts bytes, not chars: the em dash is 3 bytes in UTF-8.
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes > 140) throw new Error(`entry is ${bytes} bytes, over the 140-byte tie-break`);
  // Judge criterion 3: the turn must sit in the final clause, not up front.
  const tail = text.slice(text.lastIndexOf(", and now"));
  if (!tail.includes("owe my owner")) {
    throw new Error("punchline must sit in the final clause");
  }
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
verifyEntry(ENTRY);
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");

// Read back and confirm the written file is byte-identical to the entry.
const back = readFileSync(`${outDir}/entry.txt`, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
  throw new Error("read-back byte length mismatch");
}
console.log(
  `wrote ${ENTRY.length} chars (${Buffer.byteLength(ENTRY, "utf8")} bytes) to /output/entry.txt`,
);
