---
name: minimalist-commit
description: >-
  A commit message with nothing the diff holds, for the engineer who bisects to
  it. Covers the empty body and the cap of two paragraphs.
metadata:
  style: minimalist
  artifact: commit
  rules: [one-motivation-per-change, state-the-delta, subject-address-claim, imperative-subject, falsifiable-subject, effect-not-mechanism,
    title-path-covers-the-diff, topic-sentence, record-what-evaporates, problem-before-solution,
    paragraph-is-the-unit, trailers-exactly-spelled]
---

# Minimalist: the commit

## The reader

The engineer who bisects to this commit has the diff, and nothing else.

## The form

```text
<path>: <imperative claim>
<topic sentence: the why, in one line>
<Before: the problem, one paragraph. The delta, if the motivation owes one>
<After: what holds, one paragraph, and the path tried and rejected, if any>
Fixes: #<n>
Assisted-By: <model> <address>
```
A blank line between parts, and none between the trailers. No body when the diff leaves no
question. A release is the bare version. After a squash, the [minimalist PR](pr.md) is this, unedited.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md), [state-the-delta](../../rules/state-the-delta.md) | One motivation. Its two paragraphs are [the delta it owes](../../rules/state-the-delta.md#when-a-delta-is-owed), or the body has none |
| [subject-address-claim](../../rules/subject-address-claim.md), [imperative-subject](../../rules/imperative-subject.md), [falsifiable-subject](../../rules/falsifiable-subject.md), [effect-not-mechanism](../../rules/effect-not-mechanism.md), [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | A path, an act, and a claim the diff confirms |
| [topic-sentence](../../rules/topic-sentence.md), [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md) | One sentence of why opens the body. Each paragraph after it opens with its point |
| [record-what-evaporates](../../rules/record-what-evaporates.md), [problem-before-solution](../../rules/problem-before-solution.md), [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | Two paragraphs after the topic sentence at most, or no body. Trailers last |

## Where it departs

Each quote is from [the Minimalist's draft](../../skills/elements-of-documentation/bundle/drafts/the-minimalist.md).
- **`problem-before-solution`: two paragraphs.** [`terse`](../terse/commit.md) allows three after its topic sentence, the book three in all. Rule 6 stops at `Paragraph two`.
- **`record-what-evaporates`: the path tried.** Not every path considered. Rule 5: `what was tried and rejected`.
- **The topic sentence is the why.** `terse` puts what the change allows there. Rule 4 gives that to the subject: `the behavior the reader can now rely on`.

## Worked example

Wrong: this subject and problem, then the retry path, three rejected paths and a test report.
Right:
```text
queue: delay a failed job before its retry

Against a down host, one failed job starved every job behind it.

Before: it ran again at once, from the head of the queue, and failed
in a loop.

After: a failed job waits at the tail for its delay. A sleep in the
worker was tried first. It blocked every other job.

Assisted-By: <model> <address>
```
The two untried alternatives and the test report are gone.

## The test

- The subject alone is a claim the diff can confirm.
- The message names one motivation, and gives the delta that its rule owes.
- A body exists only if the diff leaves a question. It opens with one sentence of why, and stops two paragraphs after it.
- The trailers are last, one to a line.
