---
name: auditor-comments
description: >-
  A code comment whose claim a maintainer could break. A machine holds every
  claim it can, in an assert or a test. Read by the maintainer who edits the
  next line. Covers the converse test, the call-site test, and the greps.
metadata:
  style: auditor
  artifact: comments
  rules: [comment-what-code-cannot-say, prose-at-the-interface, sign-the-cliffs, one-fact-one-home, say-what-it-does, no-justify-unused, update-stale-code-refs, nothing-the-diff-holds, one-claim-one-sentence, author-in-the-background, no-hedge, one-concept-one-word, only-public-is-public]
---

# Auditor: the comments

## The reader

The maintainer about to change the line below the comment. She reads the code
first, and the comment only for what the code cannot say. Nothing checks a
comment against its code unless the writer gave it a check.

## The form

```js
/**
 * <What the caller may rely on.> <What the caller must guarantee.>
 * <What happens on failure.>
 */
function <name> (<args>) {
  <an assert for each precondition that a machine can check>
  <code>  // <the invariant no machine holds, on the line it governs>
}
```

- **Interface.** The contract, on the declaration: what holds after the call,
  and what must hold before it. Preconditions or silence.
- **Assert.** A precondition a machine can check becomes an assert or a test.
  The comment keeps only the reason.
- **Cliff.** An invariant a maintainer would never guess, on the exact line it
  governs.
- **Nothing else.** No narration, no history, no apology, and no copy of a
  value that has a home elsewhere.

## The rules it applies

| Rule | What it asks of this artifact | Held by |
|---|---|---|
| [comment-what-code-cannot-say](../../rules/comment-what-code-cannot-say.md) | Each comment holds a claim that a maintainer could break | review: the deletion test and its converse |
| [prose-at-the-interface](../../rules/prose-at-the-interface.md) | The declaration states a contract complete enough to call from | review: write a call from the comment alone |
| [sign-the-cliffs](../../rules/sign-the-cliffs.md) | Each surprising invariant the diff touches has its sign, on its line | review, at each invariant in the hunk |
| [one-fact-one-home](../../rules/one-fact-one-home.md) | A value is named by its constant, never copied as a literal | lint, a grep for each literal |
| [say-what-it-does](../../rules/say-what-it-does.md) | No comment describes what the code used to do | lint for `previously`, `used to`, `the old` |
| [no-justify-unused](../../rules/no-justify-unused.md) | No comment defends code that nothing calls | review, then delete both |
| [update-stale-code-refs](../../rules/update-stale-code-refs.md) | A comment that cites other code names a symbol, not a line | lint for `line` and a number |
| [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | No comment narrates the change that added it | review |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | One claim to a sentence | lint |
| [author-in-the-background](../../rules/author-in-the-background.md) | No comment judges a person or apologizes | lint for `sorry`, `hacky`, `ugly`. review |
| [no-hedge](../../rules/no-hedge.md) | No `should`, `probably` or `I think` in a contract | lint |
| [one-concept-one-word](../../rules/one-concept-one-word.md) | The comment uses the code's own name for each thing | lint, a project dictionary |
| [only-public-is-public](../../rules/only-public-is-public.md) | No private name or path | lint, a grep for each private name |

## Where it departs

From `terse`:

- **The claim moves to the cheapest instrument.** `comment-what-code-cannot-say`
  asks a comment to say what the code cannot. The Auditor asks first whether
  the code can be made to say it. It states each fact in "the most checkable
  place available (code, test, generated reference)". A checkable
  precondition becomes an assert, and the comment shrinks to the reason.
- **The converse test calls for a check.** `terse` keeps a comment whose
  claim a maintainer can break unaware. The Auditor reads the same test as a
  finding on `comment-what-code-cannot-say`: "could a maintainer violate this
  comment's claim without noticing? If no claim can be violated, no claim was
  made." A claim that breaks silently gets an assert or a test.
- **Every sin has its grep.** `terse` reviews for history, TODOs and apologies.
  The Auditor gives each sin its detection, since "a sin you cannot detect is a
  sermon". The Tombstone greps for `previously`. The Apology Tour greps for
  `hacky`. The Hostage Note repeats its own line.
- **The deletion test runs in tests too.** `terse` lets a test earn Ritchie's
  license when a document sends a learner to it. This style does not. The
  license covers code whose purpose is teaching, and nothing else.
- **The sign sits on its line.** `terse` accepts the line above. The Auditor
  checks `sign-the-cliffs` in both directions: the coastline is gone, and each
  sign stands "on the line it governs".

From the book:

- The book states `prose-at-the-interface`. The Auditor tests it at the call
  site: "If you needed the body to call correctly, the contract is
  incomplete".

## Worked example

Wrong:

```js
// Thread safe. Loops over the slots and frees them.
// Previously used a linked list but it was slow.
// This is a bit hacky, sorry.
function drain (pool) {
  for (const slot of pool.slots) free(slot) // free the slot
}
```

Right:

```js
/**
 * Frees every slot. The pool accepts no acquire() after drain() returns.
 * The caller holds pool.lock. drain() throws LockError when it does not.
 */
function drain (pool) {
  if (!pool.lock.held) throw new LockError('drain() needs pool.lock')
  // Free in reverse. Each slot borrows its buffer from the slot before it.
  for (let i = pool.slots.length - 1; i >= 0; i--) free(pool.slots[i])
}
```

The vague claim became a contract and a check that throws, and the one
invariant no check holds got its sign on its line.

## The test

- [review] Strike each comment and reread the code. If nothing is missing, the
  comment goes.
- [review] For each comment that stays, could a maintainer break its claim
  without noticing? Then add an assert or a test, or name why none can hold it.
- [lint] No comment holds `previously`, `used to`, `hacky`, `sorry`, or a line
  number of other code.
- [lint] No literal in a comment repeats the value of a constant.
- [review] Read only the interface comment, then write a call. If you needed
  the body, the contract is incomplete.
- [review] At each invariant the diff touches, the sign is present, on the line
  it governs.
