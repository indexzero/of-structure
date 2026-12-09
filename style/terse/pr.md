---
name: terse-pr
description: >-
  A pull request in the house style. Its readers are the reviewer this week,
  and the main branch after a squash. Covers the title, the body, usage, the
  trailer and the squash case.
metadata:
  style: terse
  artifact: pr
  rules: [lede-first, say-what-it-does, imperative-subject, falsifiable-subject,
    effect-not-mechanism, title-path-covers-the-diff, record-what-evaporates,
    problem-before-solution, nothing-the-diff-holds, usage-not-implementation,
    address-posterity, trailers-exactly-spelled, link-the-phrase, no-hedge,
    one-claim-one-sentence, no-notes-for-readers-who-do-not-exist, only-public-is-public]
---

# Terse: the pull request

## The reader

A reviewer reads it before the diff, to decide what to read and in what order.
If the repository squashes, it is also the commit on the main branch. There a
maintainer reads it years later, with only the diff beside it.

## The form

~~~md
<title: what the PR does, a lowercase imperative claim, no path, no period>

This PR:

- <One line for each thing it does. A capitalized verb completes "This PR">

<What that allows: one sentence.>

<Why this way, if the diff leaves a question: the fault, the way not taken.>

<details>
<summary> 💻 usage: <code>scenario</code> </summary>

```js
<the call a caller writes, with the output that a run printed>
```

</details>

Fixes #<n>

<!-- metadata.txt

Assisted-By: <model> <address>
~~~

- **Title.** Aim for 50 characters. Never pass 72 with GitHub's ` (#123)`.
- **Trailer.** One `Assisted-By:` line for each model, named as it reports
  itself. No footer and no 🤖. Leave the comment open: GitHub hides it, and a
  closing `-->` hides the trailer from git too.
- **Release.** The title is the bare version, such as `1.4.0`. The body is empty.
- **Wrap.** At the [`wrap` setting](../README.md#settings), 72 columns by default.

## When the repository squashes

Ask GitHub, with the query in [commit.md](commit.md#which-form-lands). If it
prints `PR_BODY`, this title and body become the commit on the main branch.
Keep this form there. Only the list names all that a squashed PR does. The
fault follows the list, inside the first eight lines. The ` (#123)` that GitHub
appends gives `This PR` its referent. If the repository merges or rebases
instead, write each commit from [commit.md](commit.md).

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [lede-first](../../rules/lede-first.md) | `This PR:` and its list come first. The value, the why and usage follow |
| [say-what-it-does](../../rules/say-what-it-does.md) | Each line states what the code does. No "previously", "now" or "no longer" |
| [imperative-subject](../../rules/imperative-subject.md) | The title names the act: "cap", not "capped" or "caps" |
| [falsifiable-subject](../../rules/falsifiable-subject.md) | The diff can confirm the title. No "cleanup" or "improvements" |
| [effect-not-mechanism](../../rules/effect-not-mechanism.md) | The title states what a caller can rely on, unless the mechanism is the news |
| [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | A PR spans directories, and the rule then names no path |
| [record-what-evaporates](../../rules/record-what-evaporates.md) | The why paragraph holds the fault, the way not taken and the cost |
| [problem-before-solution](../../rules/problem-before-solution.md) | The fault is a sentence of fact, after the list |
| [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | No file list, no test count, no limit copied from the code |
| [usage-not-implementation](../../rules/usage-not-implementation.md) | A call and its printed output, run as pasted from outside the repository |
| [address-posterity](../../rules/address-posterity.md) | No note to the reviewer, no review rounds, no CI logs |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | `Fixes #<n>` alone in its paragraph. `Assisted-By:`, never `Co-Authored-By`, in the last |
| [link-the-phrase](../../rules/link-the-phrase.md) | A citation is a link on the words it supports |
| [no-hedge](../../rules/no-hedge.md) | If a thing was not run, the body says that plainly |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | One claim to a sentence, 25 words at most |
| [no-notes-for-readers-who-do-not-exist](../../rules/no-notes-for-readers-who-do-not-exist.md) | Before the first release, no migration note |
| [only-public-is-public](../../rules/only-public-is-public.md) | No name, path or number from a private repository |

## Where it departs from the book

- **No address in the title.** Rule 1 opens a subject with `path:`, as
  [subject-address-claim](../../rules/subject-address-claim.md) asks. A PR
  spans code, tests and docs, and terse drops the path from every PR title.
- **What it does, then the fault.** Rule 6 opens a body with the problem. A PR
  can do several things, and the reader who stops after eight lines must know
  them all.

## Worked example

Wrong:

```md
Pool improvements

Previously one slow host could take every slot. I first tried a semaphore,
then reused the queue. Changed `lib/pool.js`, added 6 tests. Please review!

Co-Authored-By: <model> <noreply@example.com>
```

Right:

~~~md
cap the connections a pool opens to one host

This PR:

- Adds the `maxPerHost` option to `createPool()`
- Queues a `get()` over the cap until a connection to that host returns
- Counts the queued calls in `pool.stats().waiting`

A pool that serves many hosts stays open to all of them when one is slow.

<details>
<summary> 💻 usage: <code>two slots for one host</code> </summary>

```js
const pool = createPool({ max: 10, maxPerHost: 2 })
for (const n of [1, 2, 3]) pool.get('a.example')
console.log(pool.stats()) // { live: 2, idle: 0, waiting: 1 }
```

</details>

<!-- metadata.txt

Assisted-By: Example Model 4 <noreply@example.com>
~~~

The right one keeps only what the diff cannot hold, in the order of the form.

## The test

- The title is a lowercase imperative claim with no path, and the diff confirms it.
- A reader who stops after eight lines knows each thing the PR does.
- No sentence restates the diff, tells the history, or speaks to the reviewer.
- `git interpret-trailers --parse` finds each `Assisted-By:` line in the body.
- Each sentence: one claim, 25 words at most, no semicolon, dash, `should` or contraction.
