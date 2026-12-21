---
source_repo: "indexzero/hyperdown"
source_before: "8c6686d"
source_after: "5b4d87c"
report: "The cut of the okf documents"
goal: "GOAL.md in this directory"
target: "feat/okf-autobee-v2, 8c6686d to 5b4d87c, 20 commits, not pushed"
tools: "tools branch of of-structure, cfdbc31 to 9255700, 3 commits, not pushed"
date: "2026-11-10"
result: "All four phases ran. The cut is 9 percent of the words. One gate did not close at zero."
---

# REPORT: the cut of the okf documents

## The result in one table

| Measure | Before | After |
|---|---|---|
| Words in 24 documents | 39,363 | 35,658 |
| Prose lines | 4,007 | 4,071 |
| Facts with more than one home | 173 | 23 |
| Line-number citations | 435 | 3 |
| Review, task and decision ids | 89 | 25 |
| Pointers that land on nothing | 30 | 8 |
| Facts of the ledger that are missing | | 0 of 556 |
| `pnpm test` | 453 pass | 453 pass |

The cut removed 3,705 words, 9.4 percent. The documents still hold 16,286
words more than they do on `main`. The cut did not reach the size that
the word "bloat" suggests, and this report says why.

## What the cut did

- Each fact has one home. 150 of the 173 repeated facts now stand once.
- No document outside the records cites a line number. Each citation is a
  symbol name that an editor read in the installed package or in the okf
  source.
- No document outside the records carries a review id. The residuals of
  SECURITY_MODEL have names.
- The SPEC changelog, about 800 words of history, is gone.
- The glossary links resolve, and the paths into a missing
  `orchestration/` directory are marked as such.
- The CLI README matches `run.js`. Four of its statements were wrong.

## Why the cut is 9 percent and not more

1. **Most of the growth on this branch is new content with one home.** The
   branch added the private swarm, import, the trust model and the autobee
   contract. The ledger shows that 383 of the 556 facts had one home
   before the cut. A cut that keeps every fact cannot remove them.
2. **Simple Technical English costs words.** A sentence with three
   clauses and two semicolons becomes three sentences. A list item per
   rule repeats the subject. Lines rose by 64 while words fell. Four small
   documents grew: `harness/README.md` by 167 words, `core/README.md` by
   65, `README.md` by 52 and `DELIVERY.md` by 14.
3. **A symbol name is longer than a line number.** "`index.js:95`" became
   "`_bumpPendingWriters` in `index.js`". There were 435 of them.
4. **A pointer is not free.** A cut sentence often leaves "See SPEC §8,
   "Revocation"." behind.

## Per document

| Document | Before | After | Change |
|---|---|---|---|
| `SPEC.md` | 9,842 | 9,243 | −599 |
| `SECURITY_MODEL.md` | 6,012 | 5,001 | −1,011 |
| `DEVIATIONS.md` | 4,121 | 3,515 | −606 |
| `cli/README.md` | 3,858 | 3,257 | −601 |
| `store/README.md` | 3,483 | 2,905 | −578 |
| `faces/README.md` | 2,679 | 2,151 | −528 |
| `GLOSSARY.md` | 1,431 | 1,351 | −80 |
| `README.md` | 1,409 | 1,461 | +52 |
| `DELIVERY.md` | 959 | 973 | +14 |
| `harness/README.md` | 672 | 839 | +167 |
| `core/README.md` | 499 | 564 | +65 |

The ADRs and the example READMEs did not change.

## The gates

| Gate | Result |
|---|---|
| No fact of the ledger is missing | Met. 160 facts are settled by hand in `accept.json`: 152 placed, 8 retired. `audit-accept.mjs` checks each place against the text. I read each entry that scored low. |
| No new dead pointer | Met. 8 remain, all in the ADRs and one example, which the plan leaves alone. |
| No line citation and no id in a cut document | Met. The 3 citations and 25 ids that remain are in `DELIVERY.md` and the ADRs. |
| `pnpm test` passes before each commit | Met, run after each batch. |
| No fact with more than one home | **Not met at zero.** 23 remain. |

### The 23 facts that still show several homes

`homes/decisions.json` holds one decision for each of the 46 that the last
pass examined. The 23 that remain, by reason:

