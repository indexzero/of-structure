---
name: clerk-pr
description: >-
  The pull request as a record. Each layer adds what the layer above it lacks,
  or is struck. Read by the reviewer against the diff, and by the log after a
  squash. Covers the address, the why, the inventory and the passes.
metadata:
  style: clerk
  artifact: pr
  rules: [subject-address-claim, title-path-covers-the-diff, imperative-subject,
    falsifiable-subject, record-what-evaporates, problem-before-solution, lede-first,
    nothing-the-diff-holds, usage-not-implementation, one-claim-one-sentence,
    docs-in-the-same-change, address-posterity, trailers-exactly-spelled, only-public-is-public]
---

# Clerk: the pull request

## The reader

The reviewer reads the title to decide whether to open the PR, then checks the
body against the diff. After a squash, the title and body are the commit on the
main branch. Both readers hold the diff, and want only what it cannot say.

## The form

~~~md
<address>: <imperative claim>

<Why: one to three sentences. The fault or the need, which the diff cannot
show and the title does not say.>

This PR also:

- <each further change in behavior, one checkable claim to a line>

Rejected: <the alternative a reviewer would ask about, and why>
Cost: <the price accepted knowingly>

<details>
<summary> 💻 usage: <code>scenario</code> </summary>

```js
<a call and its printed output, kept only if no line above states it>
```

</details>

Fixes #<n>

<!-- metadata.txt

Assisted-By: <model> <address>
~~~

- **The address.** The path that every changed file sits under, as
  [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md)
  chooses it. When no path covers the diff, split the PR.
- **Each part only if owed.** An empty part is cut, never filled. The why is
  always owed. In a squash this form is already the commit.
- **The writer's passes.** Write the body before your last read of the diff.
  Then read the diff against it as a stranger would. Last, run the deletion
  pass on each sentence, then on each paragraph.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [subject-address-claim](../../rules/subject-address-claim.md) | The title is an address, a colon and one claim, as on a commit |
| [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | The address covers `git show --stat`. If none does, the PR splits |
| [imperative-subject](../../rules/imperative-subject.md) | The claim names the act: "store", not "stored" |
| [falsifiable-subject](../../rules/falsifiable-subject.md) | A reviewer checks the title against the diff in under a minute |
| [record-what-evaporates](../../rules/record-what-evaporates.md) | The why, the way rejected and the cost. Nothing the reader holds |
| [problem-before-solution](../../rules/problem-before-solution.md) | The body opens with the fault. The title gave the fix. A squash keeps both orders |
| [lede-first](../../rules/lede-first.md) | The title is the lede. The list holds only what the title does not |
| [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | No file list, no test count, no limit copied from the code |
| [usage-not-implementation](../../rules/usage-not-implementation.md) | A usage block stays only when its output is a fact no line states |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | One claim to a sentence, 25 words at most |
| [docs-in-the-same-change](../../rules/docs-in-the-same-change.md) | The diff carries the docs of each behavior the body names |
| [address-posterity](../../rules/address-posterity.md) | No note to the reviewer. The why stands without the linked issue |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | `Fixes #<n>` alone in its paragraph. `Assisted-By:` in the open comment |
| [only-public-is-public](../../rules/only-public-is-public.md) | No name, path or number from a private repository |

## Where it departs

- **The address on the title.** `terse` drops the path from every PR title.
  This style keeps it, as on a commit subject. After a squash the title is a
  line of the log. The Clerk's Chapter I: "a pipeline works because every stage
  agrees on the format of a line."
- **No line repeats the title.** `terse` opens with `This PR:` and a line for
  each thing, the title's claim included. Here the list holds only the rest. The
  Clerk's Chapter I: "Each layer must add information, or be deleted."
- **The usage block.** [usage-not-implementation](../../rules/usage-not-implementation.md)
  gives a snippet to each thing a caller can newly do. This style keeps one only
  when its output says what no line above says.
- **The record lines.** `terse` writes the way not taken inside its why. This
  style gives the rejected way and the cost a line each, as minutes record a
  failed motion. The Clerk's Rule 5: "the costs accepted knowingly".
- **The writer's passes.** The book adopts the reviewer's four checks, not the
  writer's passes. This style keeps them, from the Clerk's Note for the Record:
  "the message is a spec, the diff is the implementation."

## Worked example

Wrong:

~~~md
store nothing when ttl is 0

This PR:
- stores nothing when ttl is 0
- changes `||` to `??` in lib/cache.js
- adds two tests to test/cache.js
- throws a RangeError for a ttl below 0

Please review the default handling carefully.

Short version: `||` cannot tell a missing value from a zero.
~~~

Right:

~~~md
lib/cache.js: store nothing when ttl is 0

A ttl of 0 took the default ttl. A value meant to skip the cache stayed in it.

This PR also:

- throws a RangeError for a ttl below 0

Rejected: a `noCache` option. It would be a second spelling of a ttl of 0.

Fixes #87

<!-- metadata.txt

Assisted-By: <model> <address>
~~~

The pass struck what the title, the diff or another line held, and the note to the reviewer.

## The test

- The title's address covers `git show --stat`, and the diff can confirm its claim.
- No body line says what the title says, or what the diff says.
- Is the title true? Does the body say why? Does any line contradict the diff?
  Does the diff hold a change the body hides?
- Each part is there because it is owed. No part fills out the form.
- Each sentence, then each paragraph, survives the deletion pass.
- `Fixes #<n>` and `Assisted-By:` are spelled exactly, at the bottom.
