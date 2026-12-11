---
name: auditor-pr
description: >-
  A pull request whose every claim the diff can refute, tagged with what would
  catch it. Read by the reviewer, and after a squash by whoever bisects to it.
  Covers the title clock, the marks, the change, each claim's instrument, and what was not run.
metadata:
  style: auditor
  artifact: pr
  rules: [one-motivation-per-change, mark-the-motivation, name-the-operation, falsifiable-subject, body-opens-with-the-change, lede-first, state-the-delta, paragraph-is-the-unit, topic-sentence, record-what-evaporates, say-what-it-does, nothing-the-diff-holds, no-hedge, keep-the-bugs-section, usage-not-implementation, address-posterity, docs-in-the-same-change, trailers-exactly-spelled, squash-joins-the-targets, only-public-is-public]
---

# Auditor: the pull request

## The reader

The reviewer reads it this week, with the diff open beside it. Where the
repository squashes, the body becomes the commit body, read years later by the
engineer who bisects to it. Neither can ask the author which claims were checked.

## The form

```md
<title: the operation of the diff, or else a lowercase claim that a reviewer confirms in one minute>

<Marks, only those the motivation owes: `Depends on OWNER/REPO#NN`, `This reverts commit <sha>.`>

<The change: an order, a verb that completes the title, or the system with "now". The diff can refute it. Held by CI.>

- <Optional. A verb in the imperative: a claim a test holds>. Held by CI.
- <Optional. A claim that only a reader holds>. Held by review: <the one-line check>.

<Optional. Before: the fault or the need. After: what holds. Held by its instrument.>

<Optional. One paragraph to each further point, opened by that point: the cost, the way not taken.>

<Optional. Not verified: what the author did not run, where, at what load, as a fact. A sentence for each.>

<details>
<summary> 💻 usage: <code>scenario</code> </summary>

<Optional. A fenced block: the call, and the output that the run printed>

</details>

Fixes: #<n>
<!-- metadata.txt

Assisted-By: <model> <address>
```

- **Instrument.** `Held by CI`: a test fails if the claim is false. `Held by
  lint`: a linter does. `Held by review`: a reader runs the named check.
- **Optional.** Each part after the change, `Fixes:` too. It stays only if, struck, it leaves a reader of the diff a question that nothing else answers.

## The rules it applies

| Rule | What it asks of this artifact | Held by |
|---|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md), [mark-the-motivation](../../rules/mark-the-motivation.md) | One motivation, shown as its mark. Each line of the list serves it, and a second motivation is a second PR. A rider takes one `nit:` line | review: name the motivation in one word. lint for `follows`, `to match` |
| [name-the-operation](../../rules/name-the-operation.md), [falsifiable-subject](../../rules/falsifiable-subject.md) | The title names the operation of the diff, or else a claim that the diff confirms or refutes within a minute | review, with a clock. lint for the blocklist |
| [body-opens-with-the-change](../../rules/body-opens-with-the-change.md), [lede-first](../../rules/lede-first.md) | After the marks, one sentence states the change: an order, a verb that completes the title, or the system with "now". With the list, it fills the first eight lines | lint for an opener that names the PR. review: cover all below the list |
| [state-the-delta](../../rules/state-the-delta.md) | The delta follows the list, when [the motivation owes it](../../rules/state-the-delta.md#when-a-delta-is-owed). Its after names an instrument | review: strike the before, and judge the change |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md), [topic-sentence](../../rules/topic-sentence.md) | Each point after the list has a paragraph, and opens with it | review: read the first sentences alone |
| [record-what-evaporates](../../rules/record-what-evaporates.md), [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | The paragraphs after the list hold what the diff cannot. No line that a reader rebuilds from the diff | review: does the body say why? |
| [say-what-it-does](../../rules/say-what-it-does.md) | Each line outside the before of the delta states the new behavior in positive form | lint for `no longer`, `previously`, and `now` past the opening |
| [no-hedge](../../rules/no-hedge.md), [keep-the-bugs-section](../../rules/keep-the-bugs-section.md) | A claim was verified, or it sits in `Not verified:`, the BUGS section of the PR. Each entry is true | lint for the hedge words. review for the honesty |
| [usage-not-implementation](../../rules/usage-not-implementation.md) | The sample is a call, and the output its run printed | CI where samples run. review elsewhere |
| [address-posterity](../../rules/address-posterity.md), [docs-in-the-same-change](../../rules/docs-in-the-same-change.md) | No line for the reviewer alone, and the docs hunk is in this diff. The why survives the tracker | lint for `please` and `docs to follow`. review |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md), [squash-joins-the-targets](../../rules/squash-joins-the-targets.md), [only-public-is-public](../../rules/only-public-is-public.md) | `Fixes: #<n>` above the open comment. `Assisted-By:` inside it, one line for each model. A squash carries both into the commit. Every name is public or invented | lint: `git interpret-trailers --parse`, and a grep for each private name |

