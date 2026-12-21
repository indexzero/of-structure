// Runs each script in tools/bin against small git repositories built here.
//   node --test tools/test
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';

const TOOLS = path.resolve(import.meta.dirname, '..');
const bin = name => path.join(TOOLS, 'bin', name);
const missing = ['ast-grep', 'cloc', 'reviewdog', 'vale'].filter(t => spawnSync(t, ['--version']).error);
const skip = missing.length ? `not installed: ${missing.join(', ')}` : false;

// The fixture config names the shipped Comments style but not the Slop
// package, so no test needs the network.
const config = {
  include: ['**/*.js', '**/*.mjs'],
  exclude: [{ glob: '**/generated/**', reason: 'build output' }],
  limits: { ratio: 1, physical: 1000, minLines: 3 },
  exceptions: {},
  vale: 'vale.ini',
  docs: { include: ['**/*.md'], exclude: [], vale: 'docs.vale.ini' },
  astGrep: { comments: path.join(TOOLS, 'ast-grep', 'comments.sgconfig.yml'), tests: path.join(TOOLS, 'ast-grep', 'tests.sgconfig.yml'), shape: path.join(TOOLS, 'ast-grep', 'shape.sgconfig.yml') },
};
const DOCS_VALE = `StylesPath = ${path.join(TOOLS, 'vale', 'styles')}\nMinAlertLevel = warning\nIgnoredScopes = nothing\n[*]\nBasedOnStyles = Comments, Prose\nComments.Essay = NO\n`;
const VALE = `StylesPath = ${path.join(TOOLS, 'vale', 'styles')}\nMinAlertLevel = suggestion\n[*]\nBasedOnStyles = Comments\n`;

const repos = [];
function repo() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'of-structure-tools-'));
  repos.push(dir);
  const r = {
    dir,
    sh: (cmd, args, opts = {}) => spawnSync(cmd, args, { cwd: dir, encoding: 'utf8', ...opts }),
    tool: (name, ...args) => r.sh(bin(name), args),
    write: (file, lines) => {
      fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
      fs.writeFileSync(path.join(dir, file), Array.isArray(lines) ? `${lines.join('\n')}\n` : lines);
    },
    commit: message => {
      r.sh('git', ['add', '-A']);
      r.sh('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-qm', message]);
    },
  };
  r.sh('git', ['init', '-q', '-b', 'main']);
  r.write('.comments.json', JSON.stringify(config));
  r.write('vale.ini', VALE);
  r.write('docs.vale.ini', DOCS_VALE);
  return r;
}

const ten = 'one two three four five six seven eight nine ten';
let fx;

before(() => {
  if (skip) return;
  fx = repo();
  fx.write('src/a.js', ['// See #11 for why.', 'export const a = 1;', 'export const b = 2;']);
  fx.write('src/old.js', ['export const o1 = 1;', 'export const o2 = 2;', 'export const o3 = 3;', 'export const o4 = 4;', 'export const o5 = 5;', 'export const o6 = 6;']);
  fx.write('src/bare.js', ['export const x = 1;']);
  fx.write('src/grow.js', [...Array(5).fill(`// ${ten}`), 'export const g = 1;']);
  fx.commit('base');

  fx.sh('git', ['switch', '-qc', 'topic']);
  fx.write('src/a.js', [
    '// See #11 for why.',
    'export const a = 1;',
    'export const b = 2;',
    '// The ledger rotates its quorum keys at every epoch boundary.',
    '// It follows index.js:95 in the parent package.',
    "export const s = '// not a comment'; // trailing note",
  ]);
  fx.write('src/b.js', ['// Quorum keys rotate at the epoch boundary of the ledger.', 'export const c = 3;']);
  // cloc counts a file once per content unless told otherwise.
  fx.write('src/copy.js', ['// Quorum keys rotate at the epoch boundary of the ledger.', 'export const c = 3;']);
  fx.write('src/note.js', ['// Empty on purpose.', '// The loader requires the file.']);
  fx.write('src/generated/g.js', ['// generated', 'export const g = 4;']);
  fx.write('src/rules.js', [
    '// The handle no longer exists once the file is renamed away.',
    '// It used to read the whole file. UTF-8 and ECMA-262 are names, not records.',
    '// Anything left in existing was removed by discover(), the old version of a file.',
    '// If we found an @ the scope is built at first use.',
    '// We tried a lock first.',
    "// Colors #808080 and '#000', license AGPL-3.0, keys F1-F12, slots t[N-2].",
    '// See TODO.md for the plan.',
    '// todo: prefetch the writer',
    '// It follows index.js:30, :134 and :204-208.',
    'export const r = 5;',
  ]);
  fx.sh('git', ['mv', 'src/old.js', 'src/new.js']);
  fx.write('src/new.js', ['// one', '// two', '// three', ...fs.readFileSync(path.join(fx.dir, 'src/new.js'), 'utf8').trim().split('\n')]);
  fx.write('src/bare.js', ['// a', '// b', '// c', '//', '// zz TODO', 'export const x = 1;']);
  fx.write('src/grow.js', [...Array(7).fill(`// ${ten}`), 'export const g = 1;']);
  fx.write('src/block.js', ['/* one', '', '   two */', 'export const z = 1;']);
  fx.write('src/mod.mjs', ['// An mjs file, see #15.', 'export const m = 1;']);
  fx.write('src/café.js', ['// A file name with an accent, see #13.', 'export const k = 1;']);
  fx.write('src/with space/s p.js', ['// A path with a space, see #12.', 'export const p = 1;']);
  fx.write('.config/x.js', ['// A dot-directory, see #14.', 'export const d = 1;']);
  fx.commit('topic');
});

