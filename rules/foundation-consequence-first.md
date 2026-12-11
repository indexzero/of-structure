---
name: foundation-consequence-first
description: >-
  A small change with a wide consequence names the consequence in the opening
  sentence of its body. The diff shows the line, and the message its reach.
  Covers the size that misleads, the reach that the diff hides, and the test.
metadata:
  type: motivation
  targets: [commit.body, pr.body, changelog.entry]
  tags: motivation, consequence, openings, commits
  book: Rule 4, Rule 5
---

# Foundation: the consequence first

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | The home of this rule: the opening sentence |
| pr.body | yes | A reviewer sizes the review by its opening sentence |
| changelog.entry | in part | Owed when a user sees the consequence |

The title states what the diff does to this repository, by
[name-the-operation](name-the-operation.md). The motivation never enters it.

## High-signal triggers

- The diff is a few lines in a module that many import. No caller changes.
- "small change", "one-line fix", "minor tweak": the size as the topic.
- An opening sentence that recites the line: "Swap X for Y in Z."
- The consequence in the last sentence, or nowhere.

## The rule

**Name the consequence in the opening sentence, never the size.**

Wrong:

```md
time: swap the clock call in now()

Small change. now() reads the monotonic clock, not the system clock.
```

Right:

```md
time: keep the length of each timeout when the clock is set

Keep the length of every timeout across a change of the system clock,
by reading the monotonic clock in `time.now()`.

Before: a clock set back by an hour stretched each pending timeout by
an hour. After: a timeout of five seconds lasts five seconds.

The pool, the queue and the cache each read `time.now()`, and none of
them changes in this diff.
```

A reviewer who reads "small change" reviews a small change. Measure the message
by the consequence, never the size, by [record-what-evaporates](record-what-evaporates.md).
The diff cannot show the reach, because the code it reaches did not change.

## The mark

None of its own, by [mark-the-motivation](mark-the-motivation.md). The opening
sentence and the delta carry it.

## The shape

| Part | For a foundation |
|---|---|
| Opening sentence | The consequence, in the terms of the code it reaches |
| Delta | Owed for the consequence, when a reader relies on it, by [state-the-delta](state-the-delta.md). Never for the line |
| Evidence | The reach: the callers that the consequence touches, which the diff does not show |
| Who must act | Whoever the consequence reaches, in the shape of the motivation they meet |
| Changelog | Owed when a user sees the consequence, by [changelog-for-the-operator](changelog-for-the-operator.md#which-changes-owe-an-entry) |

Each slot is optional. Strike it, and restore it only if a reader of the diff is
left a question that nothing else answers. **Budget:** the consequence in the opening, and the reach in a line.

## The test

Cover the diff, and read the opening sentence. If a reader cannot name one
caller that the change affects, it names the line, not the consequence.

## What it does not forbid

- A landmine named in the subject, by Pike's confession in [effect-not-mechanism](effect-not-mechanism.md).
