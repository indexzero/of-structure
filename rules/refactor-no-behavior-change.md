---
name: refactor-no-behavior-change
description: >-
  An internal change claims "No behavior change." where the diff can prove it
  false. Then it says what the new shape makes possible. Covers the claim, its
  evidence, and a change to tests or docs alone.
metadata:
  type: motivation
  applies-to: [pr, commit]
  tags: motivation, refactoring, claims, commits
  book: Rule 3, and the worked example of the commit message
---

# Refactor: no behavior change

## Applies to

| Context | Applies | Note |
|---|---|---|
| commit | yes | The home of this rule |
| pr | yes | A squash makes the PR the commit |
| changelog | no | A user sees nothing, and no entry is owed |

## High-signal triggers

- The diff moves or renames internal code, or touches tests or docs alone.
- "refactor", "cleanup", "tidy": a subject that no diff can check.
- "cleaner", "more maintainable", "going forward".
- A list of the functions moved and renamed: the Echo, Sin 8.

## The rule

**Claim "No behavior change." where the diff can prove it false, and say what
the new shape makes possible.**

Wrong:

```md
parser: refactor and cleanup

Cleaned up the tokenizer to be more maintainable. Split tokenize()
into three functions, moved helpers to lex.js, renamed variables.
```

Right:

```md
parser: give each token kind a scanner of its own

A new token kind takes one scanner and one row of the dispatch
table, and touches no other scanner.

No behavior change. The parser tests pass, and no test changed.
```

"No behavior change." is the strongest claim a refactor can make, and any reader
can check it against the diff. What the new shape makes possible is its why. The
moved names are in the diff, by [nothing-the-diff-holds](nothing-the-diff-holds.md).

## The shape

| Part | For a refactor |
|---|---|
| Topic sentence | What the new shape makes possible, for the next contributor |
| Delta | None, by [state-the-delta](state-the-delta.md). "No behavior change." stands in its place |
| Evidence | The tests pass with no test edited. A test that changed marks a behavior that changed |
| Who must act | Nobody |
| Changelog | Not owed, by [changelog-for-the-operator](changelog-for-the-operator.md#which-changes-owe-an-entry) |

## The test

Run the tests from before the change against the code after it. If one fails,
the claim is false, and the change carries a second motivation. Split it, by
[one-motivation-per-change](one-motivation-per-change.md).

## What it does not forbid

- A test edited only to follow a moved import. Its assertions stand.
- A doc that corrects a wrong statement. A reader acts on it, and it takes the
  shape of [fix-before-and-after](fix-before-and-after.md).
