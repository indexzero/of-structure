---
name: teacher-commit
description: >-
  The commit message as a lesson for the engineer who bisects to it at
  midnight. The body states the fault, the fix and the shape of the trap, then
  one line for the log. Covers the subject, the body and the short version.
metadata:
  style: teacher
  artifact: commit
  rules: [one-motivation-per-change, subject-address-claim, title-path-covers-the-diff, imperative-subject,
    falsifiable-subject, effect-not-mechanism, topic-sentence, state-the-delta, record-what-evaporates,
    problem-before-solution, paragraph-is-the-unit, say-what-it-does, conclusion-not-afternoon,
    earn-the-aphorism, one-claim-one-sentence, nothing-the-diff-holds,
    address-posterity, trailers-exactly-spelled, author-in-the-background,
    no-hedge, no-false-inversion]
---

# Teacher: the commit message

## The reader

The engineer two years from now bisects a failure to this commit, and cannot ask
its author anything. She holds the diff. She lacks the why, and may lack the
experience to see the trap that the fix avoids.

## The form

~~~md
<path>: <imperative claim about the effect>

<Lead: the topic sentence. What the commit does, and why that matters.>

<Before: the fault, from cause to symptom, stated so a reader with no
context believes it. As many sentences as she needs, and no more.>

<After: the fix, as the invariant that holds after the change.>

<The trap: one sentence on why the fault hid. Its shape, never the search.>

Short version for the log: <the lesson in one plain line, after the why>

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
| [one-motivation-per-change](../../rules/one-motivation-per-change.md) | One motivation, one lesson. A second motivation is a second commit |
| [subject-address-claim](../../rules/subject-address-claim.md), [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | An address, a colon, one lowercase claim, no period. The path covers every file in `git show --stat` |
| [imperative-subject](../../rules/imperative-subject.md), [falsifiable-subject](../../rules/falsifiable-subject.md) | The claim names the act: "keep", not "kept". A reader checks it against the diff in thirty seconds |
| [effect-not-mechanism](../../rules/effect-not-mechanism.md) | The subject states the behavior, unless the mechanism is a landmine |
| [topic-sentence](../../rules/topic-sentence.md) | The lead sets up the lesson: who acts, what it does, and why |
| [state-the-delta](../../rules/state-the-delta.md) | The Before and After paragraphs, side by side, when [the motivation owes them](../../rules/state-the-delta.md#when-a-delta-is-owed). A refactor writes "No behavior change." |
| [record-what-evaporates](../../rules/record-what-evaporates.md) | The body holds the why. Nothing the diff holds |
| [problem-before-solution](../../rules/problem-before-solution.md) | After the lead, the Before paragraph gives the fault, then the After paragraph the invariant |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md) | The before, the after and the trap each have a paragraph, opened by its point |
| [say-what-it-does](../../rules/say-what-it-does.md) | The After paragraph states what holds, in the present tense |
| [conclusion-not-afternoon](../../rules/conclusion-not-afternoon.md) | The trap sentence names a shape. A derivation is allowed, the afternoon never |
| [earn-the-aphorism](../../rules/earn-the-aphorism.md), [no-false-inversion](../../rules/no-false-inversion.md) | The short version comes after the why it compresses. It is a plain claim, not a koan |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | One claim and its cause to a sentence, 25 words at most |
| [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | No file list, no changed line in prose |
| [address-posterity](../../rules/address-posterity.md) | No note to the reviewer. The why stands without the linked issue |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | `Fixes: #<n>`, then `Assisted-By:` lines, together in the last paragraph |
| [author-in-the-background](../../rules/author-in-the-background.md) | Blunt about the code, silent about its author |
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

A daily job runs at its set local time on the day the clocks move, as
it does on every other day.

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

The right one leads with the point and drops the search. It makes a stranger
believe the before, states the after, names why it hid, and ends on the lesson.

## The test

- The subject is an imperative claim, under a path that covers the diff.
- With the subject, the lead tells a reader what changed and why it matters.
- A stranger who reads the Before paragraph believes the fault. The After paragraph
  states an invariant she could test. No sentence narrates the search.
- The message names one motivation, and gives the delta that its rule owes.
- The trap sentence names a shape another bug can share.
- The short version sits last before the trailers, and claims nothing the body
  does not derive.
- Each paragraph is one the stranger needs. Past that is the Confident Essay, Sin 15.
