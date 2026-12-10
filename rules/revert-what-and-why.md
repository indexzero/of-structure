---
name: revert-what-and-why
description: >-
  A revert names the change it undoes, and says why it undoes it. The mechanism
  is the news, and the subject names it. Covers the name, the why, and when a
  user is owed an entry.
metadata:
  type: motivation
  applies-to: [pr, commit, changelog]
  tags: motivation, reverts, commits, history
  book: Rule 4, Rule 22
---

# Revert: what and why

## Applies to

| Context | Applies | Note |
|---|---|---|
| commit | yes | The home of this rule |
| pr | yes | A squash makes the PR the commit. Its title names the revert |
| changelog | in part | Owed when a release shipped the reverted change |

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

The parser rejects a trailing comma, as each release has, because the
change that accepted it also accepted an empty element.

`[1,,2]` parsed as `[1, 2]`. A file that widget wrote from that input
failed in every other reader of the format.

This reverts commit 3f9c2a1.
```

The subject names the revert and the change it undoes, because the mechanism is
the news, by [effect-not-mechanism](effect-not-mechanism.md). A reader who meets
the change and its revert needs the fault before she tries the change again.

## The shape

| Part | For a revert |
|---|---|
| Topic sentence | What is undone, by name, and the fault that undoes it |
| Delta | None of its own, by [state-the-delta](state-the-delta.md). The reverted change, read backward, is the delta |
| Evidence | The reverted commit, by subject and hash. The fault, as a fact that a stranger believes |
| Who must act | Nobody, when no release shipped the change. Otherwise each user of it, told what she loses |
| Changelog | Owed when a user sees it: a release shipped the change. Not owed when the change and its revert fall between two releases, by [changelog-for-the-operator](changelog-for-the-operator.md#which-changes-owe-an-entry) |

## The test

Strike the why. If a reader can no longer say what went wrong, restore it. Then
check that the subject and the hash point at one commit.

## What it does not forbid

- A change that lands again after its revert. It takes its own motivation, with
  one line on what differs from the first attempt.
