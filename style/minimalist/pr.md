---
name: minimalist-pr
description: >-
  A pull request with only what the diff cannot hold, for the reviewer and the
  log. Covers the cuts.
metadata:
  style: minimalist
  artifact: pr
  rules: [lede-first, subject-address-claim, title-path-covers-the-diff, topic-sentence, paragraph-is-the-unit,
    record-what-evaporates, problem-before-solution, nothing-the-diff-holds, usage-not-implementation,
    trailers-exactly-spelled]
---

# Minimalist: the PR

## The reader

The reviewer reads it with the diff open. After a squash, so does the reader of the log.

## The form

```md
<path>: <imperative claim>
<topic sentence, if the diff leaves a question: the why, in one line>
<the problem, then what holds, if one line is not enough>
<one snippet, if a caller gains a call: the call and its output>
Fixes: #<n>
Assisted-By: <model> <address>
```
A blank line between parts, and none between the trailers. `Fixes:` only if an issue closes.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [lede-first](../../rules/lede-first.md), [subject-address-claim](../../rules/subject-address-claim.md), [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | The title is the lede, and the commit subject word for word |
| [topic-sentence](../../rules/topic-sentence.md), [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md) | One sentence of why opens the body. Each paragraph after it opens with its point |
| [record-what-evaporates](../../rules/record-what-evaporates.md), [problem-before-solution](../../rules/problem-before-solution.md), [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | A why in two paragraphs at most, or nothing |
| [usage-not-implementation](../../rules/usage-not-implementation.md), [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | One bare snippet. `Fixes:` and the trailer last, in plain sight |

## Where it departs

Each quote is from [the Minimalist's draft](../../skills/elements-of-documentation/bundle/drafts/the-minimalist.md).
- **`lede-first`: no list.** The title is the lede, and one sentence of why follows it. Rule 5: `it is the standard, applied`.
- **`usage-not-implementation`: no `<details>` fold.** Preface: `concision is a budget, not a vow`.
- **`trailers-exactly-spelled`: no HTML comment.** Rule 9: `Machine lines at the bottom`.
- **`subject-address-claim`: a path in the title.** Rule 1: `address, colon, lowercase claim`.
- **`problem-before-solution`: no third paragraph.** The book allows one. The draft's Rule 6 stops at two.

## Worked example

Wrong: the [`terse`](../terse/pr.md) form, with its list, its fold and its comment.
Right:
```md
widget: time out a fetch after `timeout` ms

A host that never answers held a fetch open for minutes.

Fixes: #9
Assisted-By: <model> <address>
```
The three frames are gone, and nothing a reader used went with them.

## The test

- Read as a commit subject, the title tells a reviewer what to read.
- The body opens with one sentence of why. Each sentence answers a question the diff leaves open.
- One snippet at most, bare. `Fixes:`, if any, sits above the trailer, and the trailer is the last line.
