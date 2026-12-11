---
name: mark-the-motivation
description: >-
  A motivation shows in a message as its mark, and never as prose about
  itself. Covers the words that name a motivation, the mark of each, and the
  motivations that have no mark of their own.
metadata:
  type: structure
  targets: [commit.body, pr.body]
  tags: motivation, marks, commits, pull-requests
---

# Mark the motivation

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.subject | no | No prose about the motivation enters a title. It may name a dependency as its scope, by [name-the-operation](name-the-operation.md) |
| commit.body | yes | The home of this rule |
| pr.title | no | As for a commit subject |
| pr.body | yes | A mark that leads comes first, in the order of [lede-first](lede-first.md) |
| changelog.entry | no | An entry states what the user meets: [changelog-for-the-operator](changelog-for-the-operator.md) |

## High-signal triggers

- "follows", "to match", "in line with", "keep up with", "adapt to", "as part of".
- A sentence whose subject is the motivation: "This is a refactor."
- A mark written as prose: "this fixes issue 41", "it undoes the last commit".

## The rule

**Show the motivation as its mark, and never as prose about itself.**

| Motivation | Its mark |
|---|---|
| [follow-upstream](follow-upstream.md) | `Depends on OWNER/REPO#NN`, the first line of the body |
| [fix](fix-before-and-after.md) | `Fixes: #N` among the trailers, when an issue exists |
| [refactor](refactor-no-behavior-change.md) | `No behavior change.`, a line of its own |
| [revert](revert-what-and-why.md) | `This reverts commit <sha>.`, the line git writes |
| [break](break-old-beside-new.md) | old beside new, in one block |
| [measure](measure-with-numbers.md) | a table of numbers, and one line on how they were measured |
| [remove](remove-with-evidence.md) | the list of what goes, and `Replaced by` when something replaces it |
| [feature](feature-need-then-usage.md) | the usage block |
| a rider, by [one-motivation-per-change](one-motivation-per-change.md#what-it-does-not-forbid) | `nit:` at the start of one line, for a rider that needs no attention in review |

Shift, foundation, harden and tooling have no mark of their own. The delta and
the opening sentence carry them.

Wrong:

```md
Follows the 4.0 release of acme-csv, and trims each field to match.
As part of the upgrade, readRows() changes in line with upstream.
```

Right:

```md
Depends on acme/csv#88

Trim each field that `readRows()` reads from `acme-csv@4.0.0`.
```

A sentence about the motivation names a kind of change, and says nothing of
this one. The mark says the same in a form that a reader, a forge or a script
can find. `Depends on` links the upstream change, and `Fixes:` closes the issue.
`No behavior change.` is a claim that the diff can prove false.

## The test

Search the body for each trigger. Replace each sentence that holds one with the
mark of its motivation, or strike it when the mark is there already. Then check
each mark against its row: its words, and its place in the body.

## What it does not forbid

- A trigger word in its plain sense, where it names no motivation: "the steps
  that follow".
- A reason that is not the motivation. Why the upstream change matters to this
  repository is a sentence of the system, by
  [say-what-it-does](say-what-it-does.md).
- A dependency named in a title, as its scope: `update limits to acme-csv`, by
  [name-the-operation](name-the-operation.md).
