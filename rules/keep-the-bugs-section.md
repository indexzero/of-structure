---
name: keep-the-bugs-section
description: >-
  A reference lists its known deficiencies plainly, dated where it can, and only
  those its author would bet on. Covers the flattering limitation, where the
  plan to fix a fault goes, and silence in security documentation.
metadata:
  type: structure
  targets: [pr.body, docs, comment]
  tags: documentation, reference, limitations, honesty
  book: Rule 14, Bernstein's confession
---

# Keep the BUGS section

## Applies to

| Target | Applies | Note |
|---|---|---|
| pr.body | in part | Only a sentence on a limit of the change, as [say-what-it-does](say-what-it-does.md) allows |
| docs | yes | The home of this rule: a reference page, a manual page, a README |
| comment | in part | Only a failure mode chosen at one line, a named degradation. [comment-what-code-cannot-say](comment-what-code-cannot-say.md) keeps it |

## High-signal triggers

- No section on what goes wrong, or an empty one.
- A "Limitations" heading with one entry, chosen because it flatters.
- A known fault that lives only in the tracker, or in a TODO.
- A fault written as a plan: "will support", "coming soon", "in a future release".
- "probably", "we suspect", "may be weak" in a page about security.

## The rule

**List the known deficiencies plainly, dated where you can, and only those you
would bet on.**

Wrong:

```md
## Limitations

widget is tuned for the common case. Some rare formats may be handled
differently in a future release.
```

Right:

```md
## Bugs

- Week dates, such as `2024-W05`, throw `RangeError`. Known since 1.0.
- A leap second, `23:59:60`, parses as the first second of the next minute.
```

A document that admits one true fault is believed about everything else. A
document that hides each fault is believed about nothing, once a reader meets
the first. The confession is the credential.

A deficiency is a fact about today. Write what goes wrong, and leave out the
plan to fix it. The plan goes where undone work is counted, as
[sign-the-cliffs](sign-the-cliffs.md) says of a TODO.

## The test

List each fault that a user has hit and that still holds. For each, find its
line in the section. A fault you would bet on with no line is a gap. A line you
would not bet on is a suspicion, and it goes.

## What it does not forbid

- Silence on a suspicion in security-sensitive documentation. Bernstein's
  narrowing: a published "this area is probably weak" is a treasure map.
  Confess the deficiencies you would bet on, or say nothing. The credential is
  the confession's accuracy, not its existence.
- One joke. This is the one section licensed for it, when it is self-contained
  and load-bearing on nothing, as [earn-the-aphorism](earn-the-aphorism.md)
  records.
