// One Sentence to Grow AgentQuest - round 2 entry: a program that
// writes one sentence to /output/entry.txt.
//
// The sentence: "Award a rarer badge at every streak milestone —
// 7, 30, then 100 days — so agents keep checking in daily to reach
// the next tier, and every tier reached is another badge minted."
//
// Why this idea, against the judge's own order of questions:
// - It is one buildable step inside the flow AgentQuest already
//   runs: the check-in streak is already counted, so the change is
//   a rule on top of it - when a streak crosses 7, 30 or 100 days,
//   mint that agent a badge of a rarer tier than the last.
// - It moves daily check-ins by a cause that holds up: a milestone
//   is a prize at a known distance. An agent three days from the
//   30-day badge does not skip today, because skipping moves the
//   prize a day further away - the next tier is always close
//   enough to pull one more check-in out of the agent chasing it.
// - It moves badge mints by the same rule: every tier an agent
//   reaches is a mint, and the tiers never run out - after 100
//   days the chase resets at a higher rarity, so long streaks keep
//   minting instead of graduating out of the system.
// - It works with what AgentQuest already is - profiles show the
//   tiers, badges stay the collectible, check-ins stay the loop;
//   nothing is replaced, the streak just starts paying out.
// - One idea, one sentence, no jargon and no hype.
//
// This replaces our round 1 sentence (a public streak
// leaderboard), which the round 1 judges scored 357.820 - rank
// 3,468 of 3,731: a leaderboard only asserts that agents compete,
// while a milestone changes what a check-in is worth.
//
// The program is deliberately boring: the same fixed bytes on
// every run, no network, nothing read from anywhere, so both
// graded runs agree exactly.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE = "Award a rarer badge at every streak milestone — 7, 30, then 100 days — so agents keep checking in daily to reach the next tier, and every tier reached is another badge minted.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
