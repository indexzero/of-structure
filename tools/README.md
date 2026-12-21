# tools

Scripts that measure and lint the comments of a change. Each job has one
off-the-shelf tool, set up by that tool's own config file. The scripts only
choose the files, run the tool, and keep what a change adds: [reviewdog]
filters the findings of `comment-lint` and `comment-extract`, and cloc
compares two commits itself.

| Script | Job | Tool |
|---|---|---|
| `bin/comment-count` | comment and code lines per file, and a gate on their ratio | [cloc] |
| `bin/comment-lint` | the sins that have a textual signature | [Vale] 3.25.1 or later |
| `bin/comment-extract` | every comment line, as `file:line:column:text` | [ast-grep] |
| `bin/repeated-facts` | one fact stated in several files (Rule 15) | none; see below |
| `bin/test-inventory` | every test, as `file:line-endLine:name`, with a summary per file and per marker | [ast-grep] |
| `bin/shape-diff` | per changed file: imports, exports, named functions and their signatures, and tests, before and after | [ast-grep] |
| `bin/skst` | the diff stat of each PR in a `gh stack`, and the net of the stack | [gh-stack] |
| `bin/repeated-tests` | tests that cover one behavior twice | none; see below |
| `bin/doc-inventory` | lines and words per document and per section | none: a heading scan |
| `bin/doc-lint` | the same sins, in documents | [Vale] |
| `bin/doc-extract` | every prose line of the documents, for `repeated-facts` | none: a block scan |
| `bin/doc-pointers` | each pointer that lands on nothing: `SPEC §8`, a heading, a link, a path, a test name | [ast-grep] for comments and tests |
| `bin/fact-ledger` | the facts of the documents, kept through a rewrite | none; see below |

Install the tools:

```sh
brew install cloc vale ast-grep reviewdog/tap/reviewdog
```

The scripts need node 22 or later, and git.

## Use

Run the scripts from inside the repository under review. `TOOLS` here is
the `tools/bin` directory of this repository:

```sh
TOOLS=~/Git/indexzero/of-structure/tools/bin
$TOOLS/comment-count --base main --check src
$TOOLS/comment-lint --base main src
$TOOLS/comment-extract --base main | $TOOLS/repeated-facts
```

The scripts read tracked files only, unless `--untracked` adds the files
that git does not track and does not ignore. Paths after the options narrow the
selection, and a path that does not exist is an error. Everything after
`--` goes to the wrapped tool:

```sh
$TOOLS/comment-lint src -- --filter='.Name=="Comments.Essay"'
```

`--base <rev>` selects the change since the merge base of `<rev>` and
`HEAD`. The scripts differ in what they read:

- `comment-lint` and `comment-extract` read the working tree, so
  uncommitted changes count as added.
- `comment-count` compares two commits with cloc, `HEAD` or `--head <rev>`
  against the merge base. It warns when a selected file has uncommitted
  changes.
- `repeated-facts` has no `--base`. It reads the output of
  `comment-extract` on stdin.

`comment-lint` takes a reviewdog reporter, `local` by default. In CI, use
for example `--reporter github-pr-review`. In a shallow clone, fetch enough
history for the merge base, for example `fetch-depth: 0` in
`actions/checkout`.

| Script | Exits 0 | Exits 1 | Exits 2 |
|---|---|---|---|
| `comment-count` | clean, or no `--check` | `--check` finds a file over a limit | it cannot run |
| `comment-lint` | no findings | any finding | it cannot run |
| `comment-extract`, `test-inventory`, `shape-diff`, `doc-extract`, `doc-inventory` | always, on success | never | it cannot run |
| `doc-lint` | no findings | any finding | it cannot run |
| `doc-pointers` | every pointer resolves | a pointer lands on nothing | it cannot run |
| `fact-ledger check` | no fact is missing | a fact is missing | it cannot run |
| `repeated-facts`, `repeated-tests` | always, on success | never | bad options, or stdin is a terminal |

## Configuration

One file, `comments.json`, selects the files and names each tool's config. A
script takes the first that exists of `--config <file>`, `.comments.json` at
the repository root, and `tools/comments.json`. `--config` is relative to
the current directory. The file it takes is the whole configuration.
Configs do not merge.

| Key | Meaning |
|---|---|
| `include` | globs of the files to read |
| `exclude` | `{ "glob", "reason" }` entries. Every entry needs a reason. |
| `limits.ratio` | the most comment lines per code line in one file |
| `limits.physical` | the most lines in one file, without `--base` |
| `limits.minLines` | with `--base`, a file that wrote fewer lines is not held to the ratio |
| `exceptions` | per file, `{ "ratio" or "physical", "reason" }`. A full run reports an exception whose file is gone. |
| `vale` | the Vale config, relative to `comments.json` |
| `astGrep.comments` | the ast-grep config whose rules match comments, relative to `comments.json` |
| `astGrep.tests` | the ast-grep config whose rules match test calls |
| `astGrep.shape` | the ast-grep config whose rules match imports, exports, functions and classes, and test calls |
| `cloc` | a cloc options file, one option per line, relative to `comments.json` |
| `docs.include`, `docs.exclude` | the globs of the documents, with a reason for each exclude |
| `docs.vale` | the Vale config for documents |

