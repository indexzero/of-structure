---
name: one-claim-one-sentence
description: >-
  Each sentence makes one plain statement. No connective joins two claims, and
  no block of prose runs past five sentences. Covers the words to search for
  and when a list replaces a paragraph.
metadata:
  type: prose
  targets: [commit.body, pr.body, pr.comment, docs, comment]
  tags: prose, brevity, sentences
---

# One claim, one sentence

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | Rule 7 asks for complete sentences. This asks that each hold one claim |
| pr.body | yes | |
| pr.comment | yes | |
| docs | yes | |
| comment | yes | A comment that needs two claims is two comments, or none |

## High-signal triggers

- "so", "also", "therefore", "thus", "which means", "and so".
- "and" between two clauses that each have a verb.
- A sentence with a comma before a participle: ", making it".
- A block of prose longer than five sentences.

## The rule

**One statement to a sentence. Past five sentences, it is a wall.**

Wrong:

```md
The server signs the hash of the request, so the check proves who asked.
```

Right:

```md
The server signs the hash of the request. The check proves who asked.
```

The connective claims a relation that the two facts already show. The reader
draws it faster than the writer can state it.

## When to use a list

Three or more parallel things are a list. Each item is one line and starts with
a verb or a noun, the same kind for every item.

## The limit

Five sentences in a block. If the sixth is needed, something earlier is not.
Omitting a small thing is better than a wall that hides a large one.

## What it does not forbid

A condition. "If the build fails, read the log" is one claim.
