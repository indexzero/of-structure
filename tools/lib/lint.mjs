// Lint the prose of one file set with Vale, and report the findings through
// reviewdog. 'code' lints the comments of code files. 'docs' lints documents.
import fs from 'node:fs';
import path from 'node:path';
import { chunks, cli, comments, fail, finish, listFiles, loadConfig, mergeBase, report, run, untrackedAmong } from './common.mjs';

const COMMON = `--level      the lowest Vale alert level to report: suggestion, warning or
             error. The default is MinAlertLevel in the Vale config.
--reporter   a reviewdog reporter (default local). In CI, for example,
             github-pr-review.
--untracked  also read the files that git does not track and does not ignore

Exits 1 when any finding is reported, and 2 when it cannot run.`;

const USAGE = {
  code: `usage: comment-lint [--base <rev>] [--config <file>] [--level <level>] [--reporter <name>] [--untracked] [path...] [-- <vale option>...]

Reads the working tree. With --base, reports only the findings on lines
added since the merge base of <rev> and HEAD, uncommitted changes included.
A finding that spans a comment, such as Comments.Essay, is reported when
any line of that comment is added.

Vale lints only the comments of a code file. Its config is the "vale" key
of comments.json, and needs Vale 3.25.1 or later.

${COMMON}`,
  docs: `usage: doc-lint [--base <rev>] [--config <file>] [--level <level>] [--reporter <name>] [--untracked] [path...] [-- <vale option>...]

Lints the documents that the "docs" key of comments.json selects. Reads
the working tree. With --base, reports only the findings on lines added
since the merge base of <rev> and HEAD, uncommitted changes included.

The Vale config is the "docs.vale" key of comments.json. It lints prose
and inline code, and skips fenced code.

${COMMON}`,
};

export function lint(set) {
  const opts = cli(
    {
      base: { type: 'string' },
      config: { type: 'string' },
      level: { type: 'string' },
      reporter: { type: 'string', default: 'local' },
      untracked: { type: 'boolean' },
    },
    USAGE[set]
  );
  const config = loadConfig(opts.config);
  const valeConfig = set === 'docs' ? config.docs.vale : config.vale;
  if (!valeConfig) fail(`${config.file}: no "${set === 'docs' ? 'docs.vale' : 'vale'}" config`);

  // Older Vale lints .mjs, .cjs, .mts and .cts as plain text, and places some
  // comment alerts on the wrong line (fixed in 3.25.1).
  const version = run('vale', ['--version']).stdout.match(/(\d+)\.(\d+)\.(\d+)/)?.slice(1).map(Number) ?? [0, 0, 0];
  const MIN = [3, 25, 1];
  const differs = version.findIndex((n, i) => n !== MIN[i]);
  if (differs >= 0 && version[differs] < MIN[differs]) fail(`vale ${version.join('.')} is too old; the lint needs ${MIN.join('.')} or later: brew upgrade vale`);

  const base = opts.base && mergeBase(opts.base);
  const files = listFiles(config, opts.paths, { base, set, untracked: opts.untracked });

  // `vale sync` installs the packages that .vale.ini pins. Run it when the
  // pin changes, or when a style it names is missing.
  const ini = fs.readFileSync(valeConfig, 'utf8');
  const stylesPath = path.resolve(path.dirname(valeConfig), ini.match(/^StylesPath\s*=\s*(.+)$/m)?.[1].trim() ?? 'styles');
  const styles = [...ini.matchAll(/^BasedOnStyles\s*=\s*(.+)$/gm)].flatMap(m => m[1].split(',').map(s => s.trim()));
  const pin = ini.match(/^Packages\s*=.*$/m)?.[0] ?? '';
  const stamp = path.join(stylesPath, '.synced-packages');
  const synced = fs.existsSync(stamp) && fs.readFileSync(stamp, 'utf8') === pin;
  if (pin && (!synced || styles.some(s => s !== 'Vale' && !fs.existsSync(path.join(stylesPath, s))))) {
    run('vale', ['--config', valeConfig, 'sync']);
    fs.writeFileSync(stamp, pin);
  }

  const SEVERITY = { error: 'ERROR', warning: 'WARNING', suggestion: 'INFO' };
  const findings = [];
  for (const part of files.length ? chunks(files) : []) {
    const level = opts.level ? [`--minAlertLevel=${opts.level}`] : [];
    const vale = run('vale', ['--config', valeConfig, '--output=JSON', '--no-exit', ...level, ...opts.passthrough, ...part], { check: false });
    if (vale.status !== 0) fail(`vale exited ${vale.status}\n${vale.stderr}`);
    for (const [file, alerts] of Object.entries(JSON.parse(vale.stdout || '{}'))) {
      for (const a of alerts) {
        findings.push({ file, line: a.Line, column: a.Span[0], check: a.Check, message: `${a.Check}:${a.Message}`, severity: SEVERITY[a.Severity] });
      }
    }
  }

  // Vale places an Essay alert on the first line of its comment. Give it the
  // comment's last line too, so a comment that the change grows is reported.
  if (set === 'code' && base && findings.some(f => f.check === 'Comments.Essay')) {
    const byFile = Map.groupBy(comments(config, files), c => c.file);
    for (const f of findings.filter(f => f.check === 'Comments.Essay')) {
      const list = byFile.get(f.file) ?? [];
      let i = list.findIndex(c => c.line <= f.line && f.line <= c.endLine);
      if (i < 0) continue;
      let end = list[i].endLine;
      while (list[i + 1]?.line === end + 1) end = list[++i].endLine;
      f.endLine = end;
    }
  }

  const allAdded = base && opts.untracked ? untrackedAmong(files) : undefined;
  const { kept, status } = report(findings, { base, reporter: opts.reporter, name: `${set === 'docs' ? 'doc' : 'comment'}-lint`, failOn: 'any', allAdded });
  finish(kept.map(f => `${f.file}:${f.line}:${f.column}:${f.message}\n`).join(''), status);
}
