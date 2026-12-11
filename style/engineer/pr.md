---
name: engineer-pr
description: >-
  A pull request written as the commit it becomes after a squash. Read by the
  reviewer this week, and by the engineer who bisects to it for years. Covers
  the address on the title, the marks, the change, the body skeleton, and what the body never holds.
metadata:
  style: engineer
  artifact: pr
  rules: [subject-address-claim, squash-joins-the-targets, imperative-subject, falsifiable-subject, name-the-operation, effect-not-mechanism, title-path-covers-the-diff, mark-the-motivation, body-opens-with-the-change, lede-first, problem-before-solution, paragraph-is-the-unit, topic-sentence, record-what-evaporates, nothing-the-diff-holds, conclusion-not-afternoon, address-posterity, docs-in-the-same-change, one-fact-one-home,
    no-notes-for-readers-who-do-not-exist, trailers-exactly-spelled, author-in-the-background, only-public-is-public, one-motivation-per-change, state-the-delta]
---

# Engineer: the pull request

## The reader

The engineer two years from now, bisecting a failure at midnight. After a
squash she holds this title and this body, and nothing else. The reviewer
reads it first, and the same text serves both.

## The form

The mechanical form first. Write the PR as the commit that main will keep.

```md
<address>: <the operation of the diff, or else the claim>

<The marks the motivation owes: Depends on OWNER/REPO#NN, This reverts commit <sha>.>

<The change, in one line: an order, a verb that completes the title, or the system with "now". Never the PR.>

<Optional. The list: the parts of that one change, in the imperative, only when one line cannot hold them.>

<1. Optional. Before: the problem. Open with the symptom. Sentences that make a reader with no context believe it.>

<2. Optional. After: the fix, as intent. The invariant that holds now and did not before.>

<3. Optional, only if needed. The alternative rejected, and why. The cost accepted.
Where to look first if this is wrong. One sentence on the shape of the trap.>

<Usage: none here. The docs hunk of this diff holds the example.>

<4. The trailers. `Fixes:` only when an issue closes.>
Fixes: #<n>
<!-- metadata.txt

Assisted-By: <model> <address>
```

