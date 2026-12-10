---
name: five-questions
description: >-
  A reference answers the five questions a reader arrives with, in the order she
  asks them. A README answers them on its first screen. Covers the Badge Wall,
  the map from question to section, and where the example goes.
metadata:
  type: structure
  targets: [docs]
  tags: documentation, reference, readme, structure
  book: Rule 13, Sin 13
---

# The five questions

## Applies to

| Target | Applies | Note |
|---|---|---|
| pr.body | no | [lede-first](lede-first.md) orders a description |
| docs | yes | The home of this rule: a reference page, a manual page, a README's first screen |

## High-signal triggers

- A logo, a row of badges or a slogan above the first sentence: the Badge Wall, Sin 13.
- "Why widget?" or a manifesto as the first heading.
- The call first appears below the first screen, or in paragraph four.
- No example. No section on what goes wrong.

## The rule

**Answer the five questions in the order the reader asks them.**

| Question | Section | Rule |
|---|---|---|
| What is this | NAME, the first sentence | [first-sentence-identity](first-sentence-identity.md) |
| How do I invoke it | SYNOPSIS | |
| What does it do | DESCRIPTION | |
| Show me | EXAMPLES | [complete-example](complete-example.md) |
| What will bite me | BUGS | [keep-the-bugs-section](keep-the-bugs-section.md) |

Wrong:

```md
# widget
[build] [coverage] [downloads] [chat] [license] [size]
## Why widget?
We believe that parsing dates ought to feel effortless...
```

Right:

```md
# widget

widget parses dates written as `2024-01-31` into `{ year, month, day }`.

`parse(text, { strict = true })` returns the object, or throws `RangeError`.

    $ npm install widget
    $ node -e "console.log(require('widget').parse('2024-01-31'))"
    { year: 2024, month: 1, day: 31 }

Bugs: week dates, such as `2024-W05`, throw. Known since 1.0.
```

Each section answers one question, and sections are routing. A README that
answers the five on its first screen is complete. A first screen spent on badges
proves the project is alive, and says nothing of what it is: the Badge Wall.

## The test

On the first screen alone, point to the line that answers each question, each
after the one before. Ask of every other line above the fold whether it is an
answer. Move each one that is not below the fifth.

## What it does not forbid

- A tutorial that leads with its example. The five questions are the reference
  reader's. [one-document-one-reader](one-document-one-reader.md) keeps the two apart.
- Badges, a logo or a history below the five answers. That is appendix.
