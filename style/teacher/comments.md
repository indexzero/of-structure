---
name: teacher-comments
description: >-
  The code comment as a warning sign that teaches. It states what the code
  cannot, and where a reader would simplify the code, it names the simpler code
  and the shape of the trap. Covers the contract, the cliff sign and teaching code.
metadata:
  style: teacher
  artifact: comments
  rules: [comment-what-code-cannot-say, sign-the-cliffs, prose-at-the-interface,
    conclusion-not-afternoon, one-fact-one-home, say-what-it-does,
    one-claim-one-sentence, one-concept-one-word, author-in-the-background, no-hedge]
---

# Teacher: the code comment

## The reader

A maintainer reads this code to change it, and meets a line that looks needless
or wrong. She holds the code and can run it. She does not hold the trap the line
avoids, and will simplify it unless the comment stops her.

## The form

~~~md
On a declaration, the contract:
  <What it does and returns.> <What the caller must hold first.>
  <What happens on failure, and the state it leaves.>

At a line a reader would simplify, the cliff sign:
  <The constraint, in the present tense.>
  <The simpler code a reader would try, and why it fails: the trap's shape.>

In teaching code only, the narration:
  <What the line does, for a reader who is learning.>
~~~

- **The trap.** Name the simpler code in words a reader would type, then the
  case where it fails. One sentence for the case, in the present tense.
- **Teaching code.** An annotated example, a tutorial's sample, or a test that
  shows a defect to a newcomer. There the obvious may be narrated.
- **Placement.** The contract sits on the declaration. The cliff sign sits on
  the line it governs, or the line above it, and nowhere else.
- **Strike.** History, issue numbers and TODOs. The past goes to the commit
  message, and undone work to the tracker.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [comment-what-code-cannot-say](../../rules/comment-what-code-cannot-say.md) | Intent, invariant, or why the simpler way fails. This style favors the last |
| [sign-the-cliffs](../../rules/sign-the-cliffs.md) | The fact a maintainer would never guess, at its line. The trap sentence is kept |
| [prose-at-the-interface](../../rules/prose-at-the-interface.md) | The contract on the declaration: what it returns, what the caller must hold |
| [conclusion-not-afternoon](../../rules/conclusion-not-afternoon.md) | The trap is a shape, never the story of how it was found |
| [one-fact-one-home](../../rules/one-fact-one-home.md) | A value lives in the code. The comment names it, and never copies it |
| [say-what-it-does](../../rules/say-what-it-does.md) | Present tense. No "previously", no "used to" |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | Whole sentences, each one claim and its cause |
| [one-concept-one-word](../../rules/one-concept-one-word.md) | The comment uses the word the code uses |
| [author-in-the-background](../../rules/author-in-the-background.md) | No apology, and no blame. The constraint stands where the shame would |
| [no-hedge](../../rules/no-hedge.md) | "Seems to" is out. Say what holds, or that it is not known |

## Where it departs

- **The trap at every simplifiable line.** [sign-the-cliffs](../../rules/sign-the-cliffs.md)
  strikes history and permits one sentence on the shape of a trap. This style
  writes that sentence wherever a reader would simplify the code, as a present
  fact. The Teacher's Rule 16 makes a comment earn its debt with "the reason the
  simpler approach fails". Its Rule 7: "it teaches the next reader to see traps
  of that shape".
- **Whole sentences.** The book's Rule 17 praises the fragment "Assumes the
  lock is held". This style writes the constraint and its cause as sentences.
  The Teacher's Rule 22: "Default to the longer plain sentence".
- **Teaching code.** [comment-what-code-cannot-say](../../rules/comment-what-code-cannot-say.md)
  allows narration there as a narrowing. This style gives it a place in the
  form. Ritchie's confession: "Pedagogy licenses what production forbids."

## Worked example

Wrong:

```js
// Previously this added 24 hours, which broke on the clock change (#142).
// TODO: check the hour the clocks fall back.
next = addCalendarDays(last, 1)
```

Right:

```js
// Add a calendar day, never 24 hours. The day the clocks move is 23 or
// 25 hours long, and 24 hours lands an hour off the time the user set.
next = addCalendarDays(last, 1)
```

The right one drops the history and the TODO. It names the simpler code a reader
would try, and the trap it falls into.

## The test

- The comment says what the code cannot: a contract, an invariant, or why the
  simpler code fails.
- Strike any comment that a machine could confirm from the code alone.
- Where a reader would simplify the line, the comment names that simpler code
  and the case where it fails.
- It sits on the line it governs, or on the declaration.
- It holds no history, no issue number and no TODO. The trap is in the present
  tense.
- Narration of the obvious appears only in teaching code.