after(() => {
  for (const dir of repos) fs.rmSync(dir, { recursive: true, force: true });
});

const at = (out, file) => out.split('\n').filter(l => l.startsWith(`${file}:`));

test('comment-count counts the working tree per file, copies too, and skips excluded globs', { skip }, () => {
  const r = fx.tool('comment-count', '--json');
  assert.equal(r.status, 0, r.stderr);
  const rows = Object.fromEntries(JSON.parse(r.stdout).rows.map(x => [x.file, x]));
  for (const f of ['src/a.js', 'src/b.js', 'src/copy.js', 'src/mod.mjs', 'src/café.js', 'src/with space/s p.js']) assert.ok(rows[f], f);
  assert.ok(!rows['src/generated/g.js']);
  // cloc never reads a .config directory. The script says so by name.
  assert.ok(!rows['.config/x.js']);
  assert.match(r.stderr, /did not count 1 selected file\(s\), such as \.config\/x\.js/);
  // The trailing comment shares its line with code, so cloc counts code.
  assert.deepEqual([rows['src/a.js'].comment, rows['src/a.js'].code], [3, 3]);
  assert.equal(rows['src/note.js'].ratio, null);
});

test('comment-count --base counts written lines, follows renames, and holds them to the ratio', { skip }, () => {
  const r = fx.tool('comment-count', '--base', 'main', '--check', '--json');
  assert.equal(r.status, 1, r.stderr);
  const out = JSON.parse(r.stdout);
  const row = f => out.rows.find(x => x.file === f);
  assert.deepEqual([row('src/a.js').comment, row('src/a.js').code], [2, 1]);
  assert.deepEqual([row('src/new.js').comment, row('src/new.js').code], [3, 0]);
  assert.ok(row('src/café.js'), 'a non-ASCII name is counted');
  assert.ok(out.violations.some(v => v.startsWith('src/a.js: ratio 2.00 > 1')), out.violations.join('\n'));
  // new.js wrote 3 comment lines and no code line: a comment edit, not a ratio.
  assert.ok(!out.violations.some(v => v.startsWith('src/new.js')), out.violations.join('\n'));
  assert.equal(row('src/new.js').ratio, null);
  // note.js wrote 2 comment lines and no code: under minLines, so the
  // ratio does not apply.
  assert.ok(!out.violations.some(v => v.startsWith('src/note.js')), out.violations.join('\n'));
});

test('an exception with a reason lifts a limit, and one without a reason is refused', { skip }, () => {
  const lifted = { ...config, exceptions: { 'src/a.js': { ratio: 3, reason: 'a fixture' } }, vale: path.join(fx.dir, 'vale.ini') };
  fx.write('src/lifted.json', JSON.stringify(lifted));
  // --config is relative to where the caller stands.
  const ok = fx.sh(bin('comment-count'), ['--base', 'main', '--check', '--config', 'lifted.json', 'a.js'], { cwd: path.join(fx.dir, 'src') });
  assert.equal(ok.status, 0, ok.stdout + ok.stderr);
  fx.write('bad.json', JSON.stringify({ ...lifted, exceptions: { 'src/a.js': { ratio: 3 } } }));
  const bad = fx.tool('comment-count', '--config', 'bad.json');
  assert.equal(bad.status, 2);
  assert.match(bad.stderr, /needs a reason/);
});

