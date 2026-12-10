---
name: teacher-docs
description: >-
  The page that teaches: a README first screen, a tutorial, a guide. It leads
  with a complete example, then shows the first mistake beside the right call.
  Covers the order, the pair, the second telling and the route to the reference.
metadata:
  style: teacher
  artifact: docs
  rules: [first-sentence-identity, topic-sentence, paragraph-is-the-unit, one-document-one-reader, complete-example,
    five-questions, keep-the-bugs-section, one-fact-one-home, docs-in-the-same-change,
    deprecation-notice, one-concept-one-word, earn-the-aphorism,
    comment-what-code-cannot-say, no-foil-first]
---

# Teacher: the documentation

## The reader

A newcomer who has never run the tool, and wants to learn in one screen what it
is and whether it works. She holds nothing but this page. The expert who wants
every option goes to the reference, by one link.

## The form

~~~md
# <name>

<Identity: one sentence. What it is, and what sets it apart.>

<For a sharp tool only: what it destroys, before any invitation.>

```sh
<a complete run: the setup, the call, and the output it printed>
```

<What the reader just saw, one step to a sentence.>

## <The mistake most readers make first>

```sh
<the tempting wrong call, and the error it prints>
```

<Why it fails, and the right call. The core idea told a second time,
marked as a second telling.>

## Known faults

<Each fault you would bet on, plainly, dated where possible.>

Every option is in the [reference](<link>).
~~~

A tutorial repeats the middle for each idea. A value the code defines has one
home, and the page links to it.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [first-sentence-identity](../../rules/first-sentence-identity.md) | What it is and what sets it apart, before any adjective or history |
| [topic-sentence](../../rules/topic-sentence.md) | Each section opens with the sentence that tells the newcomer what it teaches |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md) | One step of the lesson to a paragraph, which opens with that step |
| [one-document-one-reader](../../rules/one-document-one-reader.md) | This page teaches. The reference is another page, one link away |
| [complete-example](../../rules/complete-example.md) | The first run works as pasted on a clean machine. A sharp tool states its danger first |
| [five-questions](../../rules/five-questions.md) | The page answers all five. The example comes second, not fourth |
| [keep-the-bugs-section](../../rules/keep-the-bugs-section.md) | Known faults, plainly and dated. No mere suspicion on a security page |
| [one-fact-one-home](../../rules/one-fact-one-home.md) | A second telling restates an idea, never a value |
| [docs-in-the-same-change](../../rules/docs-in-the-same-change.md) | The page changes in the commit that changes the behavior |
| [deprecation-notice](../../rules/deprecation-notice.md) | The old call above the new one, with the date it stops |
| [one-concept-one-word](../../rules/one-concept-one-word.md) | One word for each idea, the same in the prose and the runs |
| [earn-the-aphorism](../../rules/earn-the-aphorism.md) | A section may end on one line that compresses it |
| [comment-what-code-cannot-say](../../rules/comment-what-code-cannot-say.md) | A comment in a run may narrate the obvious. Ritchie: "Pedagogy licenses what production forbids." |
| [no-foil-first](../../rules/no-foil-first.md) | The mistake follows the identity and the first run. It never opens the page |

## Where it departs

- **The order.** [five-questions](../../rules/five-questions.md) puts the
  example fourth, and `terse` follows it. This style puts it second, after the
  identity. The Teacher's Rule 12: "That is why the example leads".
- **The mistake beside the fix.** `terse` describes the system as it is, by [say-what-it-does](../../rules/say-what-it-does.md).
  This style also shows a wrong call and its error. The Teacher's preface: "shown a good example and
  a bad one side by side, you will know which is which."
- **The second telling.** `terse` says a thing once. A teaching page here says its core idea twice,
  and marks the second. The Teacher's preface: "let the second telling know it is a second telling."
- **The README.** The book's Rule 13 calls a README complete when its first
  screen answers the five questions in order. This style writes every README as
  a teaching page, and links to the reference for the rest.

## Worked example

Wrong:

```md
# colcount

## Synopsis
colcount --column NAME [--top N] FILE

## Example
Assuming your data is already loaded:

    colcount --column ... data.csv
```

Right:

~~~md
# colcount

colcount counts the distinct values in one column of a CSV file.

```sh
$ printf 'fruit\nplum\nfig\nplum\n' > basket.csv
$ colcount --column fruit basket.csv
plum  2
fig   1
```

The first row of the file names the columns. `--column` picks one of them by
its name. colcount prints each value with the number of rows that hold it.

## The mistake most readers make first

```sh
$ colcount --column 1 basket.csv
colcount: no column named "1" (columns: fruit)
```

`--column` takes a name from the first row, never a position. That is the one
idea of this page, told a second time: name the column, do not count it.

## Known faults

colcount reads the whole file into memory. (Known since 0.4.)

Every option is in the [reference](reference.md).
~~~

The right one says what colcount is, leads with a working run, and shows the first mistake beside its fix.

## The test

- The first sentence says what the tool is, with no adjective a reader cannot measure.
- The first run works as pasted on a clean machine, and its output came from a run.
- Each wrong call follows a right one, and shows the error a reader will see.
- A second telling says that it is one. A value appears once, at its home.
- Known faults are stated, and dated where possible.
- One link takes the expert to the reference.
