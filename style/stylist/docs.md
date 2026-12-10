---
name: stylist-docs
description: >-
  A README or a reference page in the Stylist's voice. It serves one reader,
  routes the other in its first lines, states each fact once, and confesses
  what it would bet on. Covers the first screen, the route, and the fish in Bugs.
metadata:
  style: stylist
  artifact: docs
  rules: [first-sentence-identity, topic-sentence, paragraph-is-the-unit, one-document-one-reader, five-questions,
    complete-example, keep-the-bugs-section, one-fact-one-home, link-the-phrase,
    docs-in-the-same-change, deprecation-notice, no-foil-first,
    no-false-inversion, no-flogged-metaphor, one-concept-one-word,
    earn-the-aphorism, no-hedge, one-claim-one-sentence]
---

# Stylist: the docs

## The reader

A stranger arrives with five questions and no one to ask. She has the page and
her own machine, and came either to learn the thing or to look one fact up. A
page serves one of those readers, and routes the other.

## The form

```md
# <name>

<name> <does what, to what, within what bound>.
<What it refuses to do, and where that reader goes instead.>
This page is the <reference | tutorial>. For the <other>, see <link>.

## Synopsis
<the shape of a call>

## Description
<what it does: each fact once, each value linked to its home>

## Example
<complete: pasted into an empty directory, with the output it printed>

## Bugs
<each fault you would bet on, plainly, dated or with its version>
<earned line: optional, and only here>
```

- **First lines.** Identity, boundary, route. A reader who stops there is informed.
- **First screen.** The five answers, in order. No badges, logo or roadmap.
- **Tutorial.** It leads with its example, and may say a thing twice if the
  second telling says that it is one.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [first-sentence-identity](../../rules/first-sentence-identity.md) | What it does, and the bound that sets it apart, in the first sentence |
| [topic-sentence](../../rules/topic-sentence.md) | Each section opens with the sentence a reader would keep if she read no other |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md) | One point to a paragraph, stated first. The skim of first sentences is the page |
| [one-document-one-reader](../../rules/one-document-one-reader.md) | One reader to a page. The opening routes the other by link |
| [five-questions](../../rules/five-questions.md) | Synopsis, description, example and bugs, in order, on the first screen |
| [complete-example](../../rules/complete-example.md) | It runs as pasted, from an empty directory. For a sharp tool, preconditions first |
| [keep-the-bugs-section](../../rules/keep-the-bugs-section.md) | Each fault the writer would bet on, stated plainly |
| [one-fact-one-home](../../rules/one-fact-one-home.md), [link-the-phrase](../../rules/link-the-phrase.md) | A value from the code is named and linked to its home, never copied |
| [docs-in-the-same-change](../../rules/docs-in-the-same-change.md) | A change to behavior changes this page in the same diff |
| [deprecation-notice](../../rules/deprecation-notice.md) | What stops, when, the old call above the new, and the escape |
| [no-foil-first](../../rules/no-foil-first.md), [no-false-inversion](../../rules/no-false-inversion.md) | Open with the thing. A "not X" only where a reader believes X |
| [no-flogged-metaphor](../../rules/no-flogged-metaphor.md), [one-concept-one-word](../../rules/one-concept-one-word.md) | A figure once, where the plain word is weaker. One word for each thing |
| [earn-the-aphorism](../../rules/earn-the-aphorism.md) | One earned line, in Bugs, load-bearing on nothing |
| [no-hedge](../../rules/no-hedge.md) | Say what was measured. An adjective carries its unit |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | Short in reference. In a tutorial, the ledger decides |

## Where it departs

From [`terse`](../terse/docs.md), the house style. Each quote is from
[the Stylist's draft](../../skills/elements-of-documentation/bundle/drafts/the-stylist.md).

- **The README is a man page.** `terse` gives a README section names of its own.
  This style gives it the man page's, in the order of `five-questions`. Rule 13:
  `The README is the modern man page, and it has lost the anatomy.`
- **Route, do not trim.** `terse` keeps the house cap of 25 words and one claim.
  In a tutorial this style keeps the second telling and the long plain
  sentence, when a cut moves the cost to the novice. Rule 11:
  `a paragraph saved, and a thousand strangers each pay an afternoon`.
- **One fish, in Bugs.** `terse` writes none. This style allows one earned
  line, in the section already licensed for confession. Rule 22:
  `one fish per thousand pages`. The draft's own Bugs section ends on one.

From [the book](../../skills/elements-of-documentation/bundle/the-elements-of-documentation.md),
it widens Bernstein's narrowing from security documents to every Bugs section,
as the Stylist's Rule 14 does: `Confess deficiencies you would bet on`.

## Worked example

Wrong:

```md
# quiet ✨

[build: passing] [coverage: 98%] [downloads: 10k/week]

quiet is not a logger and not a filter. It is a lightweight,
zero-config tool that makes CI output beautiful. Streaming, soon!

    quiet <command>   # for options, see the wiki
```

Right:

```md
# quiet

quiet runs a command and prints its output only when the command
fails. A run that passes prints nothing; a run that fails prints all
it wrote, in order. For a command that streams for hours, write to a
file instead, because quiet holds the output in memory until it ends.

This page is the reference. For a first run, see the tutorial.

## Synopsis

    quiet [--keep bytes] command [args...]

## Description

quiet keeps up to --keep bytes; the default lives in `quiet --help`.

## Example

    $ quiet sh -c 'echo hidden'
    $ quiet sh -c 'echo shown; exit 1'
    shown

## Bugs

Output past --keep is dropped from the front. On a long failure, the
first error is the line most likely to go. Present since 1.2.

quiet has never once complained about these bugs.
```

The rewrite names the thing, routes the learner, links the default, and confesses.

## The test

- The first sentence says what it does, with its bound. The next lines route the other reader.
- The example runs as pasted, from an empty directory, and shows its output.
- No value from the code appears here. Each is named and linked to its home.
- Bugs states each fault the writer would bet on. An earned line sits only there, and deleting it loses no fact.
