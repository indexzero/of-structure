---
name: stylist-commit
description: >-
  A commit message in the Stylist's voice, for the engineer who bisects to it
  years later and cannot ask. It records the change, the why, its price, and
  where to look if it fails. Covers the subject as form, the body as a ledger, and the suspect.
metadata:
  style: stylist
  artifact: commit
  rules: [subject-address-claim, title-path-covers-the-diff, imperative-subject, falsifiable-subject, name-the-operation,
    effect-not-mechanism, mark-the-motivation, body-opens-with-the-change, record-what-evaporates, problem-before-solution,
    paragraph-is-the-unit, topic-sentence, conclusion-not-afternoon, address-posterity, trailers-exactly-spelled,
    nothing-the-diff-holds, one-concept-one-word, usage-not-implementation, author-in-the-background, no-hedge,
    earn-the-aphorism, one-claim-one-sentence, say-what-it-does, one-motivation-per-change, state-the-delta]
---

# Stylist: the commit

## The reader

The reader is the engineer at midnight, two years on, who bisects a failure to
this commit. She holds the diff and the log, and cannot ask the author anything.
The why, the price and the suspect exist only here.

## The form

```text
<path>: <the operation of the diff, or else its effect. Imperative, lowercase, no period>

<marks: only those the motivation owes, such as Depends on OWNER/REPO#NN>

<lede: the change, as an order, a verb that completes the subject, or the system with "now". Then, optional, each further thing, one sentence each>

<before, optional: the problem, what was wrong, stated so a stranger believes it>

<after, optional: the invariant, what holds that did not, and the price accepted>

<suspect, optional: if this regresses, where to look first>

<earned line, optional: the short version for the log>

<usage, optional: an indented call and the output a run printed, when a caller gains a call>

Fixes: #<n>
Assisted-By: <model> <address>
```

- **Subject.** It carries no voice. It greps beside five hundred others.
- **Body.** Owed when a reader of the diff would still have a question. A typo
  fix owes none, and its empty body is the standard, applied.
- **Each part after the lede.** Optional. It stays only if cutting it moves the
  cost from the writer to her: a question that nothing else answers.
- **Trailers.** `Fixes: #<n>` and `Assisted-By:`, together in the last paragraph,
  as the house spells them. A release commit is the bare version, alone.
- **Squash.** Where the forge squashes, the PR lands as this message. The
  [Stylist PR](pr.md) is written to land in this form.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md), [mark-the-motivation](../../rules/mark-the-motivation.md) | One motivation to a commit, shown as its mark. A second motivation is a second commit, with a ledger of its own |
