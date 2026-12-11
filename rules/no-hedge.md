---
name: no-hedge
description: >-
  State what you checked as a fact, and what you did not check as a plain
  limit. Never blur the two with "probably" or "seems to". Covers the hedge
  words, the plain form of doubt, and the "may" that states a contract.
metadata:
  type: prose
  targets: [commit.body, pr.body, pr.comment, changelog.entry, docs, comment]
  tags: prose, certainty, verification, review
  book: Sin 12
---

# No hedge

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | |
| pr.body | yes | The home of this rule: what the change was checked against |
| pr.comment | yes | |
| changelog.entry | yes | An entry the user cannot trust is an entry the user tests |
| docs | yes | |
| comment | yes | A guess in a comment reads as a fact to the next reader |

## High-signal triggers

- `should probably`, `should fix`, `should work`.
- "seems to", "appears to", "might", "hopefully", "likely".
- "I think", "I believe", "as far as I can tell".
- A claim about a platform, a load or a case that nobody ran.

## The rule

**If you checked it, say so plainly. If you did not, say that plainly.**

Wrong:

```md
This should probably fix the stall on large files, and it seems to
be faster too.
```

Right:

```md
Fix the stall on files over 2 GB. A new test reads a 3 GB file.
Speed was not measured.
```

Doubt is honest. Vagueness about doubt is not. A hedge lets the writer skip the
check and still claim the result. The reader cannot tell which half was
checked, and must check both. A plain limit shows her where to look. This is
[falsifiable-subject](falsifiable-subject.md), carried from the subject into
the prose.

## The test

For each hedge, ask whether you checked the claim. If you did, delete the
hedge. If you did not, check it now, or replace the sentence with a plain
statement of what is unchecked.

## What it does not forbid

- A plain limit: "Not run on a big-endian machine." It states the doubt
  exactly.
- "may" in a contract. "The callback may run twice" states what a caller must
  handle. It is a fact about the interface.
- Silence. In security-sensitive documentation, an unchecked suspicion is a
  treasure map. State the weakness you would bet on, or say nothing, by
  [keep-the-bugs-section](keep-the-bugs-section.md).
