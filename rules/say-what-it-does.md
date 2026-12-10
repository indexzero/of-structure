---
name: say-what-it-does
description: >-
  State the behavior in positive form with an active verb. Do not make a reader
  build the new behavior out of an account of the old. Covers the words that
  signal negative framing, the rewrite, and the delta that it leaves alone.
metadata:
  type: prose
  targets: [commit.body, pr.body, docs, comment]
  tags: prose, positive-form, pull-requests, comments
---

# Say what it does

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | in part | Each sentence that describes the system, such as the after of a delta. [problem-before-solution](problem-before-solution.md) keeps the problem as one sentence of fact. The sentence that states the change follows [body-opens-with-the-change](body-opens-with-the-change.md), and may hold "now" |
| pr.body | in part | Each sentence that describes the system, such as the after of a delta. The sentence that states the change follows [body-opens-with-the-change](body-opens-with-the-change.md), and may hold "now" |
| docs | yes | The home of this rule. Describe the system as it is |
| comment | yes | A comment on what the code used to do is the Tombstone, Sin 4 |

## High-signal triggers

- "dropped", "lacked", "failed to", "did not", "was missing".
- "no longer", "used to", "previously".
- "now", in docs, in a comment, and in each sentence of a body but the one
  that states the change.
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
- "now" in the sentence that states the change of a commit or a PR body. There
  it marks the change, by [body-opens-with-the-change](body-opens-with-the-change.md).
