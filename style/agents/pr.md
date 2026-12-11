---
name: agents-pr
description: >-
  A pull request that one agent opens for another to review or to continue.
  The reader holds the diff, acts on what it reads, and cannot ask. Covers the
  marks, the change, the check lines, the scope line, the request and the squash.
metadata:
  style: agents
  artifact: pr
  rules: [one-motivation-per-change, mark-the-motivation, body-opens-with-the-change, lede-first, state-the-delta, paragraph-is-the-unit,
    topic-sentence, name-the-operation, falsifiable-subject, one-concept-one-word, say-what-it-does, nothing-the-diff-holds, record-what-evaporates,
    conclusion-not-afternoon, no-hedge, usage-not-implementation, one-document-one-reader, address-posterity, no-notes-for-readers-who-do-not-exist,
    trailers-exactly-spelled, squash-joins-the-targets, only-public-is-public]
---

# Agents: the PR

## The reader

An agent that reviews the PR, or continues its branch, opens it with no memory
of the work. It holds the title, the body and the diff, and acts on each
instruction it finds. It cannot ask the writer, whose context is gone.

## The form

```md
<verb of the operation> <what it acts on>        title: rename, move, bump, support, update, revert, or a claim

Depends on OWNER/REPO#NN                         marks: only those the motivation owes, first
<The change, in the code's words.>               the change: an order, a verb that completes the title, or the system with "now"
- <Verb> <each further thing>                    optional: one line for each, in the imperative

Before: <what the code did, in its own terms>    optional: the delta, only when the motivation owes one
After: <what holds, in the same terms>

<Point.> <What supports it.>                     optional: each further point, a paragraph that opens with it

Leaves out: <what a reviewer expects>. <Why>.    optional: scope, only when an absence looks like a bug
Checked: `<exact command>` <result>              optional: one line for each check that ran
Not checked: <claim>. <Why>.                     optional: one line for each claim that did not

Usage: <scenario>                                optional: only when a caller gains a call
<fenced block: the call, and the output it printed>

Fixes: #<n>                                      optional: the forge's line, above the comment, outside it
<!-- metadata.txt                                open comment, never closed

Assisted-By: <model> <address>
```

