---
name: earn-the-aphorism
description: >-
  Default to the plain explanation. A short, quotable line comes after the
  explanation it compresses, never in its place. Covers the terse verdict, the
  idiom that needs a context, and the one joke that a document may keep.
metadata:
  type: prose
  targets: [commit.body, pr.body, pr.comment, docs, comment]
  tags: tone, brevity, review, humour
  book: Rule 22
---

# Earn the aphorism

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | A one-line verdict follows its reasons |
| pr.body | yes | |
| pr.comment | yes | The home of this rule: the review verdict |
| changelog.entry | no | An entry holds a change and an action, and nothing more |
| docs | yes | A joke goes where nothing load-bearing stands |
| comment | yes | |

## High-signal triggers

- A review verdict with no reason: "obviously wrong", "nope", "revert".
- An idiom that needs a context the reader may lack: "a footgun", "we punt on that".
- A slogan where a claim belongs, at the head of a section.
- A joke in a synopsis, a declaration or a step of a procedure.
- A line that denies one thing to assert another: [no-false-inversion](no-false-inversion.md).

## The rule

**Explain first, in plain sentences. Write the short form after the explanation
that it compresses, or not at all.**

Wrong, a review verdict:

```md
obviously wrong, revert
```

Right:

```md
This reverts the change. close() frees the timer while its callback
can still run. The test passed only because the runner has one core.
Short form for the log: free nothing that a callback can still reach.
```

Terseness is a dialect of experts. The one-liner lands with a reader who holds
years of context behind it. A reader still learning the dialect learns only fear
from it. Written after the explanation, the short form gives the expert the
compression, and the novice the derivation. The explanation is longer in
sentences, never in the length of one. Each holds one claim, by
[one-claim-one-sentence](one-claim-one-sentence.md).

## The test

Delete the aphorism. If the text above it still says everything, the aphorism
is earned, and it may stay. If a claim is lost, write that claim out in plain
sentences, above the aphorism.

## What it does not forbid

- One joke in a thousand pages, placed with care. It goes in the section that
  already confesses, the one on known bugs. It stands alone, and nothing rests
  on it. A joke in the synopsis is a bug.
- A note that its writer alone will read. Thompson's confession: the rules price
  the reader's time above the writer's. When the writer is the reader, the price
  is wrong. The mistake is to forget which kind of text it is.
