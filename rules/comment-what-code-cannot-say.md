---
name: comment-what-code-cannot-say
description: >-
  A comment says what the code cannot: intent, invariant, or why the simpler way
  fails. Covers the Hostage Note, the Apology Tour, the deletion test and its
  converse, and the four kinds of comment that earn their debt.
metadata:
  type: content
  applies-to: [comment, tests]
  tags: comments, deletion, code-review, tests
  book: Rule 16, Sins 1 and 5, Ritchie's confession
---

# Comment what the code cannot say

## Applies to

| Context | Applies | Note |
|---|---|---|
| comment | yes | The home of this rule |
| tests | yes | A comment in a test states what no assertion shows |
| pr | no | [nothing-the-diff-holds](nothing-the-diff-holds.md) is this rule for a description |
| docs | no | [no-document-for-what-the-code-records](no-document-for-what-the-code-records.md) is this rule for a file |

## High-signal triggers

- A comment that paraphrases the next line, one that a machine could write from it.
- "hacky", "sorry", "ugly", "not proud of this". That is the Apology Tour, Sin 5.
- A comment that defends why an unused thing exists. [no-justify-unused](no-justify-unused.md) owns it.

## The rule

**A comment states the intent, the invariant, or the reason the simpler way
fails. Anything the code already says, it leaves to the code.**

Wrong:

```js
// sort the entries by key
entries.sort(byKey)
// this is a bit hacky, sorry
await tick()
```

Right:

```js
entries.sort(byKey) // lookup() bisects entries by key
// Wait one tick: the socket emits 'close' after this call returns.
await tick()
```

The first comment says what `sort(byKey)` says, slower: the Hostage Note, Sin 1.
The second apologizes where the constraint belongs: the Apology Tour. Say why
the hack is needed, or fix it. A comment never runs, and nothing catches it lying.

## The test

1. The deletion test. Strike the comment and reread the code. If nothing is
   missing, the comment goes.
2. The converse, which is sharper. Could a maintainer violate this comment's
   claim without noticing? If no claim can be violated, no claim was made.

The converse saves a good comment from the deletion pass. Strike a comment on
why a pattern matches `[ \t]` and not `\s`, and someone simplifies it next month.

## What earns its debt

| Keep | What it states | Home |
|---|---|---|
| A cliff sign | The unguessable invariant, at the line it governs | [sign-the-cliffs](sign-the-cliffs.md) |
| An interface contract | What a caller may rely on, and must guarantee | [prose-at-the-interface](prose-at-the-interface.md) |
| A non-vacuity note | In a test: what the test guarantees about itself, which no assertion yields | This rule |
| A named degradation | The failure mode a design chooses, stated before anyone hits it | This rule |

## What it does not forbid

Ritchie's confession: teaching code. In an annotated example, narrating the
obvious is the point. Pedagogy licenses what production forbids. The book's
drafts split on a test that demonstrates a defect. It sits nearer teaching, and
narration there has a defence that it lacks in production code.
