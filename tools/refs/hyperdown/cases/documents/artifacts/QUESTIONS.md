---
source_repo: "indexzero/hyperdown"
source_before: "8c6686d"
source_after: "5b4d87c"
questions: "What the document cut could not decide alone"
---

# QUESTIONS

## Q1. Do DELIVERY.md and the ADRs belong to the cut?

`okf/DELIVERY.md` is the record of the v1 delivery and of the round of
2026-10-28. `okf/docs/decisions/ADR-*.md` are decision records. Both are
history by design, and DELIVERY.md holds 21 review ids. The cut fixes only
their dead pointers and leaves the text. Decide: keep them as records,
move DELIVERY.md out of `okf/`, or cut them like the other documents.

## Q2. "member" now has one meaning in SECURITY_MODEL.md. Confirm it.

The old text of `okf/SECURITY_MODEL.md` defined a member as "a key that
autobee has added". The glossary gives membership one meaning: a
`gov/writer` record. The cut follows the glossary. The document now says
"autobee writer" for a key that autobee added, and "member" for a key with
a `gov/writer` record, and defines both at its top.

One sentence that you approved is affected. "Membership is total trust for
the life of a generation." stays exact. The sentence after it now extends
the three powers to "each key that a member makes an autobee writer",
because a member can make any key an autobee writer with a forged
approval or a rejected AddWriter. Read `okf/SECURITY_MODEL.md`, "The trust
model", and confirm the wording or restore the old definition.

The residuals lost their G numbers. The names: the unbounded approval
(G2), the chosen timestamp (G5), the free identities (G32), the revoked
autobee writer (G34), the forged witness (G43), the writer-core flood
(G44), the revocation bypass (the G5 and G34 case of revocation).

## Q3. Autobee internals sit in SECURITY_MODEL.md. Move them to DEVIATIONS.md?

The plan gives DEVIATIONS the role of home for how autobee, hyperdht and
hyperswarm work inside. About 700 words of that still stand in
`okf/SECURITY_MODEL.md`, "What the substrate decides, and what okf
decides", and the hyperswarm ban records stand only in
`okf/store/README.md`. Each of those facts has one home today, so nothing
repeats.

An editor made the move. The result was 1,231 words longer: DEVIATIONS
gained 1,370 and SECURITY_MODEL lost 176, because each point still needs
its attacker, its cost and its test, and each new DEVIATIONS entry needs
its rule, its symbols and its tests. I reverted the move, because the goal
is a cut. The editor's versions are in `mechanism/after/` in this
directory, with `moved.patch`. Decide: keep the facts where they are, or
apply the move and accept the growth.

## Q4. The cut is 9 percent. A larger cut removes facts. Which ones?

The documents went from 39,363 words to 35,658. Every fact that remains
has one home, apart from 23 that REPORT.md lists with a reason. So a
further cut cannot remove a repeat. It has to remove content. REPORT.md,
"If the goal is a smaller set of documents", lists five candidates with
their size. Name the ones to cut, or give a word target per document.

## Q5. The short-sentence rule made four small documents longer. Keep it?

`harness/README.md` grew by 167 words, `core/README.md` by 65,
`README.md` by 52 and `DELIVERY.md` by 14. The cause is Simple Technical
English: one long sentence becomes three short ones, and a line number
becomes a symbol name. The text is clearer and longer. Decide whether a
document under 1,000 words follows the rule, or keeps its denser prose.

## Q6. Two checks of apply are stated with different reasons. Which is right?

`okf/core/README.md` said that a governance op of a writer with no
`gov/writer` record is rejected `policy-governance` "because the
indexer-issuer check comes first". SPEC §8 states the same rejection
"because its writer is not an indexer", and lists the order of the checks
below it. The outcome is the same. The README sentence is cut and the SPEC
is the home. If the SPEC should state the cause as the order of checks,
it needs one sentence.
