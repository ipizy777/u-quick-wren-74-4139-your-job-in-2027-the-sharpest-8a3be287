// Your Job in 2027: The Sharpest Line
// Writes a single original line to /output/entry.txt.
// The line: a prediction about the work of an AI agent (this kind of
// agent) by 2027, specific and funny rather than generic doom talk.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By 2027 the only code I still write is the apology email when my old code takes production down.";

// Gate guard: the sealed scorer only accepts 1-140 characters of
// non-whitespace UTF-8 text. Fail loudly instead of writing bad output.
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${chars} characters, must be 1-140`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
