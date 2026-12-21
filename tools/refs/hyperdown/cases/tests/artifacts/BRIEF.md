---
source_repo: "indexzero/hyperdown"
source_before: "94a4fa3"
source_after: "80cdc2b"
task: "Restructure the okf tests: one subject per file, names that say the behavior, no coverage proved twice"
repo: "/Users/cjr/Git/indexzero/hyperdown-worktrees/feat-okf-autobee-v2"
branch: "feat/okf-autobee-v2, head 2efa2d6"
scratch: "/Users/cjr/Git/indexzero/orckits/indexzero/hyperdown/2026-10-autobee2/sslop/S-000/restructure/<your-label>/"
style: "/Users/cjr/Git/indexzero/orckits/indexzero/hyperdown/2026-10-autobee2/sslop/S-000/comments/BRIEF.md, sections 1 to 3"
---

# Brief: restructure the okf tests

Commit 2efa2d6 moved every test file into the package it tests, with no
test change. Your prompt gives you one package and its jobs. This brief
holds the rules that every editor follows.

## The layer rule

Each layer proves its own slice and trusts the layer below.

- `okf/core/test` proves a law of apply, or of a pure module, with no
  store and no disk.
- `okf/store/test` proves what the store adds: the API shape, the flag
  key, durability, replication, the swarm. It does not prove a law of
  apply again.
- `okf/faces/test` proves what materialize, ingest, import and status do
  with a vault and a directory.
- `okf/cli/test` proves the contract of a command: the arguments, the
  exit code, the shape of each message. It does not prove the effect in
  the vault again.

When a test proves a lower layer's claim again, delete those assertions
and the setup that only they need. Keep the assertions of its own slice.

## Rules

1. Edit test files only, under the directories your prompt lists. Do not
   change product code, documents, package.json, or another package's
   tests. If a job needs one of those, stop and say so in your report.
2. A test that moves between files keeps its body. Change a body only
   for the layer rule, or where your prompt says so.
3. Delete a test only when your prompt names it, or when the layer rule
   leaves it with no assertion of its own. Record each deletion.
4. Test names. A name says the behavior, in present tense, as a claim
   that can fail. Remove review and task ids from names: `T24`, `T13`,
   `D-060`, `D-047 F18`, `G3-P8 F02`, `F03`, `N1`, `M4`, `R02`, `Q1`,
   `A5b`, `G44`, `RAILS 22a`, issue numbers. Keep an invariant prefix
   such as `I10:` and a section pointer such as `(§8)`, because SPEC §11
   and the SPEC sections define them. Keep an `ADR-00n` pointer. Do not
   change what a name claims.
5. An assertion message is a string. Leave it, unless it holds an id from
   rule 4. Then remove the id.
6. Comments follow sections 1 to 3 of the style brief named above: keep
   why a test fails on a regression and why a setup is shaped as it is,
   in Simple Technical English, with the glossary terms. Read that file's
   sections 1 to 3 once. Do not read the SPEC or other documents, except
   to confirm one heading.
7. Imports. After a move, each file imports only what it uses, and every
   relative path resolves. Shared helpers stay in `helpers.js` of the
   package. Do not copy a helper into two files.
8. No git command that changes state. Do not run `pnpm test` or the
   harness. Run only your own package: `node --test "okf/<pkg>/test/**/*.test.js"`
   from the repo root. Other editors work in other packages at the same
   time.
9. Scratch goes under your scratch directory, never under /tmp.

## Before you finish

1. Your package's tests pass. Put the `tests`, `pass` and `fail` lines in
   your report.
2. Write `<scratch>/names.json`: an array with one entry for every test
   that your package held before your edit, in this shape:
   `{ "old": "<old name>", "from": "<old file>", "new": "<new name>", "to": "<new file>" }`
   or `{ "old": "...", "from": "...", "deleted": "<reason, one sentence>" }`.
   Add `{ "added": "<name>", "to": "<file>", "why": "<one sentence>" }`
   for each new test. Get the old names with
   `git show 2efa2d6:<file>`, or run
   `/Users/cjr/Git/indexzero/of-structure-worktrees/tools/tools/bin/test-inventory <dir>`
   before you start and keep its output.
3. Run `/Users/cjr/Git/indexzero/of-structure-worktrees/tools/tools/bin/comment-lint <your dirs>`
   and give a reason for each finding that remains.

## Report

Prose, short. Per file: what it now holds, what moved in and out, what
you cut under the layer rule and why each cut is safe, and anything you
could not do.
