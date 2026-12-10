---
name: foundation-consequence-first
description: >-
  A small change with a wide consequence names the consequence in its title and
  its topic sentence. The diff shows the line, and the message shows its reach.
  Covers the size that misleads, the reach that the diff hides, and the test.
metadata:
  type: motivation
  applies-to: [pr, commit, changelog]
  tags: motivation, consequence, subjects, commits
  book: Rule 4, Rule 5
---

# Foundation: the consequence first

## Applies to

| Context | Applies | Note |
|---|---|---|
| commit | yes | The home of this rule: the subject and the topic sentence |
| pr | yes | The title names the consequence. A reviewer sizes the review by it |
| changelog | in part | Owed when a user sees the consequence |

## High-signal triggers

- The diff is a few lines in a module that many import. No caller changes.
- "small change", "one-line fix", "minor tweak": the size as the topic.
- A subject that recites the line: "swap X for Y in Z".
- The consequence in the last sentence, or nowhere.

## The rule

**Name the consequence in the title and the topic sentence, never the size.**

Wrong:

```md
time: swap the clock call in now()

Small change. now() reads the monotonic clock, not the system clock.
```

Right:

```md
time: keep the length of each timeout when the clock is set

Every timeout in widget keeps its length across a change of the
system clock, because each one measures time through `time.now()`.

Before: a clock set back by an hour stretched each pending timeout by
an hour. After: a timeout of five seconds lasts five seconds.

The pool, the queue and the cache each read `time.now()`, and none of
them changes in this diff.
```

A reviewer who reads "small change" reviews a small change. Measure the message
by the consequence, never the size, by [record-what-evaporates](record-what-evaporates.md).
The diff cannot show the reach, because the code it reaches did not change.

## The shape

| Part | For a foundation |
|---|---|
| Topic sentence | The consequence, in the terms of the code it reaches |
| Delta | Owed for the consequence, when a reader relies on it, by [state-the-delta](state-the-delta.md). Never for the line |
| Evidence | The reach: the callers that the consequence touches, which the diff does not show |
| Who must act | Whoever the consequence reaches, in the shape of the motivation they meet |
| Changelog | Owed when a user sees the consequence, by [changelog-for-the-operator](changelog-for-the-operator.md#which-changes-owe-an-entry) |

## The test

Cover the diff, and read the title. If a reader cannot name one caller that the
change affects, the title names the line, and not the consequence.

## What it does not forbid

- A landmine named in the subject, by Pike's confession in
  [effect-not-mechanism](effect-not-mechanism.md).
