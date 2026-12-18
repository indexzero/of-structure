// Phase 1 of the test restructure: move each test file to its package,
// and rewrite every path that a moved file computes. No test changes.
//   node move.mjs <repo>          (dry run)
//   node move.mjs <repo> --write
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const repo = process.argv[2];
const write = process.argv.includes('--write');
const T = 'okf/test/';
const S = 'okf/harness/scenarios/';

// old path -> new path. A name marked "interim" is merged or split in phase 2.
const MOVES = {
  [`${T}helpers.js`]: 'okf/core/test/helpers.js',
  [`${T}i01-determinism.test.js`]: 'okf/core/test/apply/determinism.test.js',
  [`${T}i02-convergence.test.js`]: 'okf/core/test/apply/convergence.test.js', // interim
  [`${T}i03-rebuild.test.js`]: 'okf/core/test/apply/rebuild.test.js', // interim
  [`${T}i04-no-silent-loss.test.js`]: 'okf/core/test/apply/no-silent-loss.test.js',
  [`${T}i05-orset.test.js`]: 'okf/core/test/apply/merge-tags.test.js',
  [`${T}i06-lww.test.js`]: 'okf/core/test/apply/merge-fields.test.js',
  [`${T}i07-lifecycle.test.js`]: 'okf/core/test/apply/conflicts.test.js',
  [`${T}i08-index-coherence.test.js`]: 'okf/core/test/apply/index-coherence.test.js',
  [`${T}i10-governance.test.js`]: 'okf/core/test/apply/governance.test.js',
  [`${T}adversarial.test.js`]: 'okf/core/test/apply/adversarial.test.js', // interim
  [`${T}regressions/poison-apply.test.js`]: 'okf/core/test/canonical.test.js',
  [`${T}codec.test.js`]: 'okf/core/test/codec.test.js',

  [`${T}store-helpers.js`]: 'okf/store/test/helpers.js',
  [`${T}attack-helpers.js`]: 'okf/store/test/attack-helpers.js',
  [`${T}store-writers.test.js`]: 'okf/store/test/writers.test.js',
  [`${T}store-governance.test.js`]: 'okf/store/test/governance.test.js', // interim
  [`${T}store-governance-race.test.js`]: 'okf/store/test/governance-race.test.js', // interim
  [`${T}store-ordinal.test.js`]: 'okf/store/test/ordinal.test.js',
  [`${T}store-append.test.js`]: 'okf/store/test/append.test.js',
  [`${T}store-restart.test.js`]: 'okf/store/test/restart.test.js',
  [`${T}store-convergence.test.js`]: 'okf/store/test/convergence.test.js',
  [`${T}store-metadata.test.js`]: 'okf/store/test/metadata.test.js',
  [`${T}store-swarm.test.js`]: 'okf/store/test/swarm.test.js',
  [`${T}store-encryption.test.js`]: 'okf/store/test/encryption.test.js',
  [`${T}store-substrate-attacks.test.js`]: 'okf/store/test/substrate-attacks.test.js',
  [`${T}store-deps.test.js`]: 'okf/store/test/pins.test.js',

  [`${T}faces-helpers.js`]: 'okf/faces/test/helpers.js',
  [`${T}okf-conformance.js`]: 'okf/faces/test/okf-conformance.js',
  [`${T}faces-materialize.test.js`]: 'okf/faces/test/materialize.test.js',
  [`${T}faces-preservation.test.js`]: 'okf/faces/test/preservation.test.js',
  [`${T}faces-ingest.test.js`]: 'okf/faces/test/ingest.test.js',
  [`${T}regressions/dirmove-dataloss.test.js`]: 'okf/faces/test/watcher.test.js',
  [`${T}regressions/double-conflict-suffix-ingest.test.js`]: 'okf/faces/test/ingest-conflict-suffix.test.js', // interim
  [`${T}regressions/squat-mint-ingest.test.js`]: 'okf/faces/test/ingest-squat-mint.test.js', // interim
  [`${T}i11-roundtrip.test.js`]: 'okf/faces/test/generation.test.js', // split in phase 2

  [`${T}cli.test.js`]: 'okf/cli/test/commands.test.js',

  [`${T}example-helpers.js`]: 'okf/examples/test/helpers.js',
  [`${T}example-agent-session.test.js`]: 'okf/examples/test/agent-session.test.js', // interim
  [`${T}example-slop-archive.test.js`]: 'okf/examples/test/slop-archive.test.js', // interim
  [`${T}example-vlurp-library.test.js`]: 'okf/examples/test/vlurp-library.test.js', // interim

  [`${S}hub.test.js`]: 'okf/harness/test/hub.test.js',
  [`${S}fuzz-shrink.test.js`]: 'okf/harness/test/fuzz-shrink.test.js',
  [`${S}s08-revocation.test.js`]: `${S}revocation.test.js`,
  [`${S}s09-epoch.test.js`]: `${S}generation.test.js`,
  [`${S}s10-fuzz.test.js`]: `${S}fuzz.test.js`,
};

