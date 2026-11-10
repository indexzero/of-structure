---
source_repo: "indexzero/hyperdown"
source_before: "8c6686d"
source_after: "5b4d87c"
task: "Cut one okf document to its role, and keep every fact"
repo: "/Users/cjr/Git/indexzero/hyperdown-worktrees/feat-okf-autobee-v2"
plan: "/Users/cjr/Git/indexzero/orckits/indexzero/hyperdown/2026-10-autobee2/sslop/S-000/docs/PLAN.md"
ledger: "/Users/cjr/Git/indexzero/orckits/indexzero/hyperdown/2026-10-autobee2/sslop/S-000/docs/ledger.json"
scratch: "/Users/cjr/Git/indexzero/orckits/indexzero/hyperdown/2026-10-autobee2/sslop/S-000/docs/<your-label>/"
tools: "/Users/cjr/Git/indexzero/of-structure-worktrees/tools/tools/bin"
skills:
  - "/Users/cjr/Git/indexzero/hyperdown-worktrees/feat-okf-autobee-v2/.claude/skills/simple-english/SKILL.md"
  - "/Users/cjr/Git/indexzero/hyperdown-worktrees/feat-okf-autobee-v2/.claude/skills/elements-of-structure/SKILL.md"
terms: "/Users/cjr/Git/indexzero/orckits/indexzero/hyperdown/2026-10-autobee2/sslop/S-000/comments/BRIEF.md, section 3"
---

# Brief: cut one okf document

Your prompt names one document, or a few small ones. Read PLAN.md whole,
then your document whole, then the two SKILL.md files, and section 3 of
the terms file. PLAN.md says what your document is the home of, what it
is not the home of, and what to do with each section.

## What to cut

1. A fact whose home is another document. Replace it with a pointer:
   `See SPEC §8.` or `See SECURITY_MODEL.md, "The trust model".` Read the
   home first. If the home does not state the fact, do not cut it: the
   fact stays where it is, and you say so in your report.
2. A line-number citation, `file.js:95` or `:134`. Name the symbol: the
   function, the method, the field, the option, the constant. Find it in
   the cited file, for example under `okf/store/node_modules/autobee/`.
   Never invent a name. If you cannot find the symbol, name the file only.
3. A review, task or decision id: `D-060`, `T24`, `G34`, `G3-P8 F02`, `N1`,
   `M5`, `decision 8`, an issue number. Delete it. If it stood for a
   reason, write the reason. An `ADR-00n` pointer stays, and so does an
   invariant `I1` to `I11`.
4. History: what a rule was before, which review found a fault, which
   version changed what. Git holds it.
5. A sentence that states nothing a reader can use or break.

## What to keep

Every rule, requirement, rejection, refusal, limit and residual that your
document is the home of. A cut that drops one of these is a defect.

## How to write what stays

Simple Technical English, as the simple-english skill states it:

- Sentences of 25 words or fewer in a description, 20 in a procedure. One
  claim per sentence. A paragraph has six sentences at most and one topic.
- Simple tenses and active voice. Name the actor.
- Modals: can, will, must. In the SPEC, keep MUST, MUST NOT, SHOULD and
  MAY exactly where they stand: they are RFC 2119 keywords.
- No semicolons and no em dashes. No contractions.
- One word, one meaning: the glossary terms of the terms file, section 3.
  In prose, write bundle, not face. Do not change an identifier, a
  command, a flag, a path, a quoted error or a quoted test name.
- Three or more parallel items are a list. A table is for data with two
  dimensions, and a table cell holds a phrase, not a paragraph.
- Possessives are good English: "autobee's system", not "the system of
  autobee".

## Hard rules

- Edit only the documents that your prompt names. No code, no tests, no
  other document. If your cut needs a change elsewhere, such as a heading
  that another file points at, say so in your report and do not make it.
- Keep every heading that PLAN.md lists under "Fixed text and fixed
  names", and every SPEC section number. Do not reword the owner-approved
  texts that PLAN.md lists.
- A quoted test name must stay exact. Check it with
  `<tools>/test-inventory okf | grep -F '<name>'`.
- No git command that changes state. Do not run `pnpm test`. Scratch goes
  under your scratch directory, never under /tmp.

## Before you finish

Run these from the repo root. Put the output in your report.

```sh
T=/Users/cjr/Git/indexzero/of-structure-worktrees/tools/tools/bin
D=/Users/cjr/Git/indexzero/orckits/indexzero/hyperdown/2026-10-autobee2/sslop/S-000/docs
$T/doc-inventory --base HEAD <your documents>
$T/doc-lint <your documents>
$T/doc-pointers --under okf --under okf/store/node_modules/autobee --under okf/store/node_modules/corestore --under okf/store/node_modules/hyperswarm okf
$T/fact-ledger check --ledger $D/ledger.json --accept $D/<your-label>/accept.json okf
```

- `doc-lint` must report no `Comments.LineNumber` and no
  `Comments.LoadBearingLink` in your documents. Give a reason for each
  other finding that remains.
- `doc-pointers` must report nothing that it did not report before your
  edit. `$D/before/pointers.txt` is the list from before.
- `fact-ledger check` lists each MISSING fact. Other editors cut other
  documents at the same time, so look only at the facts whose "was" path
  is one of your documents. For each one, read the best match that the
  tool prints, and do one of three things:
  1. The fact is gone by mistake: restore it.
  2. The fact is still stated, in your document or in its home, in words
     that the term match does not see: add
     `"<id>": { "at": "<file>:<line>", "note": "<why>" }` to
     `$D/<your-label>/accept.json`.
  3. You retired it on purpose (history, an id, a line that stated no
     rule): add `"<id>": { "retired": "<the reason>" }`.
  The file is one JSON object. The supervisor reads every entry.
  When you finish, the tool must list no MISSING fact from your documents.

## Report

Prose, short. Lines and words before and after. Per section: what you
cut, what you turned into a pointer and where it points, what you kept.
Each fact you could not place. Each change that your cut needs in another
file. The output of the four commands.

## Batch 2 and 3: what changed since batch 1

- The three home documents are cut and committed: `okf/SPEC.md`,
  `okf/SECURITY_MODEL.md`, `okf/DEVIATIONS.md`. Read the home in the
  working tree before you point at it.
- Your scratch directory already holds an `accept.json` with the entries
  of batch 1. Add your entries to that file. Do not remove an entry.
- The residuals of SECURITY_MODEL have names, not G numbers: the unbounded
  approval (was G2), the chosen timestamp (G5), the free identities (G32),
  the revoked autobee writer (G34), the forged witness (G43), the
  writer-core flood (G44), the revocation bypass.
- SECURITY_MODEL uses "member" for a key with a `gov/writer` record, and
  "autobee writer" for a key that autobee added. Use the two terms the
  same way.
- A README is for a person who wants to use the package. It states what to
  call or run, what comes back, and what the caller must do. For a rule of
  the system it gives one sentence and a pointer at the SPEC section. It
  does not list what its tests cover: it says where the tests are and how
  to run them.
