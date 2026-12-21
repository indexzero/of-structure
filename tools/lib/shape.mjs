// The shape of one JavaScript or TypeScript file: imports, exports, named
// functions with their signatures, and tests. ast-grep finds the nodes; the
// functions here read each node's text into a comparable record.
import { chunks, run } from './common.mjs';

// Visit each character of `s` that is code, not string or comment, with its
// bracket depth. A template literal is one string, ${} parts included.
function walk(s, visit) {
  let depth = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '/' && s[i + 1] === '/') {
      i = s.indexOf('\n', i);
      if (i < 0) return;
      continue;
    }
    if (c === '/' && s[i + 1] === '*') {
      i = s.indexOf('*/', i + 2) + 1;
      if (i <= 0) return;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') {
      let nest = 0;
      for (i++; i < s.length; i++) {
        if (s[i] === '\\') i++;
        else if (c === '`' && s[i] === '$' && s[i + 1] === '{') nest++, i++;
        else if (nest && s[i] === '}') nest--;
        else if (!nest && s[i] === c) break;
      }
      continue;
    }
    if ('([{'.includes(c)) depth++;
    if (')]}'.includes(c)) depth--;
    if (visit(i, c, depth) === false) return;
  }
}

// The index of the bracket that closes the one at `open`.
function closer(s, open) {
  let at = -1;
  walk(s.slice(open), (i, c, depth) => {
    if (depth === 0 && ')]}'.includes(c)) return ((at = open + i), false);
  });
  return at;
}

// Split at `sep` where the bracket depth is zero.
function splitTop(s, sep = ',') {
  const parts = [];
  let from = 0;
  walk(s, (i, c, depth) => {
    if (depth === 0 && c === sep) parts.push(s.slice(from, i)), (from = i + 1);
  });
  parts.push(s.slice(from));
  return parts.map(p => p.trim()).filter(Boolean);
}

// The first `=` at depth zero that assigns, not part of =>, ==, <= or >=.
function assignAt(s) {
  let at = -1;
  walk(s, (i, c, depth) => {
    if (depth || c !== '=') return;
    if ('=>'.includes(s[i + 1]) || '=!<>+-*/%&|^?'.includes(s[i - 1])) return;
    return ((at = i), false);
  });
  return at;
}

function topIndex(s, ch) {
  let at = -1;
  walk(s, (i, c, depth) => {
    if (depth === 0 && c === ch) return ((at = i), false);
  });
  return at;
}

