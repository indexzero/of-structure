---
name: engineer-docs
description: >-
  A README or reference page in the five parts of a man page, stating what
  runs today and nothing else. Read by the operator of the software. Covers the
  five sections, the boundary line, and where history and plans go instead.
metadata:
  style: engineer
  artifact: docs
  rules: [first-sentence-identity, topic-sentence, paragraph-is-the-unit, one-document-one-reader, five-questions, complete-example, keep-the-bugs-section, say-what-it-does, one-fact-one-home, docs-in-the-same-change, changelog-for-the-operator, deprecation-notice, no-notes-for-readers-who-do-not-exist, one-concept-one-word, only-public-is-public]
---

# Engineer: the docs

## The reader

The operator of the software, who arrives with five questions and leaves when
they are answered. She runs the version she installed. How it got that way is
the maintainer's business, and the log holds it.

## The form

The mechanical form first. Five sections, in the order the reader asks.

```md
# <name>

<name> <does what>, <on what>, <within what limit>.
This page is the <reference>. For the <tutorial>, see [<the tutorial>](<link>).
<What it does not do, and what to use instead.>

## Synopsis

<every form of the invocation, one to a line>

## Description

<what it does today, one claim to a sentence, in the present tense>

## Examples

<a complete block: the command, then its output>

## Bugs

- <a current fault, dated or measured, and the way around it>
```

- **Name.** What it is, never what it is not. Then routing, then the boundary.
- **Elsewhere.** History goes to the changelog. Plans go to the tracker.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [first-sentence-identity](../../rules/first-sentence-identity.md) | Open with what it is. Never with what it is not |
| [topic-sentence](../../rules/topic-sentence.md) | Open each section with the sentence that answers its question |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md) | Give each point a paragraph. Open it with the point |
| [one-document-one-reader](../../rules/one-document-one-reader.md) | Name the reader in the first screen. Link the other away |
| [five-questions](../../rules/five-questions.md) | Answer the five questions in order: name, synopsis, description, examples, bugs |
| [complete-example](../../rules/complete-example.md) | Make the example complete. Select, paste, run |
| [keep-the-bugs-section](../../rules/keep-the-bugs-section.md) | Keep Bugs. Date or measure each entry |
| [say-what-it-does](../../rules/say-what-it-does.md) | Describe the system as it is |
| [one-fact-one-home](../../rules/one-fact-one-home.md) | Point at the home of each value. Never copy it |
| [docs-in-the-same-change](../../rules/docs-in-the-same-change.md) | Change the page in the commit that changes the behavior |
| [changelog-for-the-operator](../../rules/changelog-for-the-operator.md) | Put what changed in the changelog, never on this page |
| [deprecation-notice](../../rules/deprecation-notice.md) | Give a deprecation its four parts. Then remove the thing on the date |
| [no-notes-for-readers-who-do-not-exist](../../rules/no-notes-for-readers-who-do-not-exist.md) | Write no migration section for a version nobody ran |
| [one-concept-one-word](../../rules/one-concept-one-word.md) | One term for each concept. No idioms |
| [only-public-is-public](../../rules/only-public-is-public.md) | Name nothing private |

## Where it departs

Each departure is a command, its reason, then obedience and sin.

**Strike history from the page.** No `previously`, `used to`, `new in 2.0`.
The changelog says what changed. The Engineer: "the commit message is where
the past lives". `say-what-it-does` strikes the old behavior. The Engineer
also strikes version markers. Where `terse` gives a bug its version, the
Engineer gives it a date or a measure. Obedience:
`--limit n stops after n matches.` Sin: `New in 2.1: --limit.`

**Strike every plan.** `first-sentence-identity` keeps the roadmap off the first screen. The
Engineer keeps it off the page, with every `coming soon`, `planned` and `TODO`. A TODO is "a
tracked item that escaped tracking". In its place stands "what it refuses to do, checkable today".
Obedience: `For many files at once, use a parallel runner.` Sin: `Parallel mode soon!`

**Remove what you deprecate.** `deprecation-notice` asks for a date. The Engineer also asks for the
removal on that date: "announce, date, remove". It holds that "A deprecation that lives five years
is a lie about your intentions." Obedience: the removal lands in the version the notice named.
Sin: a notice three majors old.

From the book: its Rule 18 bars history and aspirations from comments. The
Engineer carries both bars from the comment to the page.

## Worked example

Wrong:

```md
# acme-count

acme-count is not just another line counter! New in 2.0: we now support regex
patterns, which used to need a plugin. Previously counts were per directory.

Roadmap: parallel mode is coming soon, and a web UI is planned.
TODO: document the --limit flag.
```

Right:

```md
# acme-count

acme-count counts the lines that match a pattern, one file at a time.
This page is the reference. For a first walk through, see [the tutorial](tutorial.md).
For many files at once, use a parallel runner.

## Synopsis

    acme-count [--limit n] pattern file...

## Description

Prints one line for each file: its name and its count. --limit n stops
reading a file after n matches.

## Examples

    $ printf 'ok\nfail\nok\n' > log.txt
    $ acme-count ok log.txt
    log.txt: 2

## Bugs

- A match that spans two lines counts as zero (seen 2026-11). Join such
  lines before counting.
```

The history went to the changelog and the plans to the tracker, the negation
became an identity, and the TODO became a documented flag.

## The test

- Read sentence one alone. It says what the thing is, never what it is not.
- Find the five sections, in order, in the first screen.
- Search for `previously`, `used to`, `new in`, `now`, `no longer`. None appears.
- Search for `roadmap`, `coming soon`, `planned`, `TODO`. None appears.
- Paste the example into a clean shell. It prints what the page shows.
- Read Bugs. Each entry is dated or measured, and says how to avoid it.
