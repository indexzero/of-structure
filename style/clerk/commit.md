---
name: clerk-commit
description: >-
  The commit message as an entry in the record. The subject filters the body,
  the body filters the diff, and a line that adds nothing is struck. Covers the
  address, the marks, the change, the record lines and the writer's passes.
metadata:
  style: clerk
  artifact: commit
  rules: [one-motivation-per-change, mark-the-motivation, subject-address-claim, title-path-covers-the-diff, imperative-subject,
    falsifiable-subject, name-the-operation, effect-not-mechanism, body-opens-with-the-change, state-the-delta, record-what-evaporates,
    problem-before-solution, paragraph-is-the-unit, topic-sentence, conclusion-not-afternoon, earn-the-aphorism,
    nothing-the-diff-holds, usage-not-implementation, one-claim-one-sentence, no-hedge, address-posterity,
    trailers-exactly-spelled, author-in-the-background]
---

# Clerk: the commit message

## The reader

A maintainer doing triage reads the subject among five hundred others, one line
each. A few open the body, with the diff beside it. Each wants only what the
layer below cannot tell her.

## The form

~~~md
<address>: <the operation of the diff, or else an imperative claim>

<Marks, only those the motivation owes: Depends on OWNER/REPO#NN, This reverts commit <sha>.>

<The change, never in the words of the subject: an order, a verb that completes it, or the system with "now".>

- <optional: each further change, in the imperative, only when the change does several>

Before: <optional: the cause, in the fewest words that make a stranger believe it>
After: <optional: the invariant, what holds after the change>
Rejected: <optional: the alternative a reader would ask about, and why>
Cost: <optional: the price accepted knowingly>
If wrong: <optional: where to look first>

    <optional: an indented call and its output, only when no line above states it>

Fixes: #<n>
Assisted-By: <model> <address>
~~~

- **The address.** The path that every changed file sits under. When no path
  covers the diff, split the commit before you drop the address.
- **The body owed.** Only when a competent reader of the diff would still have a
  question. An empty body under a typo fix is the standard, applied.
- **The record lines.** Each part after the change is optional, in this order. It
  stays only if, struck, it leaves a question that nothing else answers. A change
  of structure alone gives its mark instead: "No behavior change."
- **The writer's passes.** Write the message before your last read of the diff.
  Read the diff against it as a stranger would. Read the message aloud, or wait
  a day. Then run the deletion pass on each sentence, then on each paragraph.
- **A squash.** The PR becomes the commit. Write this form in the PR, by
  [pr.md](pr.md), and give branch commits a subject alone.
- **Release.** The subject is the bare version, with no body and no trailer.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md), [mark-the-motivation](../../rules/mark-the-motivation.md) | One motivation, shown as its mark. A subject that joins two causes with "and" covers two, and the commit splits. Two acts of one cause join by a comma |
| [subject-address-claim](../../rules/subject-address-claim.md), [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | An address, a colon, one lowercase claim, no period. Every subject has the same shape. The address covers every file in `git show --stat` |
| [imperative-subject](../../rules/imperative-subject.md), [falsifiable-subject](../../rules/falsifiable-subject.md) | The claim names the act: "keep", not "kept". A subject that omits part of the diff lies by omission |
| [name-the-operation](../../rules/name-the-operation.md), [effect-not-mechanism](../../rules/effect-not-mechanism.md) | The verb is the operation of the diff: rename, move, bump, support, update, revert. When none fits, the subject states the behavior |
| [body-opens-with-the-change](../../rules/body-opens-with-the-change.md) | After the marks, the first line states the change as an act on the code: an order, a verb that completes the subject, or the system with "now". It never repeats the subject |
| [state-the-delta](../../rules/state-the-delta.md) | `Before:` and `After:` open the record lines, when [the motivation owes them](../../rules/state-the-delta.md#when-a-delta-is-owed) |
| [record-what-evaporates](../../rules/record-what-evaporates.md) | The why, the way rejected, the cost. Not the file list |
| [problem-before-solution](../../rules/problem-before-solution.md) | After the change, `Before:` gives the fault and `After:` the invariant. The other record lines follow |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md), [topic-sentence](../../rules/topic-sentence.md) | The change has a paragraph. The delta and the other record lines are one block |
| [conclusion-not-afternoon](../../rules/conclusion-not-afternoon.md) | The finding only. What the trap teaches goes on the "If wrong" line |
| [earn-the-aphorism](../../rules/earn-the-aphorism.md) | No short version. The body is the explanation, and nothing compresses it |
| [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md), [usage-not-implementation](../../rules/usage-not-implementation.md) | No line the diff could rebuild. A call and its output stay only when no line states them |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md), [no-hedge](../../rules/no-hedge.md) | One claim to a sentence, 25 words at most. What was not run is stated as not run |
| [address-posterity](../../rules/address-posterity.md), [author-in-the-background](../../rules/author-in-the-background.md) | No thanks, no note to the reviewer. The why stands without the issue. The record names the code, not the person |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | `Fixes: #<n>`, then `Assisted-By:` lines, together in the last paragraph |

