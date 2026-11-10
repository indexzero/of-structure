---
case: "restructure-tests"
source_repo: "indexzero/hyperdown"
source_before: "94a4fa3"
source_after: "80cdc2b"
paths: ["okf/test", "okf/harness/scenarios", "okf/*/test"]
artifact: "test"
reader: "maintainer"
verdict: "rejected on size, accepted on structure"
tools: ["test-inventory", "repeated-tests", "comment-lint"]
skills: []
---

# Case: restructure a test suite that grew during a hard refactor

## The input

309 tests in 48 files under `okf/test` and `okf/harness/scenarios` at
`94a4fa3`. File names came from a spec's numbering (`i04-no-silent-loss`,
`s04-body-conflict`). 49 test names started with a review id. One file
of 47 tests ran the CLI in a child process.

## The prompts, in the owner's words

1. "I find myself wanting this for tests as well. I need to understand quickly the semantics of what is being tested, in what files and why so that it may be restructured."
2. "what I don't yet understand but have a hypothesis about is that because this was a challenging refactor onto autobee@v2 we ended up over engineering and/or duplicating coverage across the test suite"
3. "if we consider the test pyramid ... what would we cut"
4. "I don't want to be maintaining a bunch of weird fucking tests that don't have a clear over arching narrative (like the s04-* i* files are a huge smell and need to at least be renamed to semantic values"
5. "And the file tree structure should make fucking sense too"
6. "And do we even capture code coverage? that would tell us a lot"
7. "well if they are all really related to apply (which is the heart & soul of the system) then core/test/apply/*.test.js makes a lot of sense to me"
8. "make it so"

## The correction

> "So you're telling me that in a task that was designed to cut lines of code you somehow ADDED LINES OF CODE"

Test code went from 10,153 lines to 10,172. The cuts removed about 680
lines. The additions put about 700 back: 25 tests of a module that had no
direct test, 12 of another, and 18 that replaced proof the CLI tests had
held.

## What went wrong

The owner asked what to cut. The assistant measured that the CLI tests
were the only cover for 74 library lines, and treated "coverage must not
drop" as a rule the owner had set. The owner had not set it. A cut became
a swap, and nobody asked.

The assistant also aimed at the CLI file, because the coverage numbers
pointed there. The store tests were 44 percent of all test code and were
barely touched.

## What a good result is

- Each file sits in the package it tests, with the name of the behavior.
- A layer proves its own slice and trusts the layer below.
- No test name carries a review id.
- **The suite is smaller.** A fix that adds tests to keep a metric needs
  the owner's word first.

## Checks

```sh
tools/bin/test-inventory --summary okf            # tests per file and per marker
tools/bin/test-inventory --json okf | tools/bin/repeated-tests --min-shared 0.25
node artifacts/coverage-layers.mjs <lcov dir>     # lines that only one layer covers
node artifacts/cov.mjs before.lcov after.lcov     # baseline lines no longer covered
```

| Measure | Before | After |
|---|---|---|
| Test calls | 309 in 48 files | 339 in 40 files |
| CLI tests | 47 | 25 |
| Test code lines | 10,153 | 10,172 |
| Lines covered | 7,017 | 7,046 |
| Pairs that assert one behavior in two layers | 13 | 0 |

## What this case teaches

- When the task is a cut, the size is the first check, and it runs before
  the commit.
- A constraint that the assistant infers is a question for the owner.
- `repeated-tests` first scored shared identifiers and ranked unrelated
  tests at 87 percent, because small tests share their fixture. It now
  scores the subjects in literals: rejection reasons, error codes, keys.
- The duplication had one shape: one behavior asserted at two layers.
