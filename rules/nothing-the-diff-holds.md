---
name: nothing-the-diff-holds
description: >-
  Leave out of a description what a reader can get from the diff: limits,
  counts, which files or tests changed. Covers the reconstruction test and
  where each such fact belongs instead.
metadata:
  type: content
  applies-to: [pr, commit, comment]
  tags: pull-requests, commits, echo, brevity
---

# Nothing the diff holds

## Applies to

| Context | Applies | Note |
|---|---|---|
| pr | yes | The home of this rule |
| commit | yes | This is the Echo, Sin 8 |
| comment | yes | As Rule 16: comment what the code cannot say |
| docs | no | A document is the home of its facts. Rule 15 governs it: one home each |

## High-signal triggers

- A number: a limit, a cap, a size, a count of tests or files.
- "rises from X to Y", "N of M unchanged".
- A list of the files, functions or tests that the change touched.
- A sentence that paraphrases a line of the diff.

## The rule

**If the diff says it, the description does not.**

A description records what evaporates when the change merges: what it is for,
and what it allows. A limit lives in the code and its test. Copied into prose,
it is a second home that nobody updates.

## The test

For each sentence, ask whether a reader could rebuild it from the diff alone.
If yes, strike it. Then ask who would miss it. If the answer is "nobody for
whom this text is written", it stays struck.

## Where the fact goes

| Fact | Home |
|---|---|
| A limit or a default | The code, and the test that pins it |
| What changed in the bytes | The reference document, changed in the same commit |
| Which tests cover it | The tests |
| Why the limit has that value | A comment at the line, if it is not obvious |
