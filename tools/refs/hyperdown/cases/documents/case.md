---
case: "cut-documents"
source_repo: "indexzero/hyperdown"
source_before: "8c6686d"
source_after: "5b4d87c"
paths: ["okf/*.md", "okf/*/README.md"]
artifact: "document"
reader: "maintainer, operator"
verdict: "rejected: the owner deleted three of the documents"
tools: ["doc-inventory", "doc-lint", "doc-extract", "doc-pointers", "fact-ledger", "repeated-facts"]
skills: ["simple-english", "elements-of-structure"]
---

# Case: cut a set of documents that doubled during a refactor

## The input

24 markdown documents of okf at `8c6686d`: 39,363 words, against about
19,400 on `main`. They held 435 line-number citations, 89 review ids and
an 800-word changelog. 173 of 556 normative sentences stood in more than
one document.

## The prompts, in the owner's words

1. "No I think I finally see where the bloat is. Here I'll help you. If the code & comments are not bloated, and the tests are not bloated, then it must be the ..."
2. "well ... what was our process so far? we built tools for code comments, then used those tools to ... and then we built tools for test analysis and then we used those to ... and so now ..."
3. A goal to run unattended: `artifacts/GOAL.md`.

## The verdict

> "I removed SPEC.md, DEVIATIONS.md and DELVERY.md because they were no longer useful. Thoughts?"

The run cut 9.4 percent of the words and kept every fact. The owner then
deleted 13,700 words in one commit.

## What went wrong

The run's rule was "one home per fact, and no fact lost". It never asked
whether a fact had a reader. A ledger of 556 facts guarded the cut, and
383 of them had one home, so the cut could not touch them. The method
made a large cut impossible and then reported the small cut honestly.

Three smaller faults:

- Simple Technical English made four small documents longer. Three short
  sentences use more words than one long one.
- A symbol name is longer than a line number, and there were 435.
- One editor moved facts to their "right" home and added 1,231 words. The
  assistant reverted it. `artifacts/reverted-move.patch` holds it.

## What a good result is

The next case shows it: select by use, not by truth. A rule that nothing
cites does not stay because it is true.

## Checks

```sh
tools/bin/doc-inventory --base 8c6686d okf
tools/bin/doc-lint okf
tools/bin/doc-pointers --under okf --under okf/store/node_modules/autobee okf
tools/bin/fact-ledger check --ledger artifacts/ledger.json --accept artifacts/accept.json okf
```

| Measure | Before | After |
|---|---|---|
| Words | 39,363 | 35,658 |
| Facts with several homes | 173 | 23 |
| Line citations | 435 | 3 |
| Review ids | 89 | 25 |
| Dead pointers | 30 | 8 |
| Facts missing | | 0 of 556 |

## What this case teaches

- "Keep every fact" is the wrong guard for a cut. It measures loss and not
  use.
- A tool can be right and aim at the wrong thing. `fact-ledger` did its job.
- `doc-pointers` found a real class of defect: 41 places that cite a
  document for a rule the document never stated.
- `doc-pointers` treated a missing document as an outside one, and so
  reported 23 dead pointers when the SPEC went, not 300.
