---
source_repo: "indexzero/hyperdown"
source_before: "8c6686d"
source_after: "5b4d87c"
goal: "Cut the okf documents in hyperdown: build the tools, measure, then cut against the measurement"
tools_repo: "~/Git/indexzero/of-structure-worktrees/tools (branch tools)"
target_repo: "~/Git/indexzero/hyperdown-worktrees/feat-okf-autobee-v2 (branch feat/okf-autobee-v2, head 8c6686d)"
scratch: "~/Git/indexzero/orckits/indexzero/hyperdown/2026-10-autobee2/sslop/S-000/docs/"
never:
  - push or open a PR
  - touch vault-ld/, PR.md or TRAITS.md
  - write scratch under /tmp
---

# Goal: cut the okf documents

Work unattended. Do the phases in order.

## Phase 1: tools

Commit on the tools branch, each tool with tests. Prefer a configured
off-the-shelf tool to bespoke code.

1. `doc-inventory`: lines and words per document and per heading section,
   with `--base`.
2. Vale rules for prose: the Comments rules (LineNumber, LoadBearingLink,
   Tombstone, and Essay as a long paragraph) scoped to markdown text, not
   to code blocks.
3. A markdown paragraph extractor, so that `repeated-facts` runs over
   documents, and over documents and code comments together.
4. Promote `restructure/docs/check-citations.mjs` into the tools. Add a
   check that every `SPEC §n` pointer and every pointer to a named heading,
   in code and in documents, lands on a heading that exists.
5. `fact-ledger`: extract every normative statement from `okf/SPEC.md`,
   `SECURITY_MODEL.md`, `DEVIATIONS.md` and the READMEs, with file and
   line: each MUST and MUST NOT, each named rule and rejection reason,
   each residual and known issue. A second mode checks a later tree
   against the ledger and reports each fact that is missing or has more
   than one home.
6. Fix two open defects. Add a flag that includes untracked files to
   `comment-lint`, `comment-extract` and `test-inventory`. Make
   `comment-count --base` print `n/a`, not `inf`, for a file with no code
   lines written, and do not flag that file under `--check`.

## Phase 2: measure and plan

No document edits in this phase.

Run every tool over `okf/`. Save the outputs under `scratch/before/`.
Write the ledger to `scratch/ledger.json`. That is the baseline.

Write `scratch/PLAN.md`: for each document, its current lines, its role,
each section to keep, cut, or turn into a pointer, and the home of each
fact that has several.

Roles:

- `SPEC.md` holds the rules.
- `SECURITY_MODEL.md` holds the trust model and the residuals.
- `DEVIATIONS.md` holds only what okf relies on in autobee.
- `GLOSSARY.md` holds the terms.
- Each README holds the usage of its package, and points at the SPEC for
  design.

## Phase 3: cut

One commit per document on `feat/okf-autobee-v2`. Apply `PLAN.md` with at
most 3 subagents at a time and one brief for all. Use the `simple-english`
and `elements-of-structure` skills in `.claude/skills`.

Rules for the text:

- One home per fact, and a pointer elsewhere.
- A symbol name, never a line number.
- No review, task or decision id.
- No history. The SPEC changelog goes. Git holds it.
- Simple Technical English, and the glossary terms, one meaning each.

A commit is allowed only when all of these hold for that document:

- `fact-ledger` reports no missing fact and no fact with two homes.
- The citation check and the pointer check report nothing.
- `pnpm test` passes. Some tests read the documents.

Verify each subagent's work yourself before you commit. Do not change
product code or tests, except a comment or a test string that cites a
heading you renamed.

Each commit message ends with the `metadata.txt` Assisted-by block. Read
the model from the session and the version from `claude --version`. No
`Co-Authored-By`.

## Phase 4: report

Write `scratch/REPORT.md`: before and after per document (lines, words,
findings per rule, repeated-fact clusters), the ledger result, each fact
you moved and its new home, and what you chose not to cut and why.

## When unsure

Do not stop and wait. If a cut would drop or change a normative
statement, or two documents disagree on a fact, do not cut it. Keep the
text, record the question in `scratch/QUESTIONS.md` with file and line,
and go on. Prefer keeping a fact to losing one.

## Done when

- Phases 1 to 4 are complete, and every commit passed its gates.
- `REPORT.md` and `QUESTIONS.md` exist.
- Both working trees are clean apart from `PR.md` and `TRAITS.md`.

If a phase cannot pass its gate after two honest attempts, stop that
phase, write why in `REPORT.md`, and finish the phases that do not depend
on it.
