// Prove that an edit changed comments only. For each file, replace every
// comment that ast-grep finds with one space, collapse whitespace, and
// compare the result at <rev> against the working tree.
//   node same-code.mjs <rev> <file>...
// Exits 1 and prints the first difference when the code differs.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const SG = '/Users/cjr/Git/indexzero/of-structure-worktrees/tools/tools/ast-grep/sgconfig.yml';
const SCRATCH = path.join(import.meta.dirname, 'same-code-old');
const [rev, ...files] = process.argv.slice(2);

function code(file) {
  const buf = fs.readFileSync(file);
  const out = execFileSync('ast-grep', ['scan', '--config', SG, '--json=stream', file], { encoding: 'utf8', maxBuffer: 1 << 28 });
  const ranges = out.split('\n').filter(Boolean).map(l => JSON.parse(l).range.byteOffset).sort((a, b) => a.start - b.start);
  const parts = [];
  let at = 0;
  for (const r of ranges) {
    parts.push(buf.subarray(at, r.start).toString('utf8'), ' ');
    at = r.end;
  }
  parts.push(buf.subarray(at).toString('utf8'));
  return parts.join('').replace(/\s+/g, ' ').trim();
}

let bad = 0;
for (const f of files) {
  const old = path.join(SCRATCH, f);
  fs.mkdirSync(path.dirname(old), { recursive: true });
  fs.writeFileSync(old, execFileSync('git', ['show', `${rev}:${f}`], { maxBuffer: 1 << 28 }));
  const a = code(old);
  const b = code(f);
  if (a !== b) {
    bad++;
    let i = 0;
    while (a[i] === b[i]) i++;
    console.log(`CODE CHANGED: ${f}\n  was: ...${a.slice(Math.max(0, i - 60), i + 60)}...\n  now: ...${b.slice(Math.max(0, i - 60), i + 60)}...`);
  }
}
console.log(`${files.length - bad} of ${files.length} files: code unchanged`);
process.exitCode = bad ? 1 : 0;