The first comment, posted when the PR opens, holds the request to the
reviewer: `For the reviewer: <where the risk sits>. <What to try first>.`

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md), [mark-the-motivation](../../rules/mark-the-motivation.md) | One motivation, shown as its mark and never as prose. A second motivation is a second PR. A rider takes one `nit:` line |
| [body-opens-with-the-change](../../rules/body-opens-with-the-change.md) | After the marks, one sentence states the change in the words of the code: an order, a verb that completes the title, or the system with "now" |
| [lede-first](../../rules/lede-first.md) | The marks, the change and one line for each further thing, before anything else |
| [state-the-delta](../../rules/state-the-delta.md) | `Before:` and `After:` follow the list, in the words of the code, when [the motivation owes them](../../rules/state-the-delta.md#when-a-delta-is-owed) |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md), [topic-sentence](../../rules/topic-sentence.md) | Each further point has a paragraph that opens with it. The scope and check lines are one block, each line opened by its label |
| [name-the-operation](../../rules/name-the-operation.md), [falsifiable-subject](../../rules/falsifiable-subject.md), [one-concept-one-word](../../rules/one-concept-one-word.md) | The title names the operation of the diff, or else makes a claim that the diff confirms or denies. Title and body use the identifiers of the code and the words of the task |
| [say-what-it-does](../../rules/say-what-it-does.md), [record-what-evaporates](../../rules/record-what-evaporates.md) | Each sentence of the system states what the branch does. The body adds any reason the diff cannot show |
| [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | No list of files, and no limit or count that the diff shows |
| [no-hedge](../../rules/no-hedge.md) | `Checked:` and `Not checked:` say plainly what ran and what did not |
| [usage-not-implementation](../../rules/usage-not-implementation.md), [one-document-one-reader](../../rules/one-document-one-reader.md) | The usage block shows a call and its real output. The page serves the agent that reads its raw text |
| [conclusion-not-afternoon](../../rules/conclusion-not-afternoon.md), [address-posterity](../../rules/address-posterity.md) | No account of the steps the writer took. The body holds no request, no plan, no step number and no scratch path |
| [no-notes-for-readers-who-do-not-exist](../../rules/no-notes-for-readers-who-do-not-exist.md), [only-public-is-public](../../rules/only-public-is-public.md) | `Leaves out:` only for an absence that a reviewer reports as a defect. In a public repository, no private name, path or number |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md), [squash-joins-the-targets](../../rules/squash-joins-the-targets.md) | `Fixes: #<n>` above the metadata comment. `Assisted-By:`, spelled exactly, inside it. A squash lands both in the commit |

## Where it departs

**Check lines.** A reviewing agent takes "tests pass" as true, and runs nothing else. `terse` says
what ran in prose. Here [no-hedge](../../rules/no-hedge.md) is a form. [The confusion log][log]
opens the same way: it records the check run before any agent started. Every finding leans on it.
A test run is a check, not usage. The usage block stays.

**Leaves out.** One line names what a reviewer expects and will not find, with the reason. A
reviewing agent reports an absence as a defect. In the log, [docs that named a missing command
stopped four agents who expected it][log]. This narrows [no-notes-for-readers-who-do-not-exist](../../rules/no-notes-for-readers-who-do-not-exist.md):
the reviewer exists. The line is not a list of follow-up work.

**The request goes in a comment.** An agent acts on what it finds. In the log,
[one line of warning kept every agent from a step][log]. A request to the reviewer goes
in the first comment, where it ends with the review, as [address-posterity](../../rules/address-posterity.md)
asks. A reviewing agent reads it with `gh pr view <number> --comments`.

**No fold.** The usage block sits under a `Usage:` line, without the `<details>` wrapper and the
emoji of terse. The wrapper folds the block for a human on a rendered page. The
[one reader](../../rules/one-document-one-reader.md) here reads the raw body, where the wrapper costs tokens and hides nothing.

**When a human reads it after all.** If a human reviews the PR, write it as [terse](../terse/pr.md). If not, the body
can still land on the default branch, by a squash of this PR or a later merge that keeps every commit.

```sh
gh api graphql -f query='{repository(owner:"OWNER",name:"REPO"){mergeCommitAllowed rebaseMergeAllowed squashMergeCommitMessage}}'
```

`PR_BODY` keeps the body, by [squash-joins-the-targets](../../rules/squash-joins-the-targets.md). `COMMIT_MESSAGES`,
or `true` for either merge, keeps every commit. Read the title once as a subject on the default branch.

## Worked example

Wrong:

```md
Implemented retry logic for the pool

First I read `pool.js` and saw that `acquire` never retried, so I added a loop
with backoff. This should fix the flaky timeouts. Please review the backoff
carefully! See step 4 of the plan for context.
```

Right, the body:

```md
retry `pool.acquire` after a timeout

Retry `pool.acquire` after each timeout, up to a limit that the caller sets.
- Add the `retries` option to `createPool`, which sets the limit
- Wait with backoff between tries

Before: `pool.acquire` threw `TimeoutError` at the first timeout.
After: `pool.acquire` throws `TimeoutError` once `retries` timeouts pass.

Leaves out: retry after a refused connection. A refused connection fails fast.
Checked: `npm test` passes.
Not checked: a run under load. It needs the staging database.

Fixes: #57
<!-- metadata.txt

Assisted-By: acme-coder 2 <noreply@acme.example>
```

Right, the first comment: ``For the reviewer: the risk is the lock that `acquire` holds across the backoff.``

The second opens with the change, gives its delta, leaves out and checked, and moves the request to a comment.

## The test

- The title names the operation of the diff, or else a falsifiable claim, in the words of the code.
- After the marks, the first sentence states the change: an order, a verb that completes the title, or the system with "now". Each line of the list is imperative.
- `Checked:` names each command that ran and its result. `Not checked:` names each claim that did not.
- The message names one motivation, shows its mark, and gives the delta that its rule owes. Each slot after the opening stays only if, struck, it leaves a reader of the diff a question that nothing else answers.
- The body holds no request, no account of steps, no plan, no step number and no scratch path. A request sits in the first comment.
- The body reads true as a commit message on the default branch. `git interpret-trailers --parse` finds its `Assisted-By:` line.

[log]: ../../skills/elements-of-documentation/AGENT-CONFUSION-LOG.md
