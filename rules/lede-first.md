---
name: lede-first
description: >-
  Say what the change does in its title and topic sentence, then as a list
  when it does several things. Illustration comes after. Covers the test for a
  buried lede and the order of a description.
metadata:
  type: structure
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

**The reader who stops after the title and one sentence knows what the change
does, and why. The reader who stops after eight lines knows everything it does.**

Order a description like this:

1. The topic sentence, by [topic-sentence](topic-sentence.md).
2. What it does. A list, one line for each thing, when there is more than one.
   The topic sentence leads into it, and its subject is the actor that each line
   shares.
3. Each further point in a paragraph of its own: what it allows, the fault it
   ends, its cost. By [paragraph-is-the-unit](paragraph-is-the-unit.md).
4. Illustration: a snippet under one plain sentence each.

A paragraph that holds three changes hides two of them.

## The test

Cover everything below the first blank line after the list. Ask whether a
reviewer could decide to read on, and a maintainer could find the change in a
year. If either needs the covered part, the lede is buried.

## Worked case

A description opened with a paragraph on what was missing, then a snippet, then
a second snippet, and closed with the rename that half the diff consisted of.
Moved to the top as one topic sentence and five one-line bullets, the same facts
took a third of the words. The snippets became illustration instead of the
argument.
