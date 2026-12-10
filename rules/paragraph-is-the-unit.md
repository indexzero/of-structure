---
name: paragraph-is-the-unit
description: >-
  One paragraph to each point, and each paragraph opens with the sentence that
  states its point. This is the structure that keeps a body of why from
  becoming a wall. Covers the split, the opening sentence, and the limit.
metadata:
  type: structure
  targets: [commit.body, pr.body, docs]
  tags: structure, paragraphs, bodies, brevity
  book: Rule 7, and the paragraph as the unit of composition
---

# The paragraph is the unit

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | A body of why: the problem, the fix, the cost. Each its own paragraph |
| pr.body | yes | Each point after the list: what it allows, the fault, the cost |
| changelog.entry | no | An entry is one sentence |
| docs | yes | Each section, and each paragraph in it |
| comment | no | A comment is one statement |

## High-signal triggers

- A paragraph that holds the problem, the fix and the cost together.
- A paragraph whose point comes in its last sentence.
- A paragraph longer than five sentences.
- Two paragraphs on one point, with another between them.

## The rule

**One point to a paragraph. Its first sentence states the point, and the rest
support it.**

Wrong:

```md
The cache grew without a bound. A ticker now walks the map every
minute and drops an entry past its ttl, which costs a lock for the
walk, and we tried a heap first but it doubled the memory.
```

Right:

```md
Drop each cache entry past its ttl, from a ticker that runs once a
minute.

The cache grows without a bound when its keys never repeat.

The walk holds the lock for its length. A heap avoided that, at twice
the memory.
```

A reader skims a body by its first sentences. When each opens its paragraph
with the point, the skim is the summary. A wall of why is three points with no
seams. Split it at each point, and each paragraph becomes short enough to read.

## The test

Read only the first sentence of each paragraph. In order, they state every
point of the text. Then check each paragraph against
[one-claim-one-sentence](one-claim-one-sentence.md): five sentences at most.

## What it does not forbid

- A paragraph of one sentence.
- A derivation that walks a reader to a strange conclusion, as
  [conclusion-not-afternoon](conclusion-not-afternoon.md) allows. Its first
  sentence states where it goes.