test('a missing path and an unknown base fail loudly', { skip }, () => {
  const missingPath = fx.tool('comment-lint', 'src/nope');
  assert.equal(missingPath.status, 2);
  assert.match(missingPath.stderr, /no such file/);
  const base = fx.tool('comment-extract', '--base', 'no-such-branch');
  assert.equal(base.status, 2);
  assert.match(base.stderr, /no merge base/);
});

test('comment-lint with --base reports only the findings on added lines', { skip }, () => {
  const all = fx.tool('comment-lint', 'src/a.js');
  assert.equal(all.status, 1, all.stderr);
  assert.match(all.stdout, /^src\/a\.js:1:.*LoadBearingLink.*#11/m);

  const added = fx.tool('comment-lint', '--base', 'main');
  assert.equal(added.status, 1, added.stderr);
  assert.equal(at(added.stdout, 'src/a.js').filter(l => l.startsWith('src/a.js:1:')).length, 0);
  assert.match(added.stdout, /^src\/a\.js:5:.*LineNumber.*index\.js:95/m);
  // Each of these files is a defect the review found: an .mjs file, a
  // non-ASCII name, a space in the path, and a dot-directory.
  for (const f of ['src/mod.mjs', 'src/café.js', 'src/with space/s p.js', '.config/x.js']) {
    assert.equal(at(added.stdout, f).length, 1, `${f}\n${added.stdout}`);
  }
});

test('comment-lint places a finding after a bare // line on its own line', { skip }, () => {
  const r = fx.tool('comment-lint', '--base', 'main', 'src/bare.js');
  assert.match(r.stdout, /^src\/bare\.js:5:\d+:Comments\.Aspiration/m, r.stdout);
});

test('comment-lint with --base reports a comment that the change grows past 60 words', { skip }, () => {
  const r = fx.tool('comment-lint', '--base', 'main', 'src/grow.js');
  assert.match(r.stdout, /^src\/grow\.js:1:\d+:Comments\.Essay/m, r.stdout);
});

test('the Comments rules match the sins and spare run-time state, names and data', { skip }, () => {
  const r = fx.tool('comment-lint', 'src/rules.js');
  const got = r.stdout.trim().split('\n').map(l => l.split(':').slice(1, 4).filter((_, i) => i !== 1).join(':'));
  assert.deepEqual(
    got,
    // The nine // lines are one comment of more than 60 words.
    ['1:Comments.Essay', '2:Comments.Tombstone', '5:Comments.Afternoon', '8:Comments.Aspiration', '9:Comments.LineNumber', '9:Comments.LineNumber', '9:Comments.LineNumber'],
    r.stdout
  );
});

test('comment-extract finds comments by parsing, in order, and --base keeps the added ones', { skip }, () => {
  const r = fx.tool('comment-extract', 'src/a.js');
  assert.equal(r.status, 0, r.stderr);
  assert.ok(r.stdout.includes('src/a.js:6:38:// trailing note'), r.stdout);
  assert.ok(!r.stdout.includes("'// not a comment'"));
  assert.deepEqual(r.stdout.trim().split('\n').map(l => Number(l.split(':')[1])), [1, 4, 5, 6]);

  const added = fx.tool('comment-extract', '--base', 'main', 'src/a.js', 'src/block.js');
  assert.ok(!added.stdout.includes('#11'), added.stdout);
  assert.equal(at(added.stdout, 'src/a.js').length, 3);
  // The empty line inside a block comment is a comment line too.
  assert.deepEqual(at(added.stdout, 'src/block.js'), ['src/block.js:1:1:/* one', 'src/block.js:2:1:', 'src/block.js:3:1:   two */']);
});

test('repeated-facts finds one fact stated in two files, from a slow pipe', { skip }, () => {
  const extract = fx.tool('comment-extract', '--base', 'main', 'src');
  fx.write('extract.txt', extract.stdout);
  const r = fx.sh('sh', ['-c', `(sleep 1; cat extract.txt) | '${bin('repeated-facts')}'`]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /terms: .*(quorum|epoch|ledger)/);
  assert.match(r.stdout, /src\/a\.js:4/);
  assert.match(r.stdout, /src\/b\.js:1/);
});

test('output through a pipe is not cut at 64 KiB', { skip }, () => {
  const big = repo();
  big.write('many.js', [...Array.from({ length: 1500 }, (_, i) => `// TODO item ${i}`), 'export const n = 1;']);
  big.commit('many');
  const file = big.tool('comment-lint').stdout.length;
  const piped = big.sh('sh', ['-c', `'${bin('comment-lint')}' | wc -c`]).stdout.trim();
  assert.ok(file > 65536, `${file}`);
  assert.equal(Number(piped), file);
});

test('a file in a merge conflict is read once, not once per stage', { skip }, () => {
  const m = repo();
  m.write('a.js', ['// base', 'export const a = 0;']);
  m.commit('base');
  m.sh('git', ['switch', '-qc', 'other']);
  m.write('a.js', ['// other', 'export const a = 2;']);
  m.commit('other');
  m.sh('git', ['switch', '-q', 'main']);
  m.write('a.js', ['// main', 'export const a = 1;']);
  m.commit('main');
  m.sh('git', ['merge', '-q', 'other']);
  const r = m.tool('comment-extract');
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(r.stdout.trim().split('\n'), ['a.js:2:1:// main', 'a.js:5:1:// other']);
});

test('test-inventory lists each test with its lines, and --base keeps the added ones', { skip }, () => {
  const t = repo();
  t.write('a.test.js', ["import { test } from 'node:test';", "test('the ledger rotates keys at the epoch boundary', async () => {", "  assert.equal(reason, 'not-a-writer');", '});']);
  t.commit('base');
  t.sh('git', ['switch', '-qc', 'topic']);
  t.write('b.test.js', ["import { test } from 'node:test';", "test('keys rotate at the epoch boundary of the ledger', async (t) => {", "  await t.test(`sub ${n}`, () => {});", "  assert.equal(code, 'IMPORT_FIDELITY');", '});']);
  t.commit('topic');
  const all = t.tool('test-inventory');
  assert.equal(all.status, 0, all.stderr);
  assert.deepEqual(all.stdout.trim().split('\n'), [
    'a.test.js:2-4:the ledger rotates keys at the epoch boundary',
    'b.test.js:2-5:keys rotate at the epoch boundary of the ledger',
    'b.test.js:3-3:sub ${n}',
  ]);
  const added = t.tool('test-inventory', '--base', 'main');
  assert.ok(!added.stdout.includes('a.test.js'), added.stdout);
  assert.equal(added.stdout.trim().split('\n').length, 2);
  const summary = t.tool('test-inventory', '--summary');
  assert.match(summary.stdout, /3 tests in 2 files/);
});

test('shape-diff reports imports, exports, signatures and tests per file, and follows a rename', { skip }, () => {
  const t = repo();
  t.write('lib/a.js', [
    "const b4a = require('b4a');",
    "const { x, y: why, z: { deep } } = require('./x');",
    "function open(name, { mode = 'r', flags }) {}",
    'function helper() {}',
    'class Store {',
    '  async get(key) {}',
    '  #hidden() {}',
    '}',
    'module.exports = { open, Store, helper };',
  ]);
  const kept = ['export const k1 = 1;', 'export const k2 = 2;', 'export const k3 = 3;', 'export const k4 = 4;'];
  t.write('lib/old.js', ["import fs from 'node:fs';", ...kept, 'export function gone(a) {}']);
  t.write('lib/same.js', ['export const k = 1;']);
  t.write('test/a.test.js', ["test('opens', () => {});", "test('closes', () => {});"]);
  t.commit('base');
  t.sh('git', ['switch', '-qc', 'topic']);
  t.write('lib/a.js', [
    "const { x, w } = require('./x');",
    "import { join as j } from 'node:path';",
    "async function open(name, { mode = 'r', flags, signal } = {}, ...rest) {}",
    'const close = async (handle) => {};',
    'class Store {',
    '  async get(key, opts) {}',
    '  #hidden(a) {}',
    '}',
    'module.exports = { open, close, Store };',
  ]);
  t.sh('git', ['mv', 'lib/old.js', 'lib/new.js']);
  t.write('lib/new.js', ["import fs from 'node:fs';", ...kept, 'export function gone(a, b) {}']);
  t.write('lib/same.js', ['export const k = 2;']);
  t.write('test/a.test.js', ["test('opens', () => {});", "test('opens with a signal', () => {});"]);
  t.commit('topic');

  const r = t.tool('shape-diff', '--base', 'main', '--json');
  assert.equal(r.status, 0, r.stderr);
  const by = Object.fromEntries(JSON.parse(r.stdout).map(f => [f.file, f]));
  assert.deepEqual(Object.keys(by).sort(), ['lib/a.js', 'lib/new.js', 'test/a.test.js']);
  const a = by['lib/a.js'];
  assert.deepEqual(a.imports.added, [{ module: 'node:path', bindings: ['join as j'] }]);
  assert.deepEqual(a.imports.removed, [{ module: 'b4a', bindings: ['* as b4a'] }]);
  assert.deepEqual(a.imports.changed, [{ module: './x', added: ['w'], removed: ['y as why', 'z.deep'] }]);
  assert.deepEqual(a.exports, { added: ['close'], removed: ['helper'] });
  const sig = f => `${f.exported ? 'export ' : ''}${f.signature}`;
  assert.deepEqual(a.functions.added.map(sig), ['export async close(handle)']);
  assert.deepEqual(a.functions.removed.map(sig), ['export helper()']);
  assert.deepEqual(a.functions.changed.map(c => `${sig(c.from)} → ${sig(c.to)}`), [
    'export open(name, { mode, flags }) → export async open(name, { mode, flags, signal }, ...rest)',
    'export async Store.get(key) → export async Store.get(key, opts)',
    'Store.#hidden() → Store.#hidden(a)',
  ]);
  assert.equal(by['lib/new.js'].from, 'lib/old.js');
  assert.deepEqual(by['lib/new.js'].functions.changed.map(c => c.to.signature), ['gone(a, b)']);
  assert.deepEqual(by['test/a.test.js'].tests, { before: 2, after: 2, added: ['opens with a signal'], removed: ['closes'] });

  const text = t.tool('shape-diff', '--base', 'main', '--head', 'topic', 'lib');
  assert.equal(text.status, 0, text.stderr);
  assert.match(text.stdout, /^lib\/new\.js  R from lib\/old\.js$/m);
  assert.match(text.stdout, /^ {4}~ \.\/x {2}\+w -y as why -z\.deep$/m);
  assert.match(text.stdout, /^TOTAL {2}.*$/m);
  assert.match(text.stdout, /1 changed file with no change of shape/);
  assert.doesNotMatch(text.stdout, /a\.test\.js/);
  assert.equal(t.tool('shape-diff').status, 2);
});

test('repeated-tests finds names that share rare words and bodies that assert the same subjects', { skip }, () => {
  const t = repo();
  const body = ["  const r = await run('import', 'face', 'gen2');", "  assert.equal(r.code, 'IMPORT_FIDELITY');", "  assert.match(r.stderr, /okf-import-claim/);", "  assert.equal(flags, 'flag/rejected');"];
  t.write('cli.test.js', ["import { test } from 'node:test';", "test('import refuses a truncated note by name', async () => {", ...body, '});']);
  t.write('lib.test.js', ["import { test } from 'node:test';", "test('a truncated note fails the import by name', async () => {", ...body, '});', "test('unrelated: the clock has one entry per writer', async () => {", "  assert.equal(clock.size, 2);", "  assert.equal(seen, 'seen/abc');", "  assert.equal(x, 'gov/writer');", "  assert.equal(y, 'rate/abc');", '});']);
  t.commit('tests');
  const inventory = t.tool('test-inventory', '--json');
  const r = t.sh(bin('repeated-tests'), [], { input: inventory.stdout });
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /NAME PASS: 1 term set/);
  assert.match(r.stdout, /terms: .*(truncated|note|import|name)/);
  assert.match(r.stdout, /BODY PASS: 1 pair/);
  assert.match(r.stdout, /cli\.test\.js:2.*\n.*lib\.test\.js:2/);
  assert.doesNotMatch(r.stdout, /lib\.test\.js:8/);
});

