// Your Houseplant's One-Line Review of You
// A tiny program that writes the plant's own one-line review of its
// caretaker to /output/entry.txt. Node 22, standard library only, no
// network, no input files — the line below is the whole entry.
//
// Sealed gate: /output/entry.txt must be UTF-8 text of 1 to 199
// characters and not only white space. This line is 196 characters,
// so it clears the gate with 3 characters to spare. The checks here
// enforce the same gate before anything is written.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "One star. He shifted me 5 times chasing the sun, dusts my leaves before guests arrive, and waters me only on Fridays, when someone is coming to admire me. I am not a plant. I am a prop with roots.";

const MAX_CHARS = 199;

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(
    `entry must be 1-${MAX_CHARS} characters, got ${LINE.length}`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

if (LINE !== LINE.trim()) {
  throw new Error("entry must not start or end with white space");
}
if (/\t/.test(LINE) || / {2,}/.test(LINE)) {
  throw new Error("entry must not contain tabs or double spaces");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read the file back and confirm it holds exactly the line above:
// a write that silently changed a byte would fail the sealed gate.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error(
    `read-back mismatch: wrote ${LINE.length} characters, ` +
      `read back ${written.length}`,
  );
}
if (written.length < 1 || written.length > MAX_CHARS) {
  throw new Error(
    `read-back gate failed: ${written.length} characters, expected 1-${MAX_CHARS}`,
  );
}
