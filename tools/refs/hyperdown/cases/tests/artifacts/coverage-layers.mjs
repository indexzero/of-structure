// Per layer: lines each layer covers, and the lines it alone covers beyond
// the layers below it in the pyramid.
import fs from 'node:fs';
const layers = ['core', 'store', 'faces', 'cli'];
const cov = {};
for (const l of layers) {
  const files = new Map();
  let sf = null;
  for (const line of fs.readFileSync(`${process.argv[2]}/${l}.lcov`, 'utf8').split('\n')) {
    if (line.startsWith('SF:')) { sf = line.slice(3).replace(/^.*?\/okf\//, 'okf/'); files.set(sf, { hit: new Set(), all: new Set() }); }
    else if (line.startsWith('DA:')) { const [n, c] = line.slice(3).split(','); files.get(sf).all.add(+n); if (+c > 0) files.get(sf).hit.add(+n); }
  }
  cov[l] = files;
}
const allFiles = [...new Set(layers.flatMap(l => [...cov[l].keys()]))].sort();
const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
console.log('file'.padEnd(34), layers.map(l => l.padStart(6)).join(''), '  below', ' +only');
let totals = Object.fromEntries(layers.map(l => [l, [0, 0]]));
for (const f of allFiles) {
  const row = [];
  let below = new Set();
  const extras = [];
  for (const l of layers) {
    const c = cov[l].get(f);
    if (!c) { row.push('-'); extras.push(0); continue; }
    row.push(`${pct(c.hit.size, c.all.size)}%`);
    const only = [...c.hit].filter(n => !below.has(n)).length;
    extras.push(only);
    for (const n of c.hit) below.add(n);
    totals[l][0] += c.hit.size; totals[l][1] += c.all.size;
  }
  const all = [...cov.core.get(f)?.all ?? cov.store.get(f)?.all ?? cov.faces.get(f)?.all ?? cov.cli.get(f)?.all ?? []].length;
  console.log(f.padEnd(34), row.map(r => r.padStart(6)).join(''), `${pct(below.size, all)}%`.padStart(7), String(extras.at(-1)).padStart(6));
}
console.log('\nlines a layer covers that no lower layer covers:');
for (const l of layers) {
  let only = 0; let total = 0;
  for (const f of allFiles) {
    const c = cov[l].get(f); if (!c) continue;
    const lower = new Set(layers.slice(0, layers.indexOf(l)).flatMap(k => [...(cov[k].get(f)?.hit ?? [])]));
    only += [...c.hit].filter(n => !lower.has(n)).length; total += c.hit.size;
  }
  console.log(`  ${l.padEnd(6)} covers ${total} lines, ${only} of them only here`);
}
