---
name: follow-upstream
description: >-
  A change that follows a dependency links the upstream change through its
  mark, and restates none of it. Its opening names the release and what this
  repository takes from it. Covers the mark, the opening, and the bare pin.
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
| pr.body | yes | The opening follows the mark |
| changelog.entry | in part | Owed when a user sees the change, by [changelog-for-the-operator](changelog-for-the-operator.md#which-changes-owe-an-entry) |

The title states what the diff does to this repository, by [name-the-operation](name-the-operation.md):
bump, support or update. The motivation never enters it.

## High-signal triggers

- The diff moves a version in a manifest, and follows an upstream change.
- The upstream before and after, or its changelog, restated in the body.
- A slot filled because the shape names it: "Who must act: nobody."

## The rule

**Link the upstream change by its mark. Name the release, and what this repository takes from it.**

Wrong:

```md
deps: update for acme-csv 4.1

Depends on acme/csv#88

Bump acme-csv. Before: it padded a short row. After: it throws
`FieldCountError`. Who must act: nobody. Changelog: none.
```

Right, a pin that is the whole change, and a change that takes from the release:

```md
deps: bump acme-csv to 4.1.0

Depends on acme/csv#88
```

```md
csv: support strict rows from acme-csv

Depends on acme/csv#88

Support `strict` and `FieldCountError` from `acme-csv@4.1.0`.
```

The upstream change is the one home of its before and after, by [one-fact-one-home](one-fact-one-home.md).

## The mark

`Depends on OWNER/REPO#NN`, first in the body, by [mark-the-motivation](mark-the-motivation.md). It carries the upstream PR.

## The shape

| Part | For a change that follows upstream |
|---|---|
| Opening sentence | The dependency as `package@version`, when a release holds the change, and by name what this repository takes from it |
| Delta | Owed only for a change in the behavior of this repository, by [state-the-delta](state-the-delta.md). Never the upstream before and after |
| Evidence | The upstream change, behind the mark. The tests, unedited, which the diff shows |
| Who must act | Nobody, when no caller sees a change |
| Changelog | Owed when a user sees it, such as a raised minimum runtime. Not owed for a bump that nobody sees |

Each slot is optional. Strike it, and restore it only if a reader of the diff is
left a question that nothing else answers. **Budget:** the mark alone, when the pin is the whole change.

## The test

Run the tests on the new version, with no test edited. If they pass, a bare pin
has the mark as its body. A test that changed marks a delta that a caller meets.

## What it does not forbid

- A fix of what the bump breaks, in the same change, by [one-motivation-per-change](one-motivation-per-change.md).
