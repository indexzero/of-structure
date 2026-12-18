// Collect every reference to the SPEC in okf: the section numbers, the quoted
// subsection after them, and the sentence that cites them.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
const files = execFileSync('git', ['ls-files', 'okf'], { encoding: 'utf8' }).split('\n').filter(f => /\.(js|mjs|md|json)$/.test(f) && !f.includes('/out/') && !f.includes('/spec/'));
const refs = [];
for (const f of files) {
  const text = fs.readFileSync(f, 'utf8');
  const flat = text.replace(/\n\s*(?:\/\/|\*|#)?\s*/g, ' ');
  // "SPEC §8", "SPEC.md §9, "Pending files"", "(§8)" in a file that names SPEC elsewhere is left out: bare § is ambiguous.
  for (const m of flat.matchAll(/SPEC(?:\.md)?`?,?\s*((?:§\d+(?:\.\d+)?(?:\s*(?:,|and|to|or)\s*)?)+)(?:,?\s*(?:"|“)([^"”]{3,80})(?:"|”))?/g)) {
    const secs = [...m[1].matchAll(/§(\d+)/g)].map(x => +x[1]);
    const ctx = flat.slice(Math.max(0, m.index - 160), m.index + m[0].length + 60).replace(/\s+/g, ' ');
    for (const s of secs) refs.push({ file: f, section: s, sub: m[2] ?? null, ctx });
  }
}
fs.writeFileSync(process.argv[2], JSON.stringify(refs, null, 1));
const kind = f => (/\/test\/|scenarios/.test(f) ? 'test' : /\.md$/.test(f) ? 'doc' : 'code');
const by = {};
for (const r of refs) { const k = `§${r.section}`; by[k] ??= { code: 0, test: 0, doc: 0, subs: {} }; by[k][kind(r.file)]++; if (r.sub) by[k].subs[r.sub] = (by[k].subs[r.sub] ?? 0) + 1; }
for (const k of Object.keys(by).sort((a, b) => +a.slice(1) - +b.slice(1))) console.log(k.padEnd(4), `code ${by[k].code}`.padEnd(9), `test ${by[k].test}`.padEnd(9), `doc ${by[k].doc}`.padEnd(8), Object.entries(by[k].subs).map(([s, n]) => `"${s}" ${n}`).join('; '));
console.log(refs.length, 'references');
