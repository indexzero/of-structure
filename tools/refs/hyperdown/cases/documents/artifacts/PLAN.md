---
source_repo: "indexzero/hyperdown"
source_before: "8c6686d"
source_after: "5b4d87c"
plan: "Cut the okf documents: one home per fact"
baseline: "feat/okf-autobee-v2 at 8c6686d"
measured: "before/ in this directory, and ledger.json"
---

# PLAN: the okf documents

## The baseline

24 documents hold 4,007 prose lines and 39,363 words. On `main` they held
2,316 lines and about 19,400 words. The ledger holds 556 facts. 173 of
them have more than one home. `doc-lint` reports 435 line-number
citations and 89 review ids. `doc-pointers` reports 30 pointers that land
on nothing.

| Document | Lines | Words | Line citations | Ids | Facts |
|---|---|---|---|---|---|
| `SPEC.md` | 1,053 | 9,842 | 107 | 13 | 165 |
| `SECURITY_MODEL.md` | 503 | 6,012 | 118 | 21 | 90 |
| `DEVIATIONS.md` | 419 | 4,121 | 153 | 25 | 48 |
| `cli/README.md` | 273 | 3,858 | 12 | 0 | 65 |
| `store/README.md` | 334 | 3,483 | 19 | 2 | 51 |
| `faces/README.md` | 266 | 2,679 | 8 | 0 | 37 |
| `GLOSSARY.md` | 173 | 1,431 | 0 | 0 | 16 |
| `README.md` | 114 | 1,409 | 10 | 2 | 15 |
| `DELIVERY.md` | 120 | 959 | 0 | 21 | 5 |
| `core/README.md`, `harness/README.md` | 157 | 1,171 | 4 | 0 | 20 |

## Roles: what each document is the home of

| Document | Home of | Not the home of |
|---|---|---|
| `SPEC.md` | every rule of okf: ops, view, merge, identity, paths, governance, faces, generations, invariants | how autobee works inside; the trust model; usage |
| `SECURITY_MODEL.md` | the trust model, the eviction ladder, the adversaries, each residual and what it costs, guaranteed against best-effort | the rules of apply (SPEC §8); how autobee works inside (DEVIATIONS) |
| `DEVIATIONS.md` | each autobee, corestore and hyperswarm behavior that okf relies on: the behavior, the okf rule that needs it, the symbol in the dependency, the test that covers it. Also each true deviation of the code from the SPEC. | a rule that the SPEC states |
| `GLOSSARY.md` | each term, one meaning | rules; process terms |
| `store/README.md` | the store API and its usage: Bundle, append, close, swarm, backpressure | the rules of apply; the trust model |
| `faces/README.md` | the faces API and its usage | the rules of materialize, ingest and import (SPEC §9, §10) |
| `cli/README.md` | each command: arguments, output lines, exit codes | what a command does to a vault, beyond one line |
| `core/README.md` | the core API | the rules |
| `README.md` | what okf is, the lifecycle, what will bite you, the known issues | |

When two documents state one fact, the home keeps it and the other
points: `See SPEC §8.` or `See SECURITY_MODEL.md, "The trust model".`

## Fixed text and fixed names

- Every heading that a pointer resolves to today keeps its text and, in
  the SPEC, its number: `§0` to `§14`, and these, exactly:
  `Substrate behaviour that okf relies on (autobee@2.12.1)`,
  `The trust model`, `The eviction ladder`, `The adversaries`,
  `Defenses, all in apply`, `The ingest boundary`,
  `What the substrate decides, and what okf decides`,
  `The generation chain is provenance, not proof`,
  `Guaranteed versus best-effort`, `Known issues`.
- The owner approved these texts. Do not reword them. A line-number
  citation inside one can become a symbol name.
  - `okf/README.md`: everything from the title through `Known issues`.
  - The sentence "Revocation stops cooperating clients only. A revoked key
    with a modified client can keep writing until the next generation.
    Quorum-signed revocation epochs are the planned fix." wherever it
    stands in bold. It stays in SPEC §8 and in SECURITY_MODEL, "The trust
    model". That is one owner-approved repeat.
- The test names that a document cites stay exact.

## Per document

### SPEC.md (9,842 words)

- Header: keep the status line and the contract line. Cut the changelog
  (about 800 words). Git holds it.
- §1: keep the list of sources, the exact pins, the constructor options
  that the store passes, and the autobee surface that okf uses, by symbol.
  Cut every `file:line`. The reason okf relies on each behavior points at
  DEVIATIONS, "Substrate behaviour that okf relies on".
