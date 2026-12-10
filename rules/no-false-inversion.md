---
name: no-false-inversion
description: >-
  State the claim, and do not stage it behind the denial of a claim nobody made.
  Covers the false inversion, its hyperbolic cut and the chiastic koan, and
  the reader's test that catches all three.
metadata:
  type: prose
  targets: [commit.body, pr.body, pr.comment, changelog.entry, docs, comment]
  tags: prose, smells, rhetoric, review
  book: smells
---

# No false inversion

## Applies to

| Target | Applies | Note |
|---|---|---|
| commit.body | yes | |
| pr.body | yes | |
| pr.comment | yes | |
| changelog.entry | yes | |
| docs | yes | The home of this rule: introductions, guides and essays |
| comment | yes | |

## High-signal triggers

- `You do not X. You Y.`
- `The X is not A. It is B.` This is the chiastic koan.
- `You never X in your life. You Y.` The lifetime is the hyperbolic cut: "never",
  "not once", "in your life".
- `It is not about X. It is about Y.`
- A denial of a belief that nobody in the text holds.

## The rule

**State the claim. Do not stage it behind the denial of a claim nobody made.**

Wrong:

```md
You do not configure the parser. You describe a grammar.
The cache is not filled. It is earned.
You never wrote a migration in your life. You wrote a diff and let it run.
```

Right:

```md
The parser builds itself from the grammar you describe.
The cache stores a result after its second request.
A migration is a diff that the tool applies in order.
```

The shape promises a reversal and often delivers a plain definition. It makes a
turn by denying what nobody claimed, and the claim after it feels earned. The
koan reads as depth because of its rhythm, and the music does the work of the
argument. The hyperbolic cut adds a lifetime to inflate the reveal. It claims to
know a stranger's whole career, and the claim cannot back that.

No linter reaches this smell. A pattern can find the shape, but only a reader who
understands the claim can tell a staged denial from a real one. A reviewer, human
or a model as judge, runs the test.

## The test

Strike the "not" clause. If the sentence after it still lands on its own, the
first was staging, and it goes. For the hyperbolic cut, strike the timeframe as
well. The claim survives, smaller and true.

## What it does not forbid

- A real inversion. When a reader holds the denied belief, the denial is
  load-bearing. The smell is the reflex, the template that fires whether or not
  the content is there.
- A limit. "It does not retry" states what the thing does not do today, as
  [say-what-it-does](say-what-it-does.md) allows.

[no-foil-first](no-foil-first.md) is the same reflex at the size of a paragraph.
[earn-the-aphorism](earn-the-aphorism.md) governs the koan that follows its
explanation.
