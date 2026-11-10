---
case: "cut-comments"
source_repo: "indexzero/hyperdown"
source_before: "69e1eb5"
source_after: "94a4fa3"
paths: ["okf/core", "okf/store", "okf/faces", "okf/cli", "okf/harness", "okf/test"]
artifact: "comment"
reader: "maintainer"
verdict: "accepted"
tools: ["comment-count", "comment-lint", "comment-extract", "repeated-facts"]
skills: ["elements-of-structure", "simple-english"]
---

# Case: cut the comments of a codebase to what the code cannot say

## The input

92 JavaScript files of okf at `69e1eb5`. A refactor onto autobee 2 added
1,230 code lines and 1,116 comment lines to the product code. The
comments held 413 review ids such as `D-060 F03`, 316 line-number
citations into a dependency, and one 73-line file header.

## The prompts, in the owner's words

1. "So on this PR, why are there 14k additions and only like 2k deletions? Are we commiting scratch files or something"
2. "What's the ratio of comments to code?"
3. "Yes do it, and then evaluate the fitness of the code after your first pass using our new tools."
4. "Do it in both product and test code"

## The corrections, in order

| The owner said | What it changed |
|---|---|
| "stop the subagents" | Ten editors ran at once with one brief. The owner stopped them. |
| Use the simple-english and elements-of-structure skills. Read the spec yourself and give the editors the terms in one prompt. Spawn no more than 3 editors at a time, and evaluate each batch. | The brief gained a glossary of 60 terms and a map of the spec. Editors stopped reading four documents each. |
| "Be flexible because a strict ceiling does not make sense. The real question we want to ask ourselves is "why do we need this comment? what purpose does it serve?" And then have a ranked allow list of reasons so that when we need to cut a comment we know which one adds the least value" | A ratio target became a ranked list of ten purposes, from the cliff sign down to the restatement. |
| Allow possessives. | The editors had written "the apply of core". Simple English does not forbid "core's apply". |

## What a good result is

- The code of every file is byte-identical once comments are stripped.
- No review id and no line citation remains in a comment.
- A trap stands at the line it governs. A design fact is a pointer.
- A "before the fix" note in a test becomes the condition under which the
  test fails.

## Checks

```sh
node artifacts/same-code.mjs 69e1eb5 <files>      # code unchanged
tools/bin/comment-lint okf                        # no LineNumber, no LoadBearingLink
tools/bin/comment-count okf                       # whole-file ratio
pnpm test                                         # 402 of 402 at this commit
```

| Measure | Before | After |
|---|---|---|
| Comment lines, product | 2,802 | 1,836 |
| Comment lines, tests | 2,103 | 1,352 |
| Review ids in comments | 413 | 0 |
| Line citations | 316 | 0 |

## What this case teaches

- A ratio is a symptom. The question that sorts comments is their purpose.
- An editor that must read four documents for context reads them badly.
  One brief with the terms works better.
- `comment-count --base` reports the ratio of the lines a branch wrote. It
  rose after the cut, because a rewritten comment counts as written. The
  whole-file count is the measure of the state of the code.

## A trap this case set for the next one

The brief told editors to replace a design fact with a pointer at its
home, "See SPEC §8". That gathered facts into one document. The owner
later deleted that document. See the case `compile-rules-from-citations`.
