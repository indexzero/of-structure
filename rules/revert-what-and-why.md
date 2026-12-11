---
name: revert-what-and-why
description: >-
  A revert names the change it undoes, and says why it undoes it. The title
  names the operation and the change, and the body gives the fault. Covers the
  name, the why, and when a user is owed an entry.
metadata:
  type: motivation
  targets: [commit.body, pr.body, changelog.entry]
  tags: motivation, reverts, commits, history
  book: Rule 4, Rule 22
---

# Revert: what and why

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | The home of this rule |
| pr.body | yes | The form of a commit body, by [squash-joins-the-targets](squash-joins-the-targets.md) |
| changelog.entry | in part | Owed when a release shipped the reverted change |

The title states what the diff does to this repository, by
[name-the-operation](name-the-operation.md). The motivation never enters it.

## High-signal triggers

- The diff inverts an earlier commit, and git titles it `Revert "..."`.
- The body that git writes, alone, with no why.
- "obviously wrong, revert", by [earn-the-aphorism](earn-the-aphorism.md).
- A why behind a link, by [address-posterity](address-posterity.md).

## The rule

**Name the change that is undone, and say why it is undone.**

Wrong:

```md
Revert "parser: accept a trailing comma in an array"

This reverts commit 3f9c2a1. Broke stuff, see chat.
```

Right:

```md
parser: revert "accept a trailing comma in an array"

This reverts commit 3f9c2a1.

Reject a trailing comma in an array, as each release before it did.

The reverted change also accepted an empty element. `[1,,2]` parsed
as `[1, 2]`, and a file that widget wrote from that input failed in
every other reader of the format.
```

The title names the operation and the change it undoes, by
[name-the-operation](name-the-operation.md). A reader who meets the change and
its revert needs the fault before she tries the change again.

## The mark

`This reverts commit <sha>.`, the line git writes, by
[mark-the-motivation](mark-the-motivation.md). It leads the body.

## The shape

| Part | For a revert |
|---|---|
| Opening sentence | What the revert restores |
| Delta | None of its own, by [state-the-delta](state-the-delta.md). The reverted change, read backward, is the delta |
| Evidence | The reverted commit, by subject and hash. The fault, as a fact that a stranger believes |
| Who must act | Nobody, when no release shipped the change. Otherwise each user of it, told what she loses |
| Changelog | Owed when a user sees it: a release shipped the change. Not owed when the change and its revert fall between two releases, by [changelog-for-the-operator](changelog-for-the-operator.md#which-changes-owe-an-entry) |

Each slot is optional. Strike it, and restore it only if a reader of the diff is
left a question that nothing else answers. **Budget:** the mark, the opening, and the fault in a sentence or two.

## The test

Strike the why. If a reader can no longer say what went wrong, restore it. Then
check that the subject and the hash point at one commit.

## What it does not forbid

- A change that lands again after its revert. It takes its own motivation, with
  one line on what differs from the first attempt.
