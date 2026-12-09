---
name: minimalist-comments
description: >-
  Code comments that say only what the signature and the code cannot, for the
  maintainer with the code open. Covers silence, and the comment of one line.
metadata:
  style: minimalist
  artifact: comments
  rules: [comment-what-code-cannot-say, one-claim-one-sentence, prose-at-the-interface,
    sign-the-cliffs, one-fact-one-home]
---

# Minimalist: the comments

## The reader

The maintainer reads the code first, and a comment only where the code is silent.

## The form

```js
// <precondition, or what it never does>
function name(args) {
  step() // <the surprise this line holds>
}
```
Silence is the default. Each comment is one line. Teaching code may narrate,
under Ritchie's confession.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [comment-what-code-cannot-say](../../rules/comment-what-code-cannot-say.md), [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | One line, saying what the code cannot |
| [prose-at-the-interface](../../rules/prose-at-the-interface.md) | Preconditions or silence. The signature is not restated |
| [sign-the-cliffs](../../rules/sign-the-cliffs.md), [one-fact-one-home](../../rules/one-fact-one-home.md) | The surprise on its line. A value stays in its constant |

## Where it departs

Each quote is from [the Minimalist's draft](../../skills/elements-of-documentation/bundle/drafts/the-minimalist.md).
- **`prose-at-the-interface`: no summary.** [`terse`](../terse/comments.md) and the book open a contract with what the unit does. The name says that. Rule 17: `Preconditions or silence.`
- **`one-claim-one-sentence`: one line.** `terse` gives a contract three. The draft's Rule 16 example is five words: `// assumes the caller holds mu`.
- **`one-fact-one-home`: a second line is a name or a test.** Rule 15: `State the fact once, where it is checkable`.

## Worked example

Wrong: five lines above `shift`. They narrate it, recall the array it once was, and end in a TODO.
Right:
```js
// Caller checks ring.size first.
function shift(ring) {
  ring.size -= 1
  const item = ring.items[ring.head]
  ring.head = (ring.head + 1) & ring.mask // items.length is a power of two
  return item
}
```
Five lines became two, and each says what the code cannot.

## The test

- Each comment is one line.
- No comment restates the signature, or the code beside it.
- Each cliff sign sits on the line it governs.
