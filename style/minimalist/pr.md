---
name: minimalist-pr
description: >-
  A pull request with only what the diff cannot hold, for the reviewer and the
  log. Covers the cuts.
metadata:
  style: minimalist
  artifact: pr
  rules: [lede-first, subject-address-claim, title-path-covers-the-diff, record-what-evaporates,
    problem-before-solution, nothing-the-diff-holds, usage-not-implementation, trailers-exactly-spelled]
---

# Minimalist: the PR

## The reader

The reviewer reads it with the diff open. After a squash, so does the reader of the log.

## The form

```md
<path>: <imperative claim>
<why, if the diff leaves a question: the problem, then what holds>
<one snippet, if a caller gains a call: the call and its output>
Assisted-By: <model> <address>
```
A blank line between parts. `Fixes #<n>`, if any, is a part above the trailer.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [lede-first](../../rules/lede-first.md), [subject-address-claim](../../rules/subject-address-claim.md), [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | The title is the lede, and the commit subject word for word |
| [record-what-evaporates](../../rules/record-what-evaporates.md), [problem-before-solution](../../rules/problem-before-solution.md), [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | A why in two paragraphs at most, or nothing |
| [usage-not-implementation](../../rules/usage-not-implementation.md), [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | One bare snippet. The trailer last, in plain sight |

## Where it departs

Each quote is from [the Minimalist's draft](../../skills/elements-of-documentation/bundle/drafts/the-minimalist.md).
- **`lede-first`: no `This PR:` list.** The title is the lede. Rule 5: `it is the standard, applied`.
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

Assisted-By: <model> <address>
```
The three frames are gone, and nothing a reader used went with them.

## The test

- Read as a commit subject, the title tells a reviewer what to read.
- Each sentence of the body answers a question the diff leaves open.
- One snippet at most, bare. The trailer is the last line.
