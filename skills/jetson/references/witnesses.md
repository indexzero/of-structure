# Witnesses: which evidence settles which decision

Each row is a decision that looks like judgment and has a machine witness.
`T` is `tools/bin` of this repository. Run the commands from inside the
repository under review.

| Decision | Command | Read the result as |
|---|---|---|
| How large is each kind of content, and what did the change add? | `git diff --numstat <base>...HEAD`, grouped by kind | where the size is. Look here before you choose what to cut. |
| How much of the code is comment? | `$T/comment-count [--base <rev>]` | the whole-file count is the state. With `--base` it is the churn of the change. |
| Which comments carry a review id, a line number, history? | `$T/comment-lint` | one finding per comment, by rule |
| Did a comment edit change code? | strip comments by parsing, compare: `tools/refs/hyperdown/cases/comments/artifacts/same-code.mjs` | any difference is a defect |
| What tests exist, and what are they named for? | `$T/test-inventory --summary` | tests per file, and per marker in the names |
| Do two tests assert one behavior? | `$T/test-inventory --json \| $T/repeated-tests` | candidate pairs. Read both before you call one redundant. |
| What does a layer of tests alone cover? | coverage per layer: `tools/refs/hyperdown/cases/tests/artifacts/coverage-layers.mjs` | lines that only that layer reaches |
| How large is each document and section? | `$T/doc-inventory --sections [--base <rev>]` | where the words are |
| Is a fact stated in two places? | `($T/doc-extract; $T/comment-extract) \| $T/repeated-facts` | candidate clusters |
| Does every pointer land? | `$T/doc-pointers` | each `SPEC §8`, heading, link, path and test name that resolves to nothing |
| Is a rule or section cited by anything? | grep the code, tests and documents for its name or number, with the sentence around each hit: `tools/refs/hyperdown/cases/invariants/artifacts/contexts.mjs` | no citation: nothing relies on it |
| Did a rewrite lose a fact that must stay? | `$T/fact-ledger extract` before, `check` after | missing facts, with the best match. Use this only when the operator said that facts must stay. |

## Decisions with no machine witness

These go to the operator. State your default with each.

- What this content is for, here. A specification can be a contract, a
  record, or dead weight, and the files do not say which.
- Whether a measure must hold through a cut. Coverage, every fact and
  every test are constraints only if the operator says so.
- How much loss is acceptable, and of what.
- The prose style of a domain, and any model the operator named.
- Whether a record of the past, such as a delivery report or an ADR,
  belongs to the pass.
