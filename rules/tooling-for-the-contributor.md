---
name: tooling-for-the-contributor
description: >-
  A change to CI, the build, packaging or the release is written for the
  contributor and the releaser. It gives the before and after of their workflow,
  and a user sees nothing. Covers the reader, the delta, and the changelog.
metadata:
  type: motivation
  targets: [commit.body, pr.body, changelog.entry]
  tags: motivation, tooling, ci, releases
  book: Rule 11, and the boundary dispute on the changelog
---

# Tooling: for the contributor

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | The home of this rule |
| pr.body | yes | The form of a commit body, by [squash-joins-the-targets](squash-joins-the-targets.md) |
| changelog.entry | in part | Only to strike an entry. A user sees nothing, and a CI tag makes no entry |

The title states what the diff does to this repository, by
[name-the-operation](name-the-operation.md). The motivation never enters it.

## High-signal triggers

- The diff touches only CI, build, release or lint config. No source changes.
- "update CI", "fix build", "chore": a claim that no diff can check.
- A changelog entry, or a note to users, for a change only contributors meet.
- A list of the keys that changed in a config, or of what a shared standard holds.

## The rule

**Write for the contributor or the releaser: the workflow before and after.**

Wrong:

```md
ci: update workflows

Added release.yml, removed release.sh. Faster releases for our users!
```

Right:

```md
ci: publish a release from the tag that names it

Publish each release from CI on a push of its tag, and delete
`scripts/release.sh`.

One push of a tag cuts a release, and the token never leaves CI.

Before: the releaser ran `scripts/release.sh` on her own machine,
with the token in her shell. After: `git push origin v1.4.0` publishes.
```

A change to the tools has one reader, and she is not the user. The delta is a
workflow, which [state-the-delta](state-the-delta.md) owes to whoever relies on
it. A change that adopts a shared standard names the standard, and stops. Its
mechanics have a home already, by [one-fact-one-home](one-fact-one-home.md).

## The mark

None of its own, by [mark-the-motivation](mark-the-motivation.md). The opening and the delta carry it.

## The shape

| Part | For tooling |
|---|---|
| Opening sentence | The change to the workflow. What a contributor or a releaser gains follows |
| Delta | For the contributor, when her workflow changes: the old command beside the new. For a user, none |
| Evidence | A run of the new workflow: a CI run, a dry release |
| Who must act | Each contributor whose command changes. A user, never |
| Changelog | Not owed, by [changelog-for-the-operator](changelog-for-the-operator.md#which-changes-owe-an-entry) |

Each slot is optional. Strike it, and restore it only if a reader of the diff is
left a question that nothing else answers. **Budget:** the opening, and the old command beside the new.

## The test

Name the reader who notices the change. If it is a user, the change takes the
motivation that she meets. If it is a contributor, the message tells her what she runs.

## What it does not forbid

- A build change that alters what a user installs. It takes the motivation
  that the user meets, such as a [break](break-old-beside-new.md).
