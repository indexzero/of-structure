---
name: clerk-pr
description: >-
  The pull request as a record. Each layer adds what the layer above it lacks,
  or is struck. Read by the reviewer against the diff, and by the log after a
  squash. Covers the address, the marks, the change, the inventory and the passes.
metadata:
  style: clerk
  artifact: pr
  rules: [one-motivation-per-change, mark-the-motivation, subject-address-claim, title-path-covers-the-diff, squash-joins-the-targets,
    name-the-operation, imperative-subject, falsifiable-subject, body-opens-with-the-change, state-the-delta, record-what-evaporates,
    problem-before-solution, lede-first, paragraph-is-the-unit, topic-sentence, nothing-the-diff-holds, usage-not-implementation,
    one-claim-one-sentence, docs-in-the-same-change, address-posterity, trailers-exactly-spelled, only-public-is-public]
---

# Clerk: the pull request

## The reader

The reviewer reads the title to decide whether to open the PR, then checks the
body against the diff. After a squash, the title and body are the commit on the
main branch. Both readers hold the diff, and want only what it cannot say.

## The form

~~~md
<address>: <the operation of the diff, or else an imperative claim>

<Marks, only those the motivation owes: `Depends on OWNER/REPO#NN`, `This reverts commit <sha>.`>

<The change, never in the words of the title: an order, a verb that completes it, or the system with "now".>

- <optional: each further change in behavior, in the imperative, one checkable claim to a line>

Before: <optional: the cause, in the fewest words that make a stranger believe it>
After: <optional: the invariant that holds instead>
Rejected: <optional: the alternative a reviewer would ask about, and why>
Cost: <optional: the price accepted knowingly>

<details>
<summary> 💻 usage: <code>scenario</code> </summary>

```js
<optional: a call and its printed output, kept only if no line above states it>
```

</details>

Fixes: #<n>
<!-- metadata.txt

Assisted-By: <model> <address>
~~~

- **The address.** The path that every changed file sits under, as
  [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md)
  chooses it. When no path covers the diff, split the PR.
- **Each part only if owed.** Every part after the change is optional, `Fixes:` too. It
  stays only if, struck, it leaves a reader of the diff a question that nothing
  else answers. An empty part is cut, never filled. In a squash this form is already the commit.
- **The writer's passes.** Write the body before your last read of the diff.
  Then read the diff against it as a stranger would. Last, run the deletion
  pass on each sentence, then on each paragraph.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md), [mark-the-motivation](../../rules/mark-the-motivation.md) | One motivation, shown as its mark. The list holds only changes that serve it, and a second motivation is a second PR. A rider takes one `nit:` line |
| [subject-address-claim](../../rules/subject-address-claim.md), [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md), [squash-joins-the-targets](../../rules/squash-joins-the-targets.md) | An address, a colon and one claim, as on the commit that a squash lands. The address covers `git show --stat`, or the PR splits |
| [name-the-operation](../../rules/name-the-operation.md), [imperative-subject](../../rules/imperative-subject.md), [falsifiable-subject](../../rules/falsifiable-subject.md) | The claim names the act: "store", not "stored". Where the diff renames, moves, bumps, supports or updates, it names that operation. A reviewer checks it against the diff in under a minute |
| [body-opens-with-the-change](../../rules/body-opens-with-the-change.md) | After the marks, the first line states the change as an act on the code: an order, a verb that completes the title, or the system with "now". It never repeats the title, and never names the PR |
| [state-the-delta](../../rules/state-the-delta.md) | `Before:` and `After:` open the record lines, when [the motivation owes them](../../rules/state-the-delta.md#when-a-delta-is-owed). Neither repeats the title |
| [record-what-evaporates](../../rules/record-what-evaporates.md) | The why, the way rejected and the cost. Nothing the reader holds |
| [problem-before-solution](../../rules/problem-before-solution.md) | `Before:` gives the fault or the need. The title and the change gave the fix. A squash keeps the order of a commit body |
| [lede-first](../../rules/lede-first.md) | The title is the lede. The change and the list hold only what the title does not |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md), [topic-sentence](../../rules/topic-sentence.md) | The change and the list each stand apart. The delta and the record lines are one block |
| [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md), [usage-not-implementation](../../rules/usage-not-implementation.md) | No file list, no test count, no limit copied from the code. A usage block stays only when its output is a fact no line states |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | One claim to a sentence, 25 words at most |
| [docs-in-the-same-change](../../rules/docs-in-the-same-change.md) | The diff carries the docs of each behavior the body names |
| [address-posterity](../../rules/address-posterity.md) | No note to the reviewer. The why stands without the linked issue |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | `Fixes: #<n>` on the line above the open comment. `Assisted-By:` inside it |
| [only-public-is-public](../../rules/only-public-is-public.md) | No name, path or number from a private repository |

## Where it departs

- **The address on the title.** `terse` drops the path from every PR title. This style keeps it, as
  on a commit subject. After a squash the title is a line of the log. The Clerk's Chapter I: "a
  pipeline works because every stage agrees on the format of a line."
- **No line repeats the title.** `terse` lists each thing after its change, the
  title's claim included. Here the change states the act on the code, and the
  list holds only the rest. The Clerk's Chapter I: "Each layer must add information, or be deleted."
- **The usage block.** [usage-not-implementation](../../rules/usage-not-implementation.md) gives a snippet to each
  thing a caller can newly do. This style keeps one only when its output says what no line above says.
- **The record lines.** `terse` writes the way not taken in a paragraph. This
  style gives the delta, the rejected way and the cost a line each, as minutes
  record a failed motion. The Clerk's Rule 5: "the costs accepted knowingly".
- **The writer's passes.** The book adopts the reviewer's four checks, not the writer's passes.
  This style keeps them, from the Clerk's Note for the Record: "the message is a spec, the diff is the implementation."

## Worked example

Wrong:

~~~md
store nothing when ttl is 0

This PR:
- stores nothing when ttl is 0
- changes `||` to `??` in lib/cache.js
- adds two tests to test/cache.js
- drops a value already cached under the key

Please review the default handling carefully.

Short version: `||` cannot tell a missing value from a zero.
~~~

Right:

~~~md
lib/cache.js: store nothing when ttl is 0

Read a ttl of 0 in `set()` as a request to skip the cache.

- Drop a value already cached under the key

Before: a ttl of 0 read as a missing ttl, and the value stayed for the default.
After: only a missing ttl takes the default.
Rejected: a `noCache` option. It would be a second spelling of a ttl of 0.

Fixes: #87
<!-- metadata.txt

Assisted-By: <model> <address>
~~~

The pass struck what the title, the diff or another line held, and the note to the reviewer.
The opener became the act on the code.

## The test

- The title's address covers `git show --stat`, and the diff can confirm its claim.
- After the marks, the first line states the change: an order, a verb that completes the title, or the system with "now". Past it, no line says what the title or the diff says.
- The message names one motivation, shows its mark, and gives the delta that its rule owes.
- Is the title true? Does the body say why? Does any line contradict the diff?
  Does the diff hold a change the body hides?
- Each part is there because it is owed. No part fills out the form.
- Each sentence, then each paragraph, survives the deletion pass.
- `Fixes: #<n>` and `Assisted-By:` are spelled exactly, at the bottom.
