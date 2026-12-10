---
name: engineer-commit
description: >-
  A commit message as the Engineer writes it: the mechanical form, the change,
  then a four-part body, tersely. Read by the engineer who bisects to it years
  later. Covers the subject form, the skeleton, and the commit as the home of the past.
metadata:
  style: engineer
  artifact: commit
  rules: [subject-address-claim, title-path-covers-the-diff, imperative-subject, falsifiable-subject, name-the-operation, effect-not-mechanism, mark-the-motivation, body-opens-with-the-change, problem-before-solution, paragraph-is-the-unit, topic-sentence, record-what-evaporates, nothing-the-diff-holds, conclusion-not-afternoon, say-what-it-does, address-posterity,
    no-notes-for-readers-who-do-not-exist, docs-in-the-same-change, changelog-for-the-operator, trailers-exactly-spelled, one-claim-one-sentence, author-in-the-background, only-public-is-public, one-motivation-per-change, state-the-delta]
---

# Engineer: the commit

## The reader

The engineer two years from now, bisecting a failure at midnight. She scans
five hundred subjects in `git log --oneline` and opens a body only when the
subject concerns her. She cannot ask you anything.

## The form

The mechanical form first, because you need it before the philosophy.

```md
<address>: <the operation of the diff, or else the claim>

<The marks the motivation owes: Depends on OWNER/REPO#NN, This reverts commit <sha>.>

<The change, in one line: an order, a verb that completes the subject, or the system with "now".>

<Optional. The list: the parts of that one change, in the imperative, only when one line cannot hold them.>

<1. Optional. Before: the problem, opened by the symptom.>

<2. Optional. After: the fix, as intent.>

<3. Optional, only if needed: the alternative rejected, the cost accepted, where to
look first, the shape of the trap.>

<Usage: none here. The docs hunk of this commit holds the example.>

<4. The trailers. `Fixes:` only when an issue closes.>
```

- **Address.** The package, subsystem or directory. Then a colon and a space.
- **Claim.** Lowercase imperative, no period. Aim under 50 characters. Past
  70, every tool cuts the end. Put the news in the front half.
