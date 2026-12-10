---
name: minimalist-pr
description: >-
  A pull request with only what the diff cannot hold, for the reviewer and the
  log. Covers the cuts.
metadata:
  style: minimalist
  artifact: pr
  rules: [one-motivation-per-change, mark-the-motivation, state-the-delta, lede-first, subject-address-claim, title-path-covers-the-diff, squash-joins-the-targets,
    name-the-operation, body-opens-with-the-change, topic-sentence, paragraph-is-the-unit, record-what-evaporates, problem-before-solution,
    nothing-the-diff-holds, usage-not-implementation, trailers-exactly-spelled]
---

# Minimalist: the PR

## The reader

The reviewer reads it with the diff open. After a squash, so does the reader of the log.

## The form

```md
<path>: <the operation of the diff, or else the imperative claim>
<marks, only those the motivation owes: Depends on OWNER/REPO#NN>
<the change, in one line: an order, a verb that completes the title, or the system with "now">
<optional: a list, in the imperative, only of what the diff hides>
<optional: Before: the problem. After: what holds. The delta, if the motivation owes one>
<optional: a paragraph, only for a point the diff leaves open>
<optional: one snippet, if a caller gains a call: the call and its output>
Fixes: #<n>
Assisted-By: <model> <address>
```
A blank line between parts, and none between the trailers. `Fixes:` only if an issue closes.
A pin that is the whole change has the mark alone as its body.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md), [mark-the-motivation](../../rules/mark-the-motivation.md), [state-the-delta](../../rules/state-the-delta.md) | One motivation, shown as its mark, and [the delta it owes](../../rules/state-the-delta.md#when-a-delta-is-owed) in a line or two |
| [lede-first](../../rules/lede-first.md), [subject-address-claim](../../rules/subject-address-claim.md), [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md), [squash-joins-the-targets](../../rules/squash-joins-the-targets.md) | The title is the lede, and the commit subject word for word |
| [name-the-operation](../../rules/name-the-operation.md) | The verb of the title is the operation of the diff, where one fits |
| [body-opens-with-the-change](../../rules/body-opens-with-the-change.md), [topic-sentence](../../rules/topic-sentence.md), [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md) | The change opens the body: an order, a verb that completes the title, or the system with "now". Each paragraph after it opens with its point |
| [record-what-evaporates](../../rules/record-what-evaporates.md), [problem-before-solution](../../rules/problem-before-solution.md), [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | A why in two paragraphs at most, or nothing |
| [usage-not-implementation](../../rules/usage-not-implementation.md), [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | One bare snippet. `Fixes:` and the trailer last, in plain sight |

## Where it departs

Each quote is from [the Minimalist's draft](../../skills/elements-of-documentation/bundle/drafts/the-minimalist.md).
- **`lede-first`: a list only of what the diff hides.** The title is the lede, and the change follows it in one line. Rule 5: `it is the standard, applied`.
- **`usage-not-implementation`: no `<details>` fold.** Preface: `concision is a budget, not a vow`.
- **`trailers-exactly-spelled`: no HTML comment.** Rule 9: `Machine lines at the bottom`.
- **`subject-address-claim`: a path in the title.** Rule 1: `address, colon, lowercase claim`.
- **`problem-before-solution`: no third paragraph.** The book allows one. The draft's Rule 6 stops at two.

## Worked example

Wrong: the [`terse`](../terse/pr.md) form, with its list, its fold and its comment.
Right:
```md
widget: time out a fetch after `timeout` ms

Add a `timeout` option to `fetch()`, which rejects with `TimeoutError`.

Before: a host that never answered held a fetch open for minutes.
After: a fetch ends at its `timeout`.

Fixes: #9
Assisted-By: <model> <address>
```
The three frames are gone, and nothing a reader used went with them.

## The test

- Read as a commit subject, the title tells a reviewer what to read. Its verb names the operation, where one fits.
- The body opens with the change: an order, a verb that completes the title, or the system with "now". Each sentence answers a question the diff leaves open.
- The message names one motivation, shows its mark, and gives the delta that its rule owes.
- One snippet at most, bare. `Fixes:`, if any, sits above the trailer, and the trailer is the last line.
