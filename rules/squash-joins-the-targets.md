---
name: squash-joins-the-targets
description: >-
  In a repository that squashes, the PR title becomes the commit subject, and
  the PR body the commit body. The rules of each pair then agree. Covers the two
  pairs, how to tell that a repository squashes, and the one home of that fact.
metadata:
  type: structure
  targets: [pr.title, pr.body]
  tags: squash, pull-requests, commits, merging
---

# Squash joins the targets

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.subject | no | It is what the PR title becomes |
| commit.body | no | It is what the PR body becomes |
| pr.title | in part | When the repository squashes with the PR title. It is then the subject on the main branch |
| pr.body | in part | When the repository squashes with the PR body. It is then the commit body on the main branch |

## High-signal triggers

- The main branch has one commit for each PR, and each subject ends in `(#N)`.
- A PR title that would fail as a commit subject, in such a repository.
- A PR body that would fail as a commit body: no opening change, or trailers
  that git cannot read.
- A PR body of long lines, in such a repository. The commit keeps them long.

## The rule

**When a repository squashes with the PR title and body, write the title as a
commit subject, and the body as a commit body.**

| PR target | On the main branch | It then also meets |
|---|---|---|
| pr.title | commit.subject | [name-the-operation](name-the-operation.md), [imperative-subject](imperative-subject.md), [falsifiable-subject](falsifiable-subject.md) |
| pr.body | commit.body | [body-opens-with-the-change](body-opens-with-the-change.md), [problem-before-solution](problem-before-solution.md), [trailers-exactly-spelled](trailers-exactly-spelled.md) |

Wrong, what lands on the main branch:

```md
Reaper fixes (#57)

This PR does the following:

- fixes the leak
- see the thread for context
```

Right, from the same PR:

```md
pool: release a slot on idle timeout (#57)

Release the slot of a connection when the reaper closes it.

Before: each idle timeout leaked one slot, and a pool of ten stalled
after ten timeouts. After: a pool of ten holds ten slots.

Fixes: #51
```

The PR page is read during the review. The main branch keeps the title and the
body as a commit, and the log is read for years. A title that passes as a PR
title and fails as a subject fails where it lasts. This rule is the one home of
that fact, and every other rule that meets a squash links here.

The forge puts the PR body into its commit as written, and wraps nothing. A PR
body wraps at the [`wrap` setting](../style/README.md#settings) for that reason.

## The test

Find how the repository merges: the setting of its forge, or its main branch,
with one commit for each PR. If it squashes, read the PR title as a subject and
the body as a commit body. Each rule of `commit.subject` and `commit.body` holds.

## What it does not forbid

- A PR whose form departs, in a repository that merges or rebases. Each commit
  then keeps its own message.
- A house style whose PR title departs from its subject. The style guides for
  `pr` and `commit` say how the two forms meet.
- Trailers after an HTML comment that is never closed, by
  [trailers-exactly-spelled](trailers-exactly-spelled.md).
