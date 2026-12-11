---
name: agents-docs
description: >-
  Docs for an agent: a file it loads at start, a skill, a rule file, a brief.
  The agent acts on every line and cannot ask. Covers the exact command, the
  scope, the reason beside the instruction, the check and the one term.
metadata:
  style: agents
  artifact: docs
  rules: [first-sentence-identity, topic-sentence, paragraph-is-the-unit, five-questions, one-document-one-reader, complete-example, keep-the-bugs-section,
    sign-the-cliffs, one-fact-one-home, no-document-for-what-the-code-records, docs-in-the-same-change,
    one-concept-one-word, no-hedge, one-claim-one-sentence, say-what-it-does, no-notes-for-readers-who-do-not-exist,
    earn-the-aphorism, no-false-inversion, no-foil-first, no-flogged-metaphor, only-public-is-public]
---

# Agents: the docs

## The reader

An agent opens the file cold, at the start of a task or after its context is
cleared, and remembers no earlier session. It reads every word literally, acts
on each instruction, and searches by exact term. It cannot ask, and it pays
for every token it loads, on every load.

## The form

```md
# <subject>: <task>                   title: the words the agent searches for
<Subject> <does what>, for <task>.    identity, with the scope in it
For <near task>, read `<path>`.       routing: the other task, by exact path

## <Verb> <object>                    one section for each task
If <condition>, run:                  the condition first
    <command, with exact paths>       complete, ready to paste
<What it touches.> <The reason.>     scope and reason, beside the instruction
Expect: <exact output or exit>.       the check, and each output that misleads

## Limits                             what fails
There is no <thing>. <Do this.>       what the agent expects and will not find
```

## The rules it applies

| Rule | What it asks of this artifact |
|---|---|
| [first-sentence-identity](../../rules/first-sentence-identity.md), [five-questions](../../rules/five-questions.md) | The first sentence names the subject and its task. A file for a tool then answers how to run it, an example, and what bites |
| [topic-sentence](../../rules/topic-sentence.md), [paragraph-is-the-unit](../../rules/paragraph-is-the-unit.md) | Each section opens with the sentence an agent needs if it reads no further. One instruction and its reason to a paragraph |
| [one-document-one-reader](../../rules/one-document-one-reader.md) | One task to a file. The near task is routed away by exact path |
| [complete-example](../../rules/complete-example.md) | Each command runs as pasted, from a directory the file names |
| [keep-the-bugs-section](../../rules/keep-the-bugs-section.md) | `Limits` holds what fails and what is absent |
| [sign-the-cliffs](../../rules/sign-the-cliffs.md) | The reason sits beside the instruction it governs |
| [one-fact-one-home](../../rules/one-fact-one-home.md), [no-document-for-what-the-code-records](../../rules/no-document-for-what-the-code-records.md) | A fact lives once. Give the path of its home, such as a README, and do not restate it |
| [docs-in-the-same-change](../../rules/docs-in-the-same-change.md) | A change to a command changes the file that teaches it, in the same commit |
| [one-concept-one-word](../../rules/one-concept-one-word.md), [no-hedge](../../rules/no-hedge.md) | One word for each concept: the word the code uses. `must`, `can` and `will`, and no other modal |
| [one-claim-one-sentence](../../rules/one-claim-one-sentence.md) | One instruction to a sentence. A condition opens its sentence. Cut a sentence to save tokens, never its articles |
| [say-what-it-does](../../rules/say-what-it-does.md), [no-notes-for-readers-who-do-not-exist](../../rules/no-notes-for-readers-who-do-not-exist.md) | The file states the system as it is. No history of its own instructions: a retired instruction, quoted, is still an instruction |
| [earn-the-aphorism](../../rules/earn-the-aphorism.md), [no-false-inversion](../../rules/no-false-inversion.md), [no-foil-first](../../rules/no-foil-first.md), [no-flogged-metaphor](../../rules/no-flogged-metaphor.md) | None of these shapes, in any line. See below |
| [only-public-is-public](../../rules/only-public-is-public.md) | A file in a public repository names no private one |

