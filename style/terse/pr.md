---
name: terse-pr
description: >-
  A pull request in the house style. Its readers are the reviewer this week,
  and the main branch after a squash. Covers the title, the topic sentence, the
  delta, usage, the trailer and the squash case.
metadata:
  style: terse
  artifact: pr
  rules: [one-motivation-per-change, topic-sentence, lede-first, state-the-delta, paragraph-is-the-unit,
    say-what-it-does, imperative-subject, falsifiable-subject, effect-not-mechanism, title-path-covers-the-diff,
    record-what-evaporates, problem-before-solution, nothing-the-diff-holds, usage-not-implementation,
    address-posterity, trailers-exactly-spelled, link-the-phrase, no-hedge, one-claim-one-sentence,
    no-notes-for-readers-who-do-not-exist, only-public-is-public]
---

# Terse: the pull request

## The reader

A reviewer reads it before the diff, to decide what to read and in what order.
If the repository squashes, it is also the commit on the main branch. There a
maintainer reads it years later, with only the diff beside it.

## The form

~~~md
<title: what the PR does, a lowercase imperative claim, no path, no period>

<Topic sentence: who acts, what it does, and why that matters.>

- <One line for each thing. A capitalized verb, whose subject is the topic sentence's>

<The delta, if the motivation owes one. Before: the fault or the need. After: what holds.>

<One paragraph to each further point, opened by that point: the way not taken, the cost.>

<details>
<summary> 💻 usage: <code>scenario</code> </summary>

```js
<the call a caller writes, with the output that a run printed>
```

</details>

Fixes: #<n>
<!-- metadata.txt

Assisted-By: <model> <address>
~~~

- **Title.** Aim for 50 characters. Never pass 72 with GitHub's ` (#123)`.
- **Trailer.** One `Assisted-By:` line for each model, named as it reports itself. No footer, no
  🤖. Leave the comment open: GitHub hides it, and a closing `-->` hides the trailer from git too.
- **Release.** The title is the bare version, such as `1.4.0`. The body is empty.
- **Wrap.** At the [`wrap` setting](../README.md#settings), 72 columns by default.

## When the repository squashes

Ask GitHub, with the query in [commit.md](commit.md#which-form-lands). If it
prints `PR_BODY`, this title and body become the commit on the main branch.
Keep this form there, as [problem-before-solution](../../rules/problem-before-solution.md#when-a-pr-becomes-the-commit)
asks. Only the list names all that a squashed PR does, and the delta follows it.
If the repository merges or rebases instead, write each commit from [commit.md](commit.md).

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md) | One motivation, named before a word is written. A second motivation is a second PR |
| [topic-sentence](../../rules/topic-sentence.md) | The first line of the body sets up the change. Its subject acts in each line of the list |
| [lede-first](../../rules/lede-first.md) | The topic sentence and the list come first. The delta, the further points and usage follow |
| [state-the-delta](../../rules/state-the-delta.md) | The delta follows the list: one before beside one after, as [the motivation owes it](../../rules/state-the-delta.md#when-a-delta-is-owed) |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md) | Each point after the list has a paragraph of its own, which opens with it |
| [say-what-it-does](../../rules/say-what-it-does.md) | Each line states what the code does. Only the before of the delta speaks of the past. No "now" |
| [imperative-subject](../../rules/imperative-subject.md), [falsifiable-subject](../../rules/falsifiable-subject.md) | The title names the act, "cap", and the diff can confirm it. No "cleanup" or "improvements" |
| [effect-not-mechanism](../../rules/effect-not-mechanism.md), [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | The title states what a caller can rely on, unless the mechanism is the news. A PR spans directories, and names no path |
| [record-what-evaporates](../../rules/record-what-evaporates.md), [problem-before-solution](../../rules/problem-before-solution.md) | After the list, the fault as the before of the delta. Then the way not taken and the cost |
| [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | No file list, no test count, no limit copied from the code |
| [usage-not-implementation](../../rules/usage-not-implementation.md) | A call and its printed output, run as pasted from outside the repository |
| [address-posterity](../../rules/address-posterity.md), [link-the-phrase](../../rules/link-the-phrase.md) | No note to the reviewer, no review rounds, no CI logs. A citation is a link on the words it supports |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | `Fixes: #<n>` above the comment, if the PR closes an issue. `Assisted-By:`, never `Co-Authored-By`, inside it |
| [no-hedge](../../rules/no-hedge.md), [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | If a thing was not run, the body says that plainly. One claim to a sentence, 25 words at most |
| [no-notes-for-readers-who-do-not-exist](../../rules/no-notes-for-readers-who-do-not-exist.md) | Before the first release, no migration note |
| [only-public-is-public](../../rules/only-public-is-public.md) | No name, path or number from a private repository |

## Where it departs from the book

- **No address in the title.** Rule 1 opens a subject with `path:`, as [subject-address-claim](../../rules/subject-address-claim.md)
  asks. A PR spans code, tests and docs, and terse drops the path from every PR title.
- **What it does, then the delta.** Rule 6 opens a body with the problem. A PR can do several
  things. Its topic sentence and list come first, and the fault is the before of the delta after them.

## Worked example

Wrong:

```md
Pool improvements

This PR does the following:
- Previously one slow host could take every slot, so I tried a semaphore
- Changed `lib/pool.js`, added 6 tests. Please review!
Co-Authored-By: <model> <noreply@example.com>
```

Right:

~~~md
cap the connections a pool opens to one host

A pool caps the connections it opens to one host, and keeps serving
the other hosts while that host is slow.

- Reads the cap from the `maxPerHost` option of `createPool()`
- Queues a `get()` over the cap until a connection to that host returns
- Counts the queued calls in `pool.stats().waiting`

Before: one slow host could take every slot, and stall the other hosts.
After: one host holds at most `maxPerHost` slots.

<details>
<summary> 💻 usage: <code>two slots for one host</code> </summary>

```js
const pool = createPool({ max: 10, maxPerHost: 2 })
for (const n of [1, 2, 3]) pool.get('a.example')
console.log(pool.stats()) // { live: 2, idle: 0, waiting: 1 }
```

</details>

Fixes: #31
<!-- metadata.txt

Assisted-By: Example Model 4 <noreply@example.com>
~~~

The right one opens on the actor, puts the need beside the cap, and keeps only what the diff cannot hold.

## The test

- The title is a lowercase imperative claim with no path, and the diff confirms it.
- From the title and the topic sentence, a reader says what changed and why. Eight lines name each thing.
- The message names one motivation, and gives the delta that its rule owes.
- Each line of the list shares the topic sentence's subject. Each further point opens its own paragraph.
- No sentence restates the diff, tells the history, or speaks to the reviewer.
- `Fixes: #<n>` sits above the comment. `git interpret-trailers --parse` finds each `Assisted-By:` line.
- Each sentence: one claim, 25 words at most, no semicolon, dash, `should` or contraction.
