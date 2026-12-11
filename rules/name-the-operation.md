---
name: name-the-operation
description: >-
  Name the operation that a diff performs, with its common verb. Read the
  shape of the diff first, then name its scope at the altitude of a one-line
  log. Covers the shapes and their verbs, the scope, and the diff with no shape.
metadata:
  type: content
  targets: [commit.subject, commit.body, pr.title, pr.body]
  tags: commits, subjects, titles, operations
---

# Name the operation

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.subject | yes | The home of this rule |
| commit.body | in part | Only the opening sentence, in the first two forms of [body-opens-with-the-change](body-opens-with-the-change.md). Its verb is the operation |
| pr.title | yes | |
| pr.body | in part | Only the opening sentence, as for a commit body |
| changelog.entry | no | An entry states what a user meets: [changelog-for-the-operator](changelog-for-the-operator.md) |

## High-signal triggers

- A title that describes behavior, on a diff that only renames, moves or deletes.
- A title in names that its writer coined, and that the diff does not hold.
- A verb that fits every diff: "change", "rework", "refactor", or "update" with no dependency.
- A verb that names the motivation: "follow", "match", "adapt to". Its mark
  goes in the body, by [mark-the-motivation](mark-the-motivation.md).

## The rule

**Read the shape of the diff, and choose its common verb. Then name the scope
at the altitude of `git log --oneline`.**

| The diff | The verb |
|---|---|
| Names change, behavior does not | rename |
| Code changes place | move |
| Lines or files go | delete, remove |
| A version or a pin changes | bump, pin |
| It undoes a commit | revert |
| One thing becomes two | split |
| Two things become one | merge, fold |
| A part becomes its own unit | extract |
| It takes on a capability that a dependency added | support |
| It adjusts to a dependency | update |

Wrong, for a diff that renames the fields of an internal struct:

```md
read a widget-like record where its fields nest
```

Right:

```md
rename record internals
```

The Wrong describes behavior that did not change, in names that its writer
coined. A reader of the log takes it for a change of behavior, and reviews it as
one. The verb of the Right gives her the shape before she opens the diff: a
rename moves no behavior. Its scope names the part, not each field.

When no shape fits, the change has an effect, and
[effect-not-mechanism](effect-not-mechanism.md) governs.

## The test

1. Read the diff, and find its row in the table. A diff that fits a row takes
   its verb.
2. Read the title among its neighbours in `git log --oneline`. Its scope names
   one part of the code, at the size that the log shows.
3. A diff that fits no row has an effect. Name the effect instead.
4. A diff that fits a row and also has an effect of another cause carries two
   motivations. Split it, by [one-motivation-per-change](one-motivation-per-change.md).

## What it does not forbid

- An address before the verb, by [subject-address-claim](subject-address-claim.md):
  `parser: rename record internals`.
- A common verb for an operation that the table does not list, such as
  `inline` or `vendor`.
- The name of what goes, when a reader will search the log for it:
  `cli: remove --legacy-format`.
- The dependency as the scope of a title: `update limits to acme-csv`. It names
  what the diff adjusts to, and narrates no motivation.
