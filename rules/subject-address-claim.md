---
name: subject-address-claim
description: >-
  A commit subject is an address, a colon and one claim. It is written for the
  reader who sees the subject and nothing else. Covers the form, the choice of
  the address, and what a PR title keeps of it.
metadata:
  type: structure
  targets: [commit.subject, pr.title]
  tags: commits, subjects, titles, scanning
  book: Rule 1
---

# Subject: the address, then the claim

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.subject | yes | The home of this rule |
| pr.title | in part | Only the claim. In `terse`, a PR title drops the address |
| changelog.entry | no | An entry has its own form: [changelog-for-the-operator](changelog-for-the-operator.md) |
| docs | no | |
| comment | no | |

## High-signal triggers

- A subject with no colon, or one that names a ticket, a branch or a person.
- An address that covers one file of the several that the commit changes.
- A capital letter after the colon, or a period at the end.
- A subject longer than fifty characters.

## The rule

**Write the subject for the reader who will never open the commit: an address,
a colon, and one claim.**

Wrong:

```md
Misc updates and improvements to date handling
```

Right:

```md
parser: accept dates before 1970
```

The reader scans five hundred subjects and opens few of them. The address lets
her skip a whole territory at a stride. The claim lets her decide in a second
whether the commit concerns her. The claim is lowercase, because the address
began the line. It takes no period, because a subject is a heading.

## The form

- [A blank line follows the subject](https://chris.beams.io/git-commit#separate). Without it, git and its tools read the body
  as part of the subject.
- [Aim for 50 characters](https://chris.beams.io/git-commit#limit-50). Never pass 72, where a forge cuts the line.
- No period at the end.
- The claim is lowercase. This departs from
  [the advice to capitalize a subject](https://chris.beams.io/git-commit#capitalize).
  The address began the line, and did the work of the capital.

## The address

The address is the path that every changed file sits under. It obeys
[title-path-covers-the-diff](title-path-covers-the-diff.md), which chooses it.
A commit that spans several directories has no address. Its subject is the
claim alone, or the commit splits in two.

## The test

Cover the body and the diff. From the subject alone, say which files the commit
touches and what it changes. Check both answers against `git show --stat` and
the diff. A wrong answer on either one is a failed subject.

## What it does not forbid

- A subject with no address, when no path covers the diff.
- A name that keeps its own case after the colon: `pool: Get waits for a slot`.
- A commit that a tool writes, such as a merge, or a release commit that a style
  writes as the bare version.
- A PR title in `terse`, which is the claim alone. In a repository that squashes
  on merge, that title becomes the subject, by
  [squash-joins-the-targets](squash-joins-the-targets.md).
