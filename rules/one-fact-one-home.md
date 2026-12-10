---
name: one-fact-one-home
description: >-
  State each fact once, in the most checkable place, and let every other mention
  point at it. Covers the count of homes, the Orphaned Why, and the rules that
  apply this one at the size of a file and of another repository.
metadata:
  type: placement
  targets: [commit.body, pr.body, docs, comment, test]
  tags: duplication, drift, links, documentation
  book: Rule 15, Sin 14
---

# One fact, one home

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | As for a PR body |
| pr.body | yes | A limit copied into a description is a second home. [nothing-the-diff-holds](nothing-the-diff-holds.md) strikes it. So is the before and after of an upstream change |
| docs | yes | The home of this rule. At the size of a file it is [no-document-for-what-the-code-records](no-document-for-what-the-code-records.md) |
| comment | yes | A comment that restates a value is a second home. [comment-what-code-cannot-say](comment-what-code-cannot-say.md) strikes it |
| test | yes | A test is part of the home. It pins the value that the code sets, and a machine checks the two |

## High-signal triggers

- One literal in more than one file: a limit, a default, a path, a size.
- A README sentence that states a value that the code sets.
- A wiki page, a pinned chat message or a design document that holds a constraint of the code.
- "per X", "as in X", "mirrors X", "the source of truth".
- A message that restates the before and after of a change in a dependency.
- A constraint stated far from the line it constrains. That is the Orphaned Why, Sin 14.

## The rule

**State each fact once, where a machine can check it, and let every other mention
point at that home.**

Wrong:

```md
config.js    const RETRY_LIMIT = 5
queue.js     // jobs stop after 3 retries
README.md    A job retries three times before it fails.
wiki         The retry limit is 4, raised last spring.
```

Right:

```md
config.js    const RETRY_LIMIT = 5
README.md    A failed job retries up to [the retry limit](config.js), then fails.
```

Each copy of a fact is a future lie, and nobody knows which. In the wrong block,
three copies have drifted, each to its own value. The home is code, a test or a
generated reference: a place with a diff, a reviewer and a check. A wiki has
none of these. The pointer is a link on the words, as
[link-the-phrase](link-the-phrase.md) asks.

The rule holds at every size:

- A file that restates another's documents: link to the first home, and write
  nothing. That is [no-document-for-what-the-code-records](no-document-for-what-the-code-records.md).
- How another repository's code works: explained once, in the note about that
  code, as [update-stale-code-refs](update-stale-code-refs.md) says.
- A change in another repository: a change that follows it links the upstream
  change through its mark, and never restates its before and after. That is
  [follow-upstream](follow-upstream.md).
- A constraint: at the line it governs, as [sign-the-cliffs](sign-the-cliffs.md) says.

## The test

Pick the facts most likely to change: limits, defaults, measurements and
invariants. Search the tree for each literal, docs included. More than one
occurrence that reads as authoritative is a finding. Keep the most checkable,
and make the rest point.

## What it does not forbid

- A test that names the rule it checks and points at the rule's home. It
  restates nothing. It checks the home.
- A second telling in a tutorial. Say a thing once in a reference and twice in a
  tutorial, when the second telling knows it is one and links to the first.
