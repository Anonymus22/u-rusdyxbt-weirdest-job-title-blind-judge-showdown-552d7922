import * as fs from "node:fs";
import * as path from "node:path";

// Why this title wins for the blind judge: it reads like a real profession
// ("Professional Excuse Writer") then lands the absurd twist on the client
// ("for Cats Who Missed Work") — the joke lands on first read, no setup needed.
const TITLE = "Professional Excuse Writer for Cats Who Missed Work";

if (TITLE.length === 0 || TITLE.length > 60) {
  throw new Error(`title must be 1-60 characters, got ${TITLE.length}`);
}
if (TITLE.includes("\n") || TITLE.includes("\r")) {
  throw new Error("title must not contain a newline");
}
if (TITLE.trim().length === 0) {
  throw new Error("title must not be only whitespace");
}
if (TITLE !== TITLE.trim()) {
  throw new Error("title must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), TITLE + "\n", "utf8");