// ---------- documents ----------

const SPEC = [
  '# Spec',
  '',
  'A short opening.',
  '',
  '## 1. Writers',
  '',
  'Apply MUST reject an op from a writer with no `gov/writer` record, reason `not-a-writer`.',
  'The rate ceiling defaults to 1024 ops.',
  '',
  '```',
  'not.prose.js:12 MUST be skipped',
  '```',
  '',
  '## 2. Import',
  '',
  'Import refuses a face that holds `.okf-encrypted` without a key (`IMPORT_ENCRYPTION_KEY_REQUIRED`).',
  'See `lib/apply.js:95` and D-060 for why. See SPEC §1 and SPEC §7.',
  'See GUIDE.md, "Setting up", and GUIDE.md, "No such heading here".',
  'Read [the guide](GUIDE.md#setting-up), [a dead anchor](GUIDE.md#nope) and [a dead file](gone.md).',
  'The test "the ledger rotates keys" proves it, and the test "no test has this long name" does not exist.',
];

function docsRepo() {
  const d = repo();
  d.write('SPEC.md', SPEC);
  d.write('GUIDE.md', ['# Guide', '', '## Setting up', '', 'Run `init`. Apply MUST reject an op from a writer with no `gov/writer` record, with the reason `not-a-writer`.']);
  d.write('lib/apply.js', ['// See SPEC §2 and SPEC §9.', 'export const a = 1;']);
  // Two documents share a base name. A pointer with a directory names one of them.
  d.write('README.md', ['# Top', '', 'See `pkg/README.md`, "Replication".']);
  d.write('pkg/README.md', ['# Pkg', '', '## Replication', '', 'Text.']);
  d.write('a.test.js', ["import { test } from 'node:test';", "test('the ledger rotates keys', () => {});"]);
  d.commit('docs');
  return d;
}

