---
name: link-the-phrase
description: >-
  A citation is a link on the words it supports. Never write a file name and a
  section name as prose, and never hang a source in a trailing parenthesis.
  Covers the test for where the link goes and the check that keeps it true.
metadata:
  type: placement
  targets: [pr.body, pr.comment, docs]
  tags: citations, links, documentation, prose
---

# Link the phrase

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | no | A commit body is plain text. Name the path once, or leave the source out |
| pr.body | yes | GitHub renders the link |
| pr.comment | yes | As for the body |
| docs | yes | The home of this rule |
| comment | no | A comment sits beside its source already |

## High-signal triggers

- A sentence holds a file name and a quoted section title.
- A sentence ends in a parenthesis that names a document.
- The link text is "here", "this section", "see" or a bare title.
- A draft says "the README of X" or "section G of Y".

## The rule

**The link is the citation, and it sits on the words a reader would question.**

Wrong:

```md
A failed job runs again after a delay (the README of `widget`, "Backoff").
```

Right:

```md
A failed job runs again [after a delay](https://github.com/acme/widget/blob/main/README.md#backoff).
```

The second is shorter. It takes the reader to the definition in one step. A
machine can check it, and nothing can check a section name written as prose.

## The test

Read the sentence aloud without the link. If it still reads as a plain
sentence, the link is in the right place. If you had to add words to hold the
link, it is not.

## Keep it true

Check every anchor against the target as it is on its main branch, in the
build. A link nobody checks is a section name in prose with extra steps.

## What it does not cover

A code reference with a line number. A link to a line on a moving branch goes
wrong silently. Pin it to a commit, or name the symbol.