- **Address.** The territory: a package, a subsystem, a directory.
- **Claim.** Lowercase, imperative, no period. Aim under 50 characters. Past 70, every tool cuts the end.
- **Symptom and problem.** The one place in the PR where the past tense belongs.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md), [mark-the-motivation](../../rules/mark-the-motivation.md) | Name the one motivation before you write, and show its mark. Send a second motivation to its own PR |
| [state-the-delta](../../rules/state-the-delta.md) | Write the problem as the before and the fix as the after, once, when [the motivation owes a delta](../../rules/state-the-delta.md#when-a-delta-is-owed) |
| [subject-address-claim](../../rules/subject-address-claim.md), [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md), [squash-joins-the-targets](../../rules/squash-joins-the-targets.md) | Put the address on the title, and keep it after the squash, where the title is the subject. Use a path only when it covers `git show --stat`. Else name the package |
| [imperative-subject](../../rules/imperative-subject.md), [falsifiable-subject](../../rules/falsifiable-subject.md) | Name the act: `fix`, never `fixed` or `fixes`. Make the title checkable against the diff. Never `cleanup` |
| [name-the-operation](../../rules/name-the-operation.md), [effect-not-mechanism](../../rules/effect-not-mechanism.md) | Name the operation of the diff: rename, move, bump, support, update, revert. When none fits, name the behavior a reader may now rely on |
| [body-opens-with-the-change](../../rules/body-opens-with-the-change.md) | Open the body with the change, in one line: an order, a verb that completes the title, or the system with "now". Never name the PR |
| [lede-first](../../rules/lede-first.md) | Let the title and the change be the lede. Fit them, the problem and the fix in eight lines |
| [problem-before-solution](../../rules/problem-before-solution.md) | Follow the change with the problem, and open the problem with the symptom |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md), [topic-sentence](../../rules/topic-sentence.md) | Give each part of the skeleton its own paragraph. Open each with its point |
| [record-what-evaporates](../../rules/record-what-evaporates.md), [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | Write the why, the alternative rejected, the cost accepted. Leave out the file list, the counts and the recited hunks |
| [conclusion-not-afternoon](../../rules/conclusion-not-afternoon.md), [address-posterity](../../rules/address-posterity.md) | State the conclusion, never the order you found it in. Write nothing for the reviewer alone. No `How to test` |
| [docs-in-the-same-change](../../rules/docs-in-the-same-change.md), [one-fact-one-home](../../rules/one-fact-one-home.md) | Ship the docs hunk in this PR. Leave the example in it. Do not copy it into the body |
| [no-notes-for-readers-who-do-not-exist](../../rules/no-notes-for-readers-who-do-not-exist.md) | Write no follow-up list, before release or after |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | End with `Fixes: #<n>` above the open comment, and `Assisted-By:` inside it |
| [author-in-the-background](../../rules/author-in-the-background.md), [only-public-is-public](../../rules/only-public-is-public.md) | Be blunt about code. Say nothing of people. Name nothing private |

## Where it departs

Each departure is a command, its reason, then obedience and sin.

**Keep the address on the PR title.** `terse` drops `subject-address-claim` there. After a squash
the title is the subject on main, and the log reads `address: claim` on every line. The Engineer:
"Uniformity is elegance at this scale." Obedience: `pool: time out acquire() on a full pool`. Sin:
`time out acquire()`.

**Follow the change with the symptom, not with a list.** `terse` follows its change with a list, by
`lede-first`, and puts the fault after it. `problem-before-solution` weighs more here: the
Engineer builds every body "in this order", and the title is the lede. A fix with no problem after
it is "a proof with no theorem". Obedience: a before that opens with the symptom. Sin: `- Adds a timeout`.

**One change to a PR.** `one-motivation-per-change` allows a list of things that serve one motivation.
The Engineer allows one thing: "the refactor rides separately". Obedience: one title over the diff. Sin: a list of three changes.

**Leave usage to the docs hunk.** The Engineer ships "one commit: the flag, its man page entry,
and the changelog line, reviewed together". A copy of the example in the body is a second home:
`one-fact-one-home` outweighs `usage-not-implementation`. Obedience: the README hunk. Sin: `<details>`.

**Strike every aspiration, after release too.** `terse` strikes follow-up lists before release,
by `no-notes-for-readers-who-do-not-exist`. The Engineer strikes them always: "a TODO in code is a
tracked item that escaped tracking". Obedience: an issue in the tracker. Sin: `Next steps: add metrics.`

From the book: Rules 5 to 9, scoped there to commit bodies, govern this body.

## Worked example

Wrong:

```md
Added timeout support + cleanup

This PR:
- adds a timeout option to acquire()
- refactors the waiter queue
- TODO: expose queue length as a metric in a follow-up

Previously acquire() would just hang. First I tried one timer per pool, then
switched to one per waiter. How to test: run the pool tests. Docs to follow.
```

Right:

```md
pool: time out acquire() on a full pool

Add a timeout to acquire(), past which the waiter leaves the queue.

Before: one stuck holder of a slot hung every acquire() queued behind
it. On a full pool, acquire() waited until a slot freed, and a caller
with a deadline could not give up.

After: past its timeout, the promise rejects with AcquireTimeout. The
queue holds only callers that still wait.

Fixes: #204
<!-- metadata.txt

Assisted-By: acme-model <model@acme.example>
```

The refactor left for its own PR and the metric for the tracker, and the
docs moved into the diff. The body opens with the change, then the symptom.

## The test

- Read the title alone. It names a territory and an act: the operation of the diff, or a checkable claim.
- Read the first line after the marks alone. It states the change in one of its three forms, and could not have been true before it.
- Name the motivation in one word. The body shows its mark, and gives the delta that its rule owes. Strike each slot after the opening. It stays only if a reader of the diff is left a question that nothing else answers.
- Cover all below line eight. The reader still knows what changed and why.
- Strike each sentence the diff could rebuild. Nothing of the why is lost.
- Search for `TODO`, `follow-up`, `next steps`, `docs to follow`, `first I`, `then I`. None appears.
  Search for `previously`. The past stays only in the before, which opens with the symptom.
- Read the trailers. Each sits on its own line, at the bottom, spelled as the forge parses it.
