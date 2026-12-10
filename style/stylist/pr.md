---
name: stylist-pr
description: >-
  A pull request in the Stylist's voice, for the reviewer this week and the log
  after a squash. It states the change, its reason and its price in plain
  sentences. Covers the lede in prose, the ledger of who pays, and the earned line.
metadata:
  style: stylist
  artifact: pr
  rules: [mark-the-motivation, body-opens-with-the-change, lede-first, name-the-operation, falsifiable-subject, effect-not-mechanism,
    subject-address-claim, title-path-covers-the-diff, squash-joins-the-targets, problem-before-solution, paragraph-is-the-unit, topic-sentence,
    record-what-evaporates, conclusion-not-afternoon, address-posterity, nothing-the-diff-holds, one-fact-one-home, usage-not-implementation,
    trailers-exactly-spelled, author-in-the-background, earn-the-aphorism, no-hedge, no-false-inversion, one-claim-one-sentence,
    say-what-it-does, one-motivation-per-change, state-the-delta]
---

# Stylist: the PR

## The reader

The reviewer reads it this week, with the diff open beside it. Where the forge
squashes, the body becomes the commit body on the main branch. There the
engineer who bisects to it, years later, reads it with no one to ask.

## The form

```md
<title: the operation of the diff, or else its effect. Lowercase, imperative, falsifiable>

<marks: only those the motivation owes, such as Depends on OWNER/REPO#NN>

<lede: the change, as an order, a verb that completes the title, or the system with "now". Then, optional, each further thing it does, one sentence each>

<before, optional: the problem, why it was needed, stated so a stranger believes it>

<after, optional: the invariant, what holds that did not, and what it costs>

<suspect, optional: if this regresses, where to look first>

<earned line, optional: one sentence that compresses the paragraphs above>

<usage, optional: the house details block, a call and the output it printed>

Fixes: #<n>
<!-- metadata.txt

Assisted-By: <model> <address>
```

