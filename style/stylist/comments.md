---
name: stylist-comments
description: >-
  Code comments in the Stylist's voice: a contract on the declaration, a sign
  at each cliff, and nothing between. Read by the caller and the maintainer,
  with the code open. Covers where a comment stands, and what each one costs.
metadata:
  style: stylist
  artifact: comments
  rules: [comment-what-code-cannot-say, prose-at-the-interface, sign-the-cliffs,
    one-fact-one-home, nothing-the-diff-holds, no-justify-unused,
    update-stale-code-refs, docs-in-the-same-change, author-in-the-background,
    no-hedge, one-concept-one-word, one-claim-one-sentence, say-what-it-does]
---

# Stylist: the comments

## The reader

Two readers come with the code open. The caller reads only the comment on the
declaration, and compiles against it. The maintainer reads the body to change
it, and needs to know where it breaks.

## The form

```js
// <contract: what it promises, what the caller must hold or give,
// and what it never does>
function name(args) {
  step() // <cliff: the fact a maintainer would not guess; its reason>
}
```

Every comment starts life as a debt, because nothing checks it against the
code. Take on only these two.

- **Two homes.** The declaration a comment governs, or the end of the line it
  governs. Nothing in between: no paragraph mid-body, no comment on the line above.
- **The contract.** It gets the budget. Each sentence saves a caller from
  reading the body, or it goes.
- **The cliff sign.** One line: the constraint, then its reason. When the line
  has no room, the sign moves up to the contract.
- **Never.** History, a TODO, an apology, or a value the code defines. Their
  homes are the log, the tracker, the fix, and the name of the constant.
- **Teaching code.** It may narrate the obvious, under Ritchie's confession.
  Production code does not borrow that license.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [comment-what-code-cannot-say](../../rules/comment-what-code-cannot-say.md) | Intent, invariant, or why the simple way fails. Never the line in English |
| [prose-at-the-interface](../../rules/prose-at-the-interface.md) | The contract sits on the declaration, and gets the budget |
| [sign-the-cliffs](../../rules/sign-the-cliffs.md) | The surprise, at the end of the line it governs |
| [one-fact-one-home](../../rules/one-fact-one-home.md) | Name the constant. Never copy its value |
| [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | No "added for" or "moved from". The log holds the change |
| [no-justify-unused](../../rules/no-justify-unused.md) | A comment that defends an unused thing is an order to delete it |
| [update-stale-code-refs](../../rules/update-stale-code-refs.md) | A comment that cites other code names a symbol, not a line number |
| [docs-in-the-same-change](../../rules/docs-in-the-same-change.md) | A change to behavior changes its comments in the same diff |
| [author-in-the-background](../../rules/author-in-the-background.md), [no-hedge](../../rules/no-hedge.md) | Blunt about the code, silent about its authors. No "seems to" |
| [one-concept-one-word](../../rules/one-concept-one-word.md) | The code's own word for each thing |
| [say-what-it-does](../../rules/say-what-it-does.md) | The present tense. A comment on the past is a tombstone |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | Weighed below the pairing of a cliff and its reason. See below |

## Where it departs

From [`terse`](../terse/comments.md), the house style. Each quote is from
[the Stylist's draft](../../skills/elements-of-documentation/bundle/drafts/the-stylist.md).

- **The end of the line, never the line above.** `terse` lets a cliff sign sit
  on the line above. A comment on its own line claims the code below it, and
  one inserted line makes that claim false. A comment at the end of its line
  moves with it. Rule 16: `Position is part of truth.` `Nothing in between.`
- **Claim and reason on one line.** `terse` splits a cliff sign at its
  semicolon into two sentences. Split, the halves are edited apart, and a
  reason outlives its rule. `one-claim-one-sentence` gives way here. Rule 16:
  `// callers must hold mu; the map is read without atomics on this path`.
- **What it never does.** The `terse` contract says what a unit does, needs and
  returns. This style adds the promise a caller leans on hardest. Rule 17:
  `Get returns a pooled connection, or blocks until one is released. It never dials.`
- **Length by who pays.** A long contract stays while each sentence spares a
  caller the body. A long comment inside a body goes. Rule 17:
  `it gets the maintenance budget before any other commentary`.

From [the book](../../skills/elements-of-documentation/bundle/the-elements-of-documentation.md),
it adds a second home for a why. The book's Rule 18 puts a cliff sign
`precisely at the line it governs, and nowhere else`. The Stylist's Rule 16 also
allows `the doc comment of the unit it governs`, for a why that governs the whole
unit, or a line with no room.

## Worked example

Wrong:

```js
// Token bucket. Sorry, this is a bit hacky.
// We used a sliding window here before, but it was too slow.
// TODO: make the rate configurable someday
function take(bucket, now) {
  // first refill the bucket, then check for a token
  refill(bucket, now)
  if (bucket.tokens < 1) return false
  bucket.tokens -= 1 // decrement tokens
  return true
}
```

Right:

```js
// take spends one token and returns true, or spends nothing and returns
// false. It never blocks and never throws. now is a monotonic time in ms;
// a clock that steps back stalls the bucket until it catches up.
function take(bucket, now) {
  refill(bucket, now) // before the check; idle time has earned its tokens
  if (bucket.tokens < 1) return false
  bucket.tokens -= 1
  return true
}
```

The rewrite puts the contract on the declaration and the one cliff on its line.
The history, the plan and the apology go to their homes.

## The test

- Strike each comment and reread the code. If nothing is missing, it goes.
- A caller can write a correct call from the contract alone, and knows what it never does.
- Each cliff sign sits at the end of the line it governs, or in the contract.
- Each cliff sign keeps its reason on the same line as its rule.
- No comment holds history, a TODO, an apology, or a value the code defines.
