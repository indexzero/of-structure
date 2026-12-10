---
name: update-stale-code-refs
description: >-
  A note about other code records that code at one named commit. When you read
  the code at a newer commit, move the note forward and update its footer, and
  never leave a reference you know is stale. Covers where to name the commit,
  how to move it, and what to cite.
metadata:
  type: placement
  applies-to: [docs, comment]
  tags: research, code-references, staleness, documentation
---

# Update stale code references

## Applies to

| Context | Applies | Note |
|---|---|---|
| docs | yes | Research notes, and any document that cites code of another repository |
| comment | yes | A comment that cites a line or a symbol elsewhere |
| pr | no | A description cites the head it was written for |
| commit | no | |

## High-signal triggers

- A document cites a file and a line of another repository.
- Two documents cite the same code at two commits.
- A design document explains how other code works, at length.
- The docs of a package explain a rule of a package that it depends on.
- You just read the code, and it differs from the note.

## The rule

**One note, one commit, named once. When you learn that a reference is stale,
update it or delete it in the same change.**

A note about other code is true of that code at one commit. Name it once, in a
footer at the end of the note:

```md
This content was last checked against widget `3f2a9c1`.
```

Every fact in the note is then a claim about that commit, and a reader knows how
old it is. Do not repeat the commit in each section or beside each fact.

## Where the explanation lives

How other code works is explained once, in the note about that code. A design
document states the one fact it needs, and links the phrase to the note. It does
not explain the other code again. Two explanations are read at two commits, and
they drift apart.

The same holds across packages. A rule of a library is explained in the docs of
that library. The docs of a package that depends on it state that package's own
duty, such as which check it runs and in what order, and link the phrase to the
rule. When one change lands in a library and in each of its dependents, the
rule is written once, in the library, and each dependent links to it.

## Moving a note forward

1. Read the code at the new commit. Do not update a fact from memory, or from
   another document.
2. Check every fact of the note against it, not only the one you came for.
3. Change the footer, and the facts, in one change.
4. Fix or remove each line number. Prefer a symbol: a function's name outlives
   its line.

Aim for one commit. A note that is half at one commit and half at another is
worse than an old one, because the reader cannot tell which half to trust. This
is a habit, not a dogma: when one fact is true only at another commit, say so in
that sentence.

## When you cannot re-read

Leave the note at its commit, and do not copy a newer fact into it. State the
newer fact where you need it, with the commit you read it at.

## The test

Pick any code reference in the document. You can say which commit it was read
at, from the document alone.