## Where it departs

- **The record lines.** The book's Rule 6 gives the problem, the fix and the
  ways rejected a paragraph each, in prose. The Clerk's Rule 6 also lists "costs
  accepted knowingly". This style gives each a labelled line, `Before:` and
  `After:` first, in a fixed order, as minutes do.
- **The trap.** The book's Rule 7 spends one sentence on the shape of a trap,
  and `terse` permits it. The Clerk's Rule 6 admits it only as a grace note, and its
  Rule 7 calls the journey "scaffolding". This style records where to look
  instead, on the "If wrong" line.
- **The short version.** The book's Rule 22 ends a log message on a short
  version. This style strikes it, because it repeats the body. The Clerk's
  Chapter I: "Each layer must add information, or be deleted."
- **The writer's passes.** The book adopts the reviewer's four checks, not the
  writer's passes. This style keeps them, from the Clerk's Note for the Record:
  "the message is a spec, the diff is the implementation."
- **The address.** [subject-address-claim](../../rules/subject-address-claim.md)
  allows a subject with no address. This style splits the commit instead. The
  Clerk's Rule 1: "triage needs uniformity more than it needs elegance."

## Worked example

Wrong:

```md
lib/schedule.js: keep daily jobs at their set local time

Keep daily jobs at their set local time. Changed nextRun() to call
addCalendarDays() and updated test/schedule.js. Thanks for the careful
review! It hid because the tests run in UTC.

Short version: add days on the calendar, not in hours.

Fixes #142
```

Right:

~~~md
lib/schedule.js: keep daily jobs at their set local time

Add a calendar day to the last run in `nextRun()`, in place of 24 hours.

Before: twice a year, a daily job ran an hour off its set time until the
process restarted. The day of a clock change is 23 or 25 hours long.
After: the next run is the set local time on the next calendar day.
Rejected: running every job in UTC. A user sets a job in local time.
Cost: a job set inside the skipped hour runs late once a year.
If wrong: run the tests in a zone with a clock change. The suite runs in UTC.

Fixes: #142
Assisted-By: <model> <address>
~~~

The pass struck the line that repeats the subject, the file list, the thanks and
the short version. The change names the act on the code once. The delta became
two record lines, and the trap an instruction.

## The test

- The subject has an address that covers the diff, and a claim the diff confirms. Its verb names the operation, where one fits.
- After the marks, the first line states the change: an order, a verb that completes the subject, or the system with "now". Past it, no line repeats the subject, or says what the diff says.
- The message names one motivation, shows its mark, and gives the delta that its rule owes.
- Is the subject true? Does the body say why? Does any line contradict the
  diff? Does the diff hold a change the message hides?
- Each record line is there because it is owed.
- Each sentence, then each paragraph, survives the deletion pass: the message
  would be poorer without it.
- The trailers sit at the bottom, spelled exactly.
