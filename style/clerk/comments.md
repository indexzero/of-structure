---
name: clerk-comments
description: >-
  The code comment as a contract in the record. A comment filters the code below
  it, and is struck if it adds nothing. Covers preconditions, placement, the home
  of every other fact, and the deletion pass on a block comment.
metadata:
  style: clerk
  artifact: comments
  rules: [comment-what-code-cannot-say, prose-at-the-interface, sign-the-cliffs,
    one-fact-one-home, nothing-the-diff-holds, no-justify-unused, say-what-it-does,
    one-claim-one-sentence, one-concept-one-word, update-stale-code-refs]
---

# Clerk: the code comment

## The reader

A caller reads only the declaration, and writes a call from it. A maintainer
reads the code, its tests and the log. From the comment she wants only what none
of those hold.

## The form

~~~md
On the declaration, the contract, in the present tense:
  <Returns ...> <The caller must ...> <On failure ...>

At a line, only an invariant a maintainer would never guess:
  <The constraint, and what depends on it.>
~~~

Every other fact has a home that is not a comment:

| Fact | Its home |
|---|---|
| Why the code changed, and the trap it avoids | The commit message |
| What the code used to do | git history |
| Work not done | The issue tracker |
| A behavior a test can pin | The test |
| What the line does | The line |

A block comment over ten lines gets the deletion pass: each sentence, then each
paragraph. Teaching code is out of scope. There narration is licensed, by
Ritchie's confession.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [comment-what-code-cannot-say](../../rules/comment-what-code-cannot-say.md) | A comment adds what the code, its tests and the log do not hold |
| [prose-at-the-interface](../../rules/prose-at-the-interface.md) | Preconditions or silence. The contract sits on the declaration |
| [sign-the-cliffs](../../rules/sign-the-cliffs.md) | An unguessable invariant, at the exact line. No trap story |
| [one-fact-one-home](../../rules/one-fact-one-home.md) | A fact a test can pin lives in the test. The comment is not a second home |
| [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | No comment restates the line below it |
| [no-justify-unused](../../rules/no-justify-unused.md) | A comment that defends unused code is a delete order |
| [say-what-it-does](../../rules/say-what-it-does.md) | Present tense, as a contract: "returns", never "now returns" |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | One claim to a sentence |
| [one-concept-one-word](../../rules/one-concept-one-word.md) | The comment uses the word the code uses |
| [update-stale-code-refs](../../rules/update-stale-code-refs.md) | A comment that cites other code names a symbol, not a line |

## Where it departs

- **Preconditions or silence, everywhere.** The book's Rule 17 asks it of the
  interface. The Clerk's Rule 16 asks it of every comment. This style writes a
  line comment only for an invariant a maintainer would never guess. The
  Clerk's Rule 17: "preconditions or silence".
- **The trap goes to the log.** [sign-the-cliffs](../../rules/sign-the-cliffs.md)
  permits one sentence on the shape of a trap. This style puts it in the commit
  message, and pins the fact with a test. The Clerk's Rule 16: "The commit
  message is where the past lives".
- **Two places, nothing between.** The book says that locality is a claim. The
  Clerk's Rule 16 allows the line, or the doc comment of the unit, and "nothing
  in between". This style strikes the comment that floats above a block.
- **Every layer filters.** [comment-what-code-cannot-say](../../rules/comment-what-code-cannot-say.md)
  tests a comment against the code. This style also tests it against the commit
  message, and a comment in a test against the comment on the function it tests.
  The Clerk's Chapter I: "Each layer must add information, or be deleted."
- **The pass.** The book's deletion test strikes one comment at a time. The
  Clerk runs it as a pass, "sentence by sentence, then again paragraph by
  paragraph".

## Worked example

Wrong:

```js
// nextRun computes the next run of a daily job. First it takes the last
// run, then it adds one calendar day, then it returns the result.
// Previously this added 24 hours, which broke on clock changes (#142).
// TODO: check the hour the clocks fall back.
function nextRun (last) {
  // add a calendar day, never 24 hours: the day the clocks move is 23
  // or 25 hours long
  return addCalendarDays(last, 1)
}
```

Right:

```js
// Returns the set local time on the calendar day after last. A time that
// a clock change skips returns the first minute after it.
function nextRun (last) {
  return addCalendarDays(last, 1)
}
```

The pass struck the narration, the history and the TODO. The trap went to the
commit message, and a test in a zone with a clock change pins it.

## The test

- Each comment says what the code, its tests and the log cannot.
- The contract sits on the declaration, in the present tense.
- A line comment states an invariant a maintainer would never guess. Nothing sits
  between a declaration and the line a comment means.
- No history, no issue number, no TODO and no trap story. Each has another home.
- No comment repeats the commit message, or the comment on the code it tests.
- A block over ten lines survived the deletion pass, sentence by sentence, then
  paragraph by paragraph.
