---
name: sign-the-cliffs
description: >-
  Comment only the fact a maintainer would never guess, at the line it governs.
  The code tells the rest. Covers the Tombstone, the TODO, the implementation
  narrative, and the trap worth one sentence.
metadata:
  type: content
  targets: [comment]
  tags: comments, invariants, history, locality
  book: Rule 18, Sin 4
---

# Sign the cliffs

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | no | The history this rule strikes from a comment goes here, as [record-what-evaporates](record-what-evaporates.md) asks |
| docs | no | Internals stay out of documents. [no-document-for-what-the-code-records](no-document-for-what-the-code-records.md) |
| comment | yes | The home of this rule |

## High-signal triggers

- "previously", "used to", "the old", "before #", "no longer". That is the Tombstone, Sin 4.
- "TODO", "FIXME", "later", "eventually".
- A block comment that narrates steps: "first", "then", "finally".
- An invariant held only by convention, with no comment at its line.
- A sign some lines from its code, or in a README far from the cliff. That is the
  Orphaned Why, Sin 14, which [one-fact-one-home](one-fact-one-home.md) owns.

## The rule

**Sign the one fact a maintainer would never guess, at the line it governs, and
nowhere else.**

Wrong:

```js
// The cache used to be a Map. First we hash the key, then we mask it,
// then we walk the chain. TODO: shrink the table on delete.
const i = hash(key) & (table.length - 1)
```

Right:

```js
const i = hash(key) & (table.length - 1) // table.length stays a power of two
```

The reader who needs the internals has the source, which is always current.
Prose that narrates the implementation freezes what most needs to stay free to
change. The exception is the boundary of surprise: the array that must stay
sorted, the field that aliases another. Locality is a claim. A comment three
lines above its code is already lying about something.

Three things never earn the debt:

- History. Git keeps the past. In a comment it is the Tombstone, a lie in the present tense.
- An aspiration. A TODO is a tracked item that escaped tracking. File it where undone work is counted.
- The narrative of the implementation.

## The test

Run the converse first: could a maintainer violate this claim without noticing?
A cliff sign passes, and its violation costs something in a unit that exists.
Then run the deletion test on the rest: strike it and reread the code. If nothing
is missing, it goes. [comment-what-code-cannot-say](comment-what-code-cannot-say.md)
holds both tests and four keeps: the cliff sign, the interface contract, the
non-vacuity note in a test and the named degradation. This rule defines the
cliff sign.

## What it does not forbid

- One sentence on the shape of a trap. The book's drafts split on history. One
  strikes all of it. The other keeps a sentence that names a trap's shape, not a
  sequence of events. It teaches the next reader to see that class of bug.
- The comment on a real compatibility shim. It is a cliff sign, as
  [no-notes-for-readers-who-do-not-exist](no-notes-for-readers-who-do-not-exist.md)
  says.
