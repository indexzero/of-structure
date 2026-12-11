---
name: title-path-covers-the-diff
description: >-
  A path at the start of a commit or PR title promises that every changed file
  is under it. Name a path only when the change stays inside it. Covers how to
  choose the path, and the test with git show --stat.
metadata:
  type: structure
  targets: [commit.subject, pr.title]
  tags: commits, pull-requests, titles, scope
---

# The title's path covers the diff

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.subject | yes | The home of this rule |
| pr.title | yes | A title with a path prefix |
| docs | no | |
| comment | no | |

## High-signal triggers

- A title starts with one file, and the commit changes several others.
- A title names a manifest, such as `package.json`, and the commit also edits
  code, tests and docs.
- A title names a source file, and most of the commit's lines are a new test
  file.

## The rule

**A path in a title is a promise: every file that the change touches is under
it.**

A reviewer reads the title to decide what to read, and in what order. A path
that covers one file of nine hides the other eight. They are reviewed as an
afterthought, or not at all.

## Choose the path

| The change touches | The title names |
|---|---|
| One file, and its own tests | that file |
| Files under one directory | that directory |
| Files under several directories | no path: the change, in words |

A file's own tests go with it: `lib/parse.js:` covers `test/parse.js`. A new
test file of another subject does not.

## The test

Run `git show --stat`. Every file it lists is under the title's path, or is a
test of the file that the title names.

## What it does not forbid

A title with no path. When a commit has outgrown every path, the fix can also be
to split it.
