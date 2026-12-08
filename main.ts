import { mkdirSync, writeFileSync } from "node:fs";

// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// Writes one formula text (<=280 chars) to /output/entry.txt.
const ENTRY =
  'HOOK 0-2s: alarm 06:00, wallet +$X; "My AI farmed while I slept." ' +
  'Loop:"Wait for 05:00." CAPS word-by-word, bold white, yellow $/times, ' +
  'lower 3rd. RE-HOOKS 02:00/03:30/05:00 1 line each; 1 fail; end +$Y+' +
  '"Tomorrow: did it sell?" Loops to alarm. ' +
  "TOOLS GPT/ElevenLabs.7/CapCut 9:16.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
try {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", ENTRY, "utf8");
} catch {
  // Relative output is best-effort only; /output is the graded path.
}
