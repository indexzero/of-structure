---
name: auditor-commit
description: >-
  A commit message in which a hook holds the form and a reviewer with a clock
  holds the claim. Read by the engineer who bisects to it, with nothing else.
  Covers the subject clock, the disclosure test, and the instrument on each part.
metadata:
  style: auditor
  artifact: commit
  rules: [subject-address-claim, imperative-subject, falsifiable-subject, effect-not-mechanism, title-path-covers-the-diff, record-what-evaporates, nothing-the-diff-holds, problem-before-solution, conclusion-not-afternoon, address-posterity, no-hedge, trailers-exactly-spelled, one-claim-one-sentence, author-in-the-background, only-public-is-public]
---

# Auditor: the commit

## The reader

The engineer who bisects a failure two years from now and finds this commit at
the bottom. She holds the diff and the message, and can ask the author nothing.
The subject is the only line most readers ever audit.

## The form

```md
<address>: <imperative claim that the diff confirms in one minute>

<The problem: a symptom that a reader with no context believes.>

<The fix, as intent: the invariant now true. Each consequential change in
the diff is named here, with its reason.>

<Only when earned: the alternative rejected, the cost accepted, where to
look first if this is wrong.>

Not verified: <what was not run, stated as a fact>

Fixes #<n>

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
| [subject-address-claim](../../rules/subject-address-claim.md) | Address, colon, claim. Lowercase, no period, under 70 characters | lint, in a commit-msg hook |
| [imperative-subject](../../rules/imperative-subject.md) | The first word after the colon is an imperative verb | lint for the form. review for verb against noun |
| [falsifiable-subject](../../rules/falsifiable-subject.md) | The diff confirms or refutes the subject within a minute | review, with a clock. lint for the blocklist |
| [effect-not-mechanism](../../rules/effect-not-mechanism.md) | The subject says what a ten-second skim of the diff does not | review |
| [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | Every file in `git show --stat` sits under the address | lint |
| [record-what-evaporates](../../rules/record-what-evaporates.md) | Each sentence states something absent from the diff | review, sentence by sentence |
| [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | No file list, no count, no recited hunk | review |
| [problem-before-solution](../../rules/problem-before-solution.md) | Paragraph one names a symptom, not a technique | review: read it alone |
| [conclusion-not-afternoon](../../rules/conclusion-not-afternoon.md) | Every sentence has a verb. None narrates the search | lint for `first I`, `then I`. review |
| [address-posterity](../../rules/address-posterity.md) | Delete every tracker and chat log, and the why survives | review |
| [no-hedge](../../rules/no-hedge.md) | Each claim was verified, or the body says it was not | lint for the hedge words. review |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | Trailers last, one per line, spelled as the forge parses them | lint, in a commit-msg hook |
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
- The Auditor's Rule 9 puts `Fixes #4127` in one block with `Co-authored-by:`.
  On that block, `git interpret-trailers --parse` prints nothing. Here
  `Fixes #<n>` stands alone, and `Assisted-By:` lines close the message.

## Worked example

Wrong, over a diff that also caps how deep `parse()` nests:

```md
parser: cleanup

Tidied up the tokenizer and fixed a few edge cases. Should be safer now.
```

Right, the first of two commits:

```md
parser: reject input nested deeper than 64 levels

A document nested a few thousand levels deep overflowed the stack in
parse() and killed the process. One request could stop any service that
parsed untrusted input.

parse() counts depth and throws DepthError past 64 levels. The deepest
document in the test corpus nests 12 levels.

Not verified: output of the streaming writer. No test parses it.

Fixes #318

Assisted-By: acme-model <model@acme.example>
```

The second is `parser: rename the tokenizer helpers`, and its body is
`No behavior change.` The cure split the diff and named the bound that
`cleanup` hid.

## The test

- [lint] The subject is `address: claim` or a bare version. It is lowercase
  after the colon, under 70 characters, with no period and no blocklist word.
- [lint] Every file in `git show --stat` sits under the address.
- [lint] `Fixes #<n>` stands alone in its paragraph.
  `git interpret-trailers --parse` prints each `Assisted-By:` line.
- [review] Confirm the subject against the diff with a clock. Over a minute, or
  impossible, returns the commit.
- [review] Could a reader rebuild any body sentence from the diff? Strike it.
- [review] Does anything in the diff surprise a reader of the message? Name it
  in the body, or split the commit.
- [review] Delete every tracker and chat log in your head. The why survives.
