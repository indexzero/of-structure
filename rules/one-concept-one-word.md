---
name: one-concept-one-word
description: >-
  Give each concept one word, and use that word every time. A synonym makes a
  reader infer a second thing, and makes a search find half the text. Covers
  the code's own word, the word with two meanings, and when a pronoun may rest.
metadata:
  type: prose
  applies-to: [docs, pr, commit, comment, changelog, tests]
  tags: terminology, consistency, search, prose
  book: Rule 21, Sin 11, White's confession
---

# One concept, one word

## Applies to

| Context | Applies | Note |
|---|---|---|
| docs | yes | The home of this rule |
| pr | yes | The description uses the word that the code uses |
| commit | yes | |
| comment | yes | |
| changelog | yes | An entry uses the name that a user calls |
| tests | yes | A test's name uses the word of its subject |

## High-signal triggers

- Several words for one thing: "node", "vertex", "element", "item".
- A word in prose that differs from the name in the code: "lock" for `lease`.
- One word for two things: "key" for a map key and a sort key.
- A term defined once, then replaced by a near synonym.
- A rename in the code that the prose did not follow.

## The rule

**Name each concept with one word, and use it every time, forty times if it
must.**

Wrong:

```md
A worker takes a job from the queue. While a task is locked, no
other consumer can reserve the item.
```

Right:

```md
A worker takes a job from the queue. While a job is leased, no other
worker can take it.
```

The Wrong names one job three ways and one worker two ways. A reader infers a
distinction that the writer never meant. A reader in a second language pays
for each synonym twice. A search for "task" finds half the text, and the
searcher trusts all of it. Take the word from the code: the name of the type or
the function is the home of the term.

## The test

List the nouns that name the system's things. For each one, search the text for
every word that could mean it. Where two words name one thing, keep the code's
word, and replace the other.

## What it does not forbid

- A pronoun. White's confession: at the sentence where the twelfth repetition
  would deafen the reader to the one that matters, the word may rest. Even grep
  forgives a pronoun.
- Two words for two things. The rule joins synonyms. It never merges concepts
  that differ.
