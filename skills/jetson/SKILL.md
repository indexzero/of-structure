---
name: jetson
description: >-
  Refine existing generated content, and settle each decision with the right
  witness before the work starts. Use this whenever someone wants existing
  code, comments, tests, documents, commit messages or ADRs cut down, cleaned
  up, restructured or made readable: "this PR is huge", "too many comments",
  "the docs are bloated", "what would we cut", "the tests have no narrative",
  "clean up after the agent", "why did this grow". Also use it before any
  pass that deletes, merges or rewrites content you did not write, and any
  time you notice that you are about to decide something on the operator's
  behalf, such as what to keep, who the reader is, or which metric must hold.
  It finds the decisions that only the operator can make, and puts each one
  to the operator in the form the operator answers best.
compatibility: >-
  git. The measuring scripts are in tools/bin of this repository and need
  node 22 or later, cloc, vale 3.25.1 or later, ast-grep and reviewdog. The
  method works without them, with grep and a count.
metadata:
  tags: refinement, cleanup, generated-content, operator-decisions, witnesses
  source: tools/refs/hyperdown, four passes over one branch, two of them rejected
---

# Jetson

George Jetson pushes one button. That is the future this skill prepares
for: the agent does the work, and the operator gives a few precise
statements a day. The operator's attention is the scarce thing. So your
job in a refinement pass is to find the few decisions that need the
operator, ask each one well, and settle every other decision yourself
with evidence.

## Why this exists

A model that refines content has a strong default: lose nothing. It keeps
every fact, adds a pointer where it cut, and holds every metric steady.
That default is safe and it is often the wrong work.

`tools/refs/hyperdown` records four refinement passes over one branch. In
each pass the agent had the tools and the writing standard, and still did
the wrong work until the operator said one sentence:

- It cut comments toward a ratio. The operator asked what a comment is
  for.
- It restructured tests and held coverage steady, so the suite grew. The
  operator had asked for a cut.
- It cut documents and kept every fact. The operator deleted three of
  them, because nobody read them.

None of those sentences taught a technique. Each one replaced the
question the agent was optimizing. The agent had never asked it, and held
its own answer as a silent assumption for hours. This skill exists so
that you surface that assumption in the first minutes.

## The method

### 1. Name the domain, the reader and the request

Say which domain the content is in: logic, tests, comments, documents,
commit messages, ADRs. Say who reads it, and when. A comment has a
maintainer at that line. A README has a person who wants to run
something. Ask yourself whether the content has a reader at all. Content
that nobody reads is not improved by better prose.

Then say what the request is in one word: cut, restructure, rewrite,
correct. A cut is judged first by size. If you are asked to cut and your
plan adds anything, that is a decision for the operator, not for you.

### 2. List the decisions the pass rests on

Before you change anything, write the decisions down. Typical ones:

- Is this content needed at all? Ask this of each block before you ask
  how to shorten it. A comment block, a test or a document section can be
  whole surplus, and a pass that only trims never finds that out.
- What makes a piece of this content worth keeping?
- Must any measure hold: coverage, every fact, every test, a size?
- Who is the reader, and is there one?
- Which prose style fits this domain: succinct, precise, or something
  else the operator named?
- What did the operator point at as a model, such as an author or a
  house style?

Include the ones you think are obvious. The assumption that sinks a pass
is the one that felt too obvious to state.

### 3. Give each decision to a witness

A witness is whatever can settle a decision because it holds the
evidence. Most decisions have a machine witness, and you question it with
a count:

| Decision | Witness | How to ask it |
|---|---|---|
| Is this rule, section or fact used? | the code and tests that cite it | count the citations |
| Is this test's claim proved elsewhere? | coverage, per layer | lines that only this test covers |
| Did a comment edit change behavior? | the code with comments stripped | compare before and after |
| Is this fact stated twice? | the other documents and comments | shared rare terms |
| Does this pointer land? | the target document | resolve it |

`references/witnesses.md` gives the command for each one. Run the count
before the work, and say the number. A count often settles a decision
that looked like taste. "A rule that nothing cites" is a list, not an
opinion.

A decision is the operator's only when no machine witness can settle it.
Four things usually make it so: the domain's purpose (what is this
content for, here), the prose style, an inspiration the operator stated,
and a preference only the operator holds, such as how much loss is
acceptable. Do not ask the operator what a count can tell you, and do not
decide for the operator what a count cannot.

### 4. Give the operator a packet to decide from

The operator decides from what you show, so what you show is half the
work. An operator who cannot judge the quality of your cuts from your
message has to either trust you or redo your reading. Both waste the one
thing this skill exists to save.

Build the packet in this order. `references/packet.md` has a worked
example.

1. **The state, in one line.** What you have changed so far, which is
   usually nothing.
2. **Where the size is.** A small table of real counts. Say it plainly if
   the thing the operator pointed at is not where the size is.
3. **What it is made of.** The kinds of content that make up the size,
   each with a count: line citations, quoted test names, repeated
   explanations.
4. **A sample, as content.** Do the pass on one file or one section, in
   minutes. Show the text itself before and after: the comment block, the
   body of the test, the paragraphs of the section. Put a short one in
   the message and name the files for a long one. A search command, a
   file list or a count is not a sample. The operator has to see what a
   cut piece of content looks like to judge whether the cut is good.
5. **Each decision, with your default and what it costs.** Usually one to
   three. Include what the default destroys or reverses, such as work
   that the branch did on purpose.
6. **The expected result** under your defaults, and how you got the
   number.

People often know what they reject only when they see it, which is why
the sample comes before the questions. "Here is this section at 2,053
words and here it is at 817. It keeps every rule and drops the proofs. Is
that what this document is for?" draws a better answer than "how far
should I go?"

For each decision:

- **State your default and its cost.** "I will hold coverage steady,
  which means adding about 50 tests to replace what the cut removes. Say
  so if the cut matters more than coverage."
- **Make it hard to approve by reflex.** A question whose answer is
  always "yes, go ahead" spends the operator's attention and tells you
  nothing. Put the real fork in it.
- **Ask early, and ask once.** A question after three hours of work is a
  correction that the operator had to make for you.

If the operator is not there, do the smallest reversible version, record
each open decision with the default you took, and stop before anything
that destroys content on an unsettled decision.

### 5. Do the work, and let deletion be an outcome

When the witnesses agree that something is unused, unread or repeated,
remove it. Do not leave a pointer where a deleted thing was unless a
reader needs the pointer. Do not move a fact to a "better home" if the
move makes the whole longer. Deleting something true is correct when
nothing uses it and the witness is named.

Remove citations of a specification from code and comments, such as
`(SPEC §8)` beside a rule. The names should do that work: a reader who
wants the rule for `opRemoveWriter` searches the specification for
`RemoveWriter`. If a name is so unclear that only a section number
connects the code to its rule, the name is the defect. Report it as one,
and do not paper over it with a citation.

### 6. Measure again, and report what grew

Run the same counts after. Report size first for a cut, then the measures
that had to hold. Say plainly what got larger and why. If a rule you
followed made something worse, such as a writing standard that turned one
sentence into three, say that too. The operator decides whether the trade
was right.

## The reframings

`references/reframings.md` holds the sentences that changed the outcome
of each recorded pass, with the question each one replaced. Read it when
a pass feels stuck or when the result is correct and unwanted. A stuck
pass usually means you are answering a question nobody asked.

## What this skill is not

It does not set the prose style. For Simple Technical English use
`simple-english`. For the standard that comments and commit messages are
held to, use `elements-of-structure`. This skill decides what to work on,
what must hold, and who settles each open question. The style skills
decide how the surviving text reads.
