---
name: no-flogged-metaphor
description: >-
  Use the plain word. A figure where the plain word was clearer, repeated until
  the repetition passes for structure, hides the claim and often bends it.
  Covers the two tests that catch it, and the figure that earns a name.
metadata:
  type: prose
  targets: [commit.body, pr.body, pr.comment, docs, comment]
  tags: prose, smells, metaphor, repetition
  book: smells
---

# No flogged metaphor

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | |
| pr.body | yes | |
| pr.comment | yes | |
| docs | yes | The home of this rule: introductions, guides and design documents |
| comment | yes | A figure in a comment hides the invariant it was meant to state |

## High-signal triggers

- One figure at the head of three or more sentences: "X is a reservoir. Y is a reservoir."
- A repetition that carries a figure and no new claim.
- A figure where a technical word exists: "backbone", "heart", "fabric", "north star".
- A figure whose literal sense implies a property the thing lacks.

## The rule

**Use the plain word. A figure earns a place only where no plain word exists,
and it never carries an argument by repetition.**

Wrong:

```md
flowlite is a river. The queue is a reservoir on it. The cache is a reservoir.
The write log is a reservoir. Every stage drinks from one.
```

Right:

```md
flowlite buffers data in three places: the queue, the cache and the write log.
```

The plain word was "buffers", and it was the stronger word. The figure is also
false. A reservoir mixes what flows in and releases it by volume. The queue keeps
order, and the cache never drains. The figure smuggles a wrong implication, and
the repetition drives it in three times. The rhythm passes for structure. It is
rhythm in the costume of argument.

No linter reaches this smell. A pattern can count a repeated word, but only a
reader who knows the claim can tell whether the figure bends it. A reviewer,
human or a model as judge, runs the test.

## The test

Replace the figure with the literal term. If the sentence gets clearer, the
figure was detracting, and it goes. Then pull the figure out from under the
repetition. If the repetition collapses without it, it was rhythm, and the list
becomes one plain sentence.

## What it does not forbid

- A figure that names a thing with no short plain name, defined once and then
  used as a term. "Cliff sign" is one: replace it with its literal sense, and
  the sentence gets longer, not clearer.
- A figure used once that passes the first test.

Once a figure is a term, [one-concept-one-word](one-concept-one-word.md) holds
it to one word. [earn-the-aphorism](earn-the-aphorism.md) governs the figure
that closes an explanation.
