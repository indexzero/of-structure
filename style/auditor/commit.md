---
name: auditor-commit
description: >-
  A commit message in which a hook holds the form and a reviewer with a clock
  holds the claim. Read by the engineer who bisects to it, with nothing else.
  Covers the subject clock, the disclosure test, and the instrument on each part.
metadata:
  style: auditor
  artifact: commit
  rules: [one-motivation-per-change, subject-address-claim, imperative-subject, falsifiable-subject, effect-not-mechanism, title-path-covers-the-diff, topic-sentence, state-the-delta, record-what-evaporates, nothing-the-diff-holds, problem-before-solution, paragraph-is-the-unit, conclusion-not-afternoon, address-posterity, no-hedge, trailers-exactly-spelled, one-claim-one-sentence, author-in-the-background, only-public-is-public]
---

# Auditor: the commit

## The reader

The engineer who bisects a failure two years from now and finds this commit at
the bottom. She holds the diff and the message, and can ask the author nothing.
The subject is the only line most readers ever audit.

## The form

```md
<address>: <imperative claim that the diff confirms in one minute>

<Topic sentence: who acts, what it does, and why that matters. The diff can refute it.>

<Before: the problem, a symptom that a reader with no context believes.>

<After: the fix, as intent: the invariant now true. Each consequential
change in the diff is named here, with its reason.>

<Only when earned: the alternative rejected, the cost accepted, where to
look first if this is wrong.>

Not verified: <what was not run, stated as a fact>

Fixes: #<n>
Assisted-By: <model> <address>
```

- **Subject.** Lowercase after the colon, no period, under 70 characters.
- **Body.** Owed when a competent reader of the diff still has a question.
  Measure the debt by the consequence of the diff, never by its size.
- **Disclosure.** Nothing in the diff surprises a reader of the message. A
  one-character change to a bound gets its sentence.
- **`Not verified:`** One line, only when something was left unchecked.
- **Release.** The bare version, `1.4.0`, with no body and no trailer.
- **Squash.** Where the repository squashes, the PR title and body become this
  message. The title keeps the project's form, and the same hook holds it.

## The rules it applies

| Rule | What it asks of this artifact | Held by |
|---|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md) | One motivation. A diff that holds a second, such as a rename beside a new bound, splits | review: name the motivation in one word |
| [subject-address-claim](../../rules/subject-address-claim.md) | Address, colon, claim. Lowercase, no period, under 70 characters | lint, in a commit-msg hook |
| [imperative-subject](../../rules/imperative-subject.md), [falsifiable-subject](../../rules/falsifiable-subject.md) | An imperative verb follows the colon. The diff confirms or refutes the subject within a minute | lint for the form and the blocklist. review, with a clock |
| [effect-not-mechanism](../../rules/effect-not-mechanism.md) | The subject says what a ten-second skim of the diff does not | review |
| [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | Every file in `git show --stat` sits under the address | lint |
| [topic-sentence](../../rules/topic-sentence.md) | The first line of the body names the actor and the point | lint for an opener that names the commit. review: cover the rest |
| [state-the-delta](../../rules/state-the-delta.md) | `Before:` and `After:` follow the topic sentence, when [the motivation owes them](../../rules/state-the-delta.md#when-a-delta-is-owed). A refactor claims "No behavior change." | review: strike the before, and judge the change |
| [record-what-evaporates](../../rules/record-what-evaporates.md), [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | Each sentence states something absent from the diff. No file list, no count, no recited hunk | review, sentence by sentence |
| [problem-before-solution](../../rules/problem-before-solution.md) | After the topic sentence, the before names a symptom, not a technique | review: read it alone |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md) | The before, the after and the cost each have a paragraph, opened by its point | review: read the first sentences alone |
| [conclusion-not-afternoon](../../rules/conclusion-not-afternoon.md) | Every sentence has a verb. None narrates the search | lint for `first I`, `then I`. review |
| [address-posterity](../../rules/address-posterity.md) | Delete every tracker and chat log, and the why survives | review |
| [no-hedge](../../rules/no-hedge.md) | Each claim was verified, or the body says it was not | lint for the hedge words. review |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | `Fixes: #<n>` and `Assisted-By:` last, one per line, spelled as each machine parses them | lint, in a commit-msg hook |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | One claim to a sentence, 25 words at most | lint |
| [author-in-the-background](../../rules/author-in-the-background.md) | Each judgment names code, never a person | review |
| [only-public-is-public](../../rules/only-public-is-public.md) | No private name | lint, a grep for each private name |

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
- The book counts five machine-held rules. This style holds the subject form,
  the address, the trailers and the prose rules by lint. Review keeps the
  claim, the why and the disclosure.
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

parse() rejects a document nested past 64 levels, which keeps one
request from stopping a service that parses untrusted input.

Before: a document nested a few thousand levels deep overflowed the
stack in parse() and killed the process.

After: parse() counts depth and throws DepthError past 64 levels. The
deepest document in the test corpus nests 12 levels.

Not verified: output of the streaming writer. No test parses it.

Fixes: #318
Assisted-By: acme-model <model@acme.example>
```

The second is `parser: rename the tokenizer helpers`, and its body is
`No behavior change.` The cure split the diff by motivation. It gave the
fix its delta, and named the bound that `cleanup` hid.

## The test

- [lint] The subject is `address: claim` or a bare version: lowercase after the colon, under 70
  characters, no period, no blocklist word. Every file in `git show --stat` sits under the address.
- [lint] `git interpret-trailers --parse` prints `Fixes:`, if any, and each `Assisted-By:` line.
- [review] Cover all below the topic sentence. From it and the subject, say what changed and why.
- [review] Confirm the subject against the diff with a clock. Over a minute, or
  impossible, returns the commit.
- [review] The message names one motivation, and gives the delta that its rule owes.
- [review] Could a reader rebuild any body sentence from the diff? Strike it. Without the tracker and chat log, the why survives.
- [review] Does anything in the diff surprise a reader of the message? Name it
  in the body, or split the commit.