- **Change.** The act on the code: an order, a verb that completes the subject, or the system with "now". The subject names the cure.
- **Problem.** Open with the symptom a reader saw. Make a reader with no context believe it. A problem you cannot state is one you may not have.
- **Fix, as intent.** The invariant that holds now and did not before.
- **Only if needed.** One sentence on the shape of the trap, when the bug was interesting. Never the story of finding it.
- **Trailers.** After a blank line, one per line: `Fixes: #<n>` with its colon, then `Assisted-By:`.
- **No body owed.** A competent reader of the diff has no question. Write the subject and stop.
- **Release.** The bare version, `1.4.0`. No body, no trailer.
- **Squash.** Where the repository squashes, the PR title and body are this message. Write the PR in this form.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md), [mark-the-motivation](../../rules/mark-the-motivation.md) | Name the one motivation before you write, and show its mark. Send a rename to its own commit |
| [state-the-delta](../../rules/state-the-delta.md) | Write the problem as the before and the fix as the after, once, when [the motivation owes a delta](../../rules/state-the-delta.md#when-a-delta-is-owed) |
| [subject-address-claim](../../rules/subject-address-claim.md), [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | Write `address: claim`. Lowercase after the colon, no period. Use a path only when every changed file is under it |
| [imperative-subject](../../rules/imperative-subject.md), [falsifiable-subject](../../rules/falsifiable-subject.md) | Name the act: `fix`, never `fixed` or `fixes`. Make the subject checkable against the diff in a minute |
| [name-the-operation](../../rules/name-the-operation.md), [effect-not-mechanism](../../rules/effect-not-mechanism.md) | Name the operation of the diff: rename, move, bump, support, update, revert. When none fits, name the effect. Name a landmine always |
| [body-opens-with-the-change](../../rules/body-opens-with-the-change.md) | Open the body with the change, in one line: an order, a verb that completes the subject, or the system with "now". Never name the commit |
| [problem-before-solution](../../rules/problem-before-solution.md) | Follow the change with the problem, opened by the symptom. The fix follows as an invariant |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md), [topic-sentence](../../rules/topic-sentence.md) | Give each part of the skeleton its own paragraph. Open each with its point |
| [record-what-evaporates](../../rules/record-what-evaporates.md), [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | Write the why, the alternatives, the costs. Nothing the reader holds. No file list. No recited hunks |
| [conclusion-not-afternoon](../../rules/conclusion-not-afternoon.md) | Order by importance. A derivation may lead, an afternoon never |
| [say-what-it-does](../../rules/say-what-it-does.md) | Give the past its paragraph here, as the before, and nowhere else |
| [address-posterity](../../rules/address-posterity.md), [no-notes-for-readers-who-do-not-exist](../../rules/no-notes-for-readers-who-do-not-exist.md) | Write for the log. The why stands without the tracker. Write no TODO and no follow-up, before release or after |
| [docs-in-the-same-change](../../rules/docs-in-the-same-change.md), [changelog-for-the-operator](../../rules/changelog-for-the-operator.md) | Put the docs hunk, and its example, in this commit. Keep the changelog line out of the body. It has its own reader |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | End with `Fixes: #<n>` and `Assisted-By:`, together, exactly spelled |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md), [author-in-the-background](../../rules/author-in-the-background.md) | One claim to a sentence. Be blunt about code. Name a vendor when the vendor caused the bug |
| [only-public-is-public](../../rules/only-public-is-public.md) | Name nothing private |

## Where it departs

Each departure is a command, its reason, then obedience and sin.

**Make the commit the home of the past.** The Engineer strikes history from comments and docs, and
sends it here: "the commit message is where the past lives". `terse` gives the fault one or two
sentences, by `say-what-it-does`. The Engineer gives it the first paragraph after the change, and
takes in the history that the diff deletes from comments.
Obedience: `The cache evicted the oldest insert.` in the body. Sin: `// previously evicted by insertion order` left in the code.

**Write no aspiration.** No `TODO`, no `a later commit will`, no `docs to follow`. The Engineer:
"the follow-up commit has a documented survival rate of nil". File undone work in the tracker, or
delete it. A limit that stays is a cost, in the present tense. `terse` bans follow-up notes by
`no-notes-for-readers-who-do-not-exist`, before release. The Engineer bans them always. Obedience:
`Clock skew between hosts is not handled.` Sin: `TODO: handle skew.`

**Name the symptom, not the value.** After the change, the Engineer opens the before with what broke.
The body ends on the invariant: "The fix, as intent", then only what a reader would ask. The value is the subject's job.
Obedience: `The hit rate fell as the cache filled.` Sin: `Callers can trust the hit rate.`

From the book: it states `problem-before-solution` as prose. The Engineer makes it a four-part
skeleton under the change, "in this order", trailers last.

## Worked example

Wrong:

```md
Fixed cache eviction

Spent the morning on this. First I thought the timer was wrong, then I
noticed eviction just pops the oldest insert. Switched to a heap keyed on
expiry. Also renamed some helpers.

TODO: handle clock skew between hosts in a follow-up.
See #212 for the background.
```

Right:

```md
cache: evict the entry closest to expiry

Evict the entry with the earliest expiry, from a heap keyed on expiry.

Before: the hit rate fell as the cache filled. When full, the cache
evicted the oldest insert. A long-lived entry written early went before
entries that had already expired.

After: expired entries always leave first.

The tests missed it because every test entry had the same TTL. Clock
skew between hosts is not handled. Each host evicts by its own clock.

Fixes: #212
Assisted-By: acme-model <model@acme.example>
```

The afternoon became the shape of the trap, the TODO became a cost stated in
the present, and the rename left for its own commit.

## The test

- Read the subject in `git log --oneline`. It is `address: claim`, imperative,
  and its news sits in the first 50 characters. A rename, a move or a bump names its operation.
- Read the first line after the marks alone. It states the change in one of its three forms, and could not have been true before it.
- Read the paragraph after it, the before. It opens with the symptom, and you believe a problem exists.
- Name the motivation in one word. The body shows its mark, and gives the delta that its rule owes. Strike each slot after the opening. It stays only if a reader of the diff is left a question that nothing else answers.
- Search for `TODO`, `follow-up`, `later`, `next`, `first I`, `then I`, `spent`. None appears.
- Strike each sentence the diff could rebuild. Nothing of the why is lost.
- Read the last paragraph. It holds only trailers, one per line.
