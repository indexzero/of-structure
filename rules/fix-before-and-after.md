---
name: fix-before-and-after
description: >-
  A fix states the symptom as a user met it, and the invariant that holds after
  the change. A security fix confesses what it fixed and maps nothing else.
  Covers the before, the after, the evidence, and Bernstein's narrowing.
metadata:
  type: motivation
  targets: [commit.body, pr.body, changelog.entry]
  tags: motivation, fixes, bugs, commits
  book: Rule 6, Rule 7, Bernstein's confession
---

# Fix: before and after

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | The home of this rule. The before is the problem of [problem-before-solution](problem-before-solution.md) |
| pr.body | yes | The before and the after follow the list, by [lede-first](lede-first.md) |
| changelog.entry | yes | Owed for a bug that a release shipped. The entry states the after |

The title states what the diff does to this repository, by
[name-the-operation](name-the-operation.md). The motivation never enters it.

## High-signal triggers

- The diff adds a test that fails before the change and passes after it.
- "fix bug", "fix crash": a fix that names no symptom.
- "A user reported", "I looked into": the before told as a story.
- The after as a list of steps, where the reader needs what holds.

## The rule

**Give the symptom that a user met, then the invariant that holds.**

Wrong:

```md
sync: fix bug with paths

I looked into it and found the trailing slash broke the join.
```

Right:

```md
sync: copy a source path that ends in a slash

Strip the trailing slash from each source path of `widget sync`.

Before: `widget sync src/ dest` exited 0 and copied nothing.
After: a trailing slash names the same directory as the path without it.

Fixes: #41
```

A user who met the bug searches the log for what she saw. A tester can check an
invariant, and cannot check a list of steps. The story of the search is the
Afternoon, by [conclusion-not-afternoon](conclusion-not-afternoon.md).

## The mark

`Fixes: #N` among the trailers, when an issue exists, by
[mark-the-motivation](mark-the-motivation.md). The forge closes the issue on it.

## The shape

| Part | For a fix |
|---|---|
| Opening sentence | The change that ends the fault |
| Delta | Owed, by [state-the-delta](state-the-delta.md). Before: the symptom, in one sentence. After: the invariant |
| Evidence | A test that fails before the change and passes after it |
| Who must act | Nobody, unless a user worked around the bug. Then the message says the workaround can go |
| Changelog | Owed for a bug that a release shipped, by [changelog-for-the-operator](changelog-for-the-operator.md#which-changes-owe-an-entry) |

Each slot is optional. Strike it, and restore it only if a reader of the diff is
left a question that nothing else answers. **Budget:** the opening, a line of before, a line of after, and `Fixes:`.

## The test

Strike the before. If a user who met the symptom cannot find her bug, restore
it. If a tester cannot write a test from the after, it names steps.

## What it does not forbid

- Silence on what was not fixed. A security fix narrows by Bernstein's
  confession: confess the fault that was fixed, and publish no map to a
  weakness that was not, by [keep-the-bugs-section](keep-the-bugs-section.md).
