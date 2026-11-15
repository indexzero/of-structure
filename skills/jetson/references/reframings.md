# Reframings: the sentence that replaced the question

Each entry is from a recorded pass in `tools/refs/hyperdown`. The quoted
sentence is the operator's. Read these as examples of a kind, not as
rules: the next pass will need a sentence that is not here, and your job
is to find it before the operator has to say it.

## A measure is a symptom. Ask for the purpose.

- The agent was optimizing: the ratio of comment lines to code lines.
- The operator: "why do we need this comment? what purpose does it serve? And then have a ranked allow list of reasons so that when we need to cut a comment we know which one adds the least value"
- What changed: a target number became a ranked list of purposes. When a
  cut was needed, the lowest purpose went first.
- Ask early: "What is this kind of content for? If two pieces compete,
  which purpose wins?"

## Content needs a narrative that its names carry.

- The agent was optimizing: which tests repeat each other.
- The operator: "I don't want to be maintaining a bunch of weird fucking tests that don't have a clear over arching narrative"
- What changed: files took the name of the behavior they test, in the
  package they test.
- Ask early: "If someone reads only the file names, what should they
  learn?"

## In a cut, size is the first check.

- The agent was optimizing: coverage, held steady through a restructure.
- The operator: "So you're telling me that in a task that was designed to cut lines of code you somehow ADDED LINES OF CODE"
- What changed: nothing, which is the lesson. The constraint was the
  agent's own, and it never asked.
- Ask early: "This cut removes the only cover for 74 lines. Do I add
  tests to keep it, or is the cut worth the loss?"

## Look where the size is.

- The agent was optimizing: the domain it had been asked about last.
- The operator: "If the code & comments are not bloated, and the tests are not bloated, then it must be the ..."
- What changed: the next pass went to the documents, which had doubled.
- Do first: measure every domain before choosing one.

## Build the measure, then cut against it.

- The operator: "we built tools for code comments, then used those tools to ... and then we built tools for test analysis and then we used those to ... and so now ..."
- What it names: a method. A pass without a measure before and after is
  an opinion.

## Select by use, not by truth.

- The agent was optimizing: lose no fact. It cut 9 percent.
- The operator: "whatever we never referenced in the code we know was 100% useless"
- What changed: 9,243 words became 3,363, by keeping only the rules that
  something cites.
- Ask early: "Is everything true here worth keeping, or only what
  something uses?" Then count the uses.


## Existence comes before depth.

- The agent was optimizing: how far to shorten each comment block.
- The operator: "the question it doesn't ask often enough about comments is this: \"do we need some of these comment blocks at all?\""
- What changed: the first decision for any block is whether it stays.
- Ask early: show two or three blocks you would delete whole.

## A citation is a sign of a weak name.

- The agent was optimizing: which document the `SPEC §8` citations in the
  code point at, after the document changed.
- The operator: "if our names for things are so complicated that we need citations like this `SPEC §n` then we have another problem all togeterh"
- What changed: the citations go. A reader finds the rule by the name.
- Do: where only a section number connects code to its rule, report the
  name as the defect.

## The operator decides from what is shown.

- The agent was optimizing: the question it asked.
- The operator: "the internals of what the agent generates for operator review are almost equally as important as the final cuts so that the individual edits or cuts can be reviewed for quality"
- What changed: the message became a packet with a fixed shape, and its
  sample is content, never a search command.
