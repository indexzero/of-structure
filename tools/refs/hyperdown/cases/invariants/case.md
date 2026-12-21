---
case: "compile-rules-from-citations"
source_repo: "indexzero/hyperdown"
source_before: "42278d5"
source_after: "d156bbe71662ceddec7ad3be166a89d86ea04ef5"
paths: ["okf/INVARIANTS.md"]
artifact: "document"
reader: "maintainer"
verdict: "accepted: \"that was a choice decision\""
tools: ["doc-inventory", "doc-lint", "doc-pointers"]
skills: ["simple-english"]
---

# Case: compile a short rules document from what the code cites

## The input

okf at `42278d5`. The owner deleted `okf/SPEC.md`, 9,243 words. The code,
the tests and three documents still cited its sections about 540 times,
as `SPEC §8` or as a bare `§8`. The SPEC text is at `5b4d87c:okf/SPEC.md`.

## The prompt, in the owner's words

> "Let's start with compiling that SHORT rules document. Bonus: whatever we never referenced in the code we know was 100% useless call it INVARIANTS.md use simple-english"

## The method

1. Collect every citation with the sentence around it:
   `artifacts/contexts.mjs` writes `artifacts/refs-A.txt`, `refs-B.txt`
   and `refs-C.txt`.
2. For each citation, ask which rule of the section that place relies on.
3. A rule that one citation or more relies on goes in, as one sentence.
4. A rule that no citation relies on goes into `artifacts/DROPPED.md`.
5. A citation of a rule that the SPEC never stated goes into
   `artifacts/UNSERVED.md`.
6. Keep the section numbers, and each subheading that a citation quotes
   by name, so that every pointer lands after one word changes.

`artifacts/BRIEF.md` is the instruction that three editors followed.

## The result

| Measure | SPEC.md | INVARIANTS.md |
|---|---|---|
| Words | 9,243 | 3,363 |
| Rules | about 390 | 194 |
| Citations of a source line, a test or another document | many | 0 |
| Lint findings | 2 | 0 |

194 rules were dropped. 41 citations pointed at a rule that the SPEC never
stated.

## Checks

```sh
tools/bin/doc-inventory --sections okf/INVARIANTS.md
tools/bin/doc-lint okf/INVARIANTS.md
grep -c '^## [0-9]' okf/INVARIANTS.md             # 15 sections, 0 to 14
```

A stricter check does not exist yet: for each citation in the tree, the
cited section states the rule that the citing sentence relies on.
`artifacts/kept-A.json`, `kept-B.json` and `kept-C.json` hold the editors'
own mapping, by hand estimate.

## What this case teaches

- Selection by citation is a rule that a machine can count. "Is this fact
  important" is not.
- The second list is worth more than the document. A comment that says
  "(SPEC §8)" for a rule that only the code states is a generated smell
  with a mechanical detector.
- The first plan cut the table of which edit gives which op, because a
  README held a copy. The assistant reversed that: the rules document is
  the home, and the README copy is the repeat.
- The prompt worked because it replaced the guard of the previous case.
  "Keep every fact" became "keep what something uses".
