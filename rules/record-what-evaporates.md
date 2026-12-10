---
name: record-what-evaporates
description: >-
  A commit body records what the diff cannot hold and its author will forget:
  the why, the alternatives refused, the costs accepted. Covers when a body is
  owed, and the test of the question that a reader still has.
metadata:
  type: content
  targets: [commit.body, pr.body, comment]
  tags: commits, bodies, why, brevity
  book: Rule 5
---

# Record what evaporates

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | The home of this rule |
| pr.body | yes | What the change is for, and what it allows, as [nothing-the-diff-holds](nothing-the-diff-holds.md) puts it |
| changelog.entry | no | Its reader needs the effect: [changelog-for-the-operator](changelog-for-the-operator.md) |
| docs | no | |
| comment | in part | Only the why of one line, which goes at that line: [comment-what-code-cannot-say](comment-what-code-cannot-say.md) |

## High-signal triggers

- A body that recites the diff and stops: "Raise the limit to 5." That is the
  Echo, Sin 8.
- A changed number, default or limit, with no body.
- A body that says what, and never why.
- A one-character diff that changes behavior, with no body.

## The rule

**The body holds the fact that exists nowhere else, and will exist nowhere once
its author forgets it.**

Wrong, the whole body, for a diff of `-maxAttempts: 3` and `+maxAttempts: 5`:

```md
Raise maxAttempts from 3 to 5.
```

Right, for the same diff:

```md
Raise maxAttempts from 3 to 5.

The upstream cache refuses connections for four seconds during its
nightly restart. Three attempts span two seconds, too short to wait
it out. Five attempts span six. A longer backoff was refused,
because it delays every daytime retry as well.
```

The diff keeps the what for as long as the repository exists. The why lives in
its author's head, for a month at best. The body is where the why outlives the
author: [the what and the why, not the how](https://chris.beams.io/git-commit#why-not-how).
That is the reason, the alternatives refused, and the costs accepted, with any
side effect a reader would not expect. After the sentence that states the
change, nothing that the reader already holds belongs there.

Each of those is a paragraph of its own, which opens with its point, by
[paragraph-is-the-unit](paragraph-is-the-unit.md). A body of why with no such
structure becomes a wall.

## The test

Hand the diff alone to a competent reader. If a question still stands, the body
answers it. If none does, the commit owes no body. Measure by the consequence of
the diff, never by its size. A change from `if (a = b)` to `if (a == b)` is one
character, and it owes a paragraph.

In a message body, [the rule of its motivation](README.md#motivation) names the
slots and their budget. This test keeps each slot, or strikes it.

## What it does not forbid

The empty body. `spell: fix a typo in an error message` owes none. Its why is
plain for exactly as long as the diff exists, which is forever. The empty body
is not an exemption from the standard. It is the standard, applied.
