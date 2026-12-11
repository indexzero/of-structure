---
name: terse-docs
description: >-
  A README or a reference page in the house style. Its reader arrives new, or
  returns for one fact. Covers the first sentence, the first screen, the order
  of sections, examples, bugs, deprecation and design documents.
metadata:
  style: terse
  artifact: docs
  rules: [first-sentence-identity, topic-sentence, paragraph-is-the-unit, one-document-one-reader, complete-example,
    five-questions, keep-the-bugs-section, deprecation-notice, one-fact-one-home,
    docs-in-the-same-change, link-the-phrase, usage-not-implementation,
    no-document-for-what-the-code-records, no-unnecessary-labels, no-foil-first,
    update-stale-code-refs, no-notes-for-readers-who-do-not-exist,
    no-false-inversion, one-concept-one-word, only-public-is-public]
---

# Terse: the docs

## The reader

A README's reader arrives new, and decides in one screen whether the thing is
hers. A reference page's reader returns for one fact, often in a hurry. Each
document serves one of them, and links the other away.

## The form

A README:

~~~md
# <name>

`<name>` <does what, to what>, <within what bound>. <What it does not do.>

`<call>(<args>)` <returns what, or throws what>.

## Usage

```sh
npm install <name>
```

```js
<the import, the setup, the call, and the printed output as comments>
```

## Bugs

<Each known fault, stated plainly, with the version that has it.>

## API

<For each call: what it does, what the caller gives, what it returns or throws.>
~~~

- **First screen.** The five answers in order: what it is, the call, what it
  returns, an example that runs as pasted, and the bugs. The rest is appendix.
  No badges, no logo, no roadmap, and no adjective without a unit.
- **A sharp tool.** For a call that deletes or overwrites, the preconditions
  come before the example.
- **Reference page.** The five questions in full, in the same order. Its first
  line routes a learner to the tutorial.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [first-sentence-identity](../../rules/first-sentence-identity.md) | The first sentence says what the thing does and what sets it apart |
| [topic-sentence](../../rules/topic-sentence.md) | Each section opens with a sentence that states its point, such as the first line of Bugs |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md) | One point to a paragraph. Its first sentence states the point, and a skim of them is the page |
| [one-document-one-reader](../../rules/one-document-one-reader.md) | A tutorial teaches and a reference page answers. Each links to the other |
| [complete-example](../../rules/complete-example.md) | The example runs as pasted, in an empty directory |
| [five-questions](../../rules/five-questions.md) | The first screen answers the five questions in order |
| [keep-the-bugs-section](../../rules/keep-the-bugs-section.md) | Known faults, stated plainly. No suspicions in security documents |
| [deprecation-notice](../../rules/deprecation-notice.md) | What stops, in which version, the old call above the new, and the escape |
| [one-fact-one-home](../../rules/one-fact-one-home.md) | A default lives in the code. The document links to it |
| [docs-in-the-same-change](../../rules/docs-in-the-same-change.md) | A change to behavior changes its document in the same diff |
| [link-the-phrase](../../rules/link-the-phrase.md) | A citation is a link on the words it supports |
| [usage-not-implementation](../../rules/usage-not-implementation.md) | The example shows a call and its output, never the internals |
| [no-document-for-what-the-code-records](../../rules/no-document-for-what-the-code-records.md) | No new document that restates built code. Link to its own docs |
| [no-unnecessary-labels](../../rules/no-unnecessary-labels.md) | A heading and a link, not `A1` or `Q7` |
| [no-foil-first](../../rules/no-foil-first.md) | The document opens with the thing, not with what it beats |
| [update-stale-code-refs](../../rules/update-stale-code-refs.md) | A note on other code names its commit once, in a footer |
| [no-notes-for-readers-who-do-not-exist](../../rules/no-notes-for-readers-who-do-not-exist.md) | No "migrating from" section for a version that nobody ran |
| [no-false-inversion](../../rules/no-false-inversion.md) | No "not X, but Y" where Y alone is the claim |
| [one-concept-one-word](../../rules/one-concept-one-word.md) | One word for each thing, on every page |
| [only-public-is-public](../../rules/only-public-is-public.md) | Every example, path and fixture is invented or public |

## Where it departs from the book

- **A pointer is a link.** The README of Rule 15 points with "(see
  config.go)". terse links the phrase to the home.
- **A version, not a year.** Rule 14 dates a fault. terse names the version
  that has it, and the reader checks it against her own.

## Worked example

Wrong:

~~~md
# ⏱️ ticks ⏱️

[![build](...)] [![coverage](...)] [![chat](...)]

Unlike other duration libraries, ticks is a blazingly fast, lightweight
toolkit for time. Coming soon: calendar math!

```js
// ...assuming you configured the parser as in the guide:
parse(input, ...)
```
~~~

Right:

~~~md
# ticks

`ticks` reads a duration such as `1h30m` and returns milliseconds. It reads no
dates and no time zones.

`parse(text)` returns a number, or throws `RangeError`.

## Usage

```sh
npm install ticks
```

```js
import { parse } from 'ticks'
console.log(parse('1h30m')) // 5400000
console.log(parse('90s')) // 90000
```

## Bugs

`ticks` has no unit for a month. `parse('1m')` is one minute, in every version.
~~~

The right one says what `ticks` does at once, runs as pasted, and names a fault.

## The test

- The first sentence says what the thing does, with no adjective that lacks a unit.
- The first screen answers the five questions in order, with an example that runs as pasted.
- A reference page answers them in full, and keeps a Bugs section.
- Each fact has one home, and every other mention links to it.
- The diff that changes the behavior changes this document.
