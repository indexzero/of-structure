---
name: address-posterity
description: >-
  A commit message is read for years after its review ends. Write nothing to
  the reviewer, and let no link carry the why. Covers the request to the
  approver, the load-bearing link, and what a link may carry.
metadata:
  type: content
  targets: [commit.body, pr.body, docs, comment]
  tags: commits, bodies, links, review
  book: Rule 8, Sin 10
---

# Address posterity

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | The home of this rule |
| pr.body | yes | A request to the reviewer goes in a review comment, which ends with the review |
| pr.comment | no | The review is the place for a request to the reviewer |
| changelog.entry | no | |
| docs | in part | Where a document, such as a design, gives a why. It states its own why, and a link carries the evidence |
| comment | yes | No note to the reviewer in the code, and no why behind a link |

## High-signal triggers

- "Please review", "look carefully", "this touches critical code".
- "see #N for why", "as discussed in #N", "see the thread".
- A question to the reviewer: "Is this the right approach?"
- A why that a reader loses when every link is deleted.

## The rule

**Write for the reader after the review: the message states the why, and a link
carries only the evidence.**

Wrong:

```md
Please check the locking carefully, this is critical code!
See the discussion in #212 for why we went this way.
```

Right:

```md
Release a worker's leases outside the queue lock, in its exit handler.

The handler deadlocked against drain(). It took the queue lock, which
drain() holds while it waits for workers to exit. Reproduction and
timings are in #212.
```

The review ends within the week. The log lasts as long as the repository. A
request to the approver is read once, by a person who has already finished
reading, and it stays in the record for a decade. A link that carries the why
hands it to a system with another lifetime. The day the tracker moves, the
commit becomes a locked box labelled "key elsewhere". Summarize the verdict, and
cite the trial.

## The test

Delete every link in the message, and read it as a stranger who joined today. If
the why survives, the links carry only evidence. Then strike each sentence that
speaks to the person who approves the change.

## What it does not forbid

- A link to the trial: a reproduction, a benchmark, the dead ends. The message
  states the verdict, and the link holds the rest. A public message links only
  what its reader can open, by [only-public-is-public](only-public-is-public.md).
- A request to the reviewer in the review itself. A review comment ends when the
  review ends, and that is its place.
- A mark that links a change upstream. That change is the home of its own
  before and after, by [follow-upstream](follow-upstream.md).
