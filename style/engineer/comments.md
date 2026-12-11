---
name: engineer-comments
description: >-
  A code comment in the present tense, on the line it governs, saying only what
  the code cannot. Read by the maintainer who edits that line. Covers the
  contract, the cliff sign, and where history and TODOs go instead.
metadata:
  style: engineer
  artifact: comments
  rules: [comment-what-code-cannot-say, prose-at-the-interface, sign-the-cliffs, say-what-it-does, one-fact-one-home, no-justify-unused, update-stale-code-refs, nothing-the-diff-holds, one-claim-one-sentence, author-in-the-background, one-concept-one-word, only-public-is-public]
---

# Engineer: the comments

## The reader

The maintainer who edits the next line. She has the source, which is always
current, being the thing itself. She reads the comment only for what the source
cannot say.

## The form

The mechanical form first. Two places hold a comment, and no third.

```js
// <What the caller gets.> <What the caller must do.>
function <name> (<args>) {
  <code>  // <the invariant a maintainer would never guess>
}
```

- **On the declaration.** The contract. Preconditions or silence.
- **On the line.** The cliff sign, on the line it governs. Not three lines
  above it.
- **Present tense.** The comment says what is true of this code now.
- **Not here.** History goes to the commit message. Plans go to the tracker.
  Narration goes, because the code says it faster.

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [comment-what-code-cannot-say](../../rules/comment-what-code-cannot-say.md) | Say intent, invariant, or why the simple way fails. Nothing else |
| [prose-at-the-interface](../../rules/prose-at-the-interface.md) | Put the contract on the declaration. Preconditions or silence |
| [sign-the-cliffs](../../rules/sign-the-cliffs.md) | Sign the cliffs. Skip the coastline |
| [say-what-it-does](../../rules/say-what-it-does.md) | Write the present tense. A comment on the past is a tombstone |
| [one-fact-one-home](../../rules/one-fact-one-home.md) | Name the constant. Never copy its value |
| [no-justify-unused](../../rules/no-justify-unused.md) | Delete the code a comment defends, then the comment |
| [update-stale-code-refs](../../rules/update-stale-code-refs.md) | Cite a symbol, never a line number |
| [nothing-the-diff-holds](../../rules/nothing-the-diff-holds.md) | Say nothing about the change that added the comment |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | One claim to a sentence |
| [author-in-the-background](../../rules/author-in-the-background.md) | No apology, no blame |
| [one-concept-one-word](../../rules/one-concept-one-word.md) | Use the code's own name for each thing |
| [only-public-is-public](../../rules/only-public-is-public.md) | Name nothing private |

## Where it departs

Each departure is a command, its reason, then obedience and sin.

**Strike all history, the trap too.** No `previously`, `used to`,
`the old reader`, `before #312`. The Engineer: "the commit message is where
the past lives". And: "the comment is where the present lives". `terse`
strikes the tombstone by `say-what-it-does`. The book keeps a sentence of
history that names the shape of a trap. The Engineer strikes that from the
comment too. It becomes a present invariant, or moves to the commit. Obedience:
`// The first read after resume fails once. Retry it.` Sin:
`// Added this retry after the outage in March.`

**Strike every TODO, linked or not.** `terse` sends a TODO to the tracker,
and the book lists aspirations under `sign-the-cliffs`. The Engineer makes it a
placement law: "a TODO in code is a tracked item that escaped tracking". A
TODO that cites an issue goes too, because the issue is its home. A limit the
code keeps is a present fact. Obedience: `// Ignores clock skew.` Sin:
`// TODO(#90): handle clock skew`.

**Put every comment on its line.** `terse` accepts the line above, and the
book puts locality under `sign-the-cliffs` alone. The Engineer puts it under
every comment: "put the comment on the line it governs". Obedience: the
comment beside the statement it explains. Sin: a block above the function
that describes its third loop.

From the book: Ritchie breaks `comment-what-code-cannot-say` in teaching code.
`terse` lets a test earn that license when a document sends a learner to it.
The Engineer runs the deletion test on tests and source alike.

## Worked example

Wrong:

```js
// Previously this read the whole file, which ran out of memory (#88).
// TODO: support compressed input someday.
// Read the file in 64 KB chunks and count the matching lines.
async function count (file, pattern) {
  let carry = ''
  for await (const chunk of read(file, { size: 65536 })) {
```

Right:

```js
// Returns the number of lines in file that match pattern.
// Memory use does not grow with the size of file.
async function count (file, pattern) {
  let carry = ''
  for await (const chunk of read(file, { size: CHUNK_SIZE })) {
    // A line can span two chunks. carry holds its head until the next one.
    carry = countLines(carry + chunk, pattern)
```

The history went to the commit and the TODO to the tracker, and what stayed is
the contract and the one cliff.

## The test

- Search for `previously`, `used to`, `old`, `was`, `before #`. Each hit moves
  to the commit message, or goes.
- Search for `TODO`, `FIXME`, `later`, `someday`. Each hit moves to the
  tracker, or goes.
- Strike each comment and reread the code. If nothing is missing, it stays
  struck.
- Read the declaration's comment alone. It says what the caller gets and what
  the caller must do.
- Check that each comment sits on the line it governs.
