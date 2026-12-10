---
name: lede-first
description: >-
  Put the change first: the marks, the sentence of the change, then a list
  when it does several things. Illustration comes after. Covers the test for a
  buried lede, the order of a PR body, and the parts it may leave out.
metadata:
  type: structure
  targets: [pr.body, docs]
  tags: structure, pull-requests, documentation, prose
---

# Lede first

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.subject | no | The subject line is already the lede |
| commit.body | no | Rule 6 governs the body: [problem-before-solution](problem-before-solution.md) |
| pr.body | yes | The home of this rule |
| docs | yes | The first screen answers "what is this" |
| comment | no | A comment is one statement |

## High-signal triggers

- The first paragraph describes the past, or sets a scene.
- The main point sits below a code block.
- The last paragraph is the one a reader most needs.
- A reader must finish the text to learn what changed.

## The rule

**The reader who stops after the title and one sentence knows what the change
does. The reader who stops after eight lines knows everything it does.**

Order a PR body like this:

1. The marks that lead, such as `Depends on`, by
   [mark-the-motivation](mark-the-motivation.md).
2. The sentence that states the change, in a form of
   [body-opens-with-the-change](body-opens-with-the-change.md).
3. The list, one line for each thing, each in the imperative, when the change
   does more than one thing.
4. The delta, by [state-the-delta](state-the-delta.md).
5. The why, one point to a paragraph: what it allows, the fault it ends, its
   cost. By [paragraph-is-the-unit](paragraph-is-the-unit.md).
6. Usage: a snippet under one plain sentence each, by
   [usage-not-implementation](usage-not-implementation.md).
7. The trailers, by [trailers-exactly-spelled](trailers-exactly-spelled.md).

Each part after the second is optional. [The rule of the motivation](README.md#motivation)
gives its budget. A paragraph that holds three changes hides two of them.

## The test

Cover everything below the first blank line after the list. Ask whether a
reviewer could decide to read on, and a maintainer could find the change in a
year. If either needs the covered part, the lede is buried.

## Worked case

A description opened with a paragraph on what was missing. A snippet followed,
then a second snippet. The rename that half the diff consisted of came last.
Moved to the top as one sentence of the change and five one-line items, the
same facts took a third of the words. The snippets became illustration instead
of the argument.
