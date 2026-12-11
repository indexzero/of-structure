---
name: auditor-commit
description: >-
  A commit message in which a hook holds the form and a reviewer with a clock
  holds the claim. Read by the engineer who bisects to it, with nothing else.
  Covers the subject clock, the marks, the disclosure test, and the instrument on each part.
metadata:
  style: auditor
  artifact: commit
  rules: [one-motivation-per-change, mark-the-motivation, subject-address-claim, title-path-covers-the-diff, imperative-subject, falsifiable-subject, name-the-operation, effect-not-mechanism, body-opens-with-the-change, state-the-delta, problem-before-solution, record-what-evaporates,
    nothing-the-diff-holds, usage-not-implementation, paragraph-is-the-unit, topic-sentence, conclusion-not-afternoon, address-posterity, author-in-the-background, no-hedge, one-claim-one-sentence, trailers-exactly-spelled, only-public-is-public]
---

# Auditor: the commit

## The reader

The engineer who bisects a failure two years from now and finds this commit at
the bottom. She holds the diff and the message, and can ask the author nothing.
The subject is the only line most readers ever audit.

## The form

```md
<address>: <the operation of the diff, or else an imperative claim that the diff confirms in one minute>

<Marks, only those the motivation owes: Depends on OWNER/REPO#NN, This reverts commit <sha>.>

<The change: an order, a verb that completes the subject, or the system with "now". The diff can refute it.>

- <Optional. One line for each further thing, in the imperative, when it does several.>

<Optional. Before: the problem, a symptom that a reader with no context believes.>

<Optional. After: the fix, as intent: the invariant now true. Each consequential
change in the diff is named here, with its reason.>

<Optional, only when earned: the alternative rejected, the cost accepted, where to
look first if this is wrong.>

<Optional. Not verified: what was not run, stated as a fact>

    <Optional, only when a caller gains a call: the call, and the output its run printed>

Fixes: #<n>
Assisted-By: <model> <address>
```

- **Subject.** Lowercase after the colon, no period, under 70 characters.
- **Body.** Owed when a competent reader of the diff still has a question.
  Measure the debt by the consequence of the diff, never by its size.
- **Disclosure.** Nothing in the diff surprises a reader of the message. A
  one-character change to a bound gets its sentence.
- **Optional.** Each part after the change, by the test of the body above. `Not verified:` is one line, only when something was left unchecked.
- **Release.** The bare version, `1.4.0`, with no body and no trailer.
- **Squash.** Where the repository squashes, the PR title and body become this
  message. The title keeps the project's form, and the same hook holds it.

## The rules it applies

