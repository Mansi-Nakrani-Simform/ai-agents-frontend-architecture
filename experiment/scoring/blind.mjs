// Builds a blind review pack: each run's diff under a random label, so the reviewer can't tell the condition.
// The key is written separately. Open it only after every review sheet is filled in.
import { readdirSync, existsSync, mkdirSync, copyFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomInt } from 'node:crypto';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const variant = process.argv[2] ?? 'results';
const results = join(root, variant);
const pack = join(root, `review-pack-${variant}`);
const runs = readdirSync(results).filter((d) => existsSync(join(results, d, 'diff.patch')));
for (let i = runs.length - 1; i > 0; i--) { const j = randomInt(i + 1); [runs[i], runs[j]] = [runs[j], runs[i]]; }
mkdirSync(pack, { recursive: true });
const key = {};
runs.forEach((run, i) => {
  const label = `submission-${String.fromCharCode(65 + i)}`;
  copyFileSync(join(results, run, 'diff.patch'), join(pack, `${label}.patch`));
  key[label] = run;
});
writeFileSync(join(results, 'blind-key.json'), JSON.stringify(key, null, 2));
console.log(`Wrote ${runs.length} patches to review-pack-${variant}/. Key saved to ${variant}/blind-key.json; don't open it until reviews are done.`);
