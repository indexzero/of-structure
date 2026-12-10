---
name: state-the-delta
description: >-
  When a change alters what a reader relies on, state the before and the after
  once, as a contrast. The delta is a fact about the change, and history is a
  story about the code. Covers which motivations owe a delta, its form, and how
  it differs from history.
metadata:
  type: structure
  applies-to: [pr, commit, changelog]
  tags: before-and-after, motivation, pull-requests, commits
  book: Rule 5, Rule 6, and Cox's confession
---

# State the delta

## Applies to

| Context | Applies | Note |
|---|---|---|
| pr | yes | The home of this rule. The delta follows the list |
| commit | yes | The problem of [problem-before-solution](problem-before-solution.md) is the before of a fix |
| changelog | yes | An entry that breaks a use states the old beside the new |
| docs | no | A document describes the system as it is |
| comment | no | A comment on what the code used to do is the Tombstone, Sin 4 |

## High-signal triggers

- A fix whose body never says what went wrong.
- "otherwise", "without it", "in the absence of", standing in for a before.
- A change of a contract, a default or a measure with no old value beside the new.
- A before told as a sequence of events: "first", "then", "after that".

## The rule

**State the before and the after once, side by side, when the reader relies on
what changed.**

Wrong:

```md
A retry holds the error that starts it. Without it, a log of retries
explains none of them.
```

Right:

```md
Before: a retry recorded no cause, and a log of retries explained none
of them. After: `retry.cause` holds the error that starts a retry.
```

The delta is what a reader weighs to judge a change, or acts on to adopt it.
History is how the code came to be, and it belongs to git. A delta has one
before and one after. A story has a first, a then and a finally.

## When a delta is owed

The motivation of the change decides. The rules of type `motivation` give each
its shape.

| Motivation | Delta |
|---|---|
| A fix, a shift, a break, a measure, a removal | Owed |
| A feature | The need is the before, and the usage is the after |
| A change that follows a dependency | Owed when a caller of this repository sees it |
| A refactor, tooling, a revert | None. A refactor claims "No behavior change." |

## The test

Strike the before. If the reader can no longer judge the change, or cannot act
on it, the before was a delta and it stays. If the reader loses only a story,
it was history.

## What it does not forbid

- A derivation that walks a reader to a strange fix, by
  [conclusion-not-afternoon](conclusion-not-afternoon.md).
- Before and after shown as two snippets, or as a table of old and new.
