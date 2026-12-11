---
name: say-what-it-does
description: >-
  State the behaviour in positive form with an active verb. Give no account of
  what used to be wrong. Covers the words that signal negative framing and the
  rewrite.
metadata:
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
- A sentence whose subject is the old behaviour.
- A paragraph that a reader must invert to learn what the code does.

## The rule

**Name the actor, give it an active verb, and state what it does.**

Wrong:

```md
A report dropped the request that it answered, so nothing recorded who asked.
```

Right:

```md
This PR adds `report.request`, the request that a report answers.
```

The first makes the reader build the new behaviour out of the old one. The
second hands it over. "Now" is the tell: a sentence that needs it is still
talking about the past.

## The test

Strike every clause about the old behaviour. If the reader loses a fact about
the new behaviour, write that fact as its own positive sentence. If the reader
loses nothing, the clause was history, and history has git.

## What it does not forbid

A limit. "It does not reach an offline verifier" states what the thing does
not do today, and a reader needs it.