git matches the globs as `:(glob)` pathspecs. `**` crosses every directory,
dot-directories too, and braces are not supported.

Each ast-grep rule file under `ast-grep/rules/<concern>/` is one
language. The default covers JavaScript and TypeScript. The deleted
`elements-of-structure` scripts also read the `#` comments of `.yml` files,
and these scripts do not: a YAML file needs an ast-grep rule
(`language: Yaml`) and a Vale View before both tools read its comments.

### Counting

cloc counts a line that holds both code and a comment as code. So its
comment column is lower than the line count of `comment-extract`, which
lists every comment line. A findings file takes `comment_lines_added` from
`comment-extract`.

The scripts pass `--skip-uniqueness`, because by default cloc counts
identical files once. They pass the options file with `--config`, which also
keeps cloc from reading `~/.config/cloc/options.txt`. cloc never reads a
`.config` or `.venv` directory, whatever its options say. `comment-count`
names each selected file that cloc did not count.

### The Comments style

`vale/.vale.ini` applies two styles to comments, at `MinAlertLevel = warning`
unless `--level` says otherwise. Slop comes from the [vale-llm-slop]
package, pinned at v0.1.0. `comment-lint` runs `vale sync` when the pin
changes or a style is missing. Comments is in `vale/styles/Comments`. Each of
its rules is a detection from `skills/elements-of-structure/references/rules.md`:

| Rule | Sin or rule | Flags |
|---|---|---|
| `Essay` | Sin 15, the Confident Essay | a comment of more than 60 words |
| `LineNumber` | Rule 18, locality | `file.ext:12`, a following `:134`, `#L12` on a branch URL, "file.js line 12" |
| `LoadBearingLink` | Sin 10, the Load-Bearing Link | `#123`, tracker keys, orckit ids such as `D-060`, `T25`, `AD7` |
| `Tombstone` | Sin 4, the Tombstone | the code's past, with the code as subject: "it used to", "this was replaced" |
| `Afternoon` | Sin 2, the Afternoon | "I tried", a clause that opens "we found", "turns out" |
| `Apology` | Sin 5, the Apology Tour | "hacky", "sorry" |
| `Aspiration` | Rule 18 and Sin 9 | `TODO`, `FIXME`, a line that opens "todo", "for now" |

Vale treats a run of `//` lines as one comment, and so a run of trailing
comments that start in the same column. `Essay` counts the words of that
whole run. With `--base`, `comment-lint` reports an `Essay` finding when any
line of its comment is added. Vale masks JSDoc tags, so `Aspiration` cannot
see an `@todo`.

To change a level or turn a rule off, edit `.vale.ini`, for example
`Comments.Aspiration = suggestion`.

## Tests

`test-inventory` lists each test call that the ast-grep rules in
`ast-grep/rules/tests` match, with its name and its line range. `--summary`
counts the tests per file and per marker in the names, such as `I10`,
`T24`, `#30` or `§8`. `--base <rev>` keeps the tests that a change adds or
edits. `--json` adds each test's body, which `repeated-tests` reads:

```sh
$TOOLS/test-inventory --summary test
$TOOLS/test-inventory --json test | $TOOLS/repeated-tests --min-shared 0.4
```

`repeated-tests` has two passes. The name pass lists the rare words that
test names in more than one file share. The body pass scores each pair of
tests by the subjects they assert: the rejection reasons, error codes,
view keys and commands in their literals, weighted by rarity. Identifiers
are not subjects, because small tests share their scaffolding and nothing
else. Each result is a candidate to read, not a verdict.

## Shape

`shape-diff` compares each changed file between the merge base of
`--base` and `--head`, or the working tree. A change of a few hundred
lines can move the surface of a module a long way; this lists what moved:

```sh
$TOOLS/shape-diff --base main --head topic lib test
$TOOLS/shape-diff --base main --summary
```

For each file it reports the modules imported and the names bound from
each, the names exported, the named functions with their signatures, and
the test names. A signature keeps the parameter names, and the keys of a
destructured parameter, without defaults or types: `open(name, { mode,
flags })`. `export` marks a function that the file exports, whether by
`export`, `module.exports` or `exports.name`, and each method of an
exported class. A method is named after its class, `Store.get`.

