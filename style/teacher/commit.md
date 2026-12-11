---
name: teacher-commit
description: >-
  The commit message as a lesson for the engineer who bisects to it at
  midnight. The body states the change, the fault, the fix and the shape of the
  trap, then one line for the log. Covers the subject, the body and the short version.
metadata:
  style: teacher
  artifact: commit
  rules: [one-motivation-per-change, mark-the-motivation, subject-address-claim, title-path-covers-the-diff, imperative-subject,
    falsifiable-subject, name-the-operation, effect-not-mechanism, body-opens-with-the-change, state-the-delta, record-what-evaporates,
    problem-before-solution, paragraph-is-the-unit, topic-sentence, say-what-it-does, conclusion-not-afternoon,
    earn-the-aphorism, no-false-inversion, one-claim-one-sentence, nothing-the-diff-holds, usage-not-implementation,
    address-posterity, trailers-exactly-spelled, author-in-the-background, no-hedge]
---

# Teacher: the commit message

## The reader

The engineer two years from now bisects a failure to this commit, and cannot ask
its author anything. She holds the diff. She lacks the why, and may lack the
experience to see the trap that the fix avoids.

## The form

~~~md
<path>: <the operation of the diff, or else an imperative claim about the effect>

<Marks, only those the motivation owes: Depends on OWNER/REPO#NN, This reverts commit <sha>.>

<Lead: the change, as an order, a verb that completes the subject, or the system with "now".>

- <optional: one line for each further thing, in the imperative, when it does several>

<Before, optional: the fault, from cause to symptom, stated so a reader with no
context believes it. As many sentences as she needs, and no more.>

<After, optional: the fix, as the invariant that holds after the change.>

<The trap, optional: one sentence on why the fault hid. Its shape, never the search.>

    <optional: the call a user makes, and the result it gives, as run, when a caller gains a call>

Short version for the log: <optional: the lesson in one plain line, after the why>

Fixes: #<n>
Assisted-By: <model> <address>
~~~

- **When a body is owed.** When a competent reader of the diff would still have
  a question. Weigh the consequence of the diff, never its size. A typo fix owes
  no body.
- **A strange fix.** When a reader would reject the fix unless walked to it, the
  fault paragraph becomes a derivation, as Cox's confession allows. It convinces
  a stranger, and never describes the author's day.
- **No trap.** A fault that was plain to see gets no trap sentence and no short
  version.
- **A squash.** The branch commits vanish, and the PR becomes the commit. Write
  the lesson in the PR, by [pr.md](pr.md), and give branch commits a subject.
