---
name: author-in-the-background
description: >-
  The record shows the change, not the temper of the people who made it. Be
  blunt about code, and silent about character. Covers blame, the writer's own
  moods, and when the fault of a vendor is named.
metadata:
  type: prose
  targets: [commit.subject, commit.body, pr.title, pr.body, pr.comment, changelog.entry, docs, comment]
  tags: tone, blame, commits, review
  book: Rule 20, de Raadt's confession
---

# The author in the background

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.subject | yes | |
| commit.body | yes | The home of this rule. The log is permanent |
| pr.title | yes | |
| pr.body | yes | The description |
| pr.comment | yes | Each review comment |
| changelog.entry | yes | |
| docs | yes | |
| comment | yes | An apology in a comment is the Apology Tour: [comment-what-code-cannot-say](comment-what-code-cannot-say.md) |

## High-signal triggers

- A person as the cause: "whoever wrote this", "someone forgot", "careless".
- The writer's mood: "finally", "ugh", "sadly", an exclamation mark.
- A soft word for code that was wrong: "suboptimal", "an opportunity to improve".
- "I" or "my" as the subject of a sentence about the code.

## The rule

**Be blunt about the code, and silent about the people who wrote it.**

Wrong:

```md
Whoever wrote this parser was careless. Typical of the old import code.
```

Right:

```md
The parser has dropped the last field of every quoted row since its
first release. Its test had no quoted row.
```

The second is harsh, and it is correct. Softened into "an opportunity to
improve", it would spare nobody, and it would delete the lesson. The first is a
guess about a person, in the permanent record. That person may have worked
under limits that nobody can see from here. The log is not the place to win an
argument with a ghost. `git blame` names lines, not character.

## The test

Strike every word about a person: the writer, the old author, the reviewer. If a
fact about the code is lost, state it again with the code as the subject. If
only a feeling is lost, the record is better without it.

## What it does not forbid

- The fault that lies in the background. de Raadt's confession: when code is
  wrong because a vendor lied, or a standard is broken, say so in the commit,
  and name the vendor. Posterity deserves the indictment. Softening it deletes
  the lesson.
- A blunt verdict on code: "This check was wrong for nine years."
