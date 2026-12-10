---
name: measure-with-numbers
description: >-
  A change of performance or resource use gives the numbers before and after,
  and how they were measured. Here, and only here, a message holds numbers in
  its prose. Covers the pair, the method, and the claim with no number.
metadata:
  type: motivation
  applies-to: [pr, commit, changelog]
  tags: motivation, performance, measurement, commits
  book: Sin 7, Rule 5
---

# Measure with numbers

## Applies to

| Context | Applies | Note |
|---|---|---|
| commit | yes | The home of this rule. The numbers outlive their run only here |
| pr | yes | The numbers follow the list |
| changelog | in part | Owed when a user sees the gain, in her units |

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

`parser.read()` keeps its memory flat on a file of any size, and a
1 GB log fits on a host with 512 MB.

Before: 1.1 GB peak resident memory on a 1 GB log. After: 41 MB.
Time: 9.8 s before, 9.6 s after.

Measured by `bench/read.js` on a log of 4 million lines, the median
of five runs, on one idle machine.
```

A measure is a number that no diff holds. It evaporates with its run unless the
message records it, by [record-what-evaporates](record-what-evaporates.md).
Measurements have numbers, and the rest is weather.

## The shape

| Part | For a measure |
|---|---|
| Topic sentence | What the reader gains, in the unit she meets: time, memory, bytes |
| Delta | Owed, by [state-the-delta](state-the-delta.md): each number before beside its number after, from one method. [nothing-the-diff-holds](nothing-the-diff-holds.md) strikes none of them, since no diff holds them |
| Evidence | The method: the input, the machine, the runs, the command. Enough to run it again |
| Who must act | Nobody, unless a limit or a setting moves with the change |
| Changelog | Owed when a user sees it, in a path she runs, by [changelog-for-the-operator](changelog-for-the-operator.md#which-changes-owe-an-entry) |

## The test

For each number, find its pair and its method. A number with no before, or no
method, goes. A reader repeats the measure from the message alone.

## What it does not forbid

- A measure that shows no gain, stated plainly, as the time above.
- A link to the full run, as evidence, by [address-posterity](address-posterity.md).