| [subject-address-claim](../../rules/subject-address-claim.md), [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | `path:`, then the claim. The path covers every changed file |
| [imperative-subject](../../rules/imperative-subject.md), [falsifiable-subject](../../rules/falsifiable-subject.md), [name-the-operation](../../rules/name-the-operation.md), [effect-not-mechanism](../../rules/effect-not-mechanism.md) | The act, named in terms the diff can confirm: its operation where one fits, such as a rename. Else what she can rely on, unless the mechanism is the warning |
| [body-opens-with-the-change](../../rules/body-opens-with-the-change.md) | The lede opens with the change: an order, a verb that completes the subject, or the system with "now". It never names the commit |
| [record-what-evaporates](../../rules/record-what-evaporates.md), [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | The why, the price accepted and the suspect. Never the diff in prose. No file list, renamed symbol or count of tests |
| [problem-before-solution](../../rules/problem-before-solution.md), [state-the-delta](../../rules/state-the-delta.md) | After the lede, the before makes a stranger believe the problem. The after states the invariant, when [the motivation owes a delta](../../rules/state-the-delta.md#when-a-delta-is-owed) |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md), [topic-sentence](../../rules/topic-sentence.md) | The before, the after and the suspect each have a paragraph, opened by its point |
| [conclusion-not-afternoon](../../rules/conclusion-not-afternoon.md), [address-posterity](../../rules/address-posterity.md), [author-in-the-background](../../rules/author-in-the-background.md), [no-hedge](../../rules/no-hedge.md) | Order of importance. A derivation stays when the fix looks insane without it. No note to the reviewer. Blunt about the code, silent about people. Say what a run showed |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | Trailers last, one to a line, in the machine's spelling: `Fixes: #<n>` with its colon |
| [one-concept-one-word](../../rules/one-concept-one-word.md), [usage-not-implementation](../../rules/usage-not-implementation.md) | One name for each thing, the name the code uses. Code in the body is a call and the output a run printed |
| [earn-the-aphorism](../../rules/earn-the-aphorism.md) | One short version for the log, after the explanation it compresses |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md), [say-what-it-does](../../rules/say-what-it-does.md) | Weighed below the ledger and the problem paragraph. See below |

## Where it departs

From [`terse`](../terse/commit.md), the house style. Each quote is from
[the Stylist's draft](../../skills/elements-of-documentation/bundle/drafts/the-stylist.md).

- **A paragraph of problem.** `terse` departs from the book, and labels one or two sentences of fault as its before.
  This style returns to the book: the before is a paragraph of sentences. The past belongs in the commit, and
  `say-what-it-does` yields to `problem-before-solution` here.
  Rule 6: `Paragraph one earns the reader's belief that a problem exists`. Rule 18: `The commit message is where the past lives`.
- **A reason beside its claim.** `terse` splits every "so" and semicolon into two sentences. This
  style keeps a reason in the sentence of its claim when she could not supply it herself.
  `one-claim-one-sentence` gives way to that test. The dash stays out. Rule 22: `Default to the plain long sentence.`
- **The suspect.** `terse` ends on the trap, or the way not taken, which looks back. The suspect
  looks ahead, to the night she bisects to this commit.
  Rule 8: `If this regresses, the suspect is the reordering of close() and release()`.
- **The short version for the log.** `terse` writes no aphorism. This style allows one, after the
  explanation it compresses, before the trailers. Rule 22: `when a sentence can carry a chapter`.

It keeps the house subject and trailers. Rule 1: `Write subjects that grep well.`
Rule 9: `style is forbidden and conformance is the whole virtue`.

From [the book](../../skills/elements-of-documentation/bundle/the-elements-of-documentation.md),
it names one part. The book's Rule 6 makes what to look at if the change proves wrong an optional
third paragraph. Here that is the suspect, with a paragraph of its own. The risk of this style is
length, and Sin 15, the Confident Essay, is its guard: `verification saves you.`

## Worked example

Wrong:

```text
Updated cache eviction

Changed evict() in cache.js to count bytes instead of entries.
Renamed maxEntries to maxBytes and updated the tests. Should fix
the memory issue people were seeing.
```

Right:

```text
cache: bound memory by the bytes held

Evict by the bytes the cache holds, under a maxBytes limit that
replaces maxEntries.

Before this change, the cache evicted by entry count, and a count says
nothing about memory when one entry is a short string and the next is
a whole response body. Two processes with the same limit held memory
two hundred times apart, depending only on what they cached.

After it, the cache holds no more memory than its limit. It drops its
oldest entries until what it holds fits under maxBytes, and it refuses
an entry larger than the limit; the price is one length read on every insert.

If the hit rate falls after this change, suspect maxBytes: a limit
sized for a count of small entries holds few large ones.

Short version for the log: bound the thing you run out of.

Fixes: #318
Assisted-By: <model> <address>
```

The rewrite trades a recital and a hedge for the change, the delta, the price,
the suspect, and a line the log can quote.

## The test

- `git show --stat` lists only files under the subject's path, or their tests. The trailers are last, spelled exactly.
- After the marks, the first sentence states the change: an order, a verb that completes the subject, or the system with "now". It could not have been true before the change.
- The message names one motivation, shows its mark, and gives the delta that its rule owes.
- The before makes a stranger believe the problem, with no afternoon in it.
- No sentence recites the diff, speaks to the reviewer, or leaves its why on the forge.
- For each paragraph, name who pays if it goes. If only the writer pays, it goes.
- At most one aphorism. If deleting it loses a fact, write the fact plainly.
