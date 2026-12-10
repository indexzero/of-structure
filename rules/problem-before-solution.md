---
name: problem-before-solution
description: >-
  After its topic sentence, a commit body states the problem, as a fact that a
  stranger believes. Then it states what holds after the change. Covers the
  order of a body, the repository that squashes a PR, and the commit that owes
  no problem.
metadata:
  type: structure
  applies-to: [commit]
  tags: commits, bodies, order, why
  book: Rule 6
---

# Problem before solution

## Applies to

| Context | Applies | Note |
|---|---|---|
| commit | yes | The home of this rule: the body |
| pr | no | [lede-first](lede-first.md) and [say-what-it-does](say-what-it-does.md) govern a PR. Its problem follows its list |
| comment | no | |
| docs | no | |

## High-signal triggers

- The body opens with a verb of the change: "Switch", "Add", "Move", "Track".
- The problem comes last, or not at all.
- A reader learns the fix before she believes that anything was wrong.
- The fix is a list of steps, not what holds after them.

## The rule

**After the topic sentence, state the problem as a fact. Then state what holds
after the change.**

Wrong:

```md
Track leases in a map keyed by worker, and release a worker's leases
in its exit handler.
```

Right:

```md
A job leased to a worker that exits goes back to the queue at once.

A job leased to a worker that exits waits out its full hour of lease
before another worker can take it.

The exit handler releases every lease its worker holds. A job stays
leased only while a live worker holds it.
```

A body that opens with the fix is a proof with no theorem. The
[topic sentence](topic-sentence.md) sets up the change. The next paragraph earns
the reader's belief that a problem exists. One sentence of fact is the usual
size, as [say-what-it-does](say-what-it-does.md) asks of a commit. The paragraph
after it states the fix as intent: the invariant that holds after it. One more,
only when needed, gives the alternatives refused, by
[record-what-evaporates](record-what-evaporates.md). Each is a paragraph of its
own, by [paragraph-is-the-unit](paragraph-is-the-unit.md).

## The test

Read the paragraph after the topic sentence to a stranger. If they believe that
something was wrong, and can say what, the problem is in its place. Then read
the next. If it names an invariant they could test, the body is in order.

## When a PR becomes the commit

Some repositories squash a PR into one commit, whose body is the PR body. Both
open with the topic sentence. A PR then lists what it does, by
[lede-first](lede-first.md), and states the problem in a paragraph after the
list. The style guides for `pr` and `commit` give the form for that case.

## What it does not forbid

- The problem and the invariant as one pair, `Before:` beside `After:`, by
  [state-the-delta](state-the-delta.md). The pair is one paragraph.
- A commit with no body. A change whose why is plain from its diff owes no
  problem.
- A change that fixes nothing, such as a move of code. Its body is the claim "No
  behavior change."
- A feature. Its problem is the need: what a caller could not do before it.
