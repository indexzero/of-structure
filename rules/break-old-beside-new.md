---
name: break-old-beside-new
description: >-
  A change to a contract puts the old form beside the new. It tells each user
  of the old form what to write instead. Before the first release, nobody must
  act. Covers the two forms, the action, and the first release.
metadata:
  type: motivation
  targets: [commit.body, pr.body, changelog.entry]
  tags: motivation, breaking-changes, migration, releases
  book: the deprecation notice, and the boundary dispute on the changelog
---

# Break: the old beside the new

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | The form of the PR body, by [squash-joins-the-targets](squash-joins-the-targets.md) |
| pr.body | yes | The home of this rule. The migration guide changes with it, by [deprecation-notice](deprecation-notice.md) |
| changelog.entry | yes | Owed after the first release, with the action. Three renames or more are a table |

The title states what the diff does to this repository, by
[name-the-operation](name-the-operation.md). The motivation never enters it.

## High-signal triggers

- The diff changes a public name, a signature, a format or an output.
- "BREAKING", with no old form and no new one.
- Renames written as a paragraph, or "update your code" with no how.
- A migration note before the first release.

## The rule

**Put the old contract beside the new, and tell its users what to write.**

Wrong:

```md
cli: BREAKING: change json output

The JSON output is now streaming friendly. Update scripts accordingly.
```

Right:

```md
cli: print one JSON object per line from `widget ls --json`

Print each entry of `widget ls --json` as one JSON object on a line.

Before:  [{"name":"a"},{"name":"b"}]
After:   {"name":"a"}
         {"name":"b"}

A script reads each entry as the walk reaches it. A script that parses
one array reads each line instead, or passes `--array` until 3.0.
```

A user holds the old form in her own code. Shown beside the new, she matches it
by eye, and the action is plain. Named in prose, she must rebuild both forms
before she can act.

## The mark

Old beside new, in one block, by [mark-the-motivation](mark-the-motivation.md). It is the delta.

## The shape

| Part | For a break |
|---|---|
| Opening sentence | The change to the contract |
| Delta | Owed, by [state-the-delta](state-the-delta.md): two snippets, or a table of names when there are three or more |
| Evidence | The tests that pin the contract, changed in the same diff |
| Who must act | Each user of the old form, and what she writes instead. Before the first release, nobody |
| Changelog | Owed, with the action, after the first release, by [changelog-for-the-operator](changelog-for-the-operator.md#which-changes-owe-an-entry) |

Each slot is optional. Strike it, and restore it only if a reader of the diff is
left a question that nothing else answers. **Budget:** the opening, the two forms, and the action.

## The test

A user of the old contract reads the message alone, and says what she writes
instead. If no release shipped the old form, strike the action.

## What it does not forbid

- A break before the first release, with no action and no migration, by
  [no-notes-for-readers-who-do-not-exist](no-notes-for-readers-who-do-not-exist.md).
