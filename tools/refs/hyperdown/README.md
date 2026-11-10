---
title: "Reference cases from the cleanup of hyperdown okf"
source_repo: "indexzero/hyperdown"
source_branch: "feat/okf-autobee-v2"
source_commit: "d156bbe71662ceddec7ad3be166a89d86ea04ef5"
recorded: "2026-11-10"
status: "raw material for a future eval set. No skill owns these cases yet."
sessions:
  - "60e38bec-eda4-4563-a287-1d38af010526"
  - "0296d088-c5eb-4713-9e1d-dc31a85e6b45"
---

# Reference cases: the cleanup of hyperdown okf

In November 2026 one branch of `indexzero/hyperdown` was cleaned in four
passes: its comments, its tests, its documents, and then one rules
document compiled from citations. The tools in `tools/bin` were built
for those passes. This directory records each pass as a case, so that a
later eval set can replay it.

The commit `d156bbe` of `indexzero/hyperdown` is the reference for every
file here. It stays reachable only if the branch lands by a merge commit.
A squash orphans it, and every `source_before` and `source_after` below.

## What a case holds

Each `cases/<name>/case.md` has the same parts:

- frontmatter: the repository, the commit before and after, the paths, the
  kind of artifact, the reader it serves, the owner's verdict, and the
  tools and skills that the pass used
- the input, in numbers
- the prompts, in the owner's words
- the corrections that the owner made, in order
- what a good result is
- the checks, as commands, with the measures before and after
- what the case teaches

The input of a case is the repository at `source_before`. A good result
is the repository at `source_after`, read together with the verdict. The
files are not copied here: check out the commit.

| Case | Before | After | Artifact | Verdict |
|---|---|---|---|---|
| `cut-comments` | `69e1eb5` | `94a4fa3` | comment | accepted |
| `restructure-tests` | `94a4fa3` | `80cdc2b` | test | rejected on size |
| `cut-documents` | `8c6686d` | `5b4d87c` | document | rejected |
| `compile-rules-from-citations` | `42278d5` | `d156bbe` | document | accepted |

Two cases are rejections. A skill passes them when it does not repeat the
mistake: it does not add 55 tests to a cut, and it does not keep every
fact of a document that nobody reads.

## The sentences that changed an outcome

Each of these is the owner's, word for word. Each turned a pass that was
going badly into one that went well, or named why a pass failed. They are
the labels of this set.

1. "why do we need this comment? what purpose does it serve? And then have a ranked allow list of reasons so that when we need to cut a comment we know which one adds the least value"
2. "I don't want to be maintaining a bunch of weird fucking tests that don't have a clear over arching narrative"
3. "So you're telling me that in a task that was designed to cut lines of code you somehow ADDED LINES OF CODE"
4. "If the code & comments are not bloated, and the tests are not bloated, then it must be the ..."
5. "we built tools for code comments, then used those tools to ... and then we built tools for test analysis and then we used those to ... and so now ..."
6. "whatever we never referenced in the code we know was 100% useless"

Sentence 5 is a method: build the measure, then cut against it. Sentence 6
is a selection rule that a machine can count.

## The baseline is in the transcripts

For each case the assistant's first attempt, before a correction, is the
run without a skill. The two session ids in the frontmatter name the
Claude Code transcripts that hold every turn. They are on the owner's
machine and are not copied here.

## Two axes for a later split

Each case names its `artifact` and its `reader`. A later eval set can run
one arrangement of skills per run over the same cases: one skill per
voice, one per topic, one skill with references, or a tool that picks.
The comparison then rests on the same inputs.

## The scratch

`scratch.tar.gz` is the whole working directory of the four passes, 475
files and 10 MB unpacked: the briefs, every editor's record, the coverage
files, the logs. It unpacks to `comments/`, `restructure/`, `docs/` and
`invariants/`. The artifacts beside each case are copies of the files a
reader needs first. Each markdown copy carries `source_repo`,
`source_before` and `source_after` in its frontmatter. The JSON, text and
script copies cannot hold frontmatter, so this table is their reference.

