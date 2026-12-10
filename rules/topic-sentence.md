---
name: topic-sentence
description: >-
  The first sentence after a title sets up the change: who acts, what it does,
  and its point. It replaces the opener that a writer reaches for when they do
  not yet know how to start. Covers the tic, the subject that a list shares, and
  the test of the title and one sentence.
metadata:
  type: structure
  applies-to: [pr, commit, docs]
  tags: structure, openings, pull-requests, commits
  book: Rule 10, and the topic sentence of a paragraph
---

# Topic sentence

## Applies to

| Context | Applies | Note |
|---|---|---|
| pr | yes | The home of this rule. The first line of the body |
| commit | yes | The first line of the body, above the problem of [problem-before-solution](problem-before-solution.md) |
| docs | in part | A document opens by [first-sentence-identity](first-sentence-identity.md). Each section opens with a topic sentence |
| changelog | no | An entry is one sentence already |
| comment | no | A comment is one statement |

## High-signal triggers

- "This PR", "This PR does the following", "This commit", "This change".
- A colon after the opener, and then a list: `This PR:`.
- A first sentence about the past, the author or the review.
- A first sentence that a reader must finish the body to understand.

## The rule

**After the title, write one sentence that sets up the change: who acts, what
it does, and why that matters.**

Wrong:

```md
This PR does the following:

- Adds a `retry` option to `fetch()`
- Retries a request that times out, up to the limit
```

Right:

```md
A fetch that times out runs again, up to the limit that its caller sets.

- Adds a `retry` option to `fetch()`.
- Retries a request that times out, with a delay that doubles.
```

"This PR" names the document and says nothing about the code. A writer reaches
for it when they do not yet know the point. Find the point, and it is the
sentence. Its subject is the actor that each line of a list after it shares.

## The test

Cover everything below the topic sentence. From the title and that one sentence,
a reader says what changed and why it matters. If they cannot, the sentence is
an opener, not a topic.

## What it does not forbid

- A body of one sentence. The topic sentence is then the whole body.
- A topic sentence that names a fault, for a fix. Its point is the fault that
  the change ends.
- A release commit or a typo fix with no body, by
  [record-what-evaporates](record-what-evaporates.md).
