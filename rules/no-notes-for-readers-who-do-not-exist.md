---
name: no-notes-for-readers-who-do-not-exist
description: >-
  Before release, write no migration notes, compatibility warnings or lists of
  follow-up work. Covers how to tell whether the reader exists, and the words
  that address one who does not.
metadata:
  type: content
  targets: [commit.body, pr.body, docs]
  tags: pre-release, compatibility, migration, brevity
---

# No notes for readers who do not exist

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | |
| pr.body | yes | The home of this rule |
| docs | yes | No "migrating from" section for a version nobody ran |
| comment | no | A comment on a real compatibility shim is a cliff sign. Keep it |

## High-signal triggers

- "still", "breaking", "no longer decodes", "made before".
- "must follow", "needs a follow-up", "callers must".
- A sentence that reassures a reader about old behavior.
- A paragraph on what other repositories must change.

## The rule

**Write for the reader who exists. Before release, nobody depends on the old
behavior, so nobody needs to be told that it changed.**

A compatibility note costs words and claims a duty. Before release the duty is
empty. The words teach the next reader that the project has users to protect.
That reader writes the next note with more care than the code.

## The test

Name one person or one deployed system that the sentence protects. If you
cannot, strike it.

## When the reader does exist

After release, the same facts are owed. They go in the changelog and the
migration section, not scattered through a description.

## What it does not forbid

Work that another repository needs belongs in that repository's own change.
One line that names the dependency is enough when a reader would otherwise
merge in the wrong order.
