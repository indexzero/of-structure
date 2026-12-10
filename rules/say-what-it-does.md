---
name: say-what-it-does
description: >-
  State the behavior in positive form with an active verb. Do not make a reader
  build the new behavior out of an account of the old. Covers the words that
  signal negative framing, the rewrite, and the delta that it leaves alone.
metadata:
  type: prose
  applies-to: [pr, comment, docs]
  tags: prose, positive-form, pull-requests, comments
---

# Say what it does

## Applies to

| Context | Applies | Note |
|---|---|---|
| pr | yes | The home of this rule |
| comment | yes | A comment on what the code used to do is the Tombstone, Sin 4 |
| docs | yes | Describe the system as it is |
| commit | in part | Rule 6 keeps the problem in a commit body. Give it one sentence of fact, then the change |

## High-signal triggers

- "dropped", "lacked", "failed to", "did not", "was missing".
- "no longer", "used to", "previously", "now".
- A sentence whose subject is the old behavior.
- A paragraph that a reader must invert to learn what the code does.

## The rule

**Name the actor, give it an active verb, and state what it does.**

Wrong:

```md
A retry dropped the error that started it, so nothing recorded why it ran.
```

Right:

```md
`retry.cause` holds the error that starts a retry.
```

The first makes the reader build the new behavior out of the old one. The
second hands it over. "Now" is the tell: a sentence that needs it is still
talking about the past.

## The test

Strike every clause about the old behavior. If the reader loses a fact about
the new behavior, write that fact as its own positive sentence. If the reader
loses nothing, the clause was history, and history has git. If the reader can
no longer judge the change, the clause was a delta. Keep it, in the form of
[state-the-delta](state-the-delta.md).

## What it does not forbid

- A limit. "It does not retry a write" states what the thing does not do
  today, and a reader needs it.
- The delta: one before beside one after, when the reader relies on what
  changed, by [state-the-delta](state-the-delta.md).
