---
source_repo: "indexzero/hyperdown"
source_before: "42278d5"
source_after: "d156bbe71662ceddec7ad3be166a89d86ea04ef5"
---

§9: conflicted copies of materialize follow §7
§9: `index.md` has the structure of OKF §6; `# Contents` heading; concepts before subdirectories, each group in byte order of the link target
§9: only the root `index.md` has frontmatter (`okf_version: "0.1"`)
§9: the form of an `index.md` bullet, `<entry>`, and the missing ` - <description>` clause
§9: `log.md` shape: `# Update Log`, `## YYYY-MM-DD` UTC headings newest first, entries in descending ordinal order
§9: the kinds of `log.md` entry (creations, renames, deletions, undeletions, conflict resolutions, path collisions); a generation writes no entry
§9: a `log.md` date is the `at` of the op, informational, never used by merge
§9: `log.md` entry links are absolute and bundle-relative
§9: a forged future date is an accepted cosmetic result
§9: byte identity and OKF §9(1) parseability depend on the pinned YAML
§9: atomic write is temp file, fsync, rename
§9: a removal candidate must be tracked by the manifest (kept: not written this run, bytes match)
§9: which files are removal candidates (earlier conflicted copies, earlier paths, the `index.md` of a gone directory)
§9: materialize removes empty directories; a deletion honors the containment checks
§9: a file with no manifest entry is authored by a person; the CLI prints `notice:`, never `error:`
§9: an ingest before the run prevents exit 3
§9: the watcher treats a reconciliation deletion as authored by materialize, through the locks
§9: I9 is judged on the emitted set; a pending-ingest file is transient local state
§9: the watcher debounces
§9: ingest narrates one log entry for an ignored edit of `index.md` or `log.md`
§9: with no file at the view path, the original of a copy is the first path in casefolded order
§9: a copy split is a `'copy'` event, not a `flag/copydetect` row; no op writes such a flag
§9: the watcher does not write a minted `_id` back; the next materialize stamps and overwrites the file
§9: a conflicted copy ingests at the suffix-stripped path (known `_id`: no `SetPath`; unknown `_id`: `CreateConcept` at the stripped path)
§9: a deleted conflicted copy gives no `DeleteConcept`, and a `'delete-skipped'` narration with reason `conflict-copy`
§9: the confirmation guard is on by default and holds for the canonical file of the winner
§9: a file that truly vanished deletes one quiet window later
§9: a tombstoned `_id` on disk MUST make ingest emit `UndeleteConcept` first; a conflicted copy is exempt
§9: apply never restores a concept on a `SetPath`
§9: directory watch events MUST rescan (one coalesced `scan()`), never drop
§9: links are standard markdown links per OKF §5, and the absolute form is preferred
§9: `wanted/` is queryable
§9: the ops that trigger the recompute of link edges, by name; event narration is an optimization of I8
§9: the oversize refusal names the file, the limit and the encoded size; a body below the limit can be refused; `oversize-op` in apply stays
§9: an ingest that core rejects in part, or that throws, leaves the file pending
§9: ingest never takes a concept that is not live at `at`
§9: a record whose file a delete pass found gone, and that deleted nothing, takes back only the same bytes at its path
§9: the pending record goes when an ingest completes or the delete takes effect
§9: path-scoped one-shot ingest (trailing paths restrict the scan; a missing or outside path is exit 1 with zero ops)
§9: `absent`: materialize can restore the file
§9: what a `dirty` file is, and the example of a `foreign` file
§10: the four numbered steps and the full `auto-okf import` argument list
§10: the bundle holds no tombstoned concept, and each path-collision loser as a conflicted copy
§10: the operator resolves each conflicted copy in the bundle, and each open body conflict in the vault, before the generation
§10: the operator archives or destroys the old vault out-of-band
§10: materialize never removes `.okf-encrypted`
§10: no stage, no verification copy and no live predecessor exist
§10: state and identity fidelity are an acceptance criterion (stated in §14)
§10: why import refuses each case (a store takes the key, a minted `_id` differs, a collision is still open)
§10: import refuses the `--metadata` of an encrypted predecessor without a key; no flag turns the refusal off
§10: the first open of the store moves the claim into `<new-dir>/db/`; a later import then refuses the directory as not empty; a successful import removes the claim at both places
§10: after one generation every head is `base: null`, so a later generation keeps `_rev`
§10: import checks each encoded op against `maxOpBytes`; an op that core rejects fails the import by name
§10: a recurring keypair gives `mint-collision-risk` (§6); import needs a new or empty directory
§10: import writes no generation entry; the new `log.md` narrates creations only
§10: fidelity check: the byte plan is in memory; no verification copy on disk
§10: a note that warns (no parse, no `type`, a copied `_id`) fails the fidelity check
§10: the names `IMPORT_OVERSIZE`, `IMPORT_REJECTED`, `IMPORT_NOT_ENCRYPTED`; import closes the new vault and removes a `<new-dir>` that it made
§10: `--encryption-key` encrypts the new vault; import prints no plaintext warning
§10: a lone UTF-16 surrogate becomes U+FFFD
§10: how materialize groups folded paths (`lossyPaths`), the first spelling in byte order, `before` and `after` of a `path` entry, no disk read
§11: I1: no map-iteration order
§11: I4: the list of flag kinds
§11: I8: the derivation needs no information outside `c/` (kept as "from `c/` alone")
§11: I9: including `index.md`, `log.md` and conflicted copies
§11: I10: the four kinds of rejected op
§12: no RDF, Turtle or SPARQL; no changes to the vlurp codebase; no `viz.html`
§12: known limitations: soak memory and liveness under a flood; the empty-string `type` on ingest
§13: `okf/root`, `okf/test`, the three examples
§13: Node 20, plain JS, pnpm workspace, node:test only, a README per package
§14: the harness matrix is green at clean, lossy and partitioned
§14: the examples regenerate their output byte-identically
§14: every bundle passes an OKF v0.1 conformance check
§14: `wanted/` ranks unwritten concepts in the flagship example
§14: I11's property list is the normative fidelity set
