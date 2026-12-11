---
name: measure-with-numbers
description: >-
  A change of performance or resource use gives the numbers before and after,
  and how they were measured. Here, and only here, a message holds numbers in
  its prose. Covers the pair, the method, and the claim with no number.
metadata:
  type: motivation
  targets: [commit.body, pr.body, changelog.entry]
  tags: motivation, performance, measurement, commits
  book: Sin 7, Rule 5
---

# Measure with numbers

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | The home of this rule. The numbers outlive their run only here |
| pr.body | yes | The numbers follow the list |
| changelog.entry | in part | Owed when a user sees the gain, in her units |

The title states what the diff does to this repository, by
[name-the-operation](name-the-operation.md). The motivation never enters it.

## High-signal triggers

- The diff changes an allocation, a buffer or a loop, and no output.
- "faster", "more efficient", "optimize": the Adjective Stack, Sin 7.
- "40% faster", with no base and no method.
- A micro-benchmark offered as the speed that a user meets.

## The rule

**Give the numbers before and after, and say how they were measured.**

Wrong:

```md
parser: optimize memory usage

Massively reduces memory usage and makes parsing much faster.
```

Right:

```md
parser: hold one line in memory at a time

Read the log one line at a time in `parser.read()`. A 1 GB log then
fits on a host with 512 MB.

|                      | Before | After |
|----------------------|--------|-------|
| Peak resident memory | 1.1 GB | 41 MB |
| Time                 | 9.8 s  | 9.6 s |

Measured by `bench/read.js`, 4 million lines, 5 runs on one idle host.
```

A measure is a number that no diff holds. It evaporates with its run unless the
message records it, by [record-what-evaporates](record-what-evaporates.md).

## The mark

A table of numbers, and one line of method, by [mark-the-motivation](mark-the-motivation.md). The table is the delta.

## The shape

| Part | For a measure |
|---|---|
| Opening sentence | The change to the code. The gain follows, in the unit the reader meets: time, memory, bytes |
| Delta | Owed, by [state-the-delta](state-the-delta.md): each number before beside its number after, from one method. [nothing-the-diff-holds](nothing-the-diff-holds.md) strikes none of them, since no diff holds them |
| Evidence | The method: the input, the machine, the runs, the command. Enough to run it again |
| Who must act | Nobody, unless a limit or a setting moves with the change |
| Changelog | Owed when a user sees it, in a path she runs, by [changelog-for-the-operator](changelog-for-the-operator.md#which-changes-owe-an-entry) |

Each slot is optional. Strike it, and restore it only if a reader of the diff is
left a question that nothing else answers. **Budget:** the opening, the table, and one line of method.

## The test

For each number, find its pair and its method. A number with no before, or no
method, goes. A reader repeats the measure from the message alone.

## What it does not forbid

- A measure that shows no gain, stated plainly, as the time above.
- A link to the full run, as evidence, by [address-posterity](address-posterity.md).