## Where it departs

The evidence is [the confusion log][log], in which six agents learned a tool from its docs alone.

**One word, and the noun again.** Repeat the noun where a human page rests on a pronoun. An agent
often reads one search hit without the sentence before it. This withdraws White's confession in
[one-concept-one-word](../../rules/one-concept-one-word.md). In the log, [an agent found a limit by searching for its exact name][log].

**Three modals.** `must` marks a requirement, `can` a permission or a chance,
and `will` a prediction. No other modal appears: not `should`, `may`, `might`,
`could` or `would`. An agent reads each as optional. A contract says "the hook
can run twice", where [no-hedge](../../rules/no-hedge.md) allows `may`. A
suggestion is a fact, or it is cut.

**The reason beside the instruction.** Each `must` has its reason in the next
sentence. With it, an agent decides a case the file did not foresee. In the
log, [one missing sentence on why a step was safe sent three agents into the source][log].

**The exact command, and its check.** Each command appears whole, with its
paths, and each task ends with `Expect:`. In the log, [every agent used the
exact path the docs gave][log]. [A documented exit on a normal state read as a
failure][log]. An agent copies the first example verbatim. A command that
deletes never leads, as McIlroy's confession in [complete-example](../../rules/complete-example.md) asks.

**The scope, and one task to a file.** Each command says what it touches. In
the log, [a command that acted on a whole directory swept in another writer's
unfinished file][log]. A file loaded at every start holds only what every task
needs. Length is the risk here, the Confident Essay of Sin 15.

**Name what is absent.** If the agent will expect a thing that does not exist,
`Limits` says so. A second line says it where the agent acts on the guess. In
the log, [docs that said twice that a command does not exist stopped four
agents who expected it][log]. This weighs the narrowing of [no-foil-first](../../rules/no-foil-first.md)
more. The negative still follows the identity.

**No persuasion, no rhythm.** The agent needs the fact and its reason, not a
case for them. Words of value and emphasis carry no fact, and cost a token on
every load. No joke appears, not even the one [earn-the-aphorism](../../rules/earn-the-aphorism.md)
allows. A [figure carries an implication](../../rules/no-flogged-metaphor.md), and the agent acts on it.
A [false inversion](../../rules/no-false-inversion.md) denies a claim nobody made, and the agent keeps the denial.

**Quoted text sits in a fence.** In the log, [one line of warning kept every agent from an
install it must not run][log]. An agent obeys an instruction wherever it finds one. A log, a
user's message or a wrong example sits in a fence, under a line that names it.

## Worked example

Wrong:

```md
# Tips for working on flowlite
Flowlite is a fast, friendly pipeline runner, and we want to keep it that way!
You should probably regenerate the snapshots first, since the tests may
compare against the fixtures. The script lives in the usual place.
```

Right:

```md
# flowlite: run the tests

`npm test` checks each flowlite stage against its fixture. For stages, read `docs/stages.md`.

If `git status` lists a change under `src/stages/`, rebuild the fixtures:

    node scripts/fixtures.js --out test/fixtures

Each test compares a stage with its fixture. A stale fixture fails a correct stage.

    npm test

Expect: exit 0, and `# fail 0` on the last line. Exit 1 with `ECONNREFUSED`
means the test database is down. Run `npm run db`, then `npm test` again.

There is no watch mode. Run `npm test` after each change.
```

The second gives each command whole, keeps one word, gives the reason, says
what each exit means, and names what is absent.

## The test

- Every command appears whole, with exact paths, and runs as pasted.
- Each task ends with `Expect:` and the output that means success.
- Each `must` has its reason in the next sentence.
- One word names each concept, and no modal but `must`, `can` or `will` appears.
- The first lines state the scope, and route the near task by path.
- No line persuades, and no joke, aphorism or figure appears.
- Text the agent must not obey sits in a fence under a line that names it.

[log]: ../../skills/elements-of-documentation/AGENT-CONFUSION-LOG.md
