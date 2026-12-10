---
name: tests-by-subject
description: >-
  A test lives in the file of the thing it tests. A change adds its tests to
  those files, and does not open a file named for itself. Covers why such a file
  grows without limit, how to find each test's home, and when a new file is right.
metadata:
  type: placement
  applies-to: [tests]
  tags: tests, structure, duplication, placement
---

# Tests by subject

## Applies to

| Context | Applies | Note |
|---|---|---|
| tests | yes | Unit, integration and end-to-end test files |
| docs | no | |
| pr | no | |
| commit | no | |
| comment | no | |

## High-signal triggers

- A new test file named for the change: a feature, a ticket, a PR or a rule.
- A test in it pins a row of a table that another test file pins.
- A test in it checks vectors, caps or a primitive that has a file of its own.
- The new file is larger than every file that it borrows helpers from.

## The rule

**A test lives in the file of the thing it tests. A change adds its tests to
those files. It does not open a file named for itself.**

A file named for a change has no subject, so it takes every test that the
change touches: the new behavior, the old behavior under the new rule, the caps,
the vectors and the primitives below them. It grows until it repeats the files
that do have a subject, and the two copies drift. Once the change merges, it is
history. Nobody looks for the caps under its name.

## Find the home of each test

For each test in the new file, name the file that already tests its subject.
When there is one, the test belongs there, beside the tests it would otherwise
repeat. When a doc table is pinned row by row, a new row goes to the test of
that table.

A tool can list the pairs of tests in different files that assert the same
subjects. Set its threshold low, such as a quarter of the subjects shared. Each
pair across the new file and an older one is then a test that may have a home
already.

## The test

Rename the new file after its subject. If no name fits all of its tests, the
file holds more than one subject. Split it into the files of those subjects.

## What it does not forbid

A new file for a new subject: a new module, a new struct or a new command. A
scenario that runs across modules can have a file named for the scenario, when
that name will still describe the file after the change is forgotten.
