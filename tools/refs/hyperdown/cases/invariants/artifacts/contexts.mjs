// Every reference to a SPEC section in okf code, tests and documents, bare
// "§8" included, with the sentence around it. One file per part.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
const out = process.argv[2];
const files = execFileSync('git', ['ls-files', 'okf'], { encoding: 'utf8' }).split('\n').filter(f => /\.(js|mjs|md)$/.test(f) && !f.includes('/out/') && !f.includes('/spec/') && !f.includes('docs/decisions') && !f.includes('/fixtures/'));
const by = new Map();
for (const f of files) {
  const lines = fs.readFileSync(f, 'utf8').split('\n');
  lines.forEach((line, i) => {
    for (const m of line.matchAll(/§(\d+)(?:\.\d+)?/g)) {
      const before = line.slice(0, m.index);
      if (/OKF\s*(?:v[\d.]+\s*)?$|OKF §[\d/§, ]*$|vault-ld[^§]*$/.test(before)) continue; // the external OKF spec, or vault-ld's
      const n = +m[1];
      const ctx = lines.slice(Math.max(0, i - 2), i + 3).map(l => l.trim()).join(' ').replace(/\s+/g, ' ').slice(0, 420);
      if (!by.has(n)) by.set(n, []);
      by.get(n).push(`${f}:${i + 1}: ${ctx}`);
    }
  });
}
const parts = { A: [0, 1, 2, 3, 4, 5, 6, 7], B: [8], C: [9, 10, 11, 12, 13, 14] };
for (const [p, secs] of Object.entries(parts)) {
  let text = '';
  for (const n of secs) { const list = [...new Set(by.get(n) ?? [])]; text += `\n## §${n}: ${list.length} references\n\n${list.join('\n')}\n`; }
  fs.writeFileSync(`${out}/refs-${p}.txt`, text);
}
for (const n of [...by.keys()].sort((a, b) => a - b)) console.log(`§${n}`, new Set(by.get(n)).size);
