---
name: harden-name-the-failure-class
description: >-
  A hardening enforces an invariant before any failure is seen. It names the
  class of failure it closes and the invariant, claims no fix, and invents no
  incident. Covers the class, the invariant, and the test that feeds the class.
metadata:
  type: motivation
  targets: [commit.body, pr.body, changelog.entry]
  tags: motivation, invariants, validation, security
  book: Rule 17, Sin 12
---

# Harden: name the failure class

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | The home of this rule |
| pr.body | yes | The class and the invariant follow the list |
| changelog.entry | in part | Owed when a user sees it, such as an input that a new check refuses |

The title states what the diff does to this repository, by
[name-the-operation](name-the-operation.md). The motivation never enters it.

## High-signal triggers

- The diff adds a check and a test of bad input. Nobody reported a failure.
- "fix crash", "fix vulnerability", when nothing crashed.
- "This could have taken down production": an invented incident.
- `more robust`, `should help`: no claim, and the hedge of [no-hedge](no-hedge.md).

## The rule

**Name the class of failure it closes, and the invariant. Invent no incident.**

Wrong:

```md
decode: fix potential crash

Fixes a crash that could take down production. Much more robust.
```

Right:

```md
decode: refuse a length prefix that runs past its frame

Check each length prefix against the bytes left in its frame.

Every length that the decoder reads fits inside the frame that holds
it, whatever the sender writes.

Before: a length prefix could name more bytes than its frame carries,
and the decoder allocated them. After: `decode()` throws `RangeError`.
```

A fault that a user met makes a [fix](fix-before-and-after.md). A hardening
names none, and an incident that never happened is a claim nobody can check.
Its invariant is a precondition, which prevents a class of bug, as
[prose-at-the-interface](prose-at-the-interface.md) says.

## The mark

None of its own, by [mark-the-motivation](mark-the-motivation.md). The opening
sentence and the delta carry it.

## The shape

| Part | For a hardening |
|---|---|
| Opening sentence | The check. The invariant follows, as what holds whatever the input |
| Delta | Owed, by [state-the-delta](state-the-delta.md). Before: what the code allowed, never an event. After: the refusal |
| Evidence | A test that feeds an input of the class, and sees the refusal |
| Who must act | Nobody whose input is valid. A caller whose input breaks the invariant meets the refusal |
| Changelog | Owed when a user sees it, by [changelog-for-the-operator](changelog-for-the-operator.md#which-changes-owe-an-entry) |

Each slot is optional. Strike it, and restore it only if a reader of the diff is
left a question that nothing else answers. **Budget:** the check, the invariant, and the refusal.

## The test

Search the message for a past event: a crash, an outage, a report. If none
happened, strike it. From the invariant alone, a tester writes a test.

## What it does not forbid

- Silence on a class still open, in security-sensitive code, by [keep-the-bugs-section](keep-the-bugs-section.md).
