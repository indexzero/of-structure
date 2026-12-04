---
name: usage-not-implementation
description: >-
  A snippet shows what a caller writes and what comes back, and it was run. It
  never shows how the change is built. Covers what qualifies, how to prove the
  output, and how much to show.
metadata:
  applies-to: [pr, commit, docs]
  tags: examples, snippets, pull-requests, documentation
---

# Usage, not implementation

## Applies to

| Context | Applies | Note |
|---|---|---|
| pr | yes | The home of this rule |
| commit | yes | When the body carries a code block |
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
function reportHash(report) {
  return hash(concat([report.payload, report.signature]))
}
```

Right, what a caller gains:

```js
const { report } = lib.verifyReport(bytes, { issuers })
// report.request.signature.byteLength: 0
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
