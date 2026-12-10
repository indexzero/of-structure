---
name: effect-not-mechanism
description: >-
  A subject states the behavior a reader may rely on, not the means that the
  diff shows. Covers the mechanism that is the news, the landmine that earns a
  warning, and where else the rule reaches.
metadata:
  type: content
  applies-to: [commit, pr, changelog]
  tags: commits, subjects, titles, behavior
  book: Rule 4, Pike's confession
---

# Effect, not mechanism

## Applies to

| Context | Applies | Note |
|---|---|---|
| commit | yes | The home of this rule: the subject |
| pr | yes | The title, and each line of the list that [lede-first](lede-first.md) puts first |
| changelog | yes | An entry is all effect: [changelog-for-the-operator](changelog-for-the-operator.md) |
| docs | no | A snippet shows the effect as a call and its result: [usage-not-implementation](usage-not-implementation.md) |
| comment | no | A comment states intent or an invariant: [comment-what-code-cannot-say](comment-what-code-cannot-say.md) |

## High-signal triggers

- The claim names a data structure or a primitive: "use a map", "add a mutex".
- The claim names a function that the diff adds or calls.
- "refactor X to use Y", on a change that alters behavior.
- A reader of the subject learns what was typed, and not what a caller gains.

## The rule

**Spend the subject on the behavior a reader may rely on, not on the means the
diff shows.**

Wrong:

```md
fetch: keep pending requests in a map keyed by URL
```

Right:

```md
fetch: send one request when many callers ask for one URL
```

The first tells the reader what the diff shows her in ten seconds. The second
tells her what the diff cannot: the behavior she may now build on. Say the
thing that the reader cannot get anywhere else.
[nothing-the-diff-holds](nothing-the-diff-holds.md) is the same rule for a body.

## The test

Cover the diff. From the subject alone, write the test that fails before the
change and passes after it. If the only test you can write checks the shape of
the code, the subject names a mechanism.

## What it does not forbid

- The mechanism that is the news. A revert, a dependency bump and a rename name
  themselves: `parser: revert "accept dates before 1970"`.
- A landmine. Pike's confession: when a mechanism will hurt the next person,
  name it in the subject even though the effect is small. The subject
  `signal: do not allocate in the handler` fixes a rare crash. Its job that day
  is to make the pattern radioactive. A subject can be a warning label, not a
  summary.
- A change with no effect, such as a move of code. Its subject names the move,
  and its body claims "No behavior change."
