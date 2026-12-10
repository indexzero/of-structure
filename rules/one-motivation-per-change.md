---
name: one-motivation-per-change
description: >-
  A change has one motivation: a fix, a feature, a refactor, or another of the
  rules of type motivation. Two motivations are two changes. Covers how to name
  the motivation, how to split a change, and the one that leads.
metadata:
  type: structure
  targets: [commit.subject, commit.body, pr.title, pr.body]
  tags: motivation, scope, splitting, pull-requests, commits
  book: Rule 3, and the worked example of the commit message
---

# One motivation per change

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.subject | yes | A subject that joins two causes with "and" names two changes. Two acts of one cause share it, joined by a comma |
| commit.body | yes | The home of this rule |
| pr.title | yes | As for a commit subject |
| pr.body | yes | A squash makes the PR one commit, by [squash-joins-the-targets](squash-joins-the-targets.md) |
| changelog.entry | no | An entry can sum up many changes of one motivation |
| docs | no | |
| comment | no | |

## High-signal triggers

- "Also", "while here", "various other small fixes".
- A list whose lines answer different questions: one fixes, one renames, one
  bumps a tool.
- "and" between two causes in a title.
- A refactor that claims "No behavior change." beside a line that changes one.

## The rule

**Name the one motivation of the change before you write it. A second
motivation is a second change.**

Wrong:

```md
pool: fix the idle leak, and tidy the dial code

The pool leaked a slot on each idle timeout. Also moved the dial retry
out of get() and renamed two helpers.
```

Right:

```md
pool: release a slot on idle timeout
```

```md
pool: move the dial retry out of get()

No behavior change.
```

Each motivation asks its own question of the reader, and owes its own
[delta](state-the-delta.md). Mixed in one change, a fix hides behind a refactor,
and a claim of no behavior change cannot hold. The rules of type `motivation`
give each its shape.

## The test

Name the motivation in one word. If two words are needed, split the change. If
the split leaves one part that only serves the other, the part that serves
names no motivation of its own. It rides with the motivation it serves.

## What it does not forbid

- A change that follows a dependency and fixes what the bump breaks. The bump
  is the motivation, and the fix is its consequence.
- A feature with its tests and its docs, by
  [docs-in-the-same-change](docs-in-the-same-change.md).
- Two acts of one cause in one title, joined by a comma:
  `csv: bump acme-csv to 4.1.0, trim each field`.
- One line that starts `nit:`, for a rider that needs no attention in review:
  `nit: fix a typo in the help text`.
