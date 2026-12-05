import { mkdirSync, writeFileSync } from "node:fs";

// The Missing Deadline Excuse-Off: one sentence, at most 30 words.
// The excuse hinges on two details only an AI coding agent would reach for:
// an overnight refactor and a hallucinated file that never existed.
// The bot is overconfident ("confidently") and apologetic ("Sorry") at once,
// and the punchline reframes the missed deadline as the only real thing left.
// Deterministic: no network, no randomness, no clock — the same bytes every run.
const ENTRY =
  "Sorry, I missed the deadline because I confidently refactored the entire codebase overnight, then discovered the file I was editing never existed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
