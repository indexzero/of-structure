---
name: agents-commit
description: >-
  A commit on a branch that no human reads, one that is squashed or thrown away.
  Its reader is the next agent on the branch. Covers the subject, the check
  lines, the body that stands alone, and the merge that brings a human after all.
metadata:
  style: agents
  artifact: commit
  rules: [subject-address-claim, imperative-subject, falsifiable-subject, effect-not-mechanism,
    title-path-covers-the-diff, one-concept-one-word, problem-before-solution, record-what-evaporates,
    conclusion-not-afternoon, nothing-the-diff-holds, no-hedge, address-posterity,
    trailers-exactly-spelled, only-public-is-public]
---

# Agents: the commit

## The reader

The next agent on the branch reads the log to learn where the work stands. It
is often the writer itself, after its context is cleared. It remembers nothing
of the work, takes each line as true, and searches the log by exact term.

## The form

```text
<path>: <imperative, falsifiable claim>      subject: as terse, in the words of the code

<The problem, in one or two sentences.>      body: what the diff cannot say
<What holds after this commit.>

Checked: `<exact command>` <result>          one line for each check that ran
Not checked: <claim>. <Why>.                 one line for each claim that did not

Assisted-By: <model> <address>               trailer: alone in the last paragraph
```

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [subject-address-claim](../../rules/subject-address-claim.md) | `path: claim`, lowercase, with no period |
| [imperative-subject](../../rules/imperative-subject.md) | The verb names the act: `keep`, not `kept` |
| [falsifiable-subject](../../rules/falsifiable-subject.md) | A checkpoint still names what it holds. Never `wip` |
| [effect-not-mechanism](../../rules/effect-not-mechanism.md) | The subject states the behavior the next agent can rely on |
| [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | The path covers every file the commit changes |
| [one-concept-one-word](../../rules/one-concept-one-word.md) | The subject uses the identifiers of the code, the terms a search of the log finds |
| [problem-before-solution](../../rules/problem-before-solution.md), [record-what-evaporates](../../rules/record-what-evaporates.md) | The body states the problem, then what holds. The why is gone when the context is |
| [conclusion-not-afternoon](../../rules/conclusion-not-afternoon.md) | No account of the order in which the writer worked |
| [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | No list of files, and no paraphrase of a line of the diff |
| [no-hedge](../../rules/no-hedge.md) | The check lines say plainly what ran and what did not |
| [address-posterity](../../rules/address-posterity.md) | No plan, step number, scratch path or "as discussed" |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | `Assisted-By:`, never `Co-Authored-By:`, alone in the last paragraph |
| [only-public-is-public](../../rules/only-public-is-public.md) | In a public repository, no private name, path or number |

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

A quoted field that held a newline split into two rows. The parser tracks an
open quote across lines, and ends a row only outside quotes.

Checked: `npm test` passes.
Not checked: files over 1 GB. The streaming path has no test of its own.

Assisted-By: acme-coder 2 <noreply@acme.example>
```

The second makes a claim the diff can confirm, states the problem, says what
ran, and points at no plan.

## The test

- The subject is `path: claim`, imperative and falsifiable, and the path covers the diff.
- The body states the problem, then what holds after the commit.
- `Checked:` names each command that ran and its result. `Not checked:` names each claim that did not.
- No plan, step number, scratch path or "as discussed" appears.
- `git interpret-trailers --parse` prints the `Assisted-By:` line.
- No merge can bring the commit to the default branch, or the commit is in the form of terse.

[book]: ../../skills/elements-of-documentation/bundle/the-elements-of-documentation.md#appendix-b--the-confessions
[log]: ../../skills/elements-of-documentation/AGENT-CONFUSION-LOG.md