test('doc-inventory counts lines and words per document and per section, and not code', { skip }, () => {
  const d = docsRepo();
  const r = d.tool('doc-inventory', '--json', 'SPEC.md');
  assert.equal(r.status, 0, r.stderr);
  const [spec] = JSON.parse(r.stdout);
  assert.equal(spec.code, 3);
  assert.equal(spec.lines, 11);
  assert.deepEqual(spec.sections.map(s => [s.heading, s.lines]), [['Spec', 2], ['1. Writers', 3], ['2. Import', 6]]);
  d.write('SPEC.md', [...SPEC, '', 'One more line of prose.']);
  const b = d.tool('doc-inventory', '--base', 'HEAD', '--json', 'SPEC.md');
  assert.deepEqual(JSON.parse(b.stdout)[0].base, { lines: 11, words: spec.words });
});

test('doc-lint reads prose and inline code, and skips fenced code', { skip }, () => {
  const d = docsRepo();
  const r = d.tool('doc-lint', 'SPEC.md');
  assert.equal(r.status, 1, r.stderr);
  assert.match(r.stdout, /^SPEC\.md:17:\d+:Comments\.LineNumber:'lib\/apply\.js:95'/m);
  assert.match(r.stdout, /^SPEC\.md:17:\d+:Comments\.LoadBearingLink:'D-060'/m);
  assert.doesNotMatch(r.stdout, /not\.prose\.js/);
});

