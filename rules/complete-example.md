---
name: complete-example
description: >-
  A document leads with an example that runs as pasted on a clean machine, and
  shows its output. Covers the Greenhouse, where the example goes, and which
  rule governs a snippet in a PR.
metadata:
  type: content
  targets: [docs, test]
  tags: examples, documentation, tutorials, readme
  book: Rule 12, Sin 6, McIlroy's confession
---

# A complete example

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | no | usage-not-implementation governs a code block in a body |
| pr.body | no | [usage-not-implementation](usage-not-implementation.md) governs a snippet in a description |
| docs | yes | The home of this rule: READMEs, tutorials and references |
| test | yes | An example in the build is prose under test |

This is the docs half of [usage-not-implementation](usage-not-implementation.md).
In a PR or a commit, that rule governs: the call and its result, three to ten
lines, run against the change. In a document, this rule governs. Its reader has
no branch and no context, and the example must carry all it needs. When a
complete example runs past ten lines, completeness wins.

## High-signal triggers

- "...", "assuming", "as before", "from the setup guide", "given a client".
- A name the example uses and does not create: a module, a client, a file.
- Output that nobody ran: typed, trimmed by hand, or missing.
- An example that lives only in prose, outside any build.

## The rule

**Lead with an example that runs as written on a clean machine, and show what it
printed.**

Wrong:

```js
// with the client from the setup guide:
const slug = client.slugify(...)
```

Right:

```sh
$ npm install acme-slug
$ node -e "console.log(require('acme-slug')('Hello, World'))"
hello-world
```

An example is the one form of documentation that the author cannot fake. It runs
or it does not. A reader who has run it believes the page. An example with an
invisible prerequisite fails on her machine, and teaches her to distrust every
other page. That is the Greenhouse, Sin 6.

"Lead" places the example before the explanation, after the first sentence.
[first-sentence-identity](first-sentence-identity.md) still opens the page. In a
reference page, [five-questions](five-questions.md) fixes the order, and the
example answers the fourth question.

## The test

Copy the example into a fresh shell with nothing installed, and run it as
written. It passes when it runs with no edit and prints what the page shows.
Where the tooling allows, put the example in the build, and CI runs this test on
every change.

## What it does not forbid

McIlroy's confession: a sharp tool. When a concept is dangerous half understood,
preconditions come before the invitation. A page for a command that deletes data
states what it destroys before it shows the call. The example that follows is
still complete.
