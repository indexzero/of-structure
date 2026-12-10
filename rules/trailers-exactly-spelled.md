---
name: trailers-exactly-spelled
description: >-
  A message ends with the lines that machines read, one to a line, in the
  dialect that each machine parses. Covers the forge's closing line, the git
  trailer paragraph, and the trailer for a model that helped.
metadata:
  type: structure
  targets: [commit.body, pr.body]
  tags: commits, pull-requests, trailers, automation
  book: Rule 9
---

# Trailers, exactly spelled

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | The home of this rule |
| pr.body | yes | The forge reads a closing line in the body. A squash carries the body's trailers into the commit, by [squash-joins-the-targets](squash-joins-the-targets.md) |
| changelog.entry | no | |
| docs | no | |
| comment | no | |

## High-signal triggers

- "fixes issue 41", "closes 41", "this fixes #41 btw", inside a paragraph.
- `Fixes #41` with no colon, beside the trailers.
- A variant spelling: `Assisted-by`, `Assisted by`, `AssistedBy`.
- A line that is not `Token: value` in the last paragraph, beside the trailers.
- A trailer with no blank line above it.
- `Co-Authored-By:` for a model that helped.

## The rule

**End with the lines that machines read: at the bottom, one to a line, spelled
exactly as each machine reads them.**

Wrong:

```md
...and the count matches the live set. this fixes issue 41 btw
Assisted-by: Model Name <noreply@example.com>
```

Right:

```md
...and the count matches the live set.

Fixes: #41
Assisted-By: Model Name <noreply@example.com>
```

A machine reads the bottom of a message, and it does not read "btw". The forge
closes issue 41 on `Fixes: #41`. It closes nothing on "fixes issue 41". git reads
trailers only in the last paragraph, each as `Token: value`. One line of another
form in that paragraph can hide every trailer in it from git.

## The lines

- `Fixes: #N` is the forge's line and a git trailer at once. The forge closes
  issue N when the change reaches the default branch. With its colon, it sits
  among the other trailers. `Closes:` and `Resolves:` work the same way.
- `Assisted-By: <model> <address>` names a model that helped, one line for each
  model. A model is not `Co-Authored-By:`, which the forge credits as an author.
- Each trailer has one spelling in the whole history, by
  [one-concept-one-word](one-concept-one-word.md). A search then finds them all.

## The test

Run `git interpret-trailers --parse` on the message. It prints every trailer
that you meant, `Fixes:` among them, and nothing else.

## What it does not forbid

- A reference to an issue as evidence: "Timings are in #212." It closes nothing.
- A message with no trailers, such as a release commit.
- A PR body that hides its trailers after an HTML comment it never closes. git
  still reads the last paragraph after a squash.