const unquote = s => s.trim().replace(/^[`'"]|[`'"]$/g, '');
const squash = s => s.replace(/\s+/g, ' ').trim();

// One parameter as a reader of the call sees it: the name, or the names a
// destructuring pattern takes, without defaults or types.
export function param(p) {
  p = p.trim();
  if (p.startsWith('...')) return `...${param(p.slice(3))}`;
  const eq = assignAt(p);
  if (eq >= 0) p = p.slice(0, eq).trim();
  if (p.startsWith('{') || p.startsWith('[')) {
    const end = closer(p, 0);
    const inner = splitTop(p.slice(1, end));
    if (p[0] === '[') return `[${inner.map(param).join(', ')}]`;
    const keys = inner.map(e => {
      if (e.startsWith('...')) return param(e);
      const colon = topIndex(e, ':');
      const eq2 = assignAt(e);
      if (colon >= 0 && (eq2 < 0 || colon < eq2)) {
        const key = e.slice(0, colon).trim();
        const value = e.slice(colon + 1).trim();
        return /^[{[]/.test(value) ? `${key}: ${param(value)}` : key;
      }
      return (eq2 >= 0 ? e.slice(0, eq2) : e).trim();
    });
    return keys.length ? `{ ${keys.join(', ')} }` : '{}';
  }
  // TypeScript: a type after the name, a ? on it, modifiers before it.
  const colon = topIndex(p, ':');
  if (colon >= 0) p = p.slice(0, colon);
  return p.replace(/\?$/, '').trim().split(/\s+/).at(-1);
}

// The parameter list that starts at or after `from`: `(a, b)` or the single
// name before => of an arrow.
function paramsAfter(s, from = 0) {
  let i = from;
  while (/\s/.test(s[i])) i++;
  if (s[i] === '<') {
    let depth = 0;
    for (; i < s.length; i++) {
      if (s[i] === '<') depth++;
      if (s[i] === '>' && --depth === 0) break;
    }
    i++;
  }
  const open = s.indexOf('(', i);
  const arrow = s.indexOf('=>', i);
  if (arrow >= 0 && (open < 0 || arrow < open)) return [param(s.slice(i, arrow))];
  if (open < 0) return [];
  return splitTop(s.slice(open + 1, closer(s, open))).map(param);
}

const signature = f => `${f.modifiers.length ? `${f.modifiers.join(' ')} ` : ''}${f.name}(${f.params.join(', ')})`;

// A function value after = or :, such as `async function (a) {}` or `a => a`.
function functionValue(v) {
  const m = /^(async\s+)?(?:function\s*(\*)?\s*([\w$]*)\s*)?/.exec(v);
  const modifiers = [m[1] && 'async', m[2] && '*'].filter(Boolean);
  return { modifiers, params: paramsAfter(v, m[0].length), own: m[3] || '' };
}

const METHOD_MODIFIERS = /^(?:(static|async|get|set|override|public|private|protected|readonly|abstract|accessor)\b\s*|(\*)\s*)/;

// One named function from the text of its match and the rule that found it.
export function readFunction(kind, text) {
  const head = text.slice(0, 2000);
  if (kind === 'function') {
    const decl = /^(async\s+)?function\s*(\*)?\s*([\w$]+)/.exec(head);
    if (decl) return { name: decl[3], modifiers: [decl[1] && 'async', decl[2] && '*'].filter(Boolean), params: paramsAfter(head, decl[0].length), method: false };
    const modifiers = [];
    let rest = head;
    for (let m; (m = METHOD_MODIFIERS.exec(rest)); rest = rest.slice(m[0].length)) {
      // `get` alone is a method named get, not a getter.
      if (/^\s*\(/.test(rest.slice(m[0].length))) break;
      modifiers.push(m[1] ?? m[2]);
    }
    const open = rest.search(/[(<]/);
    return { name: squash(rest.slice(0, open)).replace(/\?$/, ''), modifiers, params: paramsAfter(rest, open), method: true };
  }
  const at = kind === 'assign' ? assignAt(head) : topIndex(head, ':');
  let name = squash(head.slice(0, at));
  if (kind === 'assign') {
    const colon = topIndex(name, ':');
    if (colon >= 0) name = name.slice(0, colon).trim();
  } else name = unquote(name);
  const value = functionValue(head.slice(at + 1).trim());
  return { name, modifiers: value.modifiers, params: value.params, method: false, own: value.own };
}

// The names an object pattern binds: `a`, `b as c`, and `d.e` for a
// pattern nested under the key d.
function destructured(pattern) {
  return splitTop(pattern.slice(1, closer(pattern, 0))).flatMap(e => {
    if (e.startsWith('...')) return [squash(e)];
    const colon = topIndex(e, ':');
    if (colon < 0) return [e.slice(0, assignAt(e) < 0 ? e.length : assignAt(e)).trim()];
    const key = e.slice(0, colon).trim();
    let value = e.slice(colon + 1).trim();
    const eq = assignAt(value);
    if (eq >= 0) value = value.slice(0, eq).trim();
    if (value.startsWith('{')) return destructured(value).map(b => `${key}.${b}`);
    return [key === value ? key : `${key} as ${value}`];
  });
}

// One import or require as { module, bindings }. A binding is the name the
// file uses: `a`, `b as c`, `* as ns`, or the module's whole value by name.
export function readImport(kind, text, src) {
  if (kind === 'import') {
    const t = squash(text);
    const side = /^import\s*(['"])(.+?)\1/.exec(t);
    if (side) return { module: side[2], bindings: [] };
    const m = /^import\s+(type\s+)?(.*?)\s*from\s*(['"])(.+?)\3/.exec(t);
    if (!m) return { module: t, bindings: [] };
    const bindings = splitTop(m[2]).flatMap(part => (part.startsWith('{') ? splitTop(part.slice(1, closer(part, 0))).map(squash) : [squash(part)]));
    return { module: m[4], bindings: bindings.map(b => (m[1] ? `type ${b}` : b)) };
  }
  const module = /^[`'"]/.test(src) ? unquote(src) : src;
  if (kind === 'require') return { module, bindings: ['(inline)'] };
  const eq = assignAt(text);
  const lhs = text.slice(0, eq).trim();
  const member = /\)\s*\.\s*([\w$]+)\s*$/.exec(text.slice(eq + 1));
  if (lhs.startsWith('{')) {
    const bindings = destructured(lhs);
    return { module, bindings: member ? bindings.map(b => `${member[1]}.${b}`) : bindings };
  }
  if (member) return { module, bindings: [member[1] === lhs ? lhs : `${member[1]} as ${lhs}`] };
  return { module, bindings: [`* as ${lhs}`] };
}

// The exports of one export statement or CommonJS assignment, as
// { name, local }: `name` is what a caller imports, `local` is what the file
// calls it, when that is a plain name.
export function readExports(kind, text, vars) {
  const t = text.trim();
  if (kind === 'cjs-export') {
    if (vars.NAME) return [{ name: vars.NAME, local: /^[\w$]+$/.test(vars.VALUE) ? vars.VALUE : functionValue(vars.VALUE).own || vars.NAME }];
    const v = (vars.VALUE ?? '').trim();
    if (v.startsWith('{')) {
      return splitTop(v.slice(1, closer(v, 0))).map(e => {
        if (e.startsWith('...')) return { name: squash(e), local: null };
        const colon = topIndex(e, ':');
        const paren = topIndex(e, '(');
        if (paren >= 0 && (colon < 0 || paren < colon)) {
          const name = e.slice(0, paren).replace(METHOD_MODIFIERS, '').replace(/^\*\s*/, '').trim();
          return { name, local: name };
        }
        if (colon < 0) return { name: e.trim(), local: e.trim() };
        const value = e.slice(colon + 1).trim();
        return { name: unquote(e.slice(0, colon)), local: /^[\w$.]+$/.test(value) ? value : null };
      });
    }
    const named = /^(?:class|(?:async\s+)?function\s*\*?)\s*([\w$]+)/.exec(v);
    return [{ name: 'module.exports', local: named ? named[1] : /^[\w$]+$/.test(v) ? v : null, value: named ? null : squash(v).slice(0, 60) }];
  }
  const s = squash(t);
  let m;
  if ((m = /^export\s+default\s+(?:(?:async\s+)?function\s*\*?\s*|(?:abstract\s+)?class\s+)?([\w$]+)?/.exec(s)) && s.startsWith('export default')) return [{ name: 'default', local: m[1] ?? null }];
  if ((m = /^export\s+(?:declare\s+)?(?:async\s+)?(?:function\s*\*?|(?:abstract\s+)?class|interface|type|enum|namespace|module)\s+([\w$]+)/.exec(s))) return [{ name: m[1], local: m[1] }];
  if ((m = /^export\s+(?:declare\s+)?(?:const|let|var)\s+(.*)$/s.exec(t))) {
    return splitTop(m[1].replace(/;\s*$/, '')).map(d => {
      const eq = assignAt(d);
      const lhs = (eq >= 0 ? d.slice(0, eq) : d).trim();
      const name = /^[{[]/.test(lhs) ? param(lhs) : lhs.split(':')[0].trim();
      return { name, local: name };
    });
  }
  if ((m = /^export\s+\*\s*(?:as\s+([\w$]+)\s*)?from\s*['"](.+?)['"]/.exec(s))) return [{ name: m[1] ?? `* from ${m[2]}`, local: null }];
  if ((m = /^export\s+(type\s+)?\{(.*?)\}\s*(?:from\s*['"](.+?)['"])?/.exec(s))) {
    return splitTop(m[2]).map(e => {
      const [local, name = local] = e.split(/\s+as\s+/).map(x => x.trim());
      return { name: m[1] ? `type ${name}` : name, local: m[3] ? null : local };
    });
  }
  return [{ name: s.slice(0, 60), local: null }];
}

// A rule id is shape-<kind>-<language>, or test-<language> for a test.
const KINDS = /^(?:shape-(.+)|test)-(?:javascript|typescript|tsx)$/;

// Scan files with the shape rules, from `cwd`. Returns one shape per file.
export function scan(sgconfig, files, { cwd, passthrough = [] } = {}) {
  const raw = new Map(files.map(f => [f, []]));
  for (const part of chunks(files)) {
    if (!part.length) continue;
    const sg = run('ast-grep', ['scan', '--config', sgconfig, '--json=stream', ...passthrough, ...part], { cwd });
    for (const json of sg.stdout.split('\n')) {
      if (!json) continue;
      const m = JSON.parse(json);
      const k = KINDS.exec(m.ruleId);
      if (!k) continue;
      const vars = Object.fromEntries(Object.entries(m.metaVariables?.single ?? {}).map(([key, v]) => [key, v.text]));
      raw.get(m.file)?.push({ kind: k[1] ?? 'test', text: m.text, vars, start: m.range.byteOffset.start, end: m.range.byteOffset.end, line: m.range.start.line + 1 });
    }
  }
  return new Map([...raw].map(([f, ms]) => [f, shapeOf(ms)]));
}

const within = (outer, inner) => outer.start <= inner.start && inner.end <= outer.end;
const inside = (outer, inner) => outer !== inner && within(outer, inner);

function shapeOf(ms) {
  const of = kind => ms.filter(m => m.kind === kind);
  const binds = of('require-bind');
  const imports = [
    ...of('import').map(m => readImport('import', m.text)),
    ...binds.map(m => readImport('require-bind', m.text, m.vars.SRC)),
    ...of('require').filter(m => !binds.some(b => within(b, m))).map(m => readImport('require', m.text, m.vars.SRC)),
  ];
  const esm = of('export');
  const exports = [...esm, ...of('cjs-export')].flatMap(m => readExports(m.kind, m.text, m.vars));
  const locals = new Set(exports.map(e => e.local).filter(Boolean));
  const classes = of('class').map(m => ({ ...m, name: /class\s+([\w$]+)/.exec(m.text)?.[1] ?? '(class)' }));
  const fnMatches = ms.filter(m => m.kind.startsWith('function'));
  const functions = fnMatches.map(m => {
    const kind = m.kind === 'function' ? 'function' : m.kind.slice('function-'.length);
    const f = readFunction(kind, m.text);
    let exported = esm.some(e => within(e, m)) || locals.has(f.name);
    if (kind === 'assign') {
      const cjs = /^(?:module\.)?exports\.([\w$]+)$/.exec(f.name);
      if (cjs) (f.name = cjs[1]), (exported = true);
      else if (f.name === 'module.exports') (f.name = f.own || f.name), (exported = true);
    }
    if (f.method) {
      // A method belongs to the innermost class around it, unless a
      // function sits between them, as for an object literal in a method.
      const cls = classes.filter(c => inside(c, m)).sort((a, b) => b.start - a.start)[0];
      if (cls && !fnMatches.some(o => o !== m && inside(cls, o) && inside(o, m))) {
        exported = !f.name.startsWith('#') && (locals.has(cls.name) || esm.some(e => within(e, cls)));
        f.name = `${cls.name}.${f.name}`;
      }
    }
    return { name: f.name, signature: signature(f), exported, line: m.line };
  });
  const tests = of('test').map(m => ({ name: unquote(m.vars.NAME ?? ''), line: m.line }));
  return { imports: mergeImports(imports), exports, functions, tests };
}

function mergeImports(list) {
  const byModule = new Map();
  for (const i of list) {
    const set = byModule.get(i.module) ?? new Set();
    for (const b of i.bindings) set.add(b);
    byModule.set(i.module, set);
  }
  return new Map([...byModule].map(([m, s]) => [m, [...s].sort()]));
}

const EMPTY = { imports: new Map(), exports: [], functions: [], tests: [] };

// Remove the elements of `b` from `a`, one for one.
function minus(a, b) {
  const left = [...b];
  return a.filter(x => {
    const i = left.indexOf(x);
    if (i < 0) return true;
    left.splice(i, 1);
    return false;
  });
}

// The difference between two shapes of one file.
export function diffShape(before = EMPTY, after = EMPTY) {
  const imports = { added: [], removed: [], changed: [] };
  for (const [m, bs] of after.imports) {
    const old = before.imports.get(m);
    if (!old) imports.added.push({ module: m, bindings: bs });
    else {
      const add = bs.filter(b => !old.includes(b));
      const rem = old.filter(b => !bs.includes(b));
      if (add.length || rem.length) imports.changed.push({ module: m, added: add, removed: rem });
    }
  }
  for (const [m, bs] of before.imports) if (!after.imports.has(m)) imports.removed.push({ module: m, bindings: bs });

  const exportKey = e => (e.local && e.local !== e.name ? `${e.name} (${e.local})` : e.value ? `${e.name} = ${e.value}` : e.name);
  const beforeExports = before.exports.map(exportKey);
  const afterExports = after.exports.map(exportKey);
  const exports = { added: minus(afterExports, beforeExports), removed: minus(beforeExports, afterExports) };

  // A function keeps its name across a change of signature. Same-named
  // functions pair by identical signature first, then in order.
  const functions = { before: before.functions.length, after: after.functions.length, added: [], removed: [], changed: [] };
  const names = new Set([...before.functions, ...after.functions].map(f => f.name));
  for (const name of names) {
    let b = before.functions.filter(f => f.name === name);
    let a = after.functions.filter(f => f.name === name);
    const same = a.filter(f => {
      const i = b.findIndex(o => o.signature === f.signature);
      if (i < 0) return false;
      b = b.filter((_, j) => j !== i);
      return true;
    });
    a = a.filter(f => !same.includes(f));
    const n = Math.min(a.length, b.length);
    for (let i = 0; i < n; i++) functions.changed.push({ from: b[i], to: a[i] });
    functions.added.push(...a.slice(n));
    functions.removed.push(...b.slice(n));
  }

  const beforeTests = before.tests.map(t => t.name);
  const afterTests = after.tests.map(t => t.name);
  const tests = { before: beforeTests.length, after: afterTests.length, added: minus(afterTests, beforeTests), removed: minus(beforeTests, afterTests) };

  const changed = imports.added.length + imports.removed.length + imports.changed.length + exports.added.length + exports.removed.length + functions.added.length + functions.removed.length + functions.changed.length + tests.added.length + tests.removed.length > 0;
  return { imports, exports, functions, tests, changed };
}
