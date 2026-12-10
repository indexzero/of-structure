---
name: engineer-pr
description: >-
  A pull request written as the commit it becomes after a squash. Read by the
  reviewer this week, and by the engineer who bisects to it for years. Covers
  the address on the title, the body skeleton, and what the body never holds.
metadata:
  style: engineer
  artifact: pr
  rules: [subject-address-claim, imperative-subject, falsifiable-subject, effect-not-mechanism, title-path-covers-the-diff, topic-sentence, lede-first, problem-before-solution, paragraph-is-the-unit, record-what-evaporates, nothing-the-diff-holds, conclusion-not-afternoon, address-posterity, docs-in-the-same-change, one-fact-one-home, no-notes-for-readers-who-do-not-exist, trailers-exactly-spelled, author-in-the-background, only-public-is-public,
    one-motivation-per-change, state-the-delta]
---

# Engineer: the pull request

## The reader

The engineer two years from now, bisecting a failure at midnight. After a
squash she holds this title and this body, and nothing else. The reviewer
reads it first, and the same text serves both.

## The form

The mechanical form first. Write the PR as the commit that main will keep.

```md
<address>: <claim>

<The topic sentence. The symptom, in one line.>

<1. Before: the problem. Sentences that make a reader with no context believe it.>

<2. After: the fix, as intent. The invariant that holds now and did not before.>

<3. Only if needed. The alternative rejected, and why. The cost accepted.
Where to look first if this is wrong. One sentence on the shape of the trap.>

<4. The trailers.>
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
| [one-motivation-per-change](../../rules/one-motivation-per-change.md) | Name the one motivation before you write. Send a second motivation to its own PR |
| [state-the-delta](../../rules/state-the-delta.md) | Write the problem as the before and the fix as the after, once, when [the motivation owes a delta](../../rules/state-the-delta.md#when-a-delta-is-owed) |
| [subject-address-claim](../../rules/subject-address-claim.md) | Put the address on the title. Keep it there after the squash |
| [imperative-subject](../../rules/imperative-subject.md) | Name the act: `fix`, never `fixed` or `fixes` |
| [falsifiable-subject](../../rules/falsifiable-subject.md) | Make the title checkable against the diff. Never `cleanup` |
| [effect-not-mechanism](../../rules/effect-not-mechanism.md) | Name the behavior a reader may now rely on. Name the mechanism only when it is the news |
| [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | Use a path as the address only when it covers `git show --stat`. Else name the package |
| [topic-sentence](../../rules/topic-sentence.md) | Open the body with one sentence that names the symptom. Never name the PR |
| [lede-first](../../rules/lede-first.md) | Let the title and the topic sentence be the lede. Fit them, the problem and the fix in eight lines |
| [problem-before-solution](../../rules/problem-before-solution.md) | Follow the topic sentence with the problem |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md) | Give each part of the skeleton its own paragraph. Open each with its point |
| [record-what-evaporates](../../rules/record-what-evaporates.md) | Write the why, the alternative rejected, the cost accepted |
| [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | Leave out the file list, the counts and the recited hunks |
| [conclusion-not-afternoon](../../rules/conclusion-not-afternoon.md) | State the conclusion. Never the order you found it in |
| [address-posterity](../../rules/address-posterity.md) | Write nothing for the reviewer alone. No `How to test`, no notes to reviewers |
| [docs-in-the-same-change](../../rules/docs-in-the-same-change.md) | Ship the docs hunk in this PR |
| [one-fact-one-home](../../rules/one-fact-one-home.md) | Leave the example in the docs hunk. Do not copy it into the body |
| [no-notes-for-readers-who-do-not-exist](../../rules/no-notes-for-readers-who-do-not-exist.md) | Write no follow-up list, before release or after |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | End with `Fixes: #<n>` above the open comment, and `Assisted-By:` inside it |
| [author-in-the-background](../../rules/author-in-the-background.md) | Be blunt about code. Say nothing of people |
| [only-public-is-public](../../rules/only-public-is-public.md) | Name nothing private |

## Where it departs

Each departure is a command, its reason, then obedience and sin.

**Keep the address on the PR title.** `terse` drops `subject-address-claim` there. After a squash
the title is the subject on main, and the log reads `address: claim` on every line. The Engineer:
"Uniformity is elegance at this scale." Obedience: `pool: time out acquire() on a full pool`. Sin:
`time out acquire()`.

**Open with the symptom, not with a list.** `terse` follows its topic sentence with a list, by
`lede-first`, and puts the fault after it. `problem-before-solution` weighs more here: the
Engineer builds every body "in this order", and the title is the lede. A body that opens with the
fix is "a proof with no theorem". Obedience: a topic sentence that names the symptom. Sin: `- Adds a timeout`.

**One change to a PR.** `one-motivation-per-change` allows a list of things that serve one motivation.
The Engineer allows one thing: "the refactor rides separately". Obedience: one title over the diff. Sin: a list of three.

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

One stuck holder of a slot hung every acquire() queued behind it.

Before: acquire() on a full pool waited until a slot freed. A caller
with a deadline could not give up.

After: acquire() takes a timeout. Past it, the waiter leaves the queue
and the promise rejects with AcquireTimeout. The queue holds only
callers that still wait.

Fixes: #204
<!-- metadata.txt

Assisted-By: acme-model <model@acme.example>
```

The refactor left for its own PR and the metric for the tracker, and the
docs moved into the diff.

## The test

- Read the title alone. It names a territory, an act and a checkable claim.
- Read the topic sentence alone. It names the symptom, and the title names the cure.
- Name the motivation in one word. The body gives the delta that its rule owes.
- Cover all below line eight. The reader still knows what changed and why.
- Strike each sentence the diff could rebuild. Nothing of the why is lost.
- Search for `TODO`, `follow-up`, `next steps`, `docs to follow`, `first I`, `then I`. None appears.
  Search for `previously`. The past stays only in the symptom and the before.
- Read the trailers. Each sits on its own line, at the bottom, spelled as the forge parses it.