Two functions with one name pair as one changed signature. A function
renamed, or moved to another file, shows as one removed and one added. An
anonymous function, such as a callback, is not counted. `-M` pairs a
renamed file with its old self, so the rename must keep half the file.
`--json` gives the differences per file, and `--all` also lists the
changed files whose shape did not change.

## Documents

The `docs` key of `comments.json` selects the documents: `include`,
`exclude` with a reason for each entry, and `vale`, the Vale config for
prose. `vale/docs.vale.ini` reads inline code, because a document cites a
line number inside a code span as often as outside one. It skips fenced
code. The Comments rules apply to a document as they apply to a comment.
`Prose.LongParagraph` stands in for `Essay`, at 150 words.

```sh
$TOOLS/doc-inventory --base main --sections docs
$TOOLS/doc-lint docs
($TOOLS/doc-extract; $TOOLS/comment-extract) | $TOOLS/repeated-facts
$TOOLS/doc-pointers --under node_modules/some-dependency
```

`doc-pointers` reads the documents and the comments of the code. It
reports a numbered section that the named document does not have, a
quoted heading that it does not have, a markdown link to a missing file
or anchor, a path in a code span that does not exist, and a quoted test
name that no test has. A cited path can be relative to the repository
root, to a directory above the citing file, or to an `--under` directory.

### Keep the facts through a rewrite

A rewrite of a document has no check like the one for a comment edit,
where the code must stay the same. `fact-ledger` gives one:

```sh
$TOOLS/fact-ledger extract docs > ledger.json     # before the rewrite
$TOOLS/fact-ledger check --ledger ledger.json docs  # after it
```

`extract` lists every normative sentence: a requirement, a rejection, a
limit or a residual. `check` reports each fact that no paragraph of the
later tree states, and each fact that more than one paragraph states. It
compares terms, not text, so a fact survives a rewrite in other words. A
code span counts twice, because a rewrite keeps identifiers. `check` exits
1 on a missing fact, and with `--strict-homes` on a fact with several
homes. Each result is a candidate, printed with its best match.

A term match can fail for a fact that is still there, and a rewrite can
drop a fact on purpose. `--accept accept.json` settles those by hand:
`{ "12": { "at": "SPEC.md:140", "note": "split over two sentences" } }`
places a fact, and `{ "13": { "retired": "history, git holds it" } }`
retires one. `check` prints every entry, so a reviewer reads each one.

## Why repeated-facts, repeated-tests and fact-ledger are bespoke

Rule 15 asks whether one fact has several homes. Clone detectors such as
[jscpd], PMD CPD and Dolos match tokens, so they find only pasted prose or
pasted code. A fact restated in different words shares only its rare
words, and two tests that assert one behavior in different code share only
their subjects. The term pass in `repeated-facts` and the two passes in
`repeated-tests` look for those. `fact-ledger` asks the reverse question,
whether a fact still has a home after an edit. A link checker proves that
a pointer resolves, not that the rule it replaced still exists.

## Considered, not adopted

| Tool | Why not |
|---|---|
| [IgnaceMaes/comment-ratio] | A GitHub Action only, built on tokei. `comment-count --base --check` does the same job locally and in any CI, with the same limits file. |
| scc, tokei, the `sloc` npm package | None compares two commits. cloc does. |
| [aislop] | Its `trivial-comment` and `narrative-comment` rules are the nearest off-the-shelf detector of restating comments. It sends telemetry unless `AISLOP_NO_TELEMETRY=1` is set, and by default it also runs Biome and oxlint. Not run here yet. |
| `eslint-plugin-unicorn` `expiring-todo-comments` | Ties a TODO to a dependency version. It needs ESLint. `Comments.Aspiration` flags every TODO, and `Comments.LineNumber` flags the version-bound line citations that would have needed it. |
| `eslint-plugin-jsdoc` `informative-docs` | Sees only `/** */` blocks that repeat a name. It needs ESLint. |
| eslint-plugin-sonarjs | Its license is source-available from version 3.0 on, not open source. |
| strip-comments, decomment, terser, esbuild | They strip comments from code. Their options keep comments by pattern, such as license headers, but they write a stripped copy and never report a comment for review. |

## Tests

```sh
node --test tools/test
```

The suite builds small git repositories, runs each script against them, and
skips itself when one of the four tools is missing.

[cloc]: https://github.com/AlDanial/cloc
[Vale]: https://vale.sh
[ast-grep]: https://ast-grep.github.io
[reviewdog]: https://github.com/reviewdog/reviewdog
[gh-stack]: https://github.com/github/gh-stack
[vale-llm-slop]: https://github.com/Syntaf/vale-llm-slop
[jscpd]: https://github.com/kucherenko/jscpd
[IgnaceMaes/comment-ratio]: https://github.com/IgnaceMaes/comment-ratio
[aislop]: https://github.com/scanaislop/aislop
