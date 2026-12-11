---
name: only-public-is-public
description: >-
  Everything about a private repository is private, not only its code: its name,
  its PRs, its paths and its data. Keep all of it out of public artifacts. Covers
  what counts as private, how to check visibility, and what to write instead.
metadata:
  type: privacy
  targets: [commit.subject, commit.body, pr.title, pr.body, pr.comment, changelog.entry, docs, comment, test]
  tags: privacy, repositories, examples, fixtures, visibility
---

# Only public is public

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.subject | yes | |
| commit.body | yes | The message, and the diff it describes |
| pr.title | yes | The title, and the branch name |
| pr.body | yes | |
| pr.comment | yes | |
| changelog.entry | yes | |
| docs | yes | READMEs, examples and configs of a public repository |
| comment | yes | A code comment that cites other code |
| test | yes | Test fixtures and sample rows |

## High-signal triggers

- You ran a tool on a private repository, and now write its docs or tests.
- An example holds a real path, such as `~/Git/OWNER/REPO`.
- A label, a fixture or a sample row comes from real output.
- A PR number or title from another repository appears in the text.
- You do not know the visibility of the repository you write to.

## The rule

**Never reference a private repository in a public artifact.**

A name discloses that the repository exists. A PR title discloses what is worked
on in it. Neither is code, and both are private.

- Do not name it or its owner, or give a local path that holds either name.
- Do not give its branches, commit hashes, file paths, or PR and issue numbers
  and titles.
- Do not give its internal product and feature names, or name the people in it.
- Do not turn its data, or the output of a tool that you ran on it, into an
  example, a fixture or a label.
- Do not say that it exists, how many such repositories there are, or what is
  worked on in them.

A public artifact is every file committed to a public repository: code,
comments, examples, test fixtures, docs and configs. It is also a commit message,
a branch name, PR and issue text, a gist and a published package. Text sent to
an outside service, such as a web search, is one as well.

## Check, do not guess

Look up the visibility of a repository before you write to it:

```sh
gh repo view OWNER/REPO --json visibility
```

Only `PUBLIC` is public. `PRIVATE` and `INTERNAL` are private. If the lookup
fails, ask.

## Write the general case

Use placeholders such as `OWNER/REPO`, `lib#12` and `feature-x`, or invented
data. An example teaches the same thing with a made-up name.

## Before a commit or a push

Search the diff and the message for every private name from the session. If a
private name is already public, say so. Do not rewrite history unasked.

## The test

Give the artifact to a stranger. They learn nothing about a repository they
cannot see: not its name, not its size, not what is worked on in it.

## What it does not forbid

Private to private is fine. So is a reply in chat. A private name that is public
by design, such as a git dependency in a public `package.json`, goes public only
when its owner decides so.