## Where it departs

From `terse`:

- **Each claim carries its instrument.** The Auditor puts under each rule "a Check line naming the cheapest
  instrument that can hold it". This style puts one on each claim, the change and the after of the delta
  too. It weighs `nothing-the-diff-holds` lower: the diff holds the test, not which claim it holds.
- **What was not run gets a label.** `terse` states it by `no-hedge`, in a sentence. Of every hedge
  the Auditor asks "verified or not?" A grep finds the label. Its Rule 14: "The confession is the credential."
- **The title runs against a clock.** The Auditor times `falsifiable-subject`:
  "Over a minute, or impossible: reject." An unfalsifiable title over a diff
  that quietly widens a buffer is, in its words, "a lie by omission".
- **The title keeps the house form.** The Auditor adopts `subject-address-claim`
  "unless your project has an older one". `terse` is the older one.

From the book:

- The book scopes `keep-the-bugs-section` to reference pages. Here it holds the PR. Bernstein's
  narrowing comes with it: list what was not run, never a guess at what is weak.
- `address-posterity` forbids sentences to the reviewer. `Held by review:`
  names a check, not a person. After a squash, the bisecting engineer runs it.
- Sin 15, the Confident Essay, is the risk. The cure: "falsifiable sentences".

## Worked example

Wrong:

```md
improve acquire() reliability

This PR adds timeout support and should fix the hangs. Tested locally and it
seems to work. Docs to follow. Please review carefully, this is critical code!
```

Right:

```md
reject a pending acquire() once its timeout passes

Add a `timeout` option to `acquire()`. Past it, the promise rejects with
`AcquireTimeout`. Held by CI.

- Remove a timed-out waiter from the queue. Held by CI.
- Keep waiters first in, first out. Held by review: `release()` takes the head of the queue.

Before: a pending `acquire()` on a full pool waited for a slot with no
bound. After: it waits no longer than its `timeout`. Held by CI.

Not verified: a queue of more than 1,000 waiters. No test builds one.

<details>
<summary> 💻 usage: <code>acquire() gives up after 50 ms</code> </summary>

~~~js
const pool = createPool({ size: 1 })
await pool.acquire()
await pool.acquire({ timeout: 50 }).catch((err) => console.log(err.name))
// AcquireTimeout
~~~

</details>

Fixes: #144
<!-- metadata.txt

Assisted-By: acme-model <model@acme.example>
```

In the second, the body opens with the change, and each claim, the after of the delta too, names what would catch it.

## The test

- [lint] Title: lowercase, under 70 characters, no period, no `cleanup`. Body: no `should`, `seems`, `please`, `docs to follow`, or first line that names a document.
- [review] The message names one motivation, shows its mark, and gives the delta that its rule owes. Each slot after the opening stays only if, struck, it leaves a reader of the diff a question that nothing else answers.
- [review] Confirm the title against the diff with a clock. Over a minute, or impossible, returns the PR.
- [review] Read the first sentence after the marks. Could it have been true before the change? Then it is a preamble.
- [review] Could a maintainer break a claim in the list without noticing? Then its instrument reads `review`.
- [review] Does the body say why? Does anything in the diff surprise a reader of the body? Each gap is a missing line.
- [CI] The usage sample runs in the build. Where it cannot, a reviewer runs it once and compares the output.
