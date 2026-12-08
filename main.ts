// One Bold Line: Crypto and AI Predictions for 2027 — entry "The Robot Boss".
//
// The bounty judges a single line: a bold prediction for crypto and AI in
// 2027 that is specific enough to be checkable. This entrypoint writes the
// chosen prediction to entry.txt inside MAKEFUN_OUTPUT_DIR so the grader
// can pick it up, using node:fs only (the grading server runs node, not bun).

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call: an AI agent becomes an employer of humans, paying more than a
// thousand people in crypto for physical-world tasks. It commits to a
// counted milestone (1,000+ humans on an agent's crypto payroll) inside a
// named mechanism (agent wallets paying for real-world labor), which is
// the labor market inverting: the tool becomes the boss. Agent task
// markets and agent wallets already exist, so the boldness is earned
// rather than absurd, while the outcome would still surprise most readers.
// The gate allows 1-200 characters; this line is 155, one statement.
const ROBOT_BOSS_PREDICTION =
  "By December 2027, an AI agent will be paying more than 1,000 humans in crypto to do the physical tasks it cannot \u2014 the labor market will have a robot boss.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ROBOT_BOSS_PREDICTION + "\n", "utf8");
  chmodSync(outPath, 0o644);
}

main();
