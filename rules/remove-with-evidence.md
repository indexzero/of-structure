---
name: remove-with-evidence
description: >-
  A deletion or a deprecation says what goes, the evidence that nothing needs
  it, and what replaces it. Covers the evidence that counts, the deprecation
  that comes first, and the internal code that owes less.
metadata:
  type: motivation
  targets: [commit.body, pr.body, changelog.entry]
  tags: motivation, removal, deprecation, evidence
  book: the deprecation notice, Rule 8
---

# Remove with evidence

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | The home of this rule |
| pr.body | yes | The evidence follows the list |
| changelog.entry | in part | Owed when a user sees it: a public name, a flag, a format. Not owed for internal code |

The title states what the diff does to this repository, by
[name-the-operation](name-the-operation.md). The motivation never enters it.

## High-signal triggers

- The diff is mostly deletions: an export, a flag, a module, a dependency.
- "remove dead code", "remove unused X", with no evidence.
- "Nobody uses this": a guess offered as evidence.
- A removal that names no replacement, and does not say that there is none.

## The rule

**Say what goes, the evidence that nothing needs it, and what replaces it.**

Wrong:

```md
cli: remove dead flag

Removes --legacy-format since nobody uses it anymore.
```

Right:

```md
cli: remove --legacy-format, deprecated in 2.3

Remove `--legacy-format` from `widget export`.

- `--legacy-format`. Replaced by `--format v1`, the same 1.x layout.
- The warning that 2.3 prints for it. No replacement.

Nothing outside this repository passes the flag. A search of public
code finds no use, a year after 2.3 began to warn.
```

A removal is a claim about code that its author cannot see. Evidence turns it
into a fact that a reviewer can weigh. Without it, the first user who needed the
code learns of the removal from a failure.

## The mark

The list of what goes, and `Replaced by` when something replaces it, by
[mark-the-motivation](mark-the-motivation.md). The list is the delta.

## The shape

| Part | For a removal |
|---|---|
| Opening sentence | The removal: what goes, by name |
| Delta | Owed, by [state-the-delta](state-the-delta.md): what goes beside what replaces it, or a plain "no replacement" |
| Evidence | That nothing needs it: a search of callers, the release that warned, the time since |
| Who must act | Each user of what goes, and what she writes instead. Nobody, for internal code |
| Changelog | Owed when a user sees it, by [changelog-for-the-operator](changelog-for-the-operator.md#which-changes-owe-an-entry) |

Each slot is optional. Strike it, and restore it only if a reader of the diff is
left a question that nothing else answers. **Budget:** the opening, what a user loses, and one line of evidence.

## The test

Ask who used what goes. If the message cannot answer with evidence, the removal
ships as a deprecation first, in the form of [deprecation-notice](deprecation-notice.md).

## What it does not forbid

- No deprecation before the first release. Delete the name, by
  [no-notes-for-readers-who-do-not-exist](no-notes-for-readers-who-do-not-exist.md).
