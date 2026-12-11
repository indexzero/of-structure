---
name: agents-commit
description: >-
  A commit on a branch that no human reads, one that is squashed or thrown away.
  Its reader is the next agent on the branch. Covers the subject, the marks, the
  check lines, the body that stands alone, and the merge that brings a human.
metadata:
  style: agents
  artifact: commit
  rules: [one-motivation-per-change, mark-the-motivation, subject-address-claim, title-path-covers-the-diff, imperative-subject,
    falsifiable-subject, name-the-operation, effect-not-mechanism, one-concept-one-word, body-opens-with-the-change, state-the-delta,
    problem-before-solution, record-what-evaporates, paragraph-is-the-unit, topic-sentence, conclusion-not-afternoon,
    nothing-the-diff-holds, usage-not-implementation, no-hedge, address-posterity, trailers-exactly-spelled, only-public-is-public]
---

# Agents: the commit

## The reader

The next agent on the branch reads the log to learn where the work stands. It
is often the writer itself, after its context is cleared. It remembers nothing
of the work, takes each line as true, and searches the log by exact term.

## The form

```text
<path>: <operation or effect, imperative, falsifiable>  subject: as terse, in the words of the code

Depends on OWNER/REPO#NN                     marks: only those the motivation owes, first
<The change, in the code's words.>           the change: an order, a verb that completes the subject, or the system with "now"
- <Verb> <each further thing>                optional: one line for each, only when it does several

Before: <the problem, in one or two sentences>   optional: the delta, one block, only when the motivation owes one
After: <what holds after this commit>            the invariant, in the words of the code

Checked: `<exact command>` <result>          optional: one line for each check that ran
Not checked: <claim>. <Why>.                 optional: one line for each claim that did not

    <the call, and the output it printed>    optional: usage, indented, only when a caller gains a call

Fixes: #<n>                                  optional. The trailers sit alone in the last paragraph
Assisted-By: <model> <address>
```

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md), [mark-the-motivation](../../rules/mark-the-motivation.md) | One motivation to a commit, shown as its mark. A second motivation is a second commit, even on a branch that no human reads |
| [subject-address-claim](../../rules/subject-address-claim.md), [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | `path: claim`, lowercase, with no period. The path covers every file the commit changes |
| [imperative-subject](../../rules/imperative-subject.md), [falsifiable-subject](../../rules/falsifiable-subject.md) | The verb names the act: `keep`, not `kept`. A checkpoint still names what it holds. Never `wip` |
| [name-the-operation](../../rules/name-the-operation.md), [effect-not-mechanism](../../rules/effect-not-mechanism.md) | The verb is the operation of the diff: rename, move, bump, support, update, revert. When none fits, the subject states the behavior the next agent can rely on |
| [one-concept-one-word](../../rules/one-concept-one-word.md) | The subject uses the identifiers of the code, the terms a search of the log finds |
| [body-opens-with-the-change](../../rules/body-opens-with-the-change.md) | After the marks, the first sentence states the change in the words of the code: an order, a verb that completes the subject, or the system with "now" |
| [state-the-delta](../../rules/state-the-delta.md) | `Before:` and `After:` follow the change, when [the motivation owes them](../../rules/state-the-delta.md#when-a-delta-is-owed) |
| [problem-before-solution](../../rules/problem-before-solution.md), [record-what-evaporates](../../rules/record-what-evaporates.md) | `Before:` holds the problem, then `After:` what holds. The why is gone when the context is |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md), [topic-sentence](../../rules/topic-sentence.md) | The change has a paragraph. The delta and the check lines are each one block, each line opened by its label |
| [conclusion-not-afternoon](../../rules/conclusion-not-afternoon.md) | No account of the order in which the writer worked |
| [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md), [usage-not-implementation](../../rules/usage-not-implementation.md) | No list of files, and no paraphrase of a line of the diff. Code in the body is a call and its output |
| [no-hedge](../../rules/no-hedge.md) | The check lines say plainly what ran and what did not |
| [address-posterity](../../rules/address-posterity.md) | No plan, step number, scratch path or "as discussed" |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md), [only-public-is-public](../../rules/only-public-is-public.md) | `Fixes: #<n>` and `Assisted-By:`, never `Co-Authored-By:`, alone in the last paragraph. In a public repository, no private name, path or number |

