---
name: clerk-docs
description: >-
  The page that is looked up: a reference page, or a README first screen. It
  answers five questions in a fixed order and states each fact once. Covers the
  anatomy, the home of each fact, the route away and the deletion pass.
metadata:
  style: clerk
  artifact: docs
  rules: [first-sentence-identity, topic-sentence, paragraph-is-the-unit, one-document-one-reader, five-questions,
    complete-example, keep-the-bugs-section, one-fact-one-home,
    no-document-for-what-the-code-records, docs-in-the-same-change,
    deprecation-notice, link-the-phrase, one-concept-one-word, no-foil-first]
---

# Clerk: the documentation

## The reader

An expert under pressure, who knows what she looks for and wants the one
sentence that holds it. She arrives by search or by link, and reads a section,
not the page. A newcomer is routed to the tutorial in the first line.

## The form

~~~md
# <name>

This page is the reference for <name>. New to it? Start with the [tutorial](<link>).

## Name
<name>: <what it does, in one line>

## Synopsis
<each form of the call, with every option>

## Description
<what each part of the call does. One fact to a sentence, each fact once.>

## Examples
```sh
<a complete run: the setup, the call, and the output it printed>
```

## Bugs
<each known fault you would bet on, plainly, dated>
~~~

- **Before the page.** Ask what it adds to the code, its help output and its
  tests. If nothing, link to them and write no page.
- **Each fact once.** A default that the code defines is generated into the
  page, or linked. It is never copied.
- **The pass.** Last, run the deletion pass on each sentence, then on each
  paragraph. The pass never cuts Bugs.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [first-sentence-identity](../../rules/first-sentence-identity.md) | Name holds what it is and what sets it apart. No adjective, no roadmap |
| [topic-sentence](../../rules/topic-sentence.md) | Each section opens with the sentence that holds its fact. An expert who reads one line finds it |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md) | One fact to a paragraph, stated in its first sentence. The pass strikes the rest if it adds nothing |
| [one-document-one-reader](../../rules/one-document-one-reader.md) | The first line names this page's reader and routes the other one |
| [five-questions](../../rules/five-questions.md) | Name, Synopsis, Description, Examples, Bugs, in that order, on every page |
| [complete-example](../../rules/complete-example.md) | Each run works as pasted on a clean machine |
| [keep-the-bugs-section](../../rules/keep-the-bugs-section.md) | Each known fault, plainly and dated. No mere suspicion on a security page |
| [one-fact-one-home](../../rules/one-fact-one-home.md) | Each fact once, at its home. Other mentions link to it |
| [no-document-for-what-the-code-records](../../rules/no-document-for-what-the-code-records.md) | A page that adds nothing to the code is not written |
| [docs-in-the-same-change](../../rules/docs-in-the-same-change.md) | The page changes in the commit that changes the behavior |
| [deprecation-notice](../../rules/deprecation-notice.md) | What stops, when, the old call above the new, and the escape hatch |
| [link-the-phrase](../../rules/link-the-phrase.md) | A citation is a link on its words, never a section name in prose |
| [one-concept-one-word](../../rules/one-concept-one-word.md) | One word for each concept. A technical term only where its exact meaning is needed, defined in a clause or a link |
| [no-foil-first](../../rules/no-foil-first.md) | Name says what it is. It never opens on what it is not |

## Where it departs

- **The same headings on every page.** [five-questions](../../rules/five-questions.md) asks for five answers. This
  style gives each page the five headings, the README included. The Clerk's Rule 13: "sections are routing".
- **The example waits.** The book scopes Rule 12 to teaching and to any document
  with examples. The Clerk's Rule 12 scopes it to teaching alone. Here the example
  comes fourth: "SYNOPSIS for the expert, EXAMPLES for everyone else".
- **The deletion test in full.** The Clerk's preface: "the deletion test is
  right for reference and commit messages and wrong for pedagogy". This style
  writes reference only, and runs the test on every paragraph. A second telling
  is struck.
- **Terms as contracts.** The book's Rule 21 asks for one word to a concept. The Clerk's Rule 21 adds "A technical term is a contract", and bars the idiom.
- **The page that adds nothing.** [no-document-for-what-the-code-records](../../rules/no-document-for-what-the-code-records.md)
  is the filter principle at the size of a file. The Clerk's Chapter I: "Each
  layer must add information, or be deleted."

## Worked example

Wrong:

```md
# colcount [build: passing] [coverage: 98%]

Welcome! colcount is not a spreadsheet and not a database. Don't worry
if CSV feels scary, you will love it.

## Usage
colcount --column NAME FILE. NAME is the header, not a number! To say
it again, always pass the header name, never its position.

Coming soon: JSON input.
```

Right:

~~~md
# colcount

This page is the reference for colcount. New to it? Start with the
[tutorial](tutorial.md).

## Name
colcount: count the distinct values in one column of a CSV file

## Synopsis
colcount --column name [--top n] file

## Description
The first row of file names the columns. `--column` selects one by its name.
colcount prints each value of that column with its row count, most common
first. `--top n` prints only the n most common values.

## Examples
```sh
$ printf 'fruit\nplum\nfig\nplum\n' > basket.csv
$ colcount --column fruit basket.csv
plum  2
fig   1
```

## Bugs
Reads the whole file into memory. A quoted field that spans two lines
counts as two rows. (Both known since 0.4.)
~~~

The pass struck the badges, the welcome, the negations, the second telling and
the roadmap. The five questions took their order.

## The test

- The first line names the reader, and routes the other one by link.
- Name, Synopsis, Description, Examples and Bugs appear, in that order.
- Each fact appears once. A value the code defines is generated or linked.
- Each technical term is needed, and defined in a clause or a link. No idiom.
- Each sentence, then each paragraph, survives the deletion pass.
- Bugs states each known fault plainly, and dates it where it can.