| Rule | What it asks of this artifact | Held by |
|---|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md), [mark-the-motivation](../../rules/mark-the-motivation.md) | One motivation, shown as its mark. A diff that holds a second, such as a rename beside a new bound, splits. A rider takes one `nit:` line | review: name the motivation in one word. lint for `follows`, `to match` |
| [subject-address-claim](../../rules/subject-address-claim.md), [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | Address, colon, claim. Lowercase, no period, under 70 characters. Every file in `git show --stat` sits under the address | lint, in a commit-msg hook |
| [imperative-subject](../../rules/imperative-subject.md), [falsifiable-subject](../../rules/falsifiable-subject.md) | An imperative verb follows the colon. The diff confirms or refutes the subject within a minute | lint for the form and the blocklist. review, with a clock |
| [name-the-operation](../../rules/name-the-operation.md), [effect-not-mechanism](../../rules/effect-not-mechanism.md) | The verb is the operation of the diff: rename, move, bump, support, update, revert. When none fits, the subject says what a ten-second skim of the diff does not | review |
| [body-opens-with-the-change](../../rules/body-opens-with-the-change.md) | After the marks, the first sentence states the change: an order, a verb that completes the subject, or the system with "now" | lint for an opener that names the commit. review: cover the rest |
| [state-the-delta](../../rules/state-the-delta.md), [problem-before-solution](../../rules/problem-before-solution.md) | `Before:` and `After:` follow the change, when [the motivation owes them](../../rules/state-the-delta.md#when-a-delta-is-owed). The before names a symptom, not a technique. A refactor claims "No behavior change." | review: read the before alone, then strike it and judge the change |
| [record-what-evaporates](../../rules/record-what-evaporates.md), [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md), [usage-not-implementation](../../rules/usage-not-implementation.md) | Past the change, each sentence states something absent from the diff. No file list, no count, no recited hunk. Code is a call and its output | review, sentence by sentence |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md), [topic-sentence](../../rules/topic-sentence.md) | The before, the after and the cost each have a paragraph, opened by its point | review: read the first sentences alone |
| [conclusion-not-afternoon](../../rules/conclusion-not-afternoon.md), [address-posterity](../../rules/address-posterity.md), [author-in-the-background](../../rules/author-in-the-background.md) | Every sentence has a verb. None narrates the search. Delete every tracker and chat log, and the why survives. Each judgment names code, never a person | lint for `first I`, `then I`. review |
| [no-hedge](../../rules/no-hedge.md), [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | Each claim was verified, or the body says it was not. One claim to a sentence, 25 words at most | lint for the hedge words and the length. review |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md), [only-public-is-public](../../rules/only-public-is-public.md) | `Fixes: #<n>` and `Assisted-By:` last, one per line, spelled as each machine parses them. No private name | lint, in a commit-msg hook, and a grep for each private name |

## Where it departs

From `terse`:

- **Each part names what holds it.** `terse` runs two machine checks by hand.
  The Auditor wires `subject-address-claim`, `trailers-exactly-spelled` and
  `title-path-covers-the-diff` into a commit-msg hook: "Trailer grammar is a
  regular language". A human is never spent on them again.
- **Disclosure outranks brevity.** `terse` cuts what the diff holds. The
  Auditor also asks: "Does anything in the diff surprise a reader of the
  message?" It weighs `nothing-the-diff-holds` lower for a consequential line.
  The diff shows the new bound, and the body says why it moved.
- **What was not run has a label.** `terse` says it plainly, by `no-hedge`.
  The Auditor asks of each hedge "verified or not?" The answer no goes on a
  line that opens `Not verified:`, which a grep finds.
- **"No behavior change" is a claim.** The Auditor carries
  `falsifiable-subject` into the body: "a claim, checkable, like any other". A
  refactor states it, and an unchanged test suite that passes is its instrument.

From the book:

- The book writes `falsifiable-subject` for triage. The Auditor adds the
  security reader: "the subject is the only line most auditors will ever
  read". A subject that hides a widened bound is "a lie by omission".
- The book counts five machine-held rules. This style holds the subject form, the address,
  the trailers and the prose rules by lint. Review keeps the claim, the why and the disclosure.
- The Auditor's Rule 9 puts `Fixes #4127`, with no colon, in one block with
  `Co-authored-by:`. On that block, `git interpret-trailers --parse` prints
  nothing. Here `Fixes: #<n>` takes its colon, beside the `Assisted-By:` lines.

## Worked example

Wrong, over a diff that also caps how deep `parse()` nests:

```md
parser: cleanup

Tidied up the tokenizer and fixed a few edge cases. Should be safer now.
```

Right, the first of two commits:

```md
parser: reject input nested deeper than 64 levels

Count the depth in parse(), and throw DepthError past 64 levels.

Before: a document nested a few thousand levels deep overflowed the
stack in parse() and killed the process. One request could stop a
service that parses untrusted input.

After: parse() rejects a document nested past 64 levels. The deepest
document in the test corpus nests 12 levels.

Not verified: output of the streaming writer. No test parses it.

Fixes: #318
Assisted-By: acme-model <model@acme.example>
```

The second is `parser: rename the tokenizer helpers`, and its body is the mark
`No behavior change.` The cure split the diff by motivation. It gave the fix
its delta, and named the bound that `cleanup` hid.

## The test

- [lint] The subject is `address: claim` or a bare version: lowercase after the colon, under 70
  characters, no period, no blocklist word. Every file in `git show --stat` sits under the address.
- [lint] `git interpret-trailers --parse` prints `Fixes:`, if any, and each `Assisted-By:` line.
- [review] Read the first sentence after the marks. Could it have been true before the change? Then it is a preamble.
- [review] Confirm the subject against the diff with a clock. Over a minute, or
  impossible, returns the commit. A rename, a move or a bump names its operation.
- [review] The message names one motivation, shows its mark, and gives the delta that its rule owes. Each slot after the opening stays only if, struck, it leaves a reader of the diff a question that nothing else answers.
- [review] Could a reader rebuild any body sentence from the diff? Strike it. Without the tracker and chat log, the why survives.
- [review] Does anything in the diff surprise a reader of the message? Name it
  in the body, or split the commit.
