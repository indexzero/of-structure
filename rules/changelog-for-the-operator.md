---
name: changelog-for-the-operator
description: >-
  A changelog tells a user who upgrades what changed in their world, and what
  they must do. Its unit is the change between two releases, never the PR.
  Covers the merge, the cut, the table of renames, and the action.
metadata:
  type: structure
  targets: [changelog.entry, docs]
  tags: changelog, releases, upgrades, operators
  book: the boundary dispute on the changelog
---

# The changelog is for the operator

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | no | The commit log is the maintainer's record. Most commits make no entry, and one entry can stand for forty |
| pr.body | no | A PR that changes the user's world edits the next release's entries in its diff, by [docs-in-the-same-change](docs-in-the-same-change.md). It merges into an entry or replaces one, and appends none of its own |
| changelog.entry | yes | The home of this rule. [no-notes-for-readers-who-do-not-exist](no-notes-for-readers-who-do-not-exist.md#when-the-reader-does-exist) sends here what a user is owed after release |
| docs | in part | Only a migration guide. It holds what an entry cannot, and the entry links to it |

## High-signal triggers

- One entry for each PR, in merge order, each with its number.
- An entry for a state that a later PR of the same release replaced.
- Several entries that each say that one struct's bytes change.
- Renames written as a paragraph of prose.
- An entry for a change that never reaches the user: a CI tag, a test, a refactor.
- An entry that says what changed, and not what the user must do.

## The rule

**One entry for each change a user meets on upgrading, with what she must do.**

Wrong, the entries for 0.4.0:

```md
- Add `--strict` to `widget check` (#41)
- Change the `Header` encoding (#42)
- Tag CI images by commit (#43)
- Change the `Index` encoding (#44)
- Rename `--strict` to `--require-tags` (#45)
- Change the `Footer` encoding (#46)
- Rename `open()` to `load()` to match `save()`, and `len` to... (#47)
```

Right, the same release:

```md
- 0.4 reads no file that 0.3 wrote. Run `widget upgrade <file>` on
  each file before you deploy.
- `widget check --require-tags` rejects a record that has no tags.

| Name in 0.3 | Name in 0.4 |
|---|---|
| `widget.open()` | `widget.load()` |
| `record.len` | `record.byteLength` |
```

The commit log serves the maintainer, a change to the tree at a time. The
changelog serves the operator: the user who meets the difference between two
releases, never the PRs. Before the first release, nobody upgrades.

## Which changes owe an entry

| Entry, against the last release | The motivations that owe it |
|---|---|
| Owed | [feature-need-then-usage](feature-need-then-usage.md), [fix-before-and-after](fix-before-and-after.md), [shift-describe-the-new-system](shift-describe-the-new-system.md), [break-old-beside-new](break-old-beside-new.md) |
| Owed when a user sees it | [follow-upstream](follow-upstream.md), [foundation-consequence-first](foundation-consequence-first.md), [harden-name-the-failure-class](harden-name-the-failure-class.md), [measure-with-numbers](measure-with-numbers.md), [remove-with-evidence](remove-with-evidence.md), [revert-what-and-why](revert-what-and-why.md) |
| Not owed | [refactor-no-behavior-change](refactor-no-behavior-change.md), [tooling-for-the-contributor](tooling-for-the-contributor.md) |

## The test

Diff the last release against this one, as the user who upgrades meets it.

1. Each difference in the API, a flag, a default, a format or the runtime has
   one entry. Three structs whose bytes change, with one fix, are one entry.
2. Each entry is a difference. A state that a later PR replaced is none, and
   neither is a CI tag.
3. An entry that breaks a use gives the action. Three renames or more are a
   table, old beside new.

## What it does not forbid

- A link from an entry to its PRs, as evidence: [address-posterity](address-posterity.md).
- A deprecation, in the form of [deprecation-notice](deprecation-notice.md).
