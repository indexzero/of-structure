---
source_repo: "indexzero/hyperdown"
source_before: "8c6686d"
source_after: "5b4d87c"
goal: "GOAL.md in this directory"
updated: "2026-11-10"
trailer: "Assisted-by: Claude Fable 5.2, claude-code@2.1.322"
---

# STATE

- Phase 1 tools: DONE. tools branch, commit "tools: measure, lint and check documents, and keep their facts through a rewrite". 20 of 20 tool tests pass.
- Phase 2 measure and plan: DONE. before/, ledger.json (556 facts, 173 with several homes), PLAN.md, BRIEF.md. tools commit 74c5bdf adds fact-ledger --accept.
- Phase 3 cut: DONE. (history: batch 1 running (SPEC, SECURITY_MODEL, DEVIATIONS; labels spec, security, deviations). Then batch 2 (store, faces, cli READMEs), batch 3 (GLOSSARY, README, core and harness READMEs, dead pointers in DELIVERY and ADRs). Per-document gate: ledger no missing (with accept.json), pointers nothing new, lint no LineNumber or LoadBearingLink, pnpm test. Final gate: no fact with several homes.
- Phase 4 report: DONE. REPORT.md and QUESTIONS.md (Q1 to Q6).

## Notes

- doc-pointers needs: --under okf --under okf/store/node_modules/autobee --under okf/store/node_modules/corestore --under okf/store/node_modules/hyperswarm
- `claude --version` printed 2.1.322 at the Phase 1 commit. The hyperdown commits 2efa2d6 to 8c6686d of 2026-11-10 carry 2.1.292, copied from earlier messages and not checked. Say so in REPORT.md.

## Batch 1 progress

- deviations: reported, verified (lint 0, accept.json read). Not committed yet.
- security: reported. 6,012 to 5,175 words. Not committed yet. Residual names in QUESTIONS Q2.
- spec: running. Told to keep five facts and add index.md to section 14.

## Follow-ups for batch 3

- Move the autobee mechanism that SECURITY_MODEL still holds (about 700 words: wakeup flood internals, missing-link trigger, unbounded approval internals, forged witness read, hyperdht handshake, view split steps) into DEVIATIONS as entries, and shrink the SECURITY_MODEL points to cost, decision and test.
- Add a hyperswarm entry to DEVIATIONS (ban records; today only in okf/store/README.md "A bounded ban table").
- Remove the DEVIATIONS entry "The fidelity check leaves out index.md" once SPEC section 14 names index.md.
- Old G labels remain in okf/README.md:42,53, okf/cli/README.md:393, okf/store/README.md:323,331. DEVIATIONS around 465 and 521 points at SECURITY_MODEL: use the new residual names.

## Batch 1 committed

- 5a7f3b5 SPEC (9,842 to 9,176 words), 26cbdc3 SECURITY_MODEL (6,012 to 5,175), 3203fed DEVIATIONS (4,121 to 3,515). Ledger: 0 missing, 94 with several homes (was 173), accept.json 75 entries, audited with audit-accept.mjs. pnpm test 453 of 453.
- Batch 2 running: labels store, faces, cli. Each has a copy of accept.json; merge them after.

## Batch 2 committed

- store README 3,483 to 3,018, faces README 2,679 to 2,214, cli README 3,858 to 3,360. Ledger: 0 missing, 51 with several homes, accept.json 128 entries (merged, audited). pnpm test passed.
- Batch 3 next: DEVIATIONS gets the autobee mechanism from SECURITY_MODEL plus a hyperswarm entry (one editor, both files); SPEC section 8 gets the short-key rule from the store README; GLOSSARY, okf/README.md, core and harness READMEs, dead pointers in DELIVERY and ADRs; then the final several-homes pass.

## Batch 3 committed

- 0695305 SPEC short-key rule, 3605dcf store README pointer, 2a9ba37 GLOSSARY, 6bd18a5 README, 1620b8b core README, 32ffb1d harness README, 11e27ff DELIVERY. pnpm test 453 of 453. Ledger 0 missing, 46 several homes, accept.json 147 entries. Pointers: 8 dead, all in ADRs and one example.
- DECISION: the "mechanism" editor moved autobee internals from SECURITY_MODEL to DEVIATIONS and added a hyperswarm entry. Net +1,231 words. Reverted (git checkout of DEVIATIONS, SECURITY_MODEL, store README); its versions are saved in mechanism/after/ with moved.patch. Kept only its SPEC section 8 short-key rule. Reason: the goal is to cut, each of those facts already has one home, and the move added text. Say so in REPORT and QUESTIONS.
- Final pass running: label homes, resolves the 46 facts with several homes (homes/several.json).

## COMPLETE, 2026-11-10

- Target head 5b4d87c, 20 commits above 8c6686d. Tools head 9255700. Nothing pushed.
- Final: 39,363 to 35,658 words. Ledger 0 missing, 23 with several homes (gate not met at zero, reasons in REPORT.md). pnpm test 453 of 453.
- Both trees clean apart from PR.md and TRAITS.md.
