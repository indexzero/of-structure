---
name: usage-not-implementation
description: >-
  A snippet shows what a caller writes and what comes back, and it was run. It
  never shows how the change is built. Covers what qualifies, how to prove the
  output, and how much to show.
metadata:
  type: content
  targets: [commit.body, pr.body, docs]
  tags: examples, snippets, pull-requests, documentation
---

# Usage, not implementation

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | When the body carries a code block |
| pr.body | yes | The home of this rule |
| docs | yes | With Rule 12: lead with a worked example, and make it complete |
| comment | no | A comment does not hold an example of its own code |

## High-signal triggers

- A code block copied from the diff.
- A snippet with no output.
- Output that was typed, not produced.
- A test runner, a type check or a lint as the example.

## The rule

**Show the call and its result. The reader has the diff for the rest.**

Wrong, the body of the change:

```js
function retryDelay(attempt) {
  return Math.min(base * 2 ** attempt, cap)
}
```

Right, what a caller gains:

```js
const queue = createQueue({ retry: { base: 100, cap: 2000 } })
queue.retryDelay(5)
// 2000
```

## Make it real

Run every snippet against the change, from outside the repository. The comments
show the output that came back. An example that only its author ran is the
Greenhouse, Sin 6.

## How much

- Three to ten lines for each snippet.
- One plain sentence above each, saying what happens.
- One snippet for each thing a caller can newly do. No snippet for a rename.

## The test

Hide the prose. If the snippets alone tell a caller what they can do after the
change, they are usage.
