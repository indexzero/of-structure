---
name: lede-first
description: >-
  Say what the change does in the first lines, as a list when it does several
  things. Illustration comes after. Covers the test for a buried lede and the
  order of a description.
metadata:
  applies-to: [pr, docs]
  tags: structure, pull-requests, documentation, prose
---

# Lede first

## Applies to

| Context | Applies | Note |
|---|---|---|
| pr | yes | The home of this rule |
| docs | yes | The first screen answers "what is this" |
| commit | no | The subject line is already the lede. Rule 6 governs the body |
| comment | no | A comment is one statement |

## High-signal triggers

- The first paragraph describes the past, or sets a scene.
- The main point sits below a code block.
- The last paragraph is the one a reader most needs.
- A reader must finish the text to learn what changed.

## The rule

**The reader who stops after eight lines must know everything the change does.**

Order a description like this:

1. What it does. A list, one line for each thing.
2. What that allows. One sentence.
3. Illustration: a snippet under one plain sentence each.

Use a list when there is more than one thing. A paragraph that holds three
changes hides two of them.

## The test

Cover everything below the first blank line after the list. Ask whether a
reviewer could decide to read on, and a maintainer could find the change in a
year. If either needs the covered part, the lede is buried.

## Worked case

A description opened with a paragraph on what was missing, then a snippet, then
a second snippet, and closed with the rename that half the diff consisted of.
Moved to the top as five one-line bullets, the same facts took a third of the
words, and the snippets became illustration instead of the argument.
