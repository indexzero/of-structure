---
name: terse-comments
description: >-
  A code comment in the house style: a contract on a declaration, or a sign at
  a cliff. Its reader is the next maintainer, with the source open. Covers what
  earns a comment, where it sits, and where everything else goes.
metadata:
  style: terse
  artifact: comments
  rules: [comment-what-code-cannot-say, prose-at-the-interface, sign-the-cliffs,
    one-fact-one-home, docs-in-the-same-change, say-what-it-does,
    nothing-the-diff-holds, no-justify-unused, update-stale-code-refs,
    one-claim-one-sentence, author-in-the-background, no-hedge,
    one-concept-one-word, only-public-is-public]
---

# Terse: the comment

## The reader

A maintainer reads the code to change it. She trusts the code, because the
compiler checks it. Nothing checks a comment. She trusts one only where the
code cannot speak.

## The form

```js
// <What it does, in the caller's terms.>
// <What the caller must hold or give.>
// <What it returns or throws on failure, and the state it leaves.>
function name (args) {
  // <The fact that a maintainer cannot guess, and what breaks without it.>
  step()
}
```

- **The contract.** On the declaration of a public function, type or
  constant. Read alone, it lets a caller write a correct call. Preconditions
  or silence.
- **The cliff sign.** On the line it governs, or the line above. The invariant
  that a maintainer can break unaware, or why the simpler way fails, with the
  cost.
- **The named degradation.** The failure mode that the design chooses, stated
  where a caller meets it, before anyone does.
- **Nothing else.** A test adds one more kind, the non-vacuity note of
  [tests.md](tests.md). Each kind below has a home of its own.

| Never in a comment | Its home |
|---|---|
| What the line does | The line |
| What the code used to do | The commit message |
| A TODO | The issue tracker, where undone work is counted |
| How the module works, step by step | The source, which is always current |
| "hacky", "sorry" | The constraint that forces the hack, or the fix |
| Why an unused thing stays | A delete, in the same commit |
| A value copied from its home | The name of the constant that holds it |

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [comment-what-code-cannot-say](../../rules/comment-what-code-cannot-say.md) | Intent, invariant, or why the simpler way fails. Never the line restated |
| [prose-at-the-interface](../../rules/prose-at-the-interface.md) | The contract sits on the declaration. Preconditions or silence |
| [sign-the-cliffs](../../rules/sign-the-cliffs.md) | The surprise sits at the line it governs, and nowhere else |
| [one-fact-one-home](../../rules/one-fact-one-home.md) | A comment names the constant. It never copies the value |
| [docs-in-the-same-change](../../rules/docs-in-the-same-change.md) | A change to behavior changes its comments in the same diff |
| [say-what-it-does](../../rules/say-what-it-does.md) | The present tense. A comment on the past is a tombstone |
| [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | No comment on the change itself: "added for", "moved from" |
| [no-justify-unused](../../rules/no-justify-unused.md) | A comment that defends an unused thing is an order to delete it |
| [update-stale-code-refs](../../rules/update-stale-code-refs.md) | A comment that cites other code names a symbol, not a line number |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | A comment that needs two claims is two comments, or none |
| [author-in-the-background](../../rules/author-in-the-background.md) | Blunt about the code, silent about who wrote it |
| [no-hedge](../../rules/no-hedge.md) | No "seems to" or "probably". Check the claim, or say that it is unchecked |
| [one-concept-one-word](../../rules/one-concept-one-word.md) | The comment uses the code's own word for each thing |
| [only-public-is-public](../../rules/only-public-is-public.md) | No name or path of a private repository |

## Where it departs from the book

- **Sentences, not semicolons.** The book's cliff sign reads
  `slots stays sorted by fd; lookup() bisects it`. terse writes two sentences.
- **Ritchie's license, scoped.** The book lets teaching code narrate the
  obvious. terse grants that to code that a document sends a learner to, as its
  example. A test earns it on the same terms, as [tests.md](tests.md) says.
- **A cliff sign can sit one line above.** Rule 18 puts it at the exact line.
  terse accepts the line above, when the line itself has no room.

## Worked example

Wrong:

```js
// This function gets a connection. First we look for an idle one,
// then we open a new one if there is room. Previously this used a
// linked list. TODO: handle overflow.
async function get (host) {
  // a bit hacky, sorry
  const conn = this.idle.pop() // pop the last connection
```

Right:

```js
// Returns an idle connection to `host`, or opens one.
// The caller must return it with `put()`. Until then it holds a slot.
// Waits while the pool is full. Rejects with `PoolClosedError` after `drain()`.
async function get (host) {
  // `idle` stays sorted by last use. `pop()` takes the newest, likeliest open.
  const conn = this.idle.pop()
```

The right one keeps the contract and the one cliff, and sends the rest home.

## The test

- Strike each comment and reread the code. If nothing is missing, it goes.
- For each comment that stays, a maintainer can break its claim unaware.
- A caller can write a correct call from the contract alone.
- Each cliff sign sits on the line it governs, or on the line above.
- No comment holds history, a TODO, an apology, or a copied value.
