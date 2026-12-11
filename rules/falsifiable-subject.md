---
name: falsifiable-subject
description: >-
  A subject makes a claim that its diff could prove false. "cleanup", "various
  fixes" and "improvements" claim nothing, and they are forbidden. Covers the
  words to search for, the check against the diff, and the mixed diff.
metadata:
  type: content
  targets: [commit.subject, pr.title, changelog.entry]
  tags: commits, subjects, titles, review
  book: Rule 3, Sin 3
---

# Falsifiable subject

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.subject | yes | The home of this rule |
| pr.title | yes | In `terse` it is the claim alone |
| changelog.entry | in part | The claim of an entry, which a user checks against the release, not a diff: [changelog-for-the-operator](changelog-for-the-operator.md) |
| docs | no | [no-hedge](no-hedge.md) asks the same of prose |
| comment | no | |

## High-signal triggers

- "cleanup", "refactor", "misc", "various fixes", "improvements", "tweaks".
- "fix bug", "fix tests", "address review comments", "WIP".
- "better", "cleaner", "more robust": a comparison with no measure.
- A file name and no act: "update config.yml".
- "and" between two causes. Two acts of one cause share a subject, joined by a comma.
- A title verb that narrates the motivation: "follow", "adapt to", "match". Its
  mark goes in the body, by [mark-the-motivation](mark-the-motivation.md).

## The rule

**A subject makes one claim that a reader can check against the diff, and that
the diff could show false.**

Wrong:

```md
cache: cleanup and various fixes
```

Right:

```md
cache: evict the oldest entry when the cache is full
```

Take the second to the diff, and the check takes thirty seconds. The eviction is
there, and it picks the oldest entry. Take the first to the diff, and nothing in
it can be checked. The reader must then check everything. The subject is the
only part of most changes that anyone audits. A subject that no diff can
contradict is decoration, and decoration invites forgery.

Falsifiable is not detailed. The claim sits where a reader of
`git log --oneline` scans, and the diff confirms it.

## The test

Take the subject to the diff, and answer three questions in turn.

1. Which hunk makes the claim true? If none does, the subject is wrong.
2. What would a diff hold if the claim were false? If nothing could, the
   subject is decoration.
3. Does a hunk surprise a reader of the subject? If one does, split the commit,
   as [title-path-covers-the-diff](title-path-covers-the-diff.md) also advises.

## What it does not forbid

- A change with no effect, stated as a claim. A move of code has the body "No
  behavior change.", and any reader can check that against the diff.
- A small claim for a small change: `spell: fix a typo in an error message`.
- An operation as the claim: `parser: rename record internals`, by
  [name-the-operation](name-the-operation.md).
- "latest", as in `bump acme-csv to latest`. Prefer a version or a ref, such as
  `bump acme-csv to 4.1.0`. A reader must date "latest" to read it. This is a
  preference, not a fault.
