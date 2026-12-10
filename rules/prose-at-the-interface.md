---
name: prose-at-the-interface
description: >-
  Spend comments on the declaration, where callers read them: what a caller may
  rely on and must guarantee. Covers the buried precondition, the call test,
  and the comment that overspends on how the body works.
metadata:
  type: content
  targets: [docs, comment]
  tags: comments, interfaces, contracts, api
  book: Rule 17
---

# Prose at the interface

## Applies to

| Target | Applies | Note |
|---|---|---|
| pr.body | no | A description serves the reviewer. [lede-first](lede-first.md) governs it |
| docs | yes | A reference built from those comments. The comment is the home, as [one-fact-one-home](one-fact-one-home.md) asks |
| comment | yes | The home of this rule: the comment on a declaration |

## High-signal triggers

- A precondition inside a body: "note:", "assumes", "caller must", "must be locked".
- A public declaration with no comment, whose callers must read the body.
- A declaration comment that tells how the body works: "loops over", "first we", "uses a map".
- A public function whose comment names no failure.
- A parameter tag that repeats the parameter's name.

## The rule

**Put the contract on the declaration: what the caller may rely on, and what the
caller must guarantee.**

Wrong:

```js
function drain(pool) {
  // note: pool.lock must be held already or this races
  for (const conn of pool.idle) conn.close()
```

Right:

```js
// Close every idle connection in `pool`, and return how many closed.
// The caller holds `pool.lock`. Throws `PoolClosedError` when `pool` is
// closed, and leaves `pool` unchanged.
function drain(pool) {
```

Callers compile against the sentence, not the body. The comment on the
declaration is the contract, and the body is one implementation of it. That
makes it the most load-bearing prose in the code, and the place to spend the
budget. Preconditions or silence: "assumes the lock is held" prevents a class of
bug, and "loops over the idle list" prevents nothing.

This comment is the interface contract. It is one of four keeps, with the cliff
sign, the non-vacuity note in a test and the named degradation.
[comment-what-code-cannot-say](comment-what-code-cannot-say.md) defines them.

## The test

Read only the comment on the declaration, then write a call. If you needed the
body, the contract is incomplete. If the comment told you how the body works, it
overspent. A contract survives the deletion test: strike it, and no correct call
can be written. It survives the converse: a caller could break it without
noticing, and the comment is what stops her.

## What it does not forbid

- Silence. A declaration whose name and types state its whole contract needs none.
- A cliff sign in the body. A surprise at one line is signed at that line, as
  [sign-the-cliffs](sign-the-cliffs.md) asks. The contract serves callers. The
  cliff sign serves maintainers.
- Thompson's confession, against every rule: in code written for its author
  alone, the writer is the reader. A private helper with one caller can go
  without. The mistake is to forget which kind of code you are in.
