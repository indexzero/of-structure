---
name: teacher-pr
description: >-
  The pull request as a lesson, for the reviewer now and the maintainer after a
  squash. It shows the failing call beside the working one, then the cause.
  Covers the lead, the pair, the why, the trap and the short version.
metadata:
  style: teacher
  artifact: pr
  rules: [one-motivation-per-change, topic-sentence, lede-first, state-the-delta, falsifiable-subject, effect-not-mechanism,
    usage-not-implementation, say-what-it-does, problem-before-solution, paragraph-is-the-unit, conclusion-not-afternoon, earn-the-aphorism,
    one-claim-one-sentence, nothing-the-diff-holds, address-posterity,
    trailers-exactly-spelled, no-foil-first, only-public-is-public]
---

# Teacher: the pull request

## The reader

The reviewer reads it this week, before the diff. After a squash, a maintainer
reads it years later, with the code in hand and nobody to ask. This style
writes for whichever of them knows least, who learns the trap here or nowhere.

## The form

~~~md
<title: lowercase, a falsifiable claim about the effect, no path>

<Lead: one sentence on what it does, and why. A list follows it when it does several things.>

Before, on main:
```js
<the call a user makes, and the wrong result it gave, as run>
```

After, on this branch:
```js
<the same call, and the result it gives, as run>
```

<Why: the fault, from cause to symptom.>

<Fix: the invariant that holds after it.>

<Trap: one sentence on why the fault hid. Its shape, never the search.>

Short version: <the lesson in one plain line, after the why>

Fixes: #<n>
<!-- metadata.txt

Assisted-By: <model> <address>
~~~

Both blocks run from outside the repository. The pair is the delta, and the
motivation decides what it holds: a fix shows the wrong result, a break the old
call. A refactor shows no pair. In a squash, the title is the subject on the
main branch and the body its commit body, with the Before block as its problem.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md) | One motivation, one lesson. A second motivation is a second PR, with its own pair |
| [topic-sentence](../../rules/topic-sentence.md) | The lead is the topic sentence: who acts, what it does, and why. It never names the PR |
| [lede-first](../../rules/lede-first.md), [no-foil-first](../../rules/no-foil-first.md) | The lead comes first, and states the new behavior. A reader who stops at the pair knows what changed |
| [state-the-delta](../../rules/state-the-delta.md), [say-what-it-does](../../rules/say-what-it-does.md) | The pair is the delta, when [the motivation owes one](../../rules/state-the-delta.md#when-a-delta-is-owed). Only the Before block holds the old behavior |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md) | The why, the fix, the trap and the short version each have a paragraph, opened by its point |
| [falsifiable-subject](../../rules/falsifiable-subject.md), [effect-not-mechanism](../../rules/effect-not-mechanism.md) | The diff can confirm the title. It states what a caller gains, not the operator that changed |
| [usage-not-implementation](../../rules/usage-not-implementation.md) | Each block is a call and its printed result, never the changed code |
| [problem-before-solution](../../rules/problem-before-solution.md) | The Before block, then the why, give the fault before the fix |
| [conclusion-not-afternoon](../../rules/conclusion-not-afternoon.md) | The trap names a shape. A derivation may walk a stranger to a strange fix |
| [earn-the-aphorism](../../rules/earn-the-aphorism.md) | The short version comes after the why it compresses. It is a claim, not a koan |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | One claim and its cause to a sentence, 25 words at most |
| [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md), [address-posterity](../../rules/address-posterity.md) | No file list, no test count, no paraphrase of a changed line. No note to the reviewer |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | `Fixes: #<n>` on the line above the open comment. `Assisted-By:` inside it |
| [only-public-is-public](../../rules/only-public-is-public.md) | Every name in the pair is public, or invented |

## Where it departs

- **The Before block.** `terse` states the delta in one labelled paragraph, by [state-the-delta](../../rules/state-the-delta.md).
  This style shows the old call beside the new, each as run. The Teacher's preface: "shown a good example and a
  bad one side by side, you will know which is which."
- **The order.** `terse` folds usage in a `<details>` block below the list, as
  [lede-first](../../rules/lede-first.md) orders it. Here the pair follows the
  lead, open. The Teacher's Rule 12: "it is the fastest trust you will ever earn."
- **The connective.** `terse` bans "so" as a connective. This style keeps "so" and "because" where
  they carry a cause the newest reader cannot draw. The Teacher's Rule 22: "the novice gets the derivation."
- **The trap and the short version.** `terse` permits the trap and has no short version. This style
  writes both: "the *shape* of the trap" (Rule 7), then the aphorism "*after* the explanation it compresses" (Rule 22).
- **The filter principle.** The book deletes any layer that adds no information.
  The Teacher's draft applies that to the subject alone, in Rule 1. The Before
  block and the short version stay, because they teach.

## Worked example

Wrong:

```md
use ?? for the ttl default

Fixed the ttl bug, changed `||` to `??`. Should be good now, please review!
```

Right:

~~~md
store nothing when ttl is 0

A ttl of 0 stores nothing, as the doc comment on `set()` promises.

Before, on main:
```js
cache.set('price', 12, { ttl: 0 })
cache.get('price') // 12
```

After, on this branch:
```js
cache.set('price', 12, { ttl: 0 })
cache.get('price') // undefined
```

The default ttl was applied with `||`. Zero is falsy, so a caller who asked
for no caching got the default ttl instead.

The default applies only when ttl is missing.

It hid because every test set a ttl of 1 or more, and `||` misfires only on
a falsy value.

Short version: `||` cannot tell a missing value from a zero.

Fixes: #87
<!-- metadata.txt

Assisted-By: <model> <address>
~~~

The right one names the effect, shows both calls, gives the cause and why it hid, and ends on the lesson.

## The test

- The lead is a topic sentence. With the title alone, a reader knows what changed and why.
- The message names one motivation, and its pair gives the delta that the motivation's rule owes.
- Both blocks run as pasted, and their outputs came from a run.
- The why gives the cause before the fix, and a stranger believes it.
- The trap names a shape another bug can share, never a step of the search.
- The short version comes last, and claims nothing the why does not derive.
- Each sentence is one a stranger needs. A why that fails this is the Confident Essay, Sin 15.
