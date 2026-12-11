---
name: terse-changelog
description: >-
  A changelog in the house style: each change to the reader's world, and what
  to do about it. Its reader runs the software and is about to upgrade. Covers
  the unit, the order, renames, formats, and what stays out.
metadata:
  style: terse
  artifact: changelog
  rules: [changelog-for-the-operator, say-what-it-does, deprecation-notice,
    one-fact-one-home, link-the-phrase, docs-in-the-same-change,
    no-notes-for-readers-who-do-not-exist, one-claim-one-sentence,
    one-concept-one-word, no-hedge, only-public-is-public]
---

# Terse: the changelog

## The reader

She runs the software or calls the library, and is about to upgrade. She holds
the last release and her own code, and not the history of this one. She asks
one question: what must I do?

## The form

```md
## <version> (<date>)

- **<What breaks for the reader.> <What she must do.>**
- **<N> exports are renamed. Replace each name from the table below.**
- <What else changed for the reader, in positive form. The act, if any.>

| <last version> | <version> |
|---|---|
| `<old name>` | `<new name>` |
```

- **The unit.** A change that a user of the last release can see: an export,
  an option, a default, a file format, an error. Never a PR or a commit.
- **The net change.** Compare the release with the last one, not each PR with
  its parent. A state that a later PR in the release replaced reached no
  reader. It gets no entry.
- **One entry for each act.** Changes that ask one act of the reader are one
  entry. Three structs whose bytes change are one entry, with one migration.
- **Breaks first, in bold.** Each break names what the reader must do, in the
  same entry.
- **Renames.** Three or more are a table, one row for each old name and its
  new one.
- **Out.** Refactors, tests, CI and moves inside the code. No reader sees them. The motivation
  of a change decides, as [Which changes owe an entry](../../rules/changelog-for-the-operator.md#which-changes-owe-an-entry) lists.
- **Links.** A link to the docs or to the PRs is evidence. It sits on the words
  it supports, and never stands for an entry.

## When to write it

At release, from the public surface. Diff it against the last tag: exports,
options, defaults, formats and errors. A repository that keeps an `Unreleased`
section edits it in the PR that makes the change. A PR that replaces an earlier
entry rewrites that entry, and adds no second one.

Before the first release, write no changelog. Its first entry is that release.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [changelog-for-the-operator](../../rules/changelog-for-the-operator.md) | Each entry is a change to the reader's world, and what to do about it |
| [say-what-it-does](../../rules/say-what-it-does.md) | The new behavior, in positive form. An old name appears where her code holds it |
| [deprecation-notice](../../rules/deprecation-notice.md) | What stops, the version it stops in, and what replaces it |
| [one-fact-one-home](../../rules/one-fact-one-home.md) | A format lives in its reference. The entry links to it |
| [link-the-phrase](../../rules/link-the-phrase.md) | The link sits on the words that a reader questions |
| [docs-in-the-same-change](../../rules/docs-in-the-same-change.md) | The PR that changes the reader's world edits the `Unreleased` section |
| [no-notes-for-readers-who-do-not-exist](../../rules/no-notes-for-readers-who-do-not-exist.md) | No changelog before the first release. After it, every break is owed |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | One claim to a sentence. An entry holds the change, then the act |
| [one-concept-one-word](../../rules/one-concept-one-word.md) | The word that the API uses, in every entry |
| [no-hedge](../../rules/no-hedge.md) | No "should be compatible". Say what a run showed |
| [only-public-is-public](../../rules/only-public-is-public.md) | No name or number from a private repository |

## Where it departs from the book

- **Positive form.** The book's changelog line reads
  `Dates before 1970 no longer parse as errors.` terse writes
  `parse() accepts dates before 1970.` The release heading already says that
  it changed.
- **Bold for a break.** The book does not mark a break. terse bolds it and
  puts it first, where the reader looks for her acts.

## Worked example

Wrong, for an invented library, `queuelet`, that keeps a job queue in files:

```md
## 0.4.0

- Add `retries` option to `enqueue()` (#41)
- Refactor the encoder (#42)
- Change the bytes of `Header` (#43)
- Change the bytes of `Job` (#44)
- Rename `retries` to `attempts` (#45)
- Move CI to a new runner (#46)
- Change the bytes of `Ack` (#47)
- Renamed `open` to `openQueue`, and `close` to `closeQueue`, since the old
  names clashed with file handles, and `Queue.push` to ... (300 more words)
- Change the default `flushInterval` (#49)
```

Right:

```md
## 0.4.0 (2027-03-02)

- **[Queue files](docs/format.md) from 0.3 do not open. Drain each queue with
  0.3, or run `queuelet convert <dir>`, before you upgrade.**
- **Four exports are renamed. Replace each name from the table below.**
- The default `flushInterval` is 1000 ms. Pass `flushInterval: 50` to keep the
  rate of 0.3.
- `enqueue()` takes `attempts`: the times a job runs before it fails.

| 0.3 | 0.4 |
|---|---|
| `open` | `openQueue` |
| `close` | `closeQueue` |
| `Queue.push` | `Queue.enqueue` |
| `Queue.shift` | `Queue.take` |
```

The right one has one entry for each act, breaks first and in bold, and the
renames in a table.

## The test

- Each entry names a change that a user of the last release can see.
- No entry describes a state that a later change in the release replaced.
- Changes that ask one act of the reader share one entry.
- Each break is bold, comes first, and names what the reader must do.
- Renames sit in a table of old and new names.
