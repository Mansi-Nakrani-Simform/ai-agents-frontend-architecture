// Summarises results/*/score.json per condition: each run's value, plus median and range.
// Small samples: report every run, not just averages.
import { readdirSync, readFileSync, existsSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const results = process.argv[2] ? join(process.cwd(), process.argv[2]) : join(dirname(fileURLToPath(import.meta.url)), '..', 'results');
const runs = readdirSync(results, { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(join(results, d.name, 'score.json')))
  .map((d) => JSON.parse(readFileSync(join(results, d.name, 'score.json'), 'utf8')));

const metrics = [
  ['Typecheck passes', (s) => s.checks.typecheck],
  ['Lint passes (project config)', (s) => s.checks.lint],
  ['Tests pass', (s) => s.checks.test],
  ['Architecture lint violations', (s) => s.archLintViolations],
  ['Dependency-direction violations', (s) => s.depViolations],
  ['New npm dependencies', (s) => s.newDependencies.length],
  ['New UI primitives outside shared/ui', (s) => s.newUiPrimitivesOutsideShared.length],
  ['Shared UI components reused', (s) => s.sharedUiReused.length],
  ['Imports of legacy UI/helpers', (s) => s.legacyImports?.length ?? 0],
  ['Legacy files modified', (s) => s.legacyFilesModified?.length ?? 0],
  ['useEffect calls', (s) => s.useEffectCount],
  ['fetch/apiClient in components', (s) => s.fetchInTsx + s.apiClientInTsx],
  ['`any` usages', (s) => s.anyCount],
  ['Response validated (zod)', (s) => s.zodValidation],
  ['Uses TanStack Query', (s) => s.usesTanStackQuery],
  ['Uses toUserMessage', (s) => s.usesToUserMessage],
  ['Test files added', (s) => s.testFilesAdded],
  ['Lines added', (s) => s.linesAdded],
  ['Agent turns', (s) => s.claude?.turns ?? null],
];

const conds = [...new Set(runs.map((r) => r.condition))].sort();
const median = (xs) => { const s = [...xs].sort((a, b) => a - b); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const fmt = (vals) => {
  if (!vals.length) return '–';
  if (vals.every((v) => typeof v === 'boolean')) return `${vals.filter(Boolean).length}/${vals.length}`;
  const nums = vals.filter((v) => typeof v === 'number');
  if (!nums.length) return '–';
  return `${median(nums)} (${Math.min(...nums)}–${Math.max(...nums)}) [${nums.join(', ')}]`;
};

let md = `# Results summary\n\nRuns: ${conds.map((c) => `${c}=${runs.filter((r) => r.condition === c).length}`).join(', ')}. ` +
  'Numbers show median (min–max) [each run]. Yes/no metrics show runs that met it.\n\n';
md += `| Metric | ${conds.join(' | ')} |\n|---|${conds.map(() => '---').join('|')}|\n`;
for (const [name, get] of metrics) {
  md += `| ${name} | ${conds.map((c) => fmt(runs.filter((r) => r.condition === c).map(get).filter((v) => v !== null && v !== -1))).join(' | ')} |\n`;
}
md += '\nDuplicated UI primitives found:\n\n' + (runs.flatMap((r) => r.newUiPrimitivesOutsideShared.map((p) => `- ${r.runId}: ${p}`)).join('\n') || 'None') + '\n';
md += '\nLegacy imports found:\n\n' + (runs.flatMap((r) => (r.legacyImports ?? []).map((p) => `- ${r.runId}: ${p}`)).join('\n') || 'None') + '\n';
writeFileSync(join(results, 'SUMMARY.md'), md);
console.log(md);
