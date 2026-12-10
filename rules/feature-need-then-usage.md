---
name: feature-need-then-usage
description: >-
  A new capability states the need, what a caller could not do, and then shows
  the call that does it. The need is the before, and the usage is the after.
  Covers the need, the snippet, and the line that the changelog owes.
metadata:
  type: motivation
  applies-to: [pr, commit, changelog]
  tags: motivation, features, usage, pull-requests
  book: Rule 6, Rule 12
---

# Feature: the need, then the usage

## Applies to

| Context | Applies | Note |
|---|---|---|
| pr | yes | The home of this rule. The snippet follows the list, by [lede-first](lede-first.md) |
| commit | yes | The need, and one snippet, indented in the body |
| changelog | yes | Owed: one line that names the new call |

## High-signal triggers

- The diff adds an export, an option, a flag or a command, and removes nothing.
- "Add X" as the whole body, with no need.
- The implementation shown as the example, or a snippet that nobody ran.
- "powerful", "flexible", "seamless": the Adjective Stack, Sin 7.

## The rule

**State what a caller could not do, then show the call that does it.**

Wrong:

```md
queue: add drain()

Adds a powerful drain method:
    if (--this.inflight === 0) this.resolveDrain()
```

Right:

```md
queue: let a caller wait for every pending job to finish

A process can finish each job that its queue holds before it exits.

Before: a caller could not tell when the last job ended, and a process
that exited lost each job still running. After: `queue.drain()`
resolves once no job is pending or running.

    queue.push(sendMail, { to: "ops@example.com" })
    await queue.drain()   // resolves after sendMail returns
```

Without the need, a reviewer cannot judge whether the feature earns its cost.
[problem-before-solution](problem-before-solution.md) makes it the before. The
usage is the after, run, by [usage-not-implementation](usage-not-implementation.md).

## The shape

| Part | For a feature |
|---|---|
| Topic sentence | What a caller can do, in the caller's terms |
| Delta | The need is the before, and the usage is the after, by [state-the-delta](state-the-delta.md) |
| Evidence | The snippet, run, with its result. The docs and the tests in the same change, by [docs-in-the-same-change](docs-in-the-same-change.md) |
| Who must act | Nobody. A caller opts in |
| Changelog | Owed: one line, in the user's terms, by [changelog-for-the-operator](changelog-for-the-operator.md#which-changes-owe-an-entry) |

## The test

Hide the prose. From the snippet alone, a caller writes the call. Then strike
the need. If a reviewer can no longer say why the feature exists, restore it.

## What it does not forbid

- No snippet for a flag that one line of prose shows in full.
