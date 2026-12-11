---
name: minimalist-commit
description: >-
  A commit message with nothing the diff holds, for the engineer who bisects to
  it. Covers the empty body and the cap of two paragraphs.
metadata:
  style: minimalist
  artifact: commit
  rules: [one-motivation-per-change, mark-the-motivation, state-the-delta, subject-address-claim, imperative-subject, falsifiable-subject, name-the-operation,
    effect-not-mechanism, title-path-covers-the-diff, body-opens-with-the-change, topic-sentence, record-what-evaporates, problem-before-solution,
    paragraph-is-the-unit, usage-not-implementation, trailers-exactly-spelled]
---

# Minimalist: the commit

## The reader

The engineer who bisects to this commit has the diff, and nothing else.

## The form

```text
<path>: <the operation of the diff, or else the imperative claim>
<marks, only those the motivation owes: Depends on OWNER/REPO#NN>
<the change, in one line: an order, a verb that completes the subject, or the system with "now">
<optional: a list, in the imperative, only of what the diff hides>
<optional: Before: the problem, one paragraph. The delta, if the motivation owes one>
<optional: After: what holds, one paragraph, and the path tried and rejected, if any>
<optional: one indented snippet, if a caller gains a call>
Fixes: #<n>
Assisted-By: <model> <address>
```
A blank line between parts, and none between the trailers. No body when the diff leaves no
question. A pin that is the whole change has the mark alone. `Fixes:` only if an issue closes.
A release is the bare version. After a squash, the [minimalist PR](pr.md) is this, unedited.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md), [mark-the-motivation](../../rules/mark-the-motivation.md), [state-the-delta](../../rules/state-the-delta.md) | One motivation, shown as its mark. Its two paragraphs are [the delta it owes](../../rules/state-the-delta.md#when-a-delta-is-owed), or the body has none |
| [subject-address-claim](../../rules/subject-address-claim.md), [imperative-subject](../../rules/imperative-subject.md), [falsifiable-subject](../../rules/falsifiable-subject.md), [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | A path, an act, and a claim the diff confirms |
| [name-the-operation](../../rules/name-the-operation.md), [effect-not-mechanism](../../rules/effect-not-mechanism.md) | The operation of the diff, where one fits. Else the effect |
| [body-opens-with-the-change](../../rules/body-opens-with-the-change.md), [topic-sentence](../../rules/topic-sentence.md) | The change opens the body: an order, a verb that completes the subject, or the system with "now". Each paragraph after it opens with its point |
| [record-what-evaporates](../../rules/record-what-evaporates.md), [problem-before-solution](../../rules/problem-before-solution.md), [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md) | Two paragraphs after the change at most, or no body |
| [usage-not-implementation](../../rules/usage-not-implementation.md), [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | One bare snippet. Trailers last |

## Where it departs

Each quote is from [the Minimalist's draft](../../skills/elements-of-documentation/bundle/drafts/the-minimalist.md).
- **`problem-before-solution`: two paragraphs.** [`terse`](../terse/commit.md) allows three after its change, the book three in all. Rule 6 stops at `Paragraph two`.
- **`record-what-evaporates`: the path tried.** Not every path considered. Rule 5: `what was tried and rejected`.
- **The why is the before.** `terse` may add a paragraph for the trap. Here the why lives in the before. Rule 4 gives the effect to the subject: `the behavior the reader can now rely on`.

## Worked example

Wrong: this subject and problem, then the retry path, three rejected paths and a test report.
Right:
```text
queue: delay a failed job before its retry

Requeue a failed job at the tail, behind its retry delay.

Before: against a down host, one failed job starved every job behind
it. It ran again at once, from the head of the queue, and failed in a loop.

After: each job behind a failed one runs while it waits. A sleep in the
worker was tried first. It blocked every other job.

Assisted-By: <model> <address>
```
The two untried alternatives and the test report are gone.

## The test

- The subject alone is a claim the diff can confirm. Its verb names the operation, where one fits.
- The message names one motivation, shows its mark, and gives the delta that its rule owes.
- A body exists only if the diff leaves a question. It opens with the change: an order, a verb that completes the subject, or the system with "now". It stops two paragraphs after it.
- The trailers are last, one to a line.