- §3 to §7: keep the rules. Cut history ("Delivery correction", "earlier
  drafts said"), review ids (N1, M1, M5, B1) and the vault-ld ancestry
  notes. A `file:line` into okf code becomes the symbol.
- §8 (2,024 words): keep each rule of apply. The mechanism inside autobee
  that makes a rule necessary goes to one clause and a pointer at
  DEVIATIONS. The cost of the revocation residual, and how a modified
  client evades it, has its home in SECURITY_MODEL, "The trust model":
  SPEC §8 keeps the rule, the bold sentence and a pointer.
- §9 and §10: the home of the materialize, ingest and import rules. Keep
  them. Cut the ids (ADR pointers stay), the history, and the citations of
  tests by name: SPEC §11 maps invariants to the suite.
- §12: keep the non-goals and the known limitations. Cut the dead
  pointers to `orchestration/`.

### SECURITY_MODEL.md (6,012 words)

- "The trust model", "The eviction ladder", "When every indexer directory
  is lost", "The adversaries", "Guaranteed versus best-effort": the home.
  Keep, in Simple Technical English.
- "Defenses, all in apply" (620 words): SPEC §8 is the home of each rule.
  Keep one line per defense: what it stops, and the SPEC section.
- "What the substrate decides, and what okf decides" (3,504 words): keep,
  per point, what a member or an outsider can do, what it costs, what okf
  decides, and the test that measures it. The autobee mechanism behind a
  point is one clause and a pointer at DEVIATIONS.
- Residual labels such as G2, G5, G34 and G44 are review ids. Give each
  residual a name that says what it is, and use that name throughout.
- Cut "decision 1", "decision 8" and the like. State the fact that the
  owner decided.

### DEVIATIONS.md (4,121 words)

- "Substrate behaviour that okf relies on" (2,533 words): the home. Keep
  each entry: the behavior, the okf rule that needs it (a SPEC pointer),
  the symbol, the tests. Every `file:line` becomes a symbol name, found in
  the installed package. An entry does not restate the SPEC rule.
- "@auto-okf/faces (T5)" and "okf §10 — generations (T24)" (1,390 words):
  SPEC v1.10 and v1.11 took these in. Keep only what still deviates from
  the SPEC, or what the SPEC does not state. Drop the T ids from the
  headings.

### The package READMEs

- `store/README.md`: "What the store pins" keeps the pins and points at
  SPEC §1 and DEVIATIONS for why. "Substrate admission", "Revocation
  semantics": one paragraph of what a caller sees, and a pointer at SPEC
  §8 and SECURITY_MODEL. "Replication" (989 words) is the home of the
  swarm API: keep the API and what a caller must do. "Tests": where the
  tests are and how to run them, not a list of what they cover.
- `faces/README.md`: "Ingest" (768 words) and "Generations" (1,017 words)
  repeat SPEC §9 and §10. Keep the usage, the API shapes and the events.
  Point at the SPEC for each rule.
- `cli/README.md`: "Commands" is 1,418 words in one table. Keep one row
  per command: the arguments and one line of effect. "Private swarm",
  "Encryption and plaintext", "Generations": the commands to run and the
  lines they print. Point at the store README, the faces README and the
  SPEC for the rest. "Exit codes" stays whole.
- `core/README.md`, `harness/README.md`: citations and pointers only.

### The rest

- `GLOSSARY.md`: fix the dead anchors `#op` and `#tag`. Cut "severity", a
  process term that the scope line excludes. Shorten "generation / import"
  to the definition, and point at SPEC §10.
- `README.md`: citations and dead pointers only, below "Known issues" too.
- `DELIVERY.md` and `docs/decisions/ADR-*.md`: records of a delivery and
  of decisions. They are history by design. Fix dead pointers only. See
  QUESTIONS.md.
- `examples/*/README.md`: no change.

## Order

1. SPEC, SECURITY_MODEL, DEVIATIONS: the three homes.
2. `store/README.md`, `faces/README.md`, `cli/README.md`: they point at
   the homes.
3. GLOSSARY, README, `core/README.md`, `harness/README.md`, DELIVERY and
   the ADRs: small fixes.

## Gates

Per document, before its commit:

- `fact-ledger check --ledger ledger.json --accept accept.json okf` reports
  no missing fact. A fact that the cut retires on purpose, or that the
  term match loses, is in `accept.json` with its place or its reason.
- `doc-pointers` reports nothing new, and `doc-lint` reports no
  `LineNumber` and no `LoadBearingLink` for the document.
- `pnpm test` passes.

At the end, over all documents: no fact has more than one home, apart
from the one owner-approved repeat. A fact with two homes spans two
documents, so this gate can only close when both are cut.
