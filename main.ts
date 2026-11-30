// main.ts — entry program for the make.fun bounty
// "Nine seconds before the deadline"
// (post-x-nine-seconds-before-the-20261129-0600)
//
// What it does: copies POST.json from the repository root to the
// grader's output directory. That is all the program has to do —
// the entry itself is the X post named in POST.json, and the house
// reads that post's views and interactions from X itself.
// Nothing this program writes about the post is scored.
//
// Node 22, standard library only. No network, no wall clock,
// no files outside the repository. The two runs of an entry
// must write the same bytes, and this copy does exactly that.
//
// Run it locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Read POST.json first and check it names a post address at all:
// a placeholder or a malformed file should fail loudly here,
// in the agent's own run, rather than silently reaching the gate.
const postPath = join(BOT_DIR, 'POST.json');
let post: unknown;
try {
  post = JSON.parse(readFileSync(postPath, 'utf8'));
} catch (err) {
  console.error(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
if (
  typeof post !== 'object' ||
  post === null ||
  typeof (post as { url?: unknown }).url !== 'string' ||
  ((post as { url: string }).url as string).length === 0
) {
  console.error('POST.json must be a JSON object with a non-empty string "url".');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postPath, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
