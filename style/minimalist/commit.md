---
name: minimalist-commit
description: >-
  A commit message with nothing the diff holds, for the engineer who bisects to
  it. Covers the empty body and the cap of two paragraphs.
metadata:
  style: minimalist
  artifact: commit
  rules: [subject-address-claim, imperative-subject, falsifiable-subject, effect-not-mechanism,
    title-path-covers-the-diff, record-what-evaporates, problem-before-solution, trailers-exactly-spelled]
---

# Minimalist: the commit

## The reader

The engineer who bisects to this commit has the diff, and nothing else.

## The form

```text
<path>: <imperative claim>
<problem: one paragraph>
<invariant: one paragraph, and the path tried and rejected, if any>
Assisted-By: <model> <address>
```
A blank line between parts. No body when the diff leaves no question. A release
is the bare version. After a squash, the [minimalist PR](pr.md) is this, unedited.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [subject-address-claim](../../rules/subject-address-claim.md), [imperative-subject](../../rules/imperative-subject.md), [falsifiable-subject](../../rules/falsifiable-subject.md), [effect-not-mechanism](../../rules/effect-not-mechanism.md), [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | A path, an act, and a claim the diff confirms |
| [record-what-evaporates](../../rules/record-what-evaporates.md), [problem-before-solution](../../rules/problem-before-solution.md), [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | Two paragraphs at most, or none. Trailers last |

## Where it departs

Each quote is from [the Minimalist's draft](../../skills/elements-of-documentation/bundle/drafts/the-minimalist.md).
- **`problem-before-solution`: two paragraphs.** [`terse`](../terse/commit.md) allows four, the book three. Rule 6 stops at `Paragraph two`.
- **`record-what-evaporates`: the path tried.** Not every path considered. Rule 5: `what was tried and rejected`.
- **No value line.** `terse` adds what the change allows. Rule 4 gives that to the subject: `the behavior the reader can now rely on`.

## Worked example

Wrong: this subject and problem, then the retry path, three rejected paths and a test report.
Right:
```text
queue: delay a failed job before its retry

A failed job ran again at once, from the head of the queue. Against
a down host it failed in a loop, and starved the jobs behind it.

A failed job waits at the tail for its delay. A sleep in the worker
was tried first. It blocked every other job.

Assisted-By: <model> <address>
```
The two untried alternatives and the test report are gone.

## The test

- The subject alone is a claim the diff can confirm.
- A body exists only if the diff leaves a question, and it stops at two paragraphs.
- The trailers are last, one to a line.
