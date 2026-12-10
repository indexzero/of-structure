---
name: docs-in-the-same-change
description: >-
  A change to behavior changes its documentation in the same commit, under the
  same review. Covers the Docs-to-Follow, the drift check that a machine can
  run, and the changes that owe the docs nothing.
metadata:
  type: placement
  targets: [commit.body, pr.body, changelog.entry, docs, comment, test]
  tags: documentation, review, drift, pull-requests
  book: Rule 19, Sin 9
---

# Docs in the same change

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | The commit that changes the behavior carries the doc. A squash keeps them together |
| pr.body | yes | The home of this rule: the PR is the unit of review |
| changelog.entry | yes | The entry ships with the change that earns it |
| docs | yes | The reference, the README, the manual page and the migration guide |
| comment | yes | An interface comment changes with its declaration |
| test | yes | An example under test changes with the behavior it shows |

## High-signal triggers

- "docs to follow", "will document", "docs in a follow-up", "separate PR for docs".
- A change that adds a flag, an option or an error, and touches no doc.
- A changed default whose old value still sits in the README.
- A PR of docs alone that catches up on several merged changes.

## The rule

**A change to behavior changes its documentation in the same commit, under the
same review.**

Wrong:

```md
 M  src/fetch.js            adds --timeout
 review: docs in a follow-up PR
```

Right:

```md
 M  src/fetch.js
 M  docs/fetch.md
 M  test/examples/fetch.test.js
```

"Docs to follow" is where docs go to not exist. The follow-up has a survival
rate of nil. That is the Docs-to-Follow, Sin 9. The mechanism matters more than
the intent. When the doc can change only with the code, the two cannot drift
apart: same diff, same reviewer, same test run. A feature nobody can document in
a sentence is often a feature nobody can defend. The doc is the design review.

Fewer copies make this cheap. A fact with [one home](one-fact-one-home.md)
changes in one place. A stale reference that the change exposes is fixed in it,
as [update-stale-code-refs](update-stale-code-refs.md) asks. A breaking change
carries its [migration guide](deprecation-notice.md).

## The test

For each change of behavior in the diff, find the doc line that states it,
changed in the same diff. A machine can hold this test: a drift check in CI
fails a change that moves behavior and leaves its docs alone.

## What it does not forbid

- No doc change for a change to internals. Internals stay undocumented, as
  [sign-the-cliffs](sign-the-cliffs.md) says. A refactor with no change of
  behavior owes the docs nothing.
- Docs in another repository. They change in that repository's own change. One
  line that names the dependency is enough, as
  [no-notes-for-readers-who-do-not-exist](no-notes-for-readers-who-do-not-exist.md)
  allows.