- **Release.** The subject is the bare version, with no body and no trailer.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md), [mark-the-motivation](../../rules/mark-the-motivation.md) | One motivation, one lesson, shown as its mark. A second motivation is a second commit |
| [subject-address-claim](../../rules/subject-address-claim.md), [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | An address, a colon, one lowercase claim, no period. The path covers every file in `git show --stat` |
| [imperative-subject](../../rules/imperative-subject.md), [falsifiable-subject](../../rules/falsifiable-subject.md) | The claim names the act: "keep", not "kept". A reader checks it against the diff in thirty seconds |
| [name-the-operation](../../rules/name-the-operation.md), [effect-not-mechanism](../../rules/effect-not-mechanism.md) | The verb is the operation of the diff: rename, move, bump, support, update, revert. When none fits, the subject states the behavior, unless the mechanism is a landmine |
| [body-opens-with-the-change](../../rules/body-opens-with-the-change.md) | After the marks, the lead states the change: an order, a verb that completes the subject, or the system with "now" |
| [state-the-delta](../../rules/state-the-delta.md) | The Before and After paragraphs, side by side, when [the motivation owes them](../../rules/state-the-delta.md#when-a-delta-is-owed). A refactor writes "No behavior change." |
| [record-what-evaporates](../../rules/record-what-evaporates.md), [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | Past the lead, the body holds the why. Nothing the diff holds. No file list, no changed line in prose |
| [problem-before-solution](../../rules/problem-before-solution.md), [say-what-it-does](../../rules/say-what-it-does.md) | After the lead, the Before paragraph gives the fault. The After paragraph then states the invariant, in the present tense |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md), [topic-sentence](../../rules/topic-sentence.md) | The before, the after and the trap each have a paragraph, opened by its point |
| [conclusion-not-afternoon](../../rules/conclusion-not-afternoon.md) | The trap sentence names a shape. A derivation is allowed, the afternoon never |
| [earn-the-aphorism](../../rules/earn-the-aphorism.md), [no-false-inversion](../../rules/no-false-inversion.md) | The short version comes after the why it compresses. It is a plain claim, not a koan |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md), [usage-not-implementation](../../rules/usage-not-implementation.md) | One claim and its cause to a sentence, 25 words at most. A code block is a call and its result, as run |
| [address-posterity](../../rules/address-posterity.md), [author-in-the-background](../../rules/author-in-the-background.md) | No note to the reviewer. The why stands without the linked issue. Blunt about the code, silent about its author |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | `Fixes: #<n>`, then `Assisted-By:` lines, together in the last paragraph |
| [no-hedge](../../rules/no-hedge.md) | No "seems to fix". Say what was run, and what was not |

## Where it departs

- **The fault.** [problem-before-solution](../../rules/problem-before-solution.md)
  makes one sentence of fact the usual size, and `terse` writes that. This style
  gives as many as a stranger needs. The Teacher's Rule 6: "stated so that a
  reader with no context believes it".
- **The connective.** `terse` bans "so" as a connective. This style keeps "so"
  and "because" where they carry a cause, as the Teacher's obedient bodies do:
  "so the count can no longer drift from the live set".
- **The trap.** [conclusion-not-afternoon](../../rules/conclusion-not-afternoon.md)
  permits one sentence on the shape of a trap. This style writes it whenever the
  fault hid. The Teacher's Rule 7: "it is the difference between a log entry
  and a lesson."
- **The short version.** `terse` ends on the trailers. This style ends the body
  on one line that compresses it, as the Teacher's Rule 22 does: "Short version
  for the log".
- **The filter principle.** The book's Chapter I deletes a layer that adds no
  information. The short version repeats the body. It stays, because the expert
  reads the compression and the novice has the derivation above it.

## Worked example

Wrong:

```md
fixed scheduler bug

First I noticed the nightly job ran late on Monday, so I looked at the
timer code and then the date math. Turned out to be the clock change.
Changed the add to use calendar days. Should be fine now.
```

Right:

~~~md
lib/schedule.js: keep daily jobs at their set local time

Add a calendar day to the last run, in place of 24 hours.

Before: a daily job set for 02:30 ran at 03:30 after the clocks moved
forward. It stayed an hour late until the process restarted. The
scheduler added 24 hours to the last run, and the day the clocks move
is 23 hours long.

After: the next run is the set local time on the next calendar day. A
time that the clock change skips runs at the first minute after it.

It hid because the tests run in UTC, a zone whose clocks never move.

Short version for the log: add days on the calendar, not in hours.

Fixes: #142
Assisted-By: <model> <address>
~~~

The right one opens with the change and drops the search. It makes a stranger
believe the before, states the after, names why it hid, and ends on the lesson.

## The test

- The subject is an imperative claim, under a path that covers the diff. Its verb names the operation, where one fits.
- After the marks, the lead states the change: an order, a verb that completes the subject, or the system with "now". It could not have been true before the change.
- A stranger who reads the Before paragraph believes the fault. The After paragraph
  states an invariant she could test. No sentence narrates the search.
- The message names one motivation, shows its mark, and gives the delta that its rule owes.
- The trap sentence names a shape another bug can share.
- The short version sits last before the trailers, and claims nothing the body does not derive.
- Each part after the lead stays only if, struck, it leaves a reader of the diff a question that nothing else answers. Past that is the Confident Essay, Sin 15.
