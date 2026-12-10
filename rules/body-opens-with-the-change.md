---
name: body-opens-with-the-change
description: >-
  The first sentence of a message body states the change, in the imperative,
  the mood of the subject. Its verb is the operation, and its object is what
  changed. Covers the preamble, its test, and the sentences that follow.
metadata:
  type: structure
  targets: [commit.body, pr.body]
  tags: structure, openings, commits, pull-requests
---

# The body opens with the change

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.subject | no | [name-the-operation](name-the-operation.md) names the change there |
| commit.body | yes | The home of this rule: the first sentence, after any mark that leads |
| pr.title | no | As for a commit subject |
| pr.body | yes | The first sentence after the marks, in the order of [lede-first](lede-first.md) |
| docs | no | A document opens by [first-sentence-identity](first-sentence-identity.md) |

## High-signal triggers

- A first sentence whose subject is the system, the repository or the package,
  in the present tense: "The parser reads", "widget keeps".
- "This PR", "This commit" or "This change" as the first subject.
- A first sentence that its writer could have written before the change.

## The rule

**State the change in the first sentence, in the imperative. Its verb is the
operation of [name-the-operation](name-the-operation.md), and its object is
what changed.**

Wrong:

```md
pool: remove the idle counter of the reaper

The pool closes a connection that stays idle past its timeout. The
reaper walks the idle list once a second.
```

Right, [a commit of Bitcoin Core](https://github.com/bitcoin/bitcoin/commit/eb0b56b19017ab5c16c745e6da39c53126924ed6),
as [Beams quotes it](https://chris.beams.io/git-commit#why-not-how):

```md
Simplify serialize.h's exception handling

Remove the 'state' and 'exceptmask' from serialize.h's stream
implementations, as well as related methods.

As exceptmask always included 'failbit', and setstate was always
called with bits = failbit, all it did was immediately raise an
exception. Get rid of those variables, and replace the setstate
with direct exception throwing (which also removes some dead
code).

As a result, good() is never reached after a failure (there are
only 2 calls, one of which is in tests), and can just be replaced
by !eof().

fail(), clear(n) and exceptions() are just never called. Delete
them.
```

Both sentences of the Wrong were true before the change, and neither one is the
change. The Right opens with the act on the code. Then it alternates. Each
sentence of the change says "Remove", "Get rid of" or "Delete". Each sentence of
the system gives the why: "all it did was immediately raise an exception".

## The test

1. Read the first sentence after the marks. Could this sentence have been true
   before the change? If so, it is a preamble, not the change.
2. Find its verb. It is in the imperative, and it names the operation. Its
   object is what changed.
3. Each later sentence of the system gives the why, by [say-what-it-does](say-what-it-does.md).

## What it does not forbid

- A mark before the first sentence, such as `Depends on`, by
  [mark-the-motivation](mark-the-motivation.md).
- A body of marks alone, when the subject states the whole change:
  `No behavior change.` under `pool: move the dial retry out of get()`.
- No body. A release commit or a typo fix owes none, by
  [record-what-evaporates](record-what-evaporates.md).
