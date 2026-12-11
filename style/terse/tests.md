---
name: terse-tests
description: >-
  A test in the house style: in the file of its subject, named for what the
  subject does. Its reader is the maintainer whose change broke it.
  Covers where a test lives, its name, and the comments it can earn.
metadata:
  style: terse
  artifact: tests
  rules: [tests-by-subject, one-fact-one-home, say-what-it-does,
    comment-what-code-cannot-say, sign-the-cliffs, complete-example,
    no-justify-unused, one-concept-one-word, no-hedge, only-public-is-public]
---

# Terse: the test

## The reader

A maintainer reads a test when her change has failed it. She holds its name
from the runner's output, and the diff she wrote. She must learn what broke,
and whether the test or the code is wrong.

## The form

```js
// test/<subject>.js: the file of the module, struct or command it tests

test('<subject> <does what>, <under what condition>', async (t) => {
  // <The non-vacuity note, only where the test can pass for the wrong
  // reason: what makes it fail on the fault it guards.>
  <the setup, the call, the assertion>
})
```

- **The file.** The file of the subject. A change adds its tests there, beside
  the tests of the same subject. A new file is for a new subject.
- **One test for each fact.** When a change alters a fact, it rewrites the test
  that pins it. It adds no second test beside the first.
- **The name.** What the subject does, in the present tense:
  `get() waits while the pool is full`. No `should`, "works", "correctly", or
  issue number.
- **The non-vacuity note.** What the test guarantees about itself, which no
  reading of its assertions yields. It belongs where a timeout, a fixture or an
  order can let the test pass on broken code.
- **Narration.** A comment on each obvious step belongs only in a test that a
  document links to as its example. There a learner reads it, and narration
  teaches.
- **Fixtures.** Invented data, never the output of a tool run on a private
  repository.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [tests-by-subject](../../rules/tests-by-subject.md) | The test goes in the file of its subject. No file named for a change, a ticket or a PR |
| [one-fact-one-home](../../rules/one-fact-one-home.md) | One test pins each fact. A doc table pinned row by row gets each new row in its test |
| [say-what-it-does](../../rules/say-what-it-does.md) | The name states what the subject does, in positive form |
| [comment-what-code-cannot-say](../../rules/comment-what-code-cannot-say.md) | No comment restates an assertion, or the contract of the code under test |
| [sign-the-cliffs](../../rules/sign-the-cliffs.md) | The non-vacuity note sits on the setup that lets the test fail |
| [complete-example](../../rules/complete-example.md) | A test that a document links to runs as pasted |
| [no-justify-unused](../../rules/no-justify-unused.md) | A helper or fixture that no test uses goes, with any comment defending it |
| [one-concept-one-word](../../rules/one-concept-one-word.md) | The test uses the code's own word for each thing |
| [no-hedge](../../rules/no-hedge.md) | No `should` in a name. A test asserts |
| [only-public-is-public](../../rules/only-public-is-public.md) | Fixtures are invented, never copied from a private repository |

## Where it departs from the book

- **Ritchie's license, scoped.** The book lets teaching code narrate the
  obvious. Its drafts split on whether a test is teaching code. terse says a
  test teaches only when a document links to it as its example. A regression
  test gets a non-vacuity note instead.
- **Proof that it can fail.** The book asks that an example run. terse also
  asks that a regression test fail on the commit before its fix.

## Worked example

Wrong, in `test/fix-idle-leak.js`:

```js
// Regression test for #12
test('should work correctly', async (t) => {
  // create a pool with one slot
  const pool = createPool({ max: 1, idleTimeout: 1000 })
  // get a connection and put it back
  await pool.put(await pool.get())
  await sleep(50)
  t.ok(await pool.get()) // check that we got a connection
})
```

Right, in `test/pool.js`:

```js
test('get() reuses a slot that the idle timeout freed', async (t) => {
  // The idle timeout must fire before the second get(). If it fires later,
  // the slot is still idle, and this passes on a pool that leaks.
  const pool = createPool({ max: 1, idleTimeout: 10 })
  await pool.put(await pool.get())
  await sleep(50)
  t.ok(await pool.get())
})
```

The right one lives with its subject, names what the subject does, and says
what lets it fail.

## The test

- Rename the file after its subject. Every test in it still fits the name.
- No other file holds a test of the same fact.
- Each name states what the subject does, in the present tense, with no `should`.
- A regression test fails on the commit before its fix.
- Each test that can pass for the wrong reason carries a non-vacuity note.
- Comments narrate only in a test that a document links to as its example.