- 7 are owner text: four rows of "What will bite you" in `README.md`, and
  the bold revocation sentence, which stands in SPEC §8 and in
  SECURITY_MODEL by the plan.
- 5 are records: `DELIVERY.md` or ADR-001 states the fact too.
- 8 are not the same fact. The paragraphs share words, such as
  "`gov/writer` record", and state different things.
- 2 are a pointer that cannot be shorter.
- 1 is a glossary definition.

The gate as GOAL.md wrote it cannot close at zero without a change to
owner text or to a record. I did not weaken it. I report it as not met.

## The retired facts

Eight facts were dropped on purpose. Each is in `accept.json` with its
reason: five are history (the SPEC changelog, the old compact pipeline,
the u32 and u64 discrepancy), one is a list of decision ids, and two are
lists of what a test suite covers.

## Facts that moved to their home

- The short-key rule of `RemoveWriter` and `SetWriterPolicy`: from
  `store/README.md` to SPEC §8, "Governance ops". SPEC §8 also gained one
  rule that no document stated: apply rejects a `SetWriterPolicy` whose key
  has no `gov/writer` record.
- `index.md` as an exception to byte fidelity: SPEC §14 now names it, and
  the DEVIATIONS entry that recorded the gap is gone.
- The rename-and-edit limit of pending files: `faces/README.md` points at
  DEVIATIONS, "Pending files (SPEC §9)".
- The repeated rules of materialize, ingest and import: the READMEs point
  at SPEC §9 and §10.

## What I chose not to do, and why

- **I reverted one editor's work.** It moved the autobee internals from
  SECURITY_MODEL to DEVIATIONS and added a hyperswarm entry. The result
  was 1,231 words longer, and each of those facts already had one home.
  The versions are in `mechanism/after/`. See QUESTIONS Q3.
- **`DELIVERY.md` and the ADRs keep their text.** They are records. See
  QUESTIONS Q1.
- **The owner text of `README.md` keeps its wording.** Only citations
  changed inside it.
- **"The one-commit-per-document rule" produced 20 commits, not 11.** A
  document that two batches touched has two or three commits.
- **The gate on several homes ran at the end, not per commit.** A fact with
  two homes spans two documents and cannot close until both are cut.

## Errors of mine in this run

- The nine commits of the test restructure, `2efa2d6` to `8c6686d`, carry
  `claude-code@2.1.292` in the trailer. `claude --version` printed
  2.1.322 when I checked at the start of this goal. I had copied the old
  value. The 20 commits of this goal and the tool commits carry the
  checked value.
- The first plan assumed that the READMEs would shrink by more than half,
  because they are five times their size on `main`. They shrank by 15
  percent. I did not test that assumption against the ledger before I
  wrote the plan.

## The tools, on the `tools` branch

| Commit | What |
|---|---|
| `cfdbc31` | `doc-inventory`, `doc-lint`, `doc-extract`, `doc-pointers`, `fact-ledger`. `--untracked` for six scripts. `comment-count` prints `n/a` for a file with no code lines. |
| `74c5bdf` | `fact-ledger check --accept`: a fact placed or retired by hand, printed for review. |
| `9255700` | `doc-pointers` resolves a pointer with a directory by its path. |

20 of 20 tool tests pass.

## If the goal is a smaller set of documents

The ledger says what a further cut would cost, because every remaining
fact has one home. The candidates, with their size:

| Candidate | Words | What goes |
|---|---|---|
| SECURITY_MODEL, "What the substrate decides, and what okf decides" | 2,920 | the detail of each residual: the mechanism, the measured cost, the test |
| SPEC §10, "Rules of import" | 768 | nothing without a rule change; it could be a table |
| DEVIATIONS, "Substrate behaviour that okf relies on" | about 2,500 | the per-entry test lists, about 95 words of quoted names, and the symbol table |
| `cli/README.md`, the per-command subsections | about 1,800 | the printed lines, which `auto-okf help` could own |
| `DELIVERY.md` | 973 | the whole record, if it moves out of `okf/` |

Each of these removes facts, not repeats. That is the owner's decision,
and it is Q4 in QUESTIONS.md.
