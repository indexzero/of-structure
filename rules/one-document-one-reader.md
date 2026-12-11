---
name: one-document-one-reader
description: >-
  Serve one reader in a document, name her in the first sentence, and route the
  other away by a link. Covers the hybrid page, the cost it shifts, and the book
  that may braid two readers.
metadata:
  type: structure
  targets: [changelog.entry, docs]
  tags: documentation, audience, reference, tutorials
  book: Rule 11, Kernighan's confession
---

# One document, one reader

## Applies to

| Target | Applies | Note |
|---|---|---|
| pr.body | no | Its readers are fixed: the reviewer now, the maintainer later. [lede-first](lede-first.md) serves both |
| changelog.entry | yes | Its reader is the operator. [changelog-for-the-operator](changelog-for-the-operator.md) governs its form |
| docs | yes | The home of this rule: READMEs, references, tutorials and guides |
| comment | no | Its reader is the next maintainer of that line |

## High-signal triggers

- Reassurance inside a reference: `don't worry`, "easier than it looks", "trust us".
- A reference page that stops to teach a concept from the start.
- A tutorial that stops to list every flag and its default.
- A page whose mode changes from one paragraph to the next.
- No sentence that says which reader the page is for.

## The rule

**Choose one reader before the first sentence, name that reader in it, and route
the other reader away with a link.**

Wrong:

```md
`--window` sets the rate window in seconds. Don't panic, windows are easy once
they click! Think of a bucket that fills with requests. It takes a whole number
from 1 to 3600. You've got this!
```

Right:

```md
This page is the reference for `acme-limit`. New to rate limits? Start with
[the tutorial](tutorial.md).

`--window` sets the rate window in seconds, a whole number from 1 to 3600.
```

The hybrid serves neither reader. The expert cannot find the range between the
reassurances. The novice cannot follow it between the encouragements. One line
of routing serves both. Brevity that locks out the second reader shifts the cost
to a thousand strangers. Verbosity shifts it to the expert. Routing pays both
debts once, where they belong. The link sits on the words, as
[link-the-phrase](link-the-phrase.md) asks, and not on a path written as prose.

## The test

Name the reader in one word: reference, or tutorial. Read each paragraph and ask
whether that reader needs it. Move each paragraph that the other reader needs to
the other document, and leave a link in its place.

## What it does not forbid

- A book. Kernighan's confession: a book can braid reference and teaching,
  because it has a spine and an index, and a reader can enter twice. The rule is
  about documents with one door.
- A second telling in a tutorial. The tutorial can repeat a fact of the
  reference. The second telling knows it is one, and links to the first.
  [one-fact-one-home](one-fact-one-home.md) governs that link.
