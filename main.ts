import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Useless Invention Pitch Tank — one line, 200 characters or fewer,
// selling a completely useless everyday invention to a sharp-tongued
// investor: a Bluetooth toaster that toasts your bread remotely, then
// serves it three days late and stone cold. The absurdity is specific
// and followed through: remote toasting is real convenience, ruined on
// delivery — three days late, the toast is not just cold, it is history.
// "From your couch" beats "from anywhere in the house": a concrete,
// lazy image the investor can see, and a tighter setup that wastes
// no words before the payoff. The close "Yours for just $299."
// beats a bare price tag: it is the desperate-confident investor
// voice the brief asks for, selling the useless thing right to the
// end instead of trailing off after the joke.
const ENTRY =
  "Investors, meet the Bluetooth Toaster: it toasts your bread from your couch, then delivers it three days late and stone cold. Yours for just $299.";

// Guard the gate: the entry must stay inside its 200-character cap and
// stay a single non-empty line, since the judge reads exactly one line.
// It must also have no leading or trailing whitespace, so the judge
// reads exactly the line as written — no padding, no stray newline.
// Reject hidden characters (CR, tab, non-breaking space) that the judge
// would read as padding or a line break. The non-breaking space is
// written as an explicit \u00A0 escape so it can never hide as an
// invisible literal inside the character class again.
if (/[\r\t\u00A0]/.test(ENTRY)) {
  throw new Error("entry contains hidden characters");
}

if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  !ENTRY.trim() ||
  ENTRY !== ENTRY.trim() ||
  ENTRY.includes("\n")
) {
  throw new Error(`entry is ${ENTRY.length} characters, cap is 200`);
}

// The grader bind-mounts /output: never remove the directory itself,
// only write the entry file inside it. The output directory can be
// overridden with MAKEFUN_OUTPUT_DIR for local testing; it defaults
// to /output, exactly where the grader expects the file.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, ENTRY, "utf8");

// Verify the write round-trips byte for byte, and log the digest so
// the two runs can be compared by hash as well as by bytes.
if (readFileSync(`${OUT_DIR}/entry.txt`, "utf8") !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY after writing");
}
console.log(`wrote entry.txt: ${ENTRY.length} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes, sha256 ${createHash("sha256").update(ENTRY, "utf8").digest("hex")}`);