const posix = p => p.split(path.sep).join('/');
const rel = (fromFile, target) => {
  let r = posix(path.relative(path.dirname(fromFile), target));
  if (!r.startsWith('.')) r = `./${r}`;
  return r;
};
// Where a path that `oldFile` computed points now, seen from `newFile`.
const retarget = (oldFile, newFile, spec) => {
  const trailing = spec.endsWith('/') ? '/' : '';
  const target = posix(path.normalize(path.join(path.dirname(oldFile), spec)));
  return rel(newFile, MOVES[target] ?? target) + trailing;
};

let changed = 0;
const report = [];
for (const [oldFile, newFile] of Object.entries(MOVES)) {
  let src = fs.readFileSync(path.join(repo, oldFile), 'utf8');
  const before = src;
  // import ... from '<rel>', import('<rel>'), new URL('<rel>', import.meta.url)
  src = src.replace(/(\bfrom\s+|\bimport\(\s*|new URL\(\s*)(['"`])(\.{1,2}\/[^'"`$]*)\2/g, (m, lead, q, spec) => {
    const next = retarget(oldFile, newFile, spec);
    if (next !== spec) report.push(`${newFile}: ${spec} -> ${next}`);
    return `${lead}${q}${next}${q}`;
  });
  // new URL(`../../node_modules/${name}/package.json`, import.meta.url)
  src = src.replace(/new URL\(`(\.{1,2}\/[^`$]*)(\$\{[^`]*)`/g, (m, prefix, rest) => {
    const next = retarget(oldFile, newFile, prefix);
    report.push(`${newFile}: \`${prefix}\` -> \`${next}\``);
    return `new URL(\`${next}${rest}\``;
  });
  // join(dirname(fileURLToPath(import.meta.url)), '..', 'core', 'spec')
  src = src.replace(/join\(dirname\(fileURLToPath\(import\.meta\.url\)\)((?:,\s*'[^']*')+)\)/g, (m, args) => {
    const parts = [...args.matchAll(/'([^']*)'/g)].map(a => a[1]);
    const target = posix(path.normalize(path.join(path.dirname(oldFile), ...parts)));
    const next = posix(path.relative(path.dirname(newFile), target)).split('/');
    report.push(`${newFile}: join(${parts.join(',')}) -> join(${next.join(',')})`);
    return `join(dirname(fileURLToPath(import.meta.url)), ${next.map(p => `'${p}'`).join(', ')})`;
  });
  if (write) {
    fs.mkdirSync(path.dirname(path.join(repo, newFile)), { recursive: true });
    execFileSync('git', ['-C', repo, 'mv', oldFile, newFile]);
    if (src !== before) fs.writeFileSync(path.join(repo, newFile), src);
  }
  if (src !== before) changed++;
}
console.log(report.join('\n'));
console.log(`\n${Object.keys(MOVES).length} files to move, ${changed} with rewritten paths${write ? '' : ' (dry run)'}`);
