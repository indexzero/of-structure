---
name: no-unnecessary-labels
description: >-
  A label such as Q7 or M3 is a link written by hand. Give a thing a label only
  when prose cites it from elsewhere and nothing can be linked. Covers the count
  that decides, and what replaces a label.
metadata:
  type: content
  targets: [docs]
  tags: labels, links, cross-references, documentation
---

# No unnecessary labels

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | no | |
| pr.body | no | A description is too short to need one |
| docs | yes | Design documents, RFCs, plans |
| comment | no | |

## High-signal triggers

- A table whose first column is `A1`, `A2`, `A3`.
- A sentence that cites `(H3)` or `see N4`.
- Two families that share a letter, or a letter that is also a name in the text.
- A numbered list that only its own document cites by number.
- Lettered options, `A` to `D`, in more than one document.

## The rule

**A label earns its place only when it is cited from elsewhere and cannot be a
link.**

A label makes the reader keep a table in mind: which letter, which document,
which row. A link carries the reader there. This is `link-the-phrase` applied to
the things a document numbers.

## The count that decides

For each family of labels, count where it is cited.

| Cited | Do this |
|---|---|
| Nowhere outside its own list | Remove the labels. Keep the list |
| Only from an index that repeats the list | Remove the labels, and cut the index entry |
| From prose in another section or document | Give the item a heading, and link the phrase to its anchor |
| By a tool, a test or a ticket | Keep the label. A machine reads it |

## Why families collide

Each document letters its own things from A, and numbers its own steps from 1.
Across a set, "option A" then means four things, and a letter chosen for a
family is already a name in the text. A reader cannot grep for either. A heading
has words, and words do not collide.

## The test

Delete every label in the document. Search for what broke. Each break is a
citation, and each citation is a link you had not written yet.

## What it does not forbid

An ordered procedure numbers its steps. A set of real alternatives that the text
compares at length can letter them, in one document.