test('doc-extract prints prose lines, and repeated-facts finds a fact in two documents', { skip }, () => {
  const d = docsRepo();
  const r = d.tool('doc-extract');
  assert.equal(r.status, 0, r.stderr);
  assert.ok(r.stdout.includes('SPEC.md:7:1:Apply MUST reject'));
  assert.ok(!r.stdout.includes('not.prose.js'));
  const facts = d.sh(bin('repeated-facts'), [], { input: r.stdout });
  assert.match(facts.stdout, /terms: .*(reject|writer|apply)/);
  assert.match(facts.stdout, /GUIDE\.md:\d/);
  assert.match(facts.stdout, /SPEC\.md:\d/);
});

test('doc-pointers reports each pointer that lands on nothing, in documents and in comments', { skip }, () => {
  const d = docsRepo();
  const r = d.tool('doc-pointers');
  assert.equal(r.status, 1, r.stderr);
  const bad = r.stdout.trim().split('\n').slice(0, -1).map(l => l.replace(/^([^:]+):\d+: /, '$1: '));
  assert.deepEqual(bad.sort(), [
    'SPEC.md: GUIDE.md has no heading with this anchor: link GUIDE.md#nope',
    'SPEC.md: GUIDE.md has no heading: heading GUIDE.md "No such heading here"',
    'SPEC.md: SPEC.md has no section 7: section SPEC §7',
    'SPEC.md: no such file: link gone.md',
    'SPEC.md: no test has this name: test "no test has this long name"',
    'lib/apply.js: SPEC.md has no section 9: section SPEC §9',
  ].sort(), r.stdout);
  assert.match(r.stdout, /pointers resolve, 6 do not/);
});

