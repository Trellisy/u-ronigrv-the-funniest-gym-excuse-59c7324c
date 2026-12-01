import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Gym Excuse — one line, 1–200 characters.
// A real-person excuse with one specific, vivid detail (the gym bag filing
// a missing-person report) and the payoff on the last few words.
const LINE =
  "My gym bag filed a missing-person report, and honestly, after three weeks apart, I think we should respect its wishes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
