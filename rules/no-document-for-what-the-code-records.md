---
name: no-document-for-what-the-code-records
description: >-
  Do not write a document for something already built and documented where it
  lives. Fewer documents is the goal. Covers the urge to complete a set, and
  what to write instead.
metadata:
  type: placement
  targets: [docs]
  tags: documentation, deletion, rfc, design-docs
---

# No document for what the code records

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | no | |
| pr.body | no | |
| docs | yes | Design documents, RFCs, plans and overviews |
| comment | no | Rule 16 is the same idea for a comment |

## High-signal triggers

- You are about to add a file so that a set reads as complete.
- A new document has the state "built" or "done" on its first day.
- Its sources are a README and a reference document of another repository.
- A draft says "this records what exists".

## The rule

**A document that restates the code's own documents is a second home for every
fact in it. Link to the first home, and write nothing.**

This is Rule 15 at the size of a file. The code and its README change. The
restatement does not, and nobody knows which copy to trust.

## Why it happens

A series looks unfinished without a first entry, so the writer supplies one. The
reader did not ask for it. A gap in a numbered list is cheaper than a document
that must be kept true.

## What to write instead

| Need | Do this |
|---|---|
| A later document depends on a built thing | Link the phrase to where that thing is documented |
| An index lists the built thing | One row, with the link |
| The built thing lacks documentation | Write it in the repository that holds the code |

## The test

Delete the document. If every link that pointed to it can point to the code's
own documentation instead, it stays deleted.
