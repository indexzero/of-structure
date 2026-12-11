---
name: no-foil-first
description: >-
  Introduce a thing by what it is. Do not open on the incumbent and what the new
  thing is not. Covers the foil, the negation that follows it, the strawman at
  clause scale, and when a foil earns a place.
metadata:
  type: prose
  targets: [pr.body, docs]
  tags: prose, smells, introductions, identity
  book: smells
---

# No foil first

## Applies to

| Target | Applies | Note |
|---|---|---|
| pr.body | yes | A description that opens on the old design. [say-what-it-does](say-what-it-does.md) owns its history |
| docs | yes | The home of this rule: introductions, READMEs, the first paragraph of a section |
| comment | no | A comment opens on the line it governs |

## High-signal triggers

- The first sentence of a section has the incumbent as its subject.
- "Unlike X", "Most tools", "Traditionally", "Where X does Y".
- The new thing first appears inside a negation: "has no", "builds no", "does not".
- The positive claim arrives as the third sentence.
- At clause scale: `Zero X. Not few. Zero.`

## The rule

**Introduce a thing by what it is. Name the incumbent after, and only where the
reader would otherwise assume it.**

Wrong:

```md
A job queue is a broker that stores jobs and hands them to workers. flowlite
keeps no broker. It runs each job in the process that queued it. Zero network
hops. Not few. Zero.
```

Right:

```md
flowlite runs each job in the process that queued it, with no network hop.
```

The foil hands the incumbent the topic sentence. The reader carries the old
model and a negation before she meets the new thing. Negation is not identity,
as [first-sentence-identity](first-sentence-identity.md) says. State what the
thing is, and the reader derives the contrast faster than the writer can stage
it. At clause scale, the strawman "not few" is named only to be denied. The
number alone was the point.

No linter reaches this smell. Only a reader who knows what the thing is can tell
whether the foil was needed. A reviewer, human or a model as judge, runs the
test.

## The test

Find the first sentence whose subject is the new thing. If a foil or a negation
comes before it, or it states no positive identity, move the positive claim to
the top. Then delete the foil, and ask whether a reader would now assume the
incumbent. If not, the foil stays deleted.

## What it does not forbid

- A foil where the reader would otherwise assume the incumbent. It comes after
  the identity, never as the opening move.
- A boundary that routes the wrong reader away: "for a cluster of machines, use
  a broker". It is checkable today, and it follows the identity.

[no-false-inversion](no-false-inversion.md) is the same reflex at the size of a
sentence.
