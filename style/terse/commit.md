---
name: terse-commit
description: >-
  A commit message in the house style. Its reader finds it in `git log` years
  later, and cannot ask the author. Covers the subject, the marks, the change
  in the imperative, the trailer, the release commit, and which form lands.
metadata:
  style: terse
  artifact: commit
  rules: [one-motivation-per-change, mark-the-motivation, subject-address-claim, title-path-covers-the-diff, name-the-operation,
    effect-not-mechanism, imperative-subject, falsifiable-subject, body-opens-with-the-change, state-the-delta, record-what-evaporates,
    nothing-the-diff-holds, problem-before-solution, paragraph-is-the-unit, topic-sentence, say-what-it-does, conclusion-not-afternoon,
    address-posterity, author-in-the-background, trailers-exactly-spelled, usage-not-implementation, one-claim-one-sentence,
    no-hedge, no-notes-for-readers-who-do-not-exist, only-public-is-public]
---

# Terse: the commit

## The reader

A maintainer scans subjects in `git log --oneline` and opens one body in a
hundred. She opens it at midnight, two years on, with the diff beside her. She
cannot ask the author anything.

## The form

```text
<path>: <the operation of the diff, or else its effect. A lowercase imperative claim, no period>

<The marks that lead, if the motivation has one: Depends on OWNER/REPO#NN, or This reverts commit <sha>.>

<The change, in one of three forms: an order, a verb that completes the subject, or the system with "now".>

- <Optional. One line for each further thing, in the imperative, if it does several>

<Optional. The delta, as the motivation owes it. Before: the fault or the need, in
one or two sentences of fact. After: what holds. Or: No behavior change.>

<Optional. The shape of the trap, or the way not taken, if it teaches.>

    <Optional. The call a caller writes, and its output, indented, if a caller gains one>

Fixes: #<n>
Assisted-By: <model> <address>
```

- **Subject.** The path covers every file that the commit changes. With no
  such path, the subject has none. Aim for 50 characters. Never pass 72.
