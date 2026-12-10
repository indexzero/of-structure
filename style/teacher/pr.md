---
name: teacher-pr
description: >-
  The pull request as a lesson, for the reviewer now and the maintainer after a
  squash. It shows the failing call beside the working one, then the cause.
  Covers the marks, the lead, the pair, the why, the trap and the short version.
metadata:
  style: teacher
  artifact: pr
  rules: [one-motivation-per-change, mark-the-motivation, body-opens-with-the-change, lede-first, state-the-delta, name-the-operation,
    falsifiable-subject, effect-not-mechanism, usage-not-implementation, say-what-it-does, problem-before-solution, paragraph-is-the-unit,
    topic-sentence, conclusion-not-afternoon, earn-the-aphorism, one-claim-one-sentence, nothing-the-diff-holds, address-posterity,
    trailers-exactly-spelled, squash-joins-the-targets, no-foil-first, only-public-is-public]
---

# Teacher: the pull request

## The reader

The reviewer reads it this week, before the diff. After a squash, a maintainer
reads it years later, with the code in hand and nobody to ask. This style
writes for whichever of them knows least, who learns the trap here or nowhere.

## The form

~~~md
<title: the operation of the diff, or else a falsifiable claim about the effect. Lowercase, no path>

<Marks, only those the motivation owes: `Depends on OWNER/REPO#NN`, `This reverts commit <sha>.`>

<Lead: the change, as an order, a verb that completes the title, or the system with "now".>

- <optional: one line for each further thing, in the imperative, when it does several>

Before, on main:
```js
<optional: the call a user makes, and the wrong result it gave, as run>
```

After, on this branch:
```js
<optional: the same call, and the result it gives, as run>
```

<Why, optional: the fault, from cause to symptom.>

<Fix, optional: the invariant that holds after it.>

<Trap, optional: one sentence on why the fault hid. Its shape, never the search.>

Short version: <optional: the lesson in one plain line, after the why>

Fixes: #<n>
<!-- metadata.txt

Assisted-By: <model> <address>
~~~

Both blocks run from outside the repository. The pair is the delta and the usage. The motivation decides
what it holds: a fix shows the wrong result, a break the old call. A refactor shows no pair. In a squash,
the title is the subject on the main branch and the body its commit body, with the Before block as its problem.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md), [mark-the-motivation](../../rules/mark-the-motivation.md) | One motivation, one lesson, shown as its mark. A second motivation is a second PR, with its own pair |
| [body-opens-with-the-change](../../rules/body-opens-with-the-change.md) | After the marks, the lead states the change: an order, a verb that completes the title, or the system with "now". It never names the PR |
| [lede-first](../../rules/lede-first.md), [no-foil-first](../../rules/no-foil-first.md) | The lead and the list come first, and state the change. A reader who stops at the pair knows what changed |
| [state-the-delta](../../rules/state-the-delta.md), [say-what-it-does](../../rules/say-what-it-does.md) | The pair is the delta, when [the motivation owes one](../../rules/state-the-delta.md#when-a-delta-is-owed). Only the Before block holds the old behavior |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md), [topic-sentence](../../rules/topic-sentence.md) | The why, the fix, the trap and the short version each have a paragraph, opened by its point |
| [name-the-operation](../../rules/name-the-operation.md), [falsifiable-subject](../../rules/falsifiable-subject.md), [effect-not-mechanism](../../rules/effect-not-mechanism.md) | The diff can confirm the title. It names the operation of the diff, or else what a caller gains, not the operator that changed |
| [usage-not-implementation](../../rules/usage-not-implementation.md) | Each block is a call and its printed result, never the changed code |
| [problem-before-solution](../../rules/problem-before-solution.md), [conclusion-not-afternoon](../../rules/conclusion-not-afternoon.md) | The Before block, then the why, give the fault before the fix. The trap names a shape. A derivation may walk a stranger to a strange fix |
| [earn-the-aphorism](../../rules/earn-the-aphorism.md), [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | The short version comes after the why it compresses. It is a claim, not a koan. One claim and its cause to a sentence, 25 words at most |
| [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md), [address-posterity](../../rules/address-posterity.md), [only-public-is-public](../../rules/only-public-is-public.md) | No file list, no test count, no paraphrase of a changed line. No note to the reviewer. Every name in the pair is public, or invented |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md), [squash-joins-the-targets](../../rules/squash-joins-the-targets.md) | `Fixes: #<n>` on the line above the open comment. `Assisted-By:` inside it. A squash carries both into the commit |

## Where it departs

- **The Before block.** `terse` states the delta in one labelled paragraph, by [state-the-delta](../../rules/state-the-delta.md).
  This style shows the old call beside the new, each as run. The Teacher's preface: "shown a good example and a
  bad one side by side, you will know which is which."
- **The order.** `terse` folds usage in a `<details>` block below the list, as
  [lede-first](../../rules/lede-first.md) orders it. Here the pair follows the
  lead and the list, open. The Teacher's Rule 12: "it is the fastest trust you will ever earn."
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

Tell a ttl of 0 from a missing ttl in `set()`, as its doc comment promises.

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

The right one opens with the change, shows both calls, gives the cause and why it hid, and ends on the lesson.

## The test

- After the marks, the lead states the change: an order, a verb that completes the title, or the system with "now". It could not have been true before the change.
- The title names the operation of the diff, or else the effect, and the diff confirms it.
- The message names one motivation, shows its mark, and its pair gives the delta that the motivation's rule owes.
- Both blocks run as pasted, and their outputs came from a run.
- The why gives the cause before the fix, and a stranger believes it. The trap names a shape another bug can share.
- The short version comes last, and claims nothing the why does not derive.
- Each part after the lead stays only if, struck, it leaves a reader of the diff a question that nothing else answers. Each sentence is one a stranger needs. Past that is the Confident Essay, Sin 15.
