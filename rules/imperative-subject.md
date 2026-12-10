---
name: imperative-subject
description: >-
  The claim of a subject is in the imperative: fix, add, accept. It names the
  act that the commit performs on the tree, not a report of that act. Covers
  the forms to search for, and the test of the missing words.
metadata:
  type: prose
  targets: [commit.subject, pr.title]
  tags: commits, subjects, titles, grammar
  book: Rule 2
---

# Imperative subject

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.subject | yes | The home of this rule |
| commit.body | no | Its first sentence states the change in one of three forms, by [body-opens-with-the-change](body-opens-with-the-change.md) |
| pr.title | yes | |
| pr.body | no | As for a commit body |
| changelog.entry | no | An entry states the user's world after the upgrade: [changelog-for-the-operator](changelog-for-the-operator.md) |
| docs | no | |
| comment | no | |

## High-signal triggers

- The claim opens with a past tense: "fixed", "added", "updated", "removed".
- The claim opens with a third person: "fixes", "adds", "makes".
- The claim opens with a gerund or a noun: "fixing", "fix for", "changes to".
- The claim reports a state: "race fixed", "tests green".

## The rule

**Name the act in the imperative, as an order to the tree.**

Wrong:

```md
queue: fixed two workers taking one job after a restart
```

Right:

```md
queue: fix two workers taking one job after a restart
```

A commit is an instruction: apply this, and the job has one worker. The
imperative names the act the way a function name does: `fixLease()`, never
`leaseWasFixed()`. "Fixed" also states a fact about the past that the commit
cannot promise. The bug may outlive it. The imperative names only the intent,
and the intent is the one thing its author knows.

## The test

Read the claim after the words
["If applied, this commit will"](https://chris.beams.io/git-commit#imperative).
If the sentence reads as plain English, the claim is imperative. If a word must
change for it to read, change that word in the subject.

## What it does not forbid

- A body in the tense that its facts need. A problem is in the past, such as
  "A job stayed leased to a worker that had exited". The subject is
  imperative. The first sentence of the body takes a form of
  [body-opens-with-the-change](body-opens-with-the-change.md).
- A negative imperative. `signal: do not allocate in the handler` is an order.
  [effect-not-mechanism](effect-not-mechanism.md) keeps it for a landmine.
- A release commit that a style writes as the bare version, such as `1.4.0`.
