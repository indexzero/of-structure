---
name: follow-upstream
description: >-
  A change that follows a dependency says what changed upstream. It says what
  this repository does in response, and what a caller sees, which is often
  nothing. Covers the bump, the delta a caller meets, and the test of none.
metadata:
  type: motivation
  applies-to: [pr, commit, changelog]
  tags: motivation, dependencies, upgrades, commits
  book: Rule 4, Rule 5
---

# Follow upstream

## Applies to

| Context | Applies | Note |
|---|---|---|
| commit | yes | The home of this rule. A squash makes the PR the commit |
| pr | yes | The three parts follow the topic sentence |
| changelog | in part | Owed when a user sees the change, by [changelog-for-the-operator](changelog-for-the-operator.md#which-changes-owe-an-entry) |

## High-signal triggers

- The diff moves a version in a manifest, and follows an upstream change.
- "Bump X from 3.2.1 to 4.0.0" as the whole body.
- The upstream changelog, pasted in entry by entry.
- A delta for callers that no caller meets.

## The rule

**Say what changed upstream, what this repository does, and what a caller sees.**

Wrong:

```md
deps: bump acme-csv from 3.2.1 to 4.0.0

Changes in 4.0.0: drops old runtimes, no longer trims fields, adds a
strict option, fixes quoted newlines. Updated our code to match.
```

Right:

```md
deps: move to acme-csv 4

widget moves to acme-csv 4, the one major line that still takes
fixes, and a caller of widget sees no change.

acme-csv 4 leaves the whitespace around each field in place.

`readRows()` trims each field itself. The import tests pass unedited.
```

The reader came for this repository: what it does in response, and what reaches
her. One line holds the upstream cause. The subject names the bump, a mechanism
that is the news, by [effect-not-mechanism](effect-not-mechanism.md).

## The shape

| Part | For a change that follows upstream |
|---|---|
| Topic sentence | What this repository follows, why, and what its callers see |
| Delta | Owed only when a caller sees one, by [state-the-delta](state-the-delta.md). It takes the shape of what she meets: a [fix](fix-before-and-after.md), a [shift](shift-describe-the-new-system.md) or a [break](break-old-beside-new.md) |
| Evidence | The tests, passing unedited. The upstream note as a link, by [address-posterity](address-posterity.md) |
| Who must act | Nobody, when no caller sees a change |
| Changelog | Owed when a user sees it, such as a raised minimum runtime. Not owed for a bump that nobody sees |

## The test

Run the tests against the new version, with no test edited. If they pass, the
message claims that a caller sees no change. Each test that had to change marks
a delta that a caller meets, and the message states it.

## What it does not forbid

- A fix of what the bump breaks, in the same change. The bump is the
  motivation, by [one-motivation-per-change](one-motivation-per-change.md).
