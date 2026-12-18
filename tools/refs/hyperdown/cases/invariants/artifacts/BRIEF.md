---
source_repo: "indexzero/hyperdown"
source_before: "42278d5"
source_after: "d156bbe71662ceddec7ad3be166a89d86ea04ef5"
task: "Write one part of okf/INVARIANTS.md: the rules of the old SPEC that the code still refers to, and nothing else"
repo: "/Users/cjr/Git/indexzero/hyperdown-worktrees/feat-okf-autobee-v2"
spec: "/Users/cjr/Git/indexzero/orckits/indexzero/hyperdown/2026-10-autobee2/sslop/S-000/invariants/SPEC.md (the SPEC as it was before the owner removed it)"
skill: "/Users/cjr/Git/indexzero/hyperdown-worktrees/feat-okf-autobee-v2/.claude/skills/simple-english/SKILL.md"
scratch: "/Users/cjr/Git/indexzero/orckits/indexzero/hyperdown/2026-10-autobee2/sslop/S-000/invariants/"
---

# Brief: one part of INVARIANTS.md

The owner removed `okf/SPEC.md`: 9,243 words that nobody read. The code,
the tests and the three documents that remain still point at it by
section, `SPEC §8`, about 540 times. The owner wants a SHORT document in
its place, `okf/INVARIANTS.md`, with this rule:

> A rule that no reference needs was useless. It does not go in.

You write one part. Your prompt names your sections and your references
file.

## What you have

- The old SPEC, at the path above. Read your sections of it.
- Your references file: every place in okf code, tests and documents that
  cites one of your sections, with the sentence around the citation. A
  bare `§8` in okf code means the SPEC. Read every line of it.
- The simple-english skill. Read its SKILL.md and write in that style.

## How to decide what goes in

For each reference, ask: which rule of the section does this place rely
on? A comment says "`duplicate-id` (SPEC §6)": the rule is that apply
rejects an adopting create whose id exists. A test name ends "(§8)" and
is about a removal that leaves zero indexers: the rule is that one.

- A rule that one reference or more relies on goes in, once.
- A rule that no reference relies on does not go in. List it in your
  dropped file with one line.
- A reference that names a section and relies on no rule in particular,
  such as "the CLI (SPEC §13)", needs only that the section exists: give
  the section one or two sentences that say what it is about.
- If a reference relies on something that the SPEC did not state, write
  nothing for it and list it in your report.

## How to write it

- One rule, one sentence, or two when the second gives the name of the
  rejection or the exact value. State what is true: who does what, to
  what, with which result. No reasons, no history, no examples, no
  comparisons with other systems, no "note that".
- Keep every identifier, op name, key, rejection reason, error code,
  number and limit exact, in code spans.
- Use RFC 2119 MUST and MUST NOT only where the old SPEC used them for
  that rule.
- A list for three or more parallel rules. A table only for data with two
  dimensions, such as the keyspace or the per-file states, and a cell
  holds a phrase.
- No citation of a source line, a test name, a review id, another
  document or an ADR. This document stands alone. The code points at it,
  and it points at nothing except its own sections ("§7").
- Terms, one meaning each: bundle (the directory that materialize writes;
  the code says `face`), vault, concept, op, apply, view, writer, indexer,
  member (a writer with a `gov/writer` record), autobee writer (a key that
  autobee added), grant, admission, revocation, seq (the position of a
  node in its writer's core), head, base, revision, mint, adopt.
- Headings: keep each section heading with its number, as
  `## 8. Governance and the append-only guarantee`, shortened to the plain
  subject where it carried a joke or a homage (drop "(the CouchDB
  homage)", "(the Kleppmann rules)"), but keep the number and the first
  words. Keep a `###` subheading exactly as it was only if a reference
  quotes it by name: your prompt lists those. Otherwise use no
  subheading, or a new plain one when a section has more than about
  eight rules.
- Your prompt gives a word budget. It is a ceiling, not a target. Shorter
  is better when every referenced rule is still there.

## What to hand back

1. Your part, as markdown, in `<scratch>/part-<label>.md`. It starts with
   your first `## n.` heading and holds nothing before it.
2. `<scratch>/dropped-<label>.md`: one line per rule or paragraph of your
   sections that went out, as `§n: <the rule in a few words>`.
3. `<scratch>/kept-<label>.json`: an array with one entry per rule you
   kept, `{ "section": n, "rule": "<the sentence>", "refs": <how many
   references rely on it>, "example": "<file:line of one of them>" }`.
4. A short report: the word count of your part, the count of rules kept
   and dropped, and each reference you could not serve.

Do not edit any file in the repo. No git command that changes state.
