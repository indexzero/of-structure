---
name: conclusion-not-afternoon
description: >-
  Write complete sentences, in order of importance: the finding first, then why
  it is right. Never narrate the order in which the author found it. Covers the
  Afternoon, the shape of the trap, and the derivation that earns its place.
metadata:
  type: structure
  targets: [commit.body, pr.body, pr.comment, docs, comment]
  tags: commits, bodies, order, sentences
  book: Rule 7, Sin 2, Cox's confession
---

# The conclusion, not the afternoon

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | The home of this rule. The finding follows the opening sentence of [body-opens-with-the-change](body-opens-with-the-change.md) |
| pr.body | yes | [lede-first](lede-first.md) sets the order. Its list holds lines, and its prose holds sentences |
| pr.comment | yes | A review comment states its finding first |
| changelog.entry | no | |
| docs | yes | A design note states its finding first |
| comment | yes | A comment states what holds, not how its author learned it |

## High-signal triggers

- "First I", "then I noticed", "I looked into", "it turned out", "eventually".
- A paragraph in the first person and the past tense.
- Fragments: "fixed leak. also refactor. tests pass."
- The finding sits in the last paragraph.

## The rule

**State the finding, then why it is right, in complete sentences. Then stop.**

Wrong:

```md
first I looked at the scheduler, then I noticed the cache never
evicted. turned out the clock was mocked. fixed. also refactor.
```

Right:

```md
Evict each entry by the clock that the cache is given.

The cache kept every entry in tests. It read the system clock. The
tests advanced a mocked one. A test that mocks time for one part
leaves the rest on the real clock.
```

A sentence forces a claim. A fragment only gestures at one: "also refactor"
names no change and no goal. The order of discovery describes the author's day,
and nobody cares about your afternoon. In a commit body the finding is the
problem, stated as a fact, as [problem-before-solution](problem-before-solution.md)
orders it. The last sentence above gives the shape of the trap. It teaches the
next reader to see a trap of that shape. Each sentence holds one claim, as
[one-claim-one-sentence](one-claim-one-sentence.md) asks.

## The test

Read the first sentence alone. In a message body, read the first sentence after
the change. If it states the finding, the order holds. Then strike each sentence
whose subject is "I" or "we". Where a fact about the code is lost, write it
again with the code as the subject.

## What it does not forbid

A derivation. Cox's confession: some fixes are strange enough that the reader
rejects the summary until she is walked to it. Then the path earns its place,
and the message reads like a proof. The afternoon stays forbidden. A derivation
could convince a stranger. An afternoon only describes its author.
