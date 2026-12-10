---
name: topic-sentence
description: >-
  Each paragraph and section opens with a sentence that sets up its point. It
  says who acts, what it does, and why. The first sentence of a message body
  follows body-opens-with-the-change. Covers the tic, the subject that a list
  shares, and the test of the heading and one sentence.
metadata:
  type: structure
  targets: [commit.body, pr.body, docs]
  tags: structure, openings, paragraphs, documentation
  book: Rule 10, and the topic sentence of a paragraph
---

# Topic sentence

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | in part | Each paragraph after the first sentence. [body-opens-with-the-change](body-opens-with-the-change.md) governs the first sentence |
| pr.body | in part | Each paragraph after the first sentence, as for a commit body. The tic below is a finding in either |
| changelog.entry | no | An entry is one sentence already |
| docs | yes | The home of this rule: each section opens with a topic sentence. A document opens by [first-sentence-identity](first-sentence-identity.md) |
| comment | no | A comment is one statement |

## High-signal triggers

- "This PR", "This PR does the following", "This commit", "This change".
- "This section", "This document", "The following".
- A colon after the opener, and then a list: `This PR:`.
- A first sentence about the past, the author or the review.
- A first sentence that a reader must finish the section to understand.

## The rule

**Open each paragraph and each section with one sentence that sets up its
point: who acts, what it does, and why that matters.**

Wrong:

```md
## Retries

This section describes the following:

- The `retry` option of `fetch()`
- What happens when a request times out
```

Right:

```md
## Retries

A fetch that times out runs again, up to the limit that its caller sets.

- `retry` sets the limit, and it defaults to 3.
- The delay doubles after each attempt.
```

"This section" names the document and says nothing about the code. A writer
reaches for it when they do not yet know the point. Find the point, and it is
the sentence. Its subject is the actor that each line of a list after it
shares. In a message body, the tic gives way to the change, by
[body-opens-with-the-change](body-opens-with-the-change.md).

## The test

Cover everything below the topic sentence. From the heading and that one
sentence, a reader says what the section holds and why it matters. If they
cannot, the sentence is an opener, not a topic. Run the same test on each
paragraph, as [paragraph-is-the-unit](paragraph-is-the-unit.md) asks.

## What it does not forbid

- A section of one sentence. The topic sentence is then the whole section.
- A topic sentence that names a fault, in the paragraph that states the problem
  of a fix.
