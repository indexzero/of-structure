---
name: deprecation-notice
description: >-
  A deprecation notice says what stops working, when it stops, the replacement,
  and the way out. Covers the four parts, the migration guide, and when a
  notice is owed at all.
metadata:
  type: structure
  targets: [pr.body, changelog.entry, docs, comment]
  tags: deprecation, migration, documentation, releases
  book: the deprecation notice
---

# The deprecation notice

## Applies to

| Target | Applies | Note |
|---|---|---|
| pr.body | in part | When the PR deprecates a call. The notice, the migration guide and the changelog line change together in it. [docs-in-the-same-change](docs-in-the-same-change.md) |
| changelog.entry | yes | The release that deprecates says so, in the operator's terms. [changelog-for-the-operator](changelog-for-the-operator.md) |
| docs | yes | The home of this rule: the reference entry of the deprecated thing |
| comment | yes | The comment on the declaration carries the notice, as [prose-at-the-interface](prose-at-the-interface.md) asks |

## High-signal triggers

- "Deprecated" with no version and no date.
- "Use X instead", with no call shown.
- A replacement that misses one use of the old call, and a notice that is silent on it.
- A deprecation still in place long after the version it named.
- A breaking change whose migration guide is "to follow".

## The rule

**Say what stops working, when, the replacement as old call above new call, and
the way out where the mapping is not one to one.**

Wrong:

```md
Deprecated: use `slugify` instead.
```

Right:

```md
Deprecated: `toSlug()` stops working in widget 3.0, due June 2027.

    old:  toSlug(text, true)
    new:  slugify(text, { lower: true })

If you relied on `toSlug(text, false)` to keep accents, no call maps to it
one to one. See `transliterate()` and its limits.
```

| Part | Why |
|---|---|
| What stops working | The reader checks her own code against it |
| When | A reader plans around dates. "Deprecated" with no date is a mood |
| The replacement, old above new | Shown, not named. She can compare her call with it |
| The way out | The case that the replacement misses, and where to go instead |

The notice is written to a reader you are about to inconvenience. Finish the
sentence: announce, date, remove. A deprecation that lives five years documents
a decision nobody made. The migration guide is part of the break, in the same
change and the same review. If the migration table is too much work to write, it
has measured the pain you are about to ship, times the number of users.
Reconsider the break.

## The test

Hand the notice to a user of the old call. From it alone, she can say whether her
code breaks, by when, and what to write instead. If she needs an issue, a link or
a guess, a part is missing.

## What it does not forbid

- A notice of three parts. When every old call maps one to one, there is no way
  out to give.
- No notice before the first release. Nobody depends on the old call yet.
  Rename it or delete it, as [no-notes-for-readers-who-do-not-exist](no-notes-for-readers-who-do-not-exist.md) asks.