- **Body.** Owed when a reader of the diff still has a question. A typo fix
  owes none. Each slot after the change is optional by the same test. Each
  point after the change is a paragraph that opens with it.
  Wrap it at the [`wrap` setting](../README.md#settings), 72 columns.
- **Trailers.** The last paragraph: `Fixes: #<n>`, with its colon, for an issue it
  closes, then one `Assisted-By:` line for each model, as it names itself. No HTML comment.
- **Release.** The bare version, such as `1.4.0`, with no body and no trailer.

## Which form lands

| The repository | What lands on the main branch | Write it from |
|---|---|---|
| Merges or rebases | Each commit, as written | This file |
| Squashes, with the PR body | The PR title and body | [pr.md](pr.md) |
| Squashes, with the commit messages | The messages, joined | This file. Edit the joined text into one message at merge |

Ask GitHub, which answers any reader:
`gh api graphql -f query='{ repository(owner: "OWNER", name: "REPO") { squashMergeCommitMessage } }'`.
`PR_BODY` is the second row, and `COMMIT_MESSAGES` is the third.

In the second row, the PR lands as the commit, by [squash-joins-the-targets](../../rules/squash-joins-the-targets.md).
The commits on a branch are gone after the merge. Their subjects still follow
this form, for the reviewer who reads them one at a time. Their why lives in the PR.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md), [mark-the-motivation](../../rules/mark-the-motivation.md) | One motivation to a commit. Its rule gives the mark, the delta and the evidence. The mark is never prose about itself. A rider takes one `nit:` line |
| [subject-address-claim](../../rules/subject-address-claim.md), [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | `path:`, then the claim, lowercase, with no period. Every changed file sits under the path, or is a test of the file it names |
| [name-the-operation](../../rules/name-the-operation.md), [effect-not-mechanism](../../rules/effect-not-mechanism.md) | The verb names the operation of the diff: rename, move, bump, support, update, revert. When none fits, the subject states what a caller can rely on |
| [imperative-subject](../../rules/imperative-subject.md), [falsifiable-subject](../../rules/falsifiable-subject.md) | "free", not "freed" or "frees". The diff can confirm the claim. "cleanup" and "various fixes" never can. Two acts of one cause join by a comma |
| [body-opens-with-the-change](../../rules/body-opens-with-the-change.md) | After the marks, the first sentence states the change: an order, a verb that completes the subject, or the system with "now" |
| [state-the-delta](../../rules/state-the-delta.md) | After the change, one before beside one after, as [the motivation owes it](../../rules/state-the-delta.md#when-a-delta-is-owed) |
| [record-what-evaporates](../../rules/record-what-evaporates.md), [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | Past the change, the body holds only what the diff cannot: the fault, the reason, the trap. No file list, no renamed symbols, no counts |
| [problem-before-solution](../../rules/problem-before-solution.md) | The fault or the need is the before of the delta. What holds after the change is its after |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md), [topic-sentence](../../rules/topic-sentence.md) | The delta and the trap each have a paragraph, which opens with its point |
| [say-what-it-does](../../rules/say-what-it-does.md) | The before is a fact in the past tense. The after is in the present. Only the opening may say "now" |
| [conclusion-not-afternoon](../../rules/conclusion-not-afternoon.md) | No "first I looked at". A derivation stays when the fix looks wrong without it |
| [address-posterity](../../rules/address-posterity.md), [author-in-the-background](../../rules/author-in-the-background.md) | No "please review". The why stands without the link it cites. Blunt about code, silent about people. Name the vendor whose fault caused the bug |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | `Fixes: #<n>` and `Assisted-By:`, never `Co-Authored-By`, in the last paragraph |
| [usage-not-implementation](../../rules/usage-not-implementation.md) | Code in a body is a call and its output, never a line of the diff |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md), [no-hedge](../../rules/no-hedge.md) | One claim to a sentence, 25 words at most. Claim a fix that a run showed. Say plainly what was not run |
| [no-notes-for-readers-who-do-not-exist](../../rules/no-notes-for-readers-who-do-not-exist.md), [only-public-is-public](../../rules/only-public-is-public.md) | Before the first release, no compatibility note. No name, path or hash from a private repository |

## Where it departs from the book

- **One or two sentences of fault.** Rule 6 gives the problem a paragraph.
  terse gives it one or two sentences of fact, and the after follows at once.
  A fix that looks wrong without its derivation still earns one.
- **No "so", no semicolon, one "now".** The book's own bodies join two claims
  with "so" or a semicolon, and mark the present with "now". terse writes two
  sentences. Only the sentence that states the change may say "now".
- **The change first.** The book opens a body with the problem. terse opens it
  with the change, and the problem follows as its before.

## Worked example

Wrong:

```text
Fixed some issues with idle connections

Previously connections that timed out were not released properly, so the
pool got stuck. I first looked at the timer code, then noticed put() was
never called. Changed lib/pool.js and added a test. Please check the locking!

Fixes #12
Co-Authored-By: <model> <noreply@example.com>
```

Right:

```text
lib/pool.js: free the slot of a connection that idles out

Return the slot of a connection to the pool when its idle timeout
closes it.

Before: a connection that idled out closed and kept its slot. Once
`max` connections had idled out, each `get()` waited on a full pool.
After: the count of taken slots equals the count of live connections.

The leak hid in tests: the test pool's timeout outlasted every test.

Fixes: #12
Assisted-By: Example Model 4 <noreply@example.com>
```

The right one trades the afternoon and the file list for the change, the
delta and the trap.

## The test

- `git show --stat` lists only files under the subject's path, or its tests. The subject names the operation, or else the effect, and the diff confirms it.
- After the marks, the first sentence states the change: an order, a verb that completes the subject, or the system with "now". It could not have been true before the change.
- The message names one motivation, shows its mark, and gives the delta that its rule owes. Each slot after the opening stays only if, struck, it leaves a reader of the diff a question that nothing else answers.
- Past the change, nothing in the body is in the diff.
- `git interpret-trailers --parse` prints `Fixes:`, if any, and every `Assisted-By:` line.
- A release commit is the bare version, alone.
- Each sentence: one claim, 25 words at most, no semicolon, dash, `should` or contraction.
