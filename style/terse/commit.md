---
name: terse-commit
description: >-
  A commit message in the house style. Its reader finds it in `git log` years
  later, and cannot ask the author. Covers the subject, the body, the trailer,
  the release commit, and which form lands when a repository squashes.
metadata:
  style: terse
  artifact: commit
  rules: [one-motivation-per-change, subject-address-claim, title-path-covers-the-diff, imperative-subject,
    falsifiable-subject, effect-not-mechanism, topic-sentence, state-the-delta, record-what-evaporates,
    problem-before-solution, paragraph-is-the-unit, say-what-it-does, conclusion-not-afternoon,
    address-posterity, trailers-exactly-spelled, nothing-the-diff-holds,
    usage-not-implementation, author-in-the-background, one-claim-one-sentence,
    no-notes-for-readers-who-do-not-exist, no-hedge, only-public-is-public]
---

# Terse: the commit

## The reader

A maintainer scans subjects in `git log --oneline` and opens one body in a
hundred. She opens it at midnight, two years on, with the diff beside her. She
cannot ask the author anything.

## The form

```text
<path>: <what the commit does, a lowercase imperative claim, no period>

<Topic sentence: who acts, what it does, and why that matters.>

<The delta, as the motivation owes it. Before: the fault or the need, in
one or two sentences of fact. After: what holds after the change.>

<The shape of the trap, or the way not taken, if it teaches.>

Fixes: #<n>
Assisted-By: <model> <address>
```

- **Subject.** The path covers every file that the commit changes. With no
  such path, the subject has none. Aim for 50 characters. Never pass 72.
- **Body.** Owed when a reader of the diff still has a question. A typo fix
  owes none. Each point after the topic sentence is a paragraph that opens
  with it. Wrap it at the [`wrap` setting](../README.md#settings), 72 columns.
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

In the second row, the commits on a branch are gone after the merge. Their
subjects still follow this form, for the reviewer who reads them one at a time.
Their why lives in the PR.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [one-motivation-per-change](../../rules/one-motivation-per-change.md) | One motivation to a commit. Its rule gives the topic sentence, the delta and the evidence |
| [subject-address-claim](../../rules/subject-address-claim.md) | `path:`, then the claim, lowercase, with no period |
| [title-path-covers-the-diff](../../rules/title-path-covers-the-diff.md) | Every changed file sits under the path, or is a test of the file it names |
| [imperative-subject](../../rules/imperative-subject.md) | "free", not "freed" or "frees" |
| [falsifiable-subject](../../rules/falsifiable-subject.md) | The diff can confirm the claim. "cleanup" and "various fixes" never can |
| [effect-not-mechanism](../../rules/effect-not-mechanism.md) | What a caller can rely on. A revert or a rename names itself |
| [topic-sentence](../../rules/topic-sentence.md) | The first line of the body sets up the change, and says why it matters |
| [state-the-delta](../../rules/state-the-delta.md) | After the topic sentence, one before beside one after, as [the motivation owes it](../../rules/state-the-delta.md#when-a-delta-is-owed) |
| [record-what-evaporates](../../rules/record-what-evaporates.md) | The body holds only what the diff cannot: the fault, the reason, the trap |
| [problem-before-solution](../../rules/problem-before-solution.md) | The fault or the need is the before of the delta. What holds after the change is its after |
| [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md) | The delta and the trap each have a paragraph, which opens with its point |
| [say-what-it-does](../../rules/say-what-it-does.md) | The before is a fact in the past tense. The after is in the present, without "now" |
| [conclusion-not-afternoon](../../rules/conclusion-not-afternoon.md) | No "first I looked at". A derivation stays when the fix looks wrong without it |
| [address-posterity](../../rules/address-posterity.md) | No "please review". The why stands without the link it cites |
| [trailers-exactly-spelled](../../rules/trailers-exactly-spelled.md) | `Fixes: #<n>` and `Assisted-By:`, never `Co-Authored-By`, in the last paragraph |
| [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | No file list, no renamed symbols, no counts |
| [usage-not-implementation](../../rules/usage-not-implementation.md) | Code in a body is a call and its output, never a line of the diff |
| [author-in-the-background](../../rules/author-in-the-background.md) | Blunt about code, silent about people. Name the vendor whose fault caused the bug |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | One claim to a sentence, 25 words at most |
| [no-notes-for-readers-who-do-not-exist](../../rules/no-notes-for-readers-who-do-not-exist.md) | Before the first release, no compatibility note |
| [no-hedge](../../rules/no-hedge.md) | Claim a fix that a run showed. Say plainly what was not run |
| [only-public-is-public](../../rules/only-public-is-public.md) | No name, path or hash from a private repository |

## Where it departs from the book

- **One or two sentences of fault.** Rule 6 gives the problem a paragraph.
  terse gives it one or two sentences of fact, and the after follows at once.
  A fix that looks wrong without its derivation still earns one.
- **No "so", no "now", no semicolon.** The book's own bodies join two claims
  with "so" or a semicolon, and mark the present with "now". terse writes two
  sentences, and states the present plainly.
- **The topic sentence.** The book opens a body with the problem. terse opens
  it with one sentence on what the change does and why that matters.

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

A pool stays usable through any number of idle timeouts, because each
timeout returns its slot.

Before: a connection that idled out closed and kept its slot. Once
`max` connections had idled out, each `get()` waited on a full pool.
After: the count of taken slots equals the count of live connections.

The leak hid in tests: the test pool's timeout outlasted every test.

Fixes: #12
Assisted-By: Example Model 4 <noreply@example.com>
```

The right one trades the afternoon and the file list for the point, the
delta and the trap.

## The test

- `git show --stat` lists only files under the subject's path, or its tests. The diff confirms the subject.
- From the subject and the topic sentence, a reader says what changed and why.
- The message names one motivation, and gives the delta that its rule owes.
- The delta follows the topic sentence. Nothing in the body is in the diff.
- `git interpret-trailers --parse` prints `Fixes:`, if any, and every `Assisted-By:` line.
- A release commit is the bare version, alone.
- Each sentence: one claim, 25 words at most, no semicolon, dash, `should` or contraction.