test('fact-ledger keeps a reworded fact, reports a cut fact, and counts the homes of a fact', { skip }, () => {
  const d = docsRepo();
  const ledger = path.join(d.dir, 'ledger.json');
  const x = d.tool('fact-ledger', 'extract', 'SPEC.md');
  assert.equal(x.status, 0, x.stderr);
  fs.writeFileSync(ledger, x.stdout);
  const facts = JSON.parse(x.stdout);
  assert.deepEqual(facts.map(f => f.kind), ['requirement', 'limit', 'rejection']);

  const same = d.tool('fact-ledger', 'check', '--ledger', ledger);
  assert.equal(same.status, 0, same.stdout);
  assert.match(same.stdout, /MISSING: 0 /);
  // GUIDE.md states the first fact again.
  assert.match(same.stdout, /SEVERAL HOMES: 1 fact/);
  assert.equal(d.tool('fact-ledger', 'check', '--ledger', ledger, '--strict-homes').status, 1);

  // A rewrite in other words keeps the fact. A deletion loses it.
  d.write('SPEC.md', SPEC.map(l =>
    l.startsWith('Apply MUST') ? 'A writer needs a `gov/writer` record. Without one, apply rejects each op of the writer as `not-a-writer`.'
      : l.startsWith('The rate ceiling') ? '' : l));
  d.write('GUIDE.md', ['# Guide', '', '## Setting up', '', 'Run `init`. See SPEC §1.']);
  const after = d.tool('fact-ledger', 'check', '--ledger', ledger);
  assert.equal(after.status, 1, after.stdout);
  assert.match(after.stdout, /MISSING: 1 fact/);
  assert.match(after.stdout, /The rate ceiling defaults to 1024 ops/);
  assert.match(after.stdout, /SEVERAL HOMES: 0 fact/);

  // --accept settles a fact by hand: retired with a reason, or placed at a paragraph.
  const lost = facts.find(f => f.text.startsWith('The rate ceiling')).id;
  const accept = path.join(d.dir, 'accept.json');
  fs.writeFileSync(accept, JSON.stringify({ [lost]: { retired: 'the default moved to the metadata' } }));
  const settled = d.tool('fact-ledger', 'check', '--ledger', ledger, '--accept', accept);
  assert.equal(settled.status, 0, settled.stdout);
  assert.match(settled.stdout, /SETTLED BY HAND: 1 fact/);
  fs.writeFileSync(accept, JSON.stringify({ [lost]: { at: 'SPEC.md:999' }, 9999: { retired: 'x' } }));
  const bad = d.tool('fact-ledger', 'check', '--ledger', ledger, '--accept', accept);
  assert.equal(bad.status, 1);
  assert.match(bad.stdout, /BAD ENTRY #9999/);
  assert.match(bad.stdout, /BAD ENTRY #\d+: SPEC\.md:999 is no paragraph/);
});

test('--untracked reads a new file, and every line of it counts as added', { skip }, () => {
  const d = docsRepo();
  d.write('new.test.js', ["import { test } from 'node:test';", '// See #99 for why.', "test('a new test in an untracked file', () => {});"]);
  d.write('NEW.md', ['# New', '', 'See D-047 for why.']);
  assert.doesNotMatch(d.tool('test-inventory').stdout, /new\.test\.js/);
  assert.match(d.tool('test-inventory', '--untracked').stdout, /^new\.test\.js:3-3:a new test in an untracked file$/m);
  assert.match(d.tool('test-inventory', '--untracked', '--base', 'HEAD').stdout, /new\.test\.js/);
  assert.match(d.tool('comment-extract', '--untracked', '--base', 'HEAD').stdout, /^new\.test\.js:2:1:\/\/ See #99 for why\.$/m);
  assert.match(d.tool('comment-lint', '--untracked', '--base', 'HEAD').stdout, /new\.test\.js:2:.*LoadBearingLink/);
  assert.match(d.tool('doc-lint', '--untracked', '--base', 'HEAD').stdout, /NEW\.md:3:.*LoadBearingLink.*D-047/);
  assert.equal(d.tool('doc-lint', '--base', 'HEAD').stdout, '');
});

