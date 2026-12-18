// Audit a hand-settled list: for each placed fact, the share of its code
// spans and long words that stand within 20 lines of the place it names.
import fs from 'node:fs';
const [ledgerFile, acceptFile] = process.argv.slice(2);
const ledger = JSON.parse(fs.readFileSync(ledgerFile, 'utf8'));
const accept = JSON.parse(fs.readFileSync(acceptFile, 'utf8'));
let low = 0, placed = 0, retired = 0;
for (const [id, a] of Object.entries(accept)) {
  const f = ledger.find(x => String(x.id) === id);
  if (a.retired) { retired++; console.log(`RETIRED #${id} [${f.file}] ${f.text.slice(0, 110)}\n   why: ${a.retired.slice(0, 160)}`); continue; }
  placed++;
  const [file, line] = a.at.split(/:(?=\d+$)/);
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  const near = lines.slice(Math.max(0, line - 21), +line + 20).join(' ').toLowerCase();
  const spans = [...f.text.matchAll(/`([^`]+)`/g)].map(m => m[1].toLowerCase()).filter(s => !/[.:]\d+|\.js$|\.md$/.test(s));
  const words = [...new Set(f.text.replace(/`[^`]+`/g, ' ').toLowerCase().match(/[a-z]{6,}/g) ?? [])];
  const terms = [...spans, ...words];
  const hit = terms.filter(t => near.includes(t.replace(/(ing|ed|es|s)$/, ''))).length;
  const share = terms.length ? hit / terms.length : 1;
  if (share < 0.5) { low++; console.log(`LOW ${Math.round(share * 100)}% #${id} at ${a.at}\n   fact: ${f.text.slice(0, 200)}\n   note: ${(a.note ?? '').slice(0, 200)}`); }
}
console.log(`${placed} placed, ${retired} retired, ${low} placed with under half of their terms near the place`);