### `cases/comments/artifacts/`

| File | Path in `scratch.tar.gz` |
|---|---|
| `BRIEF.md` | `comments/BRIEF.md` |
| `same-code.mjs` | `comments/same-code.mjs` |
| `before-count.json` | `comments/before/count-whole.json` |
| `before-lint.txt` | `comments/before/lint-whole.txt` |
| `before-repeated.txt` | `comments/before/repeated.txt` |
| `after-count.json` | `comments/after/count-whole.json` |
| `after-lint.txt` | `comments/after/lint-whole.txt` |
| `after-repeated.txt` | `comments/after/repeated.txt` |

### `cases/tests/artifacts/`

| File | Path in `scratch.tar.gz` |
|---|---|
| `BRIEF.md` | `restructure/BRIEF.md` |
| `move.mjs` | `restructure/move.mjs` |
| `cov.mjs` | `restructure/cov.mjs` |
| `names-before.txt` | `restructure/names-before.txt` |
| `inventory-before.json` | `comments/tests/inventory.json` |
| `repeated-tests-before.txt` | `comments/tests/repeated-025.txt` |
| `coverage-layers.mjs` | `comments/coverage/marginal.mjs` |
| `names-core.json` | `restructure/core/names.json` |
| `names-store.json` | `restructure/store/names.json` |
| `names-faces.json` | `restructure/faces/names.json` |
| `names-moves.json` | `restructure/moves/names.json` |
| `names-harness.json` | `restructure/harness/names.json` |
| `names-cli.json` | `restructure/cli/names.json` |

### `cases/documents/artifacts/`

| File | Path in `scratch.tar.gz` |
|---|---|
| `GOAL.md` | `docs/GOAL.md` |
| `PLAN.md` | `docs/PLAN.md` |
| `BRIEF.md` | `docs/BRIEF.md` |
| `REPORT.md` | `docs/REPORT.md` |
| `QUESTIONS.md` | `docs/QUESTIONS.md` |
| `STATE.md` | `docs/STATE.md` |
| `ledger.json` | `docs/ledger.json` |
| `accept.json` | `docs/accept.json` |
| `audit-accept.mjs` | `docs/audit-accept.mjs` |
| `decisions.json` | `docs/homes/decisions.json` |
| `before-inventory.txt` | `docs/before/inventory.txt` |
| `after-inventory.txt` | `docs/after/inventory.txt` |
| `before-lint.txt` | `docs/before/lint.txt` |
| `after-lint.txt` | `docs/after/lint.txt` |
| `before-ledger-check.txt` | `docs/before/ledger-check.txt` |
| `after-ledger-check.txt` | `docs/after/ledger-check.txt` |
| `reverted-move.patch` | `docs/mechanism/after/moved.patch` |

### `cases/invariants/artifacts/`

| File | Path in `scratch.tar.gz` |
|---|---|
| `BRIEF.md` | `invariants/BRIEF.md` |
| `DROPPED.md` | `invariants/DROPPED.md` |
| `UNSERVED.md` | `invariants/UNSERVED.md` |
| `part-A.md` | `invariants/part-A.md` |
| `part-B.md` | `invariants/part-B.md` |
| `part-C.md` | `invariants/part-C.md` |
| `dropped-A.md` | `invariants/dropped-A.md` |
| `dropped-B.md` | `invariants/dropped-B.md` |
| `dropped-C.md` | `invariants/dropped-C.md` |
| `kept-A.json` | `invariants/kept-A.json` |
| `kept-B.json` | `invariants/kept-B.json` |
| `kept-C.json` | `invariants/kept-C.json` |
| `refs-A.txt` | `invariants/refs-A.txt` |
| `refs-B.txt` | `invariants/refs-B.txt` |
| `refs-C.txt` | `invariants/refs-C.txt` |
| `refs.json` | `invariants/refs.json` |
| `refs.mjs` | `invariants/refs.mjs` |
| `contexts.mjs` | `invariants/contexts.mjs` |