## Where it departs

**Thompson's confession does not apply.** [The book's confessions][book] let a
writer break the rules in code written for itself alone. An agent that reads
its own branch after a reset has no memory of writing it. The writer and the
reader share a name, not a memory. Every rule holds at full weight on a branch
that no human reads. Cox gives the reason in the book's preface: soon every
reader is the reader who cannot ask.

**Check lines.** The body ends with `Checked:` and `Not checked:`. The next
agent takes the claim of a commit as verified unless the commit says otherwise.
A checkpoint that leaves a test failing says so on its `Checked:` line. `terse`
says what did not run in prose. This is [no-hedge](../../rules/no-hedge.md)
made a form, in fixed words that a search of the log finds. [The confusion
log][log] opens the same way: it records the check run before any agent
started. Every finding leans on it.

The check lines sit in their own paragraph. In the trailer paragraph,
`Not checked:` stops git from reading `Assisted-By:` at all, as
[trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) warns.

**The body stands alone.** A plan, a step number, a scratch path or "as
discussed" points at a home that ends with the task. The next agent cannot
open it. This is the load-bearing link of [address-posterity](../../rules/address-posterity.md),
with a shorter life: a plan often ends before its branch. Work left to do goes
in the plan, where [sign-the-cliffs](../../rules/sign-the-cliffs.md) files a TODO.

**When a human reads it after all.** This style holds when the branch is
thrown away, or lands by a squash that keeps the PR body or nothing. A merge
commit, a rebase, or a squash with `COMMIT_MESSAGES` brings every commit to the
default branch, where a human reads it. Read the settings:

```sh
gh api graphql -f query='{repository(owner:"OWNER",name:"REPO"){mergeCommitAllowed rebaseMergeAllowed squashMergeCommitMessage}}'
```

If any other merge can land the branch, write each commit as [terse](../terse/commit.md).
Or, before the merge, rewrite the branch as the commits a human will read, in
the form of terse. The setting is a default. The person who merges can edit
the message.

## Worked example

Wrong:

```text
wip

Did the csv stuff from step 3 of the plan, as discussed. Tests should pass
now I think. Next I need to handle the header row.
```

Right:

```text
csv: keep a quoted newline inside one field

End a row in `parse()` only at a newline outside quotes.

Before: a quoted field that held a newline split into two rows.
After: the parser returns one row for each record.

Checked: `npm test` passes.
Not checked: files over 1 GB. The streaming path has no test of its own.

Fixes: #88
Assisted-By: acme-coder 2 <noreply@acme.example>
```

The second makes a claim the diff can confirm, opens with the change, gives
the delta, says what ran, and points at no plan.

## The test

- The subject is `path: claim`, imperative and falsifiable, and the path covers the diff. Its verb names the operation, where one fits.
- After the marks, the first sentence states the change: an order, a verb that completes the subject, or the system with "now". It could not have been true before the change.
- The message names one motivation, shows its mark, and gives the delta that its rule owes. Each slot after the opening stays only if, struck, it leaves a reader of the diff a question that nothing else answers.
- `Checked:` names each command that ran and its result. `Not checked:` names each claim that did not.
- No plan, step number, scratch path or "as discussed" appears.
- `git interpret-trailers --parse` prints `Fixes:`, if any, and the `Assisted-By:` line.
- No merge can bring the commit to the default branch, or the commit is in the form of terse.

[book]: ../../skills/elements-of-documentation/bundle/the-elements-of-documentation.md#appendix-b--the-confessions
[log]: ../../skills/elements-of-documentation/AGENT-CONFUSION-LOG.md
