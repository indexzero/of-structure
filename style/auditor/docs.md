---
name: auditor-docs
description: >-
  A README or reference page whose every claim a reader can check. Read by a
  user with five questions and no one to ask. Covers the slot test, examples
  in CI, and a BUGS section audited both ways.
metadata:
  style: auditor
  artifact: docs
  rules: [first-sentence-identity, topic-sentence, paragraph-is-the-unit, one-document-one-reader, five-questions, complete-example, keep-the-bugs-section, one-fact-one-home, docs-in-the-same-change, deprecation-notice, one-concept-one-word, no-hedge, link-the-phrase, only-public-is-public]
---

# Auditor: the docs

## The reader

A user who arrives with five questions: what is it, how do I invoke it, what
does it do, show me, what will bite me. She trusts a page that admits one true
fault. She stops trusting a page whose first example fails on paste.

## The form

```md
# <name>

<name> <does what>, <on what>, <with a property a reader can check>.
This page is the <reference>. For the <tutorial>, see [<the tutorial>](<link>).

## Usage

<the install line, the invocation, then what it does, one claim to a sentence>

## Example

<a complete block: the command or the imports first, the output last>

The build runs every example on this page.

## Bugs

- <a current fault that a reader can reproduce, dated or measured>
```

- **Identity.** Three slots: the name, a category, a property a reader can
  check. An adjective is not a property until it has a unit.
- **Example.** Complete in a clean environment. The last line under it says
  what runs it.
- **Bugs.** Present on every page. Each entry is a fault you would bet on.

## The rules it applies

| Rule | What it asks of this artifact | Held by |
|---|---|---|
| [first-sentence-identity](../../rules/first-sentence-identity.md) | Sentence one fills three slots: name, category, a checkable property | review: parse the slots |
| [topic-sentence](../../rules/topic-sentence.md) | Each section opens with the sentence that states its point | review: read each first sentence alone |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md) | One point to a paragraph, five sentences at most | lint for the length. review for the point |
| [one-document-one-reader](../../rules/one-document-one-reader.md) | The first screen names its reader and links the other away | review |
| [five-questions](../../rules/five-questions.md) | The first screen answers the five questions, in order | review: tick each in the margin |
| [complete-example](../../rules/complete-example.md) | The first example runs on paste, from its imports to its output | CI. review by paste in a clean shell |
| [keep-the-bugs-section](../../rules/keep-the-bugs-section.md) | Bugs is present, and each entry is a current, real fault | review, forward and backward |
| [one-fact-one-home](../../rules/one-fact-one-home.md) | Each limit, default and port is stated once, where a test pins it | review, a grep for each literal. CI where generated |
| [docs-in-the-same-change](../../rules/docs-in-the-same-change.md) | The page changes in the commit that changes the behavior | CI where generated. lint for `docs to follow` |
| [deprecation-notice](../../rules/deprecation-notice.md) | What stops, when, the replacement shown, the escape hatch | review: four ticks. lint for a marker with no date |
| [one-concept-one-word](../../rules/one-concept-one-word.md) | One term for each concept, spelled the same everywhere | lint, a project dictionary |
| [no-hedge](../../rules/no-hedge.md) | No `should`, `usually` or `may` in a claim | lint for the words |
| [link-the-phrase](../../rules/link-the-phrase.md) | A citation is a link on the words it supports | lint, a link checker in the build |
| [only-public-is-public](../../rules/only-public-is-public.md) | Every name is public or invented | lint, a grep for each private name |

## Where it departs

From `terse`:

- **The page says what holds it.** The Auditor opens on "how this book is
  enforced" and ends on its own BUGS. The page does both.
- **The build runs the examples.** `terse` asks that an example run as pasted.
  The Auditor holds `complete-example` by CI, "the strongest" of its machine
  checks. A paste by hand is the fallback.
- **Bugs is audited backward.** `keep-the-bugs-section` asks for a true
  section. The Auditor adds the converse: "sample the tracker's confirmed,
  long-lived bugs". Each one a user would meet is listed.
- **Each fact has its grep.** `terse` links a default to its home. The Auditor
  hunts the copies of `one-fact-one-home`: "More than one authoritative-looking
  occurrence is a finding."
- **An undated deprecation fails lint.** `deprecation-notice` asks for a date.
  The Auditor returns a marker "with no date string in reach" on form alone.

From the book:

- The book scopes `keep-the-bugs-section` to reference pages. The Auditor puts
  Bugs on every README, with Bernstein's narrowing: faults you would bet on,
  never suspicions.

## Worked example

Wrong:

```md
# acme-count

acme-count is a blazingly fast, lightweight tool for counting things in your
files. It handles huge inputs gracefully and should work everywhere.

    acme-count ...   # see the config section first

Limitations: none known.
```

Right:

```md
# acme-count

acme-count counts the lines that match a pattern, one file at a time.
This page is the reference. For a first walk through, see [the tutorial](tutorial.md).

## Usage

    npm install -g acme-count
    acme-count pattern file...

## Example

    $ printf 'ok\nfail\nok\n' > log.txt
    $ acme-count ok log.txt
    log.txt: 2

The build runs every example on this page.

## Bugs

- A match that spans two lines counts as zero. Known since 1.0.
- Reads each file whole. A 2 GB file needs 2 GB of memory.
```

Each adjective became a claim with a unit, and the page says what runs its
example and what will bite.

## The test

- [review] Parse sentence one for name, category and a checkable property. An
  empty slot, or an adjective in the property slot, fails.
- [review] Tick the five questions in the margin of the first screen. Each is
  answered, in order.
- [CI] Every example runs in a clean environment and prints what the page shows.
- [lint] A project dictionary flags each synonym of a defined term, and a
  blocklist flags `blazingly`, `simply` and `docs to follow`.
- [review] Grep for each limit, default and port on the page. Each has one
  home, and the page points at it.
- [review] Sample the tracker's long-lived bugs. Each one a user would meet is
  under Bugs.
