---
name: shift-describe-the-new-system
description: >-
  A large, intended change of behavior describes the system as it works after
  the change. The old system gets one line of contrast, and the message names
  who must act. Covers a change of default, the foil, and who must act.
metadata:
  type: motivation
  applies-to: [pr, commit, changelog]
  tags: motivation, behavior, defaults, pull-requests
  book: Rule 6, and the boundary dispute on the changelog
---

# Shift: describe the new system

## Applies to

| Context | Applies | Note |
|---|---|---|
| pr | yes | The home of this rule. The docs of the new system change with it, by [docs-in-the-same-change](docs-in-the-same-change.md) |
| commit | yes | In a squash, the PR body is the commit body |
| changelog | yes | Owed, with who must act |

## High-signal triggers

- The diff changes a default, or the path most calls take, and its docs.
- A body that opens on the old system, the foil of [no-foil-first](no-foil-first.md).
- "Historically", "over time", "after much discussion".
- No word on who must act.

## The rule

**Describe the new system. Give the old one line, and name who must act.**

Wrong:

```md
queue: rework acknowledgements

Historically the queue acked on take, which became a problem.
```

Right:

```md
queue: acknowledge a job after its handler returns

Each job runs to completion at least once, even when its worker dies.

The queue holds a job until its handler returns. The job of a worker
that dies goes to the next worker. One job can run twice.

Before: the queue acknowledged a job when a worker took it.

A handler that cannot run twice sets `ack: "on-take"`, the old default.
```

The reviewer weighs the system that a shift leaves behind, and the user learns
it, from the same paragraph. The old system earns one line of contrast. The
history of the decision belongs to git and to the review.

## The shape

| Part | For a shift |
|---|---|
| Topic sentence | What the system does after the change, and what a user gains |
| Delta | Owed, by [state-the-delta](state-the-delta.md). Mostly the after. The before in one line |
| Evidence | The reason for the new behavior, and the cost it accepts |
| Who must act | Each user who relied on the old behavior, and the setting that keeps it |
| Changelog | Owed, with who must act, by [changelog-for-the-operator](changelog-for-the-operator.md#which-changes-owe-an-entry) |

## The test

Count the lines about the old system. More than one tells history. Then name
each user whose result differs, and find the line that tells her what to do.

## What it does not forbid

- No action before the first release, by
  [no-notes-for-readers-who-do-not-exist](no-notes-for-readers-who-do-not-exist.md).
