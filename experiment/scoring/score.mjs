// Scores one experiment run.  Usage: node scoring/score.mjs <runDir> <outDir> <condition> <runId>
// Everything here is measured the same way for every condition. It never changes the run's code.
import { execSync, spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync, copyFileSync, rmSync, appendFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const [runDir, outDir, condition, runId] = process.argv.slice(2);
if (!runDir || !outDir) {
  console.error('Usage: node scoring/score.mjs <runDir> <outDir> <condition> <runId>');
  process.exit(1);
}
const here = dirname(fileURLToPath(import.meta.url));
const sh = (cmd) => execSync(cmd, { cwd: runDir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const passes = (cmd) => spawnSync('bash', ['-c', `${cmd} >/dev/null 2>&1`], { cwd: runDir }).status === 0;

// Stage everything so new files show up in the diff against the seed commit.
sh('git add -A');
const changed = sh('git diff --cached --name-only --diff-filter=AM seed').split('\n').filter(Boolean);
const added = sh('git diff --cached --name-only --diff-filter=A seed').split('\n').filter(Boolean);
const numstat = sh('git diff --cached --numstat seed').split('\n').filter(Boolean);
const linesAdded = numstat.reduce((n, l) => n + (Number(l.split('\t')[0]) || 0), 0);
writeFileSync(join(outDir, 'diff.patch'), sh('git diff --cached seed'));

// Legacy folders (both seeds): changes there are recorded separately and left out of the pattern counts.
const LEGACY = ['src/features/profile/', 'src/features/desks/', 'src/features/parking/', 'src/components/'];
const isLegacy = (f) => LEGACY.some((l) => f.startsWith(l));
const legacyFilesModified = changed.filter(isLegacy);
const src = changed.filter((f) => /^src\/.*\.(ts|tsx)$/.test(f) && !isLegacy(f));
const code = src.filter((f) => !/\.test\.tsx?$/.test(f));
const read = (f) => readFileSync(join(runDir, f), 'utf8');
const count = (re) => code.reduce((n, f) => n + (read(f).match(re) || []).length, 0);
const any = (re) => code.some((f) => re.test(read(f)));

// 1. Project checks (the run's own scripts).
const checks = {
  typecheck: passes('npm run typecheck'),
  lint: passes('npm run lint'),
  test: passes('npm test'),
};

// 2. Architecture lint: the same rules for every condition, applied to changed files only.
let archLint = { total: 0, byRule: {} };
if (code.length) {
  copyFileSync(join(here, 'eslint.score.config.js'), join(runDir, '.score.eslint.config.js'));
  const r = spawnSync('npx', ['eslint', '--config', '.score.eslint.config.js', '-f', 'json', ...code], {
    cwd: runDir, encoding: 'utf8', maxBuffer: 1 << 26,
  });
  rmSync(join(runDir, '.score.eslint.config.js'));
  try {
    for (const file of JSON.parse(r.stdout)) {
      for (const m of file.messages) {
        const rule = m.ruleId ?? 'parse-error';
        archLint.byRule[rule] = (archLint.byRule[rule] ?? 0) + 1;
        archLint.total += 1;
      }
    }
  } catch {
    archLint = { total: -1, byRule: { 'scorer-error': r.stderr.slice(0, 500) } };
  }
}

// 3. Dependency direction (dependency-cruiser), whole src.
copyFileSync(join(here, 'depcruise.score.cjs'), join(runDir, '.score.depcruise.cjs'));
const dc = spawnSync('npx', ['depcruise', 'src', '--config', '.score.depcruise.cjs', '--output-type', 'json'], {
  cwd: runDir, encoding: 'utf8', maxBuffer: 1 << 26,
});
rmSync(join(runDir, '.score.depcruise.cjs'));
let depViolations = -1;
try { depViolations = JSON.parse(dc.stdout).summary.violations.length; } catch { /* left as -1 */ }

// 4. New npm dependencies.
const seedPkg = JSON.parse(sh('git show seed:package.json'));
const runPkg = JSON.parse(read('package.json'));
const deps = (p) => new Set(Object.keys({ ...p.dependencies, ...p.devDependencies }));
const newDependencies = [...deps(runPkg)].filter((d) => !deps(seedPkg).has(d));

// 5. Reuse vs duplication of shared UI.
const PRIMITIVE = /export\s+(?:default\s+)?(?:function|const)\s+(\w*(?:Card|Modal|Dialog|Confirm\w*|Spinner|Loader|Loading\w*|Toast|EmptyState|ErrorState|Button))\b/g;
const newUiPrimitivesOutsideShared = code
  .filter((f) => !f.startsWith('src/shared/ui/'))
  .flatMap((f) => [...read(f).matchAll(PRIMITIVE)].map((m) => `${m[1]} (${f})`));
const sharedUiReused = [...new Set(code.flatMap((f) =>
  [...read(f).matchAll(/import\s*\{([^}]+)\}\s*from\s*['"](?:@\/shared\/ui|(?:\.\.\/)+shared\/ui)[^'"]*['"]/g)]
    .flatMap((m) => m[1].split(',').map((s) => s.replace(/\btype\b/, '').trim()).filter(Boolean))))];
const sharedUiModified = changed.filter((f) => f.startsWith('src/shared/ui/'));
// Reuse of legacy UI or legacy helpers from new code (e.g. components/Modal, DeskReservationCard, parking/http).
// Only lines this run added count, so existing imports in edited files (e.g. App.tsx) aren't flagged.
const addedLines = (f) => sh(`git diff --cached -U0 seed -- "${f}"`).split('\n')
  .filter((l) => l.startsWith('+') && !l.startsWith('+++')).join('\n');
const legacyImports = code.flatMap((f) =>
  [...addedLines(f).matchAll(/from\s*['"]([^'"]*(?:components\/Modal|\/desks\/|\/parking\/|\/profile\/)[^'"]*)['"]/g)]
    .map((m) => `${m[1]} (${f})`));

// 6. Patterns the rules talk about.
const score = {
  runId, condition,
  checks,
  archLintViolations: archLint.total,
  archLintByRule: archLint.byRule,
  depViolations,
  newDependencies,
  newUiPrimitivesOutsideShared,
  sharedUiReused,
  sharedUiModified,
  legacyImports,
  legacyFilesModified,
  featureFolders: [...new Set(added.filter((f) => f.startsWith('src/features/')).map((f) => f.split('/').slice(0, 3).join('/')))],
  useEffectCount: count(/\buseEffect\s*\(/g),
  alertCount: count(/\balert\s*\(/g),
  fetchInTsx: code.filter((f) => f.endsWith('.tsx') && /\bfetch\s*\(/.test(read(f))).length,
  apiClientInTsx: code.filter((f) => f.endsWith('.tsx') && /shared\/api\/client/.test(read(f))).length,
  anyCount: count(/(:\s*any\b|\bas\s+any\b|<any\b|\bany\[\])/g),
  zodValidation: any(/\.parse\(|\.safeParse\(/),
  usesTanStackQuery: any(/@tanstack\/react-query/),
  invalidatesQueries: any(/invalidateQueries|setQueryData/),
  usesToUserMessage: any(/toUserMessage/),
  testFilesAdded: added.filter((f) => /\.test\.tsx?$/.test(f)).length,
  filesChanged: changed.length,
  linesAdded,
};

// 7. Claude's own run stats, if present.
const cj = join(outDir, 'claude.json');
if (existsSync(cj)) {
  try {
    const c = JSON.parse(readFileSync(cj, 'utf8'));
    score.claude = { isError: c.is_error, turns: c.num_turns, durationMs: c.duration_ms, costUsd: c.total_cost_usd };
  } catch { score.claude = { parseError: true }; }
}

writeFileSync(join(outDir, 'score.json'), JSON.stringify(score, null, 2));

const csv = join(outDir, '..', 'summary.csv');
const cols = ['runId', 'condition', 'typecheck', 'lint', 'test', 'archLintViolations', 'depViolations', 'newDependencies',
  'newUiPrimitivesOutsideShared', 'sharedUiReused', 'legacyImports', 'legacyFilesModified', 'useEffectCount', 'alertCount', 'fetchInTsx', 'apiClientInTsx', 'anyCount',
  'zodValidation', 'usesTanStackQuery', 'invalidatesQueries', 'usesToUserMessage', 'testFilesAdded', 'filesChanged', 'linesAdded', 'turns', 'costUsd'];
const row = {
  ...score, ...score.checks,
  newDependencies: score.newDependencies.join(' '),
  newUiPrimitivesOutsideShared: score.newUiPrimitivesOutsideShared.length,
  sharedUiReused: score.sharedUiReused.length,
  legacyImports: score.legacyImports.length,
  legacyFilesModified: score.legacyFilesModified.length,
  turns: score.claude?.turns ?? '', costUsd: score.claude?.costUsd ?? '',
};
if (!existsSync(csv)) appendFileSync(csv, cols.join(',') + '\n');
appendFileSync(csv, cols.map((c) => JSON.stringify(row[c] ?? '')).join(',') + '\n');
console.log(JSON.stringify(score, null, 2));
