---
name: minimalist-docs
description: >-
  A document that is its first screen, for a stranger with five questions.
  Covers what it cuts, and the two things it never cuts.
metadata:
  style: minimalist
  artifact: docs
  rules: [first-sentence-identity, no-foil-first, topic-sentence, paragraph-is-the-unit, five-questions, one-document-one-reader,
    one-fact-one-home, complete-example, keep-the-bugs-section]
---

# Minimalist: the docs

## The reader

A stranger arrives with five questions, and stops reading once they are answered.

## The form

```md
<name> <does what, to what>. <What it does not do.> <Where the other reader goes.>
<one complete example: install, call, and the output it printed>
Bugs: <each fault you would bet on, one line each>
```
A blank line between parts. One screen, and no headings. The rest is another
document, linked. The example and the Bugs line are never cut.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [first-sentence-identity](../../rules/first-sentence-identity.md), [no-foil-first](../../rules/no-foil-first.md) | The first sentence says what it is |
| [topic-sentence](../../rules/topic-sentence.md), [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md) | Each part opens with its point. Bugs opens with its label |
| [five-questions](../../rules/five-questions.md), [one-document-one-reader](../../rules/one-document-one-reader.md), [one-fact-one-home](../../rules/one-fact-one-home.md) | Five answers on one screen. Every other fact is linked |
| [complete-example](../../rules/complete-example.md), [keep-the-bugs-section](../../rules/keep-the-bugs-section.md) | The two things it never cuts |

## Where it departs

Each quote is from [the Minimalist's draft](../../skills/elements-of-documentation/bundle/drafts/the-minimalist.md).
- **`five-questions`: no headings.** [`terse`](../terse/docs.md) gives a README sections. One screen needs no route. Rule 13: `everything after is appendix`.
- **`one-fact-one-home`: no API section.** The calls live in their own reference. Rule 15: `let prose refer`.
- **`one-document-one-reader`: a link, never more words.** The book's Rule 11 warns that brevity can shift the cost to a reader it locks out. The draft's Rule 11 drops that warning: `route the other reader away by link`.

## Worked example

Wrong: a rocket, six badges, adjectives, an options table copied from `--help`, and `...`.
Right:
```md
need checks that every environment variable named in a file is set.
It does not check values. Every flag is in `need --help`.

    $ npm install -g need
    $ printf 'HOME\nNO_SUCH_VAR\n' > vars.txt
    $ need vars.txt
    need: NO_SUCH_VAR is unset

Bugs: a variable set to the empty string counts as set.
```
The badges, the adjectives and the copied table are gone, and the example runs.

## The test

- The first sentence says what it is.
- The example runs as pasted, from an empty directory, and shows its output.
- Bugs names a fault the writer would bet on.
- It fits one screen, or links what does not.
