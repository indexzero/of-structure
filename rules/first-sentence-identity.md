---
name: first-sentence-identity
description: >-
  Open a document with what the thing does and the property that sets it apart.
  Virtues, history and comparison come after. Covers the adjective stack, the
  opening denial, the roadmap, and the unit test for each adjective.
metadata:
  type: structure
  targets: [docs, comment]
  tags: documentation, readme, first-sentence, adjectives
  book: Rule 10, Sin 7
---

# The first sentence says what it is

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.subject | no | The subject is the identity. [subject-address-claim](subject-address-claim.md) governs it |
| pr.body | no | [body-opens-with-the-change](body-opens-with-the-change.md) governs the opening of a description, in the order of [lede-first](lede-first.md) |
| docs | yes | The home of this rule: a README, a reference page, a module's documentation |
| comment | in part | Only the first sentence of a module or interface comment. [prose-at-the-interface](prose-at-the-interface.md) governs the rest |

## High-signal triggers

- An adjective with no unit: "fast", "lightweight", "powerful", "modern", "simple".
- A first sentence that ends before it says what the thing does.
- "is not a", "unlike", "rather than" in the first sentence.
- "will", "soon", "planned", "roadmap" in the first paragraph.
- A logo, a row of badges or a slogan where the first sentence belongs.

## The rule

**The first sentence names what the thing does, and the property that sets it
apart, before any virtue, history or comparison.**

Wrong:

```md
Pool is a modern, lightweight, blazing-fast connection manager for the next
generation of services.
```

Right:

```md
Pool keeps connections to one host open, and hands each caller an idle one.
```

Each adjective in the first claims a property in a unit that does not exist.
That is the Adjective Stack, Sin 7. The second gives a category and a property,
and the code can prove both. The reader who stops after one sentence stops
informed. The book writes the form as "X is a Y that Z". An active verb on the
subject does the same work, as [say-what-it-does](say-what-it-does.md) asks.

Two openings fail the rule:

- What it is not. Negation is not identity. [no-foil-first](no-foil-first.md)
  is this failure at the size of a paragraph.
- The roadmap. A promise about the future is the least checkable claim in a
  document. Document what runs today.

## The test

Read only the first sentence. For each adjective, ask "in what unit?" and strike
each one that has no answer. Then ask whether a stranger could now say what the
thing does, and whether it is for her. If not, the first sentence is unwritten.

## What it does not forbid

- A measurement. "Parses 400 MB a second on one core" has a unit, and a
  benchmark can check it. Measurements have numbers. The rest is weather.
- A boundary after the identity. A later sentence on the first screen can route
  the wrong reader to another tool. It is the roadmap in reverse, and checkable
  today.
