// usage: node cov.mjs <a.lcov> [b.lcov]  -> per-file hit/total; with b, lines hit in a and not in b
import fs from 'node:fs';
const load = f => { const m = new Map(); let sf; for (const l of fs.readFileSync(f, 'utf8').split('\n')) { if (l.startsWith('SF:')) { sf = l.slice(3).replace(/^.*?okf\//, 'okf/'); m.set(sf, { hit: new Set(), all: new Set() }); } else if (l.startsWith('DA:')) { const [n, c] = l.slice(3).split(','); m.get(sf).all.add(+n); if (+c > 0) m.get(sf).hit.add(+n); } } return m; };
const a = load(process.argv[2]); const b = process.argv[3] && load(process.argv[3]);
let H = 0, A = 0, L = 0;
for (const [f, c] of [...a].sort()) { H += c.hit.size; A += c.all.size; if (b) { const lost = [...c.hit].filter(n => !b.get(f)?.hit.has(n)); L += lost.length; if (lost.length) console.log(`${f}: ${lost.length} lines only in first: ${lost.slice(0, 40).join(',')}${lost.length > 40 ? ',...' : ''}`); } else console.log(`${String(c.hit.size).padStart(5)}/${String(c.all.size).padEnd(5)} ${f}`); }
console.log(`TOTAL ${H}/${A}${b ? `, ${L} lines only in first` : ''}`);
