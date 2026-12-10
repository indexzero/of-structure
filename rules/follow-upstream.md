---
name: follow-upstream
description: >-
  A change that follows a dependency says what changed upstream. It says what
  this repository does in response, and what a caller sees, which is often
  nothing. Covers the bump, the delta a caller meets, and the test of none.
metadata:
  type: motivation
  targets: [commit.body, pr.body, changelog.entry]
  tags: motivation, dependencies, upgrades, commits
  book: Rule 4, Rule 5
---

# Follow upstream

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | The home of this rule |
| pr.body | yes | The three parts follow the opening sentence |
| changelog.entry | in part | Owed when a user sees the change, by [changelog-for-the-operator](changelog-for-the-operator.md#which-changes-owe-an-entry) |

The title states what the diff does to this repository, by
[name-the-operation](name-the-operation.md). The motivation never enters it.

## High-signal triggers

- The diff moves a version in a manifest, and follows an upstream change.
- "Bump X from 3.2.1 to 4.0.0" as the whole body.
- The upstream changelog, pasted in entry by entry.
- A delta for callers that no caller meets.

## The rule

**Say what changed upstream, what this repository does, and what a caller sees.**

Wrong:

```md
deps: update for acme-csv 4

Changes in 4.0.0: drops old runtimes, no longer trims fields, adds a
strict option, fixes quoted newlines. Updated our code to match.
```

Right:

```md
deps: bump acme-csv from 3.2.1 to 4.0.0

Depends on acme/csv#88

Bump acme-csv to 4.0.0, and trim each field in `readRows()`.

acme-csv 4 is the one major line that still takes fixes. It leaves the
whitespace around each field in place.

A caller of widget sees no change. The import tests pass unedited.
```

The reader came for this repository: what it does in response, and what reaches
her. One line holds the upstream cause, and the mark links it. The title names
the bump, by [name-the-operation](name-the-operation.md).

## The mark

`Depends on OWNER/REPO#NN`, the first line of the body, by
[mark-the-motivation](mark-the-motivation.md). It links the upstream change.

## The shape

| Part | For a change that follows upstream |
|---|---|
| Opening sentence | The bump, in the imperative, and what this repository changes with it |
| Delta | Owed only when a caller sees one, by [state-the-delta](state-the-delta.md). It takes the shape of what she meets: a [fix](fix-before-and-after.md), a [shift](shift-describe-the-new-system.md) or a [break](break-old-beside-new.md) |
| Evidence | The tests, passing unedited. The upstream change behind the mark, by [address-posterity](address-posterity.md) |
| Who must act | Nobody, when no caller sees a change |
| Changelog | Owed when a user sees it, such as a raised minimum runtime. Not owed for a bump that nobody sees |

## The test

Run the tests against the new version, with no test edited. If they pass, the
message claims that a caller sees no change. Each test that had to change marks
a delta that a caller meets, and the message states it.

## What it does not forbid

- A fix of what the bump breaks, in the same change. The bump is the
  motivation, by [one-motivation-per-change](one-motivation-per-change.md).