The title and the lede are always there. Every other part is optional. It stays only if cutting it would
cost a reader more than it saves the writer: a question that nothing else answers. The before and the
after are the delta, owed as the motivation decides. Usage comes when a caller gains a call, in [the house `<details>` block](../terse/pr.md#the-form), linked
here and not copied. The closer is the house's too. The Stylist's Rule 9 makes trailers `the one part of the message where style is forbidden`.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md), [mark-the-motivation](../../rules/mark-the-motivation.md) | One motivation, shown as its mark. Everything the lede names serves it, and a second motivation is a second PR |
| [body-opens-with-the-change](../../rules/body-opens-with-the-change.md) | The lede opens with the change: an order, a verb that completes the title, or the system with "now". It never names the PR |
| [lede-first](../../rules/lede-first.md) | The first paragraph names everything the change does, one sentence each |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md), [topic-sentence](../../rules/topic-sentence.md) | The before, the after and the suspect each have a paragraph, opened by its point |
| [name-the-operation](../../rules/name-the-operation.md), [falsifiable-subject](../../rules/falsifiable-subject.md), [effect-not-mechanism](../../rules/effect-not-mechanism.md) | A title the diff can confirm. It names the operation of the diff, or else what a reader can rely on |
| [subject-address-claim](../../rules/subject-address-claim.md), [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md), [squash-joins-the-targets](../../rules/squash-joins-the-targets.md) | Where the forge squashes, `path:` and the claim, if one path covers the diff |
| [problem-before-solution](../../rules/problem-before-solution.md), [state-the-delta](../../rules/state-the-delta.md) | A paragraph of problem, believed by a stranger, is the before. The invariant is the after, in sentences, when [the motivation owes a delta](../../rules/state-the-delta.md#when-a-delta-is-owed) |
| [record-what-evaporates](../../rules/record-what-evaporates.md), [address-posterity](../../rules/address-posterity.md) | The why, the price and the suspect. Nothing to the reviewer, and no why left on the forge |
| [conclusion-not-afternoon](../../rules/conclusion-not-afternoon.md) | Complete sentences in order of importance. A derivation stays when the fix looks wrong without it |
| [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md), [one-fact-one-home](../../rules/one-fact-one-home.md) | No limit, count or file list from the diff. A fact with a home gets a link |
| [usage-not-implementation](../../rules/usage-not-implementation.md), [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | A call, and the output a run printed. `Fixes: #<n>` on the line above the closer, `Assisted-By:` inside it |
| [author-in-the-background](../../rules/author-in-the-background.md), [no-hedge](../../rules/no-hedge.md) | Blunt about the code, silent about its authors. Say plainly what was not run |
| [earn-the-aphorism](../../rules/earn-the-aphorism.md), [no-false-inversion](../../rules/no-false-inversion.md) | One earned line at most. A "not X" clause only where a reader believes X |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md), [say-what-it-does](../../rules/say-what-it-does.md) | Weighed below the ledger and the problem paragraph. See below |

## Where it departs

From [`terse`](../terse/pr.md), the house style. Each quote is from
[the Stylist's draft](../../skills/elements-of-documentation/bundle/drafts/the-stylist.md).

- **Sentences, not labels.** `terse` follows its change with a fragment for each thing, and labels
  its delta. Here the complete sentences of `conclusion-not-afternoon` win, the before and the after too.
  Rule 7: `A fragment gestures at a claim without making one.`
- **A paragraph of problem.** `terse` gives the before a sentence or two, after the list. Here
  `problem-before-solution` holds, for the commit body this becomes. Rule 6: `A body that opens with the fix is a proof with no theorem.`
- **A ledger, not a cap.** `terse` caps a sentence at 25 words and one claim. Here `one-claim-one-sentence`
  gives way when a cut moves the cost to the reader. A semicolon may join a claim to its reason. The dash
  stays out. Rule 11: `Verbosity is cost-shifting too`. Rule 22: `Default to the plain long sentence.`
- **One earned line.** `terse` writes none. This style allows one, last, under
  `earn-the-aphorism`. Rule 22: `placed where nothing load-bearing stands`.
- **A path in a squashed title.** `terse` drops the path from every PR title. Where the title is the
  subject on the main branch, it takes the subject's form. Rule 1: `Uniformity, at that scale, is elegance.`

From [the book](../../skills/elements-of-documentation/bundle/the-elements-of-documentation.md), it promotes the optional
paragraph of Rule 6 on what to look at if the change proves wrong. It is the suspect, as in the Stylist's Rule 8:
`If this regresses, the suspect is ...`. The risk of this style is length, and Sin 15 is its guard:
`style does not save you; verification saves you.`

## Worked example

Wrong:

```md
Fix BOM bug

This PR:
- handle BOM in parser, see #212 for context

Please review carefully, this should fix the 3 files from the issue.
```

Right:

```md
parser: accept files that begin with a byte-order mark

Drop one byte-order mark from the start of the input, before the
parser reads the first key.

Editors that save with a byte-order mark write it as the first
character of the file. Before this change, the parser took it for
part of the first key, and every lookup of that key missed without an
error, because the key it held was not the key the file showed.

After it, a file that begins with a mark parses as any other file
does, and a lookup of its first key succeeds. A mark anywhere else is
a character, as it always was. A file without a mark pays one comparison.

If a file that parsed before this change fails after it, suspect the
check at the start; it is the one new branch every file passes.

A mark is a signature at the start of a file and a character
everywhere else.

<!-- metadata.txt

Assisted-By: Example Model 4 <noreply@example.com>
```

The rewrite opens with the change, then gives the before, the after, the
price and the suspect, in sentences true in the log.

## The test

- The title names the operation of the diff, or else a claim that a reviewer can check against the diff in a minute.
- After the marks, the first sentence states the change: an order, a verb that completes the title, or the system with "now". It could not have been true before the change.
- The message names one motivation, shows its mark, and gives the delta that its rule owes.
- Every sentence has a subject and a verb. None speaks to the reviewer, and none
  turns false or sends its why to the forge once it sits in the log.
- For each paragraph, name who pays if it goes. If only the writer pays, it goes.
- At most one aphorism. Delete it, and if a fact goes with it, write the fact plainly.
- The closer matches the house form, character for character.
