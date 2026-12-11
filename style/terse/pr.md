---
name: terse-pr
description: >-
  A pull request in the house style. Its readers are the reviewer this week,
  and the main branch after a squash. Covers the title, the marks, the change
  in the imperative, the delta, usage, the trailer and the squash case.
metadata:
  style: terse
  artifact: pr
  rules: [one-motivation-per-change, mark-the-motivation, body-opens-with-the-change, lede-first, state-the-delta,
    paragraph-is-the-unit, topic-sentence, say-what-it-does, name-the-operation, effect-not-mechanism, imperative-subject,
    falsifiable-subject, title-path-covers-the-diff, squash-joins-the-targets, record-what-evaporates, problem-before-solution,
    nothing-the-diff-holds, usage-not-implementation, address-posterity, trailers-exactly-spelled, link-the-phrase, no-hedge,
    one-claim-one-sentence, no-notes-for-readers-who-do-not-exist, only-public-is-public]
---

# Terse: the pull request

## The reader

A reviewer reads it before the diff, to decide what to read and in what order.
If the repository squashes, it is also the commit on the main branch. There a
maintainer reads it years later, with only the diff beside it.

## The form

~~~md
<title: the operation of the diff by its common verb, or else its effect. Lowercase imperative, no path>

<The marks that lead, if the motivation has one: `Depends on OWNER/REPO#NN`, or `This reverts commit <sha>.`>

<The change, in one of three forms: an order, a verb that completes the title, or the system with "now".>

- <Optional. One line for each further thing, in the imperative>

<Optional. The delta, if the motivation owes one. Before: the fault or the need. After: what holds. A refactor writes `No behavior change.`>

<Optional. One paragraph to each further point, opened by that point: the way not taken, the cost.>

<details>
<summary> 💻 usage: <code>scenario</code> </summary>

```js
<Optional. The call a caller writes, with the output that a run printed>
```

</details>

Fixes: #<n>
<!-- metadata.txt

Assisted-By: <model> <address>
~~~

- **Title.** Aim for 50 characters. Never pass 72 with GitHub's ` (#123)`. A release is the bare version, such as `1.4.0`, with an empty body.
- **Optional.** Every slot after the change, the usage block and `Fixes:` too. It stays only if, struck, it leaves a reader of the diff a question that nothing else answers.
- **Trailer.** One `Assisted-By:` line for each model, named as it reports itself. No footer, no
  🤖. Leave the comment open: GitHub hides it, and a closing `-->` hides the trailer from git too.
- **Wrap.** At the [`wrap` setting](../README.md#settings), 72 columns by default. A squash wraps nothing.

## When the repository squashes

Ask GitHub, with the query in [commit.md](commit.md#which-form-lands). If it
prints `PR_BODY`, this title and body become the commit on the main branch, by
[squash-joins-the-targets](../../rules/squash-joins-the-targets.md). Keep this
form there. Only the list names all that a squashed PR does, and the delta
follows it. If the repository merges or rebases, write each commit from [commit.md](commit.md).

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md), [mark-the-motivation](../../rules/mark-the-motivation.md) | One motivation, named before a word is written, and shown as its mark. A second motivation is a second PR. A rider takes one `nit:` line |
| [body-opens-with-the-change](../../rules/body-opens-with-the-change.md) | After the marks, the first sentence states the change: an order, a verb that completes the title, or the system with "now". It never names the PR |
| [lede-first](../../rules/lede-first.md) | The marks, the change and the list come first. The delta, the further points and usage follow, each only if owed |
| [state-the-delta](../../rules/state-the-delta.md) | The delta follows the list: one before beside one after, as [the motivation owes it](../../rules/state-the-delta.md#when-a-delta-is-owed) |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md), [topic-sentence](../../rules/topic-sentence.md) | Each point after the list has a paragraph of its own, opened by the sentence that states it |
| [say-what-it-does](../../rules/say-what-it-does.md) | Each sentence of the system states what the code does. Only the before of the delta speaks of the past. No "now" past the opening |
| [name-the-operation](../../rules/name-the-operation.md), [effect-not-mechanism](../../rules/effect-not-mechanism.md) | The title names the operation of the diff: rename, move, bump, support, update, revert. When none fits, it states what a caller can rely on |
| [imperative-subject](../../rules/imperative-subject.md), [falsifiable-subject](../../rules/falsifiable-subject.md), [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | The title names the act, "cap", and the diff can confirm it. No "cleanup". Two acts of one cause join by a comma. A PR spans directories, and names no path |
| [squash-joins-the-targets](../../rules/squash-joins-the-targets.md) | Where the repository squashes, the title and the body land as one commit, in this form |
| [record-what-evaporates](../../rules/record-what-evaporates.md), [problem-before-solution](../../rules/problem-before-solution.md), [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | After the list, the fault as the before of the delta. Then the way not taken and the cost. No file list, no test count, no limit copied from the code |
| [usage-not-implementation](../../rules/usage-not-implementation.md) | A call and its printed output, run as pasted from outside the repository |
| [address-posterity](../../rules/address-posterity.md), [link-the-phrase](../../rules/link-the-phrase.md) | No note to the reviewer, no review rounds, no CI logs. A citation is a link on the words it supports |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | `Fixes: #<n>` above the comment, if the PR closes an issue. `Assisted-By:`, never `Co-Authored-By`, inside it |
| [no-hedge](../../rules/no-hedge.md), [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | If a thing was not run, the body says that plainly. One claim to a sentence, 25 words at most |
| [no-notes-for-readers-who-do-not-exist](../../rules/no-notes-for-readers-who-do-not-exist.md), [only-public-is-public](../../rules/only-public-is-public.md) | Before the first release, no migration note. No name, path or number from a private repository |

## Where it departs from the book

- **No address in the title.** Rule 1 opens a subject with `path:`, as [subject-address-claim](../../rules/subject-address-claim.md)
  asks. A PR spans code, tests and docs, and terse drops the path from every PR title.
- **The change, then the delta.** Rule 6 opens a body with the problem. A PR can do several things.
  Its change and its list come first, and the fault is the before of the delta after them.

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

Add a `maxPerHost` option to `createPool()`, which caps the
connections that a pool opens to one host.

- Queue a `get()` over the cap until a connection to that host returns
- Count the queued calls in `pool.stats().waiting`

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

The right one opens with the change, lists the rest in the imperative, and keeps only what the diff cannot hold.

## The test

- The title names the operation of the diff, or else its effect: a lowercase imperative claim, with no path, that the diff confirms.
- After the marks, the first sentence states the change: an order, a verb that completes the title, or the system with "now". It could not have been true before the change.
- The message names one motivation, shows its mark, and gives the delta that its rule owes. Each slot after the opening stays only if, struck, it leaves a reader of the diff a question that nothing else answers.
- Each line of the list is in the imperative. Each further point opens its own paragraph.
- No sentence restates the diff, tells the history, or speaks to the reviewer.
- `Fixes: #<n>` sits above the comment. `git interpret-trailers --parse` finds each `Assisted-By:` line.
- Each sentence: one claim, 25 words at most, no semicolon, dash, `should` or contraction.
