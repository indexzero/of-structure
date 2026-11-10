---
source_repo: "indexzero/hyperdown"
source_before: "42278d5"
source_after: "d156bbe71662ceddec7ad3be166a89d86ea04ef5"
---

§0: a single-writer design is out of scope; writers include AI agents
§0: precedence 1, OKF SPEC wins on the emitted bundle format
§0: precedence 2, autobee wins on an API signature; fetch and verify before use
§0: precedence 3, autobase is forbidden
§0: precedence 4, every deviation goes to DEVIATIONS.md; silence is settled in a code comment
§0: everything outside the three copied modules is written new
§1: OKF SPEC v0.1 is normative for what materialize emits
§1: autobee is standalone on hyperbee2 and hypercore 11; paths are relative to its package root
§1: the autobee constructor and the handler options that the store passes
§1: apply receives only nodes with a non-empty value (kept in §3 as the empty-block rule)
§1: the view is what the `open` handler returns; the store returns an adapter
§1: host surface: only `host.addWriter(key, { weight: 0 })`; `host.ackWriter` is a no-op
§1: the autobee instance surface (`db.key`, `append`, `update`, `replicate`, `db.wakeup`, ...)
§1: the store calls `db.wakeup` at open for each key with a `gov/writer` record
§1: hyperbee2@2.20.1 source for range iteration; do not assume classic `createReadStream`
§1: corestore floor 7.12.6 and the manifest version 3 evidence
§1: the store reads undocumented hyperswarm state
§1: the names of the pin tests
§2: the list of what each projection holds (index.md, log.md, concepts, links, wanted, flags)
§3: the encoding names compact-encoding
§3: causal revocation needs the clock
§3: the store builds every clock entry from the okf view and its local core, and reads no autobee head
§3: apply MUST NOT read any clock
§3: no op encodes its own tag; only `RemTag.tags`, `keep` and `supersede` carry citations
§3: the position is stable under reorders
§3: the list of uses of the seq (tag, flag/rejected, §6 mint, §8 position rules)
§3: `seen/<writerKey>` can skip
§3: when the previous append is not in the core yet, the seq is one past that append
§3: the seq never depends on how far apply folded the local core
§4: `revbybase/` exists so that no O(R^2) scan is needed
§4: no `copydetect` flag family exists
§4: `conflict` clears only through `ResolveConflict` (kept in §5)
§4: `pathcollision` clears when the claim stops colliding (kept in §7); recompute on the link-resolution events
§4: `clobber`, `staletag`, `writeafterdelete`, `undelete`, `rejected` are permanent (the `squat` case is kept in §6)
§5: SU-Set as the name of the add-wins rule
§5: a length-1 array materializes as one YAML scalar
§5: `_id` and `_rev` are never merged (folded into the never-fields rule)
§5: on a discrepancy between the revHash text and the copied code, the code wins
§5: the head of two siblings is deterministic
§5: a null base means no base cited, so independent creations do not conflict
§5: fabricated ancestry cannot displace real ancestry (the reason for the unknown-base rule)
§5: the unknown-base rule subsumes the sibling rule; no pairwise flag for one unknown base
§5: `c/<id>/meta.type` is a bookkeeping copy that materialize never reads
§5: `type: unknown` is a materialize-only fallback for corrupt state
§5: `type` is the one required key of OKF
§6: `_id` is opaque, never derived from path or content, unique per vault
§6: adoption keeps identity across a generation
§6: `duplicate-id` applies only to adoption (implied by the mint rule)
§6: a squatter spends one op per candidate and always loses
§6: the list of the eight ops that mutate an existing concept
§6: a mint id is predictable because both parts are public (the reason for `mint-collision-risk`)
§6: adoption across a generation never trips the rule; writer keypairs MUST NOT recur across generations
§6: a stale `_rev` gives siblings and `flag/conflict`, never a rejection
§6: a concept with no revisions omits `_rev` from the frontmatter
§6: the frontmatter order conforms to OKF §4.1 and §9
§7: a move as delete and reinsert duplicates under concurrency (Kleppmann, PaPoC 2020)
§7: `index.md` and `log.md` are members of every directory's casefold-collision domain
§7: ingest of a conflicted copy strips the suffix first, so it never trips the reservation
§7: `path` in the clobber key names the path register; `<tag>` keeps the key unique
§7: the conflicted-copy suffix is a hash because every mint of a writer shares a prefix
§7: the conflicted-copy path is narrated in `log.md`
§7: an occupied fallback extends the same way; only another conflicted copy can occupy it
§7: a path also collides with a generated file name
§7: links to a casefold loser resolve into `bl/`; the emitted link is broken on disk; no demotion to `wanted/`
§7: containment at materialize: lexical and realpath checks, abort of the file, CLI-only report
§7: OKF has no directory object; no cycle can arise in a directory move
§7: the v2 path, `MoveSubtree { fromPrefix, toPrefix }`
§3: every write is a semantic op (the own-core part is kept in §2 as one core per writer)
§3: the store takes the seq of a new op from the length of its local core, and serializes its appends
§3: the tag is the OR-set observation token and the audit handle; `0` for seq 0
§3: `at` is the source of the `at` of a `rev` record
§4: the view is one keyspace, encoded with the copied `keyspace.js`
§5: okf has no per-key policy dial
§5: the view keeps a removed-token set per (id, value)
§5: a new LWW value supersedes the old one atomically
§5: tag mutations travel only as `AddTag` and `RemTag`
§5: `CreateConcept.type` seeds the `c/<id>/f/type` register
§5: the head pointer is LWW under linearization
§5: the only flag-free start is the first revision of a concept
§5: with no head, the concept materializes bodyless until a `ResolveConflict`
§5: a `ResolveConflict` head is LWW-pinned at its position
§6: an adopted id is one that the vault never saw, and ingest supplies it
§7: a path is bundle-relative and forward-slash
§7: the collision loser keeps its path value
§7: a later claimant cannot evict (the reason for first wins)
§7: what clears `flag/pathcollision`: the loser's own `SetPath`, or the holder leaving by rename, deletion or collision loss
§7: a bundle can show a half-moved directory
§8: append-only constant is identical on every peer
§8: no prune op (kept only as "no op that destroys bytes")
§8: "so a vault can never become ungovernable" (reason for the zero-indexer rule)
§8: SetWriterPolicy whose key has no gov/writer record is rejected policy-governance
§8: apply checks key length only in AddWriter; RemoveWriter and SetWriterPolicy take a key of any length
§8: RemoveWriter with a key that is not 32 bytes records gov/removed/<key>, which names no writer
§8: SetWriterPolicy with a key that is not 32 bytes is rejected policy-governance
§8: the store refuses a key that is not 32 bytes before the append (VAULT_BAD_WRITER_KEY)
§8: ensureGenesis seeds the genesis record deterministically; the name metadata.swarm.genesis; _refreshAllowlistOnce
§8: an unforgeable position cross-checks the claimed clock; clock entries and seq have the same unit
§8: a removal in autobee is not a complete apply filter (pointer to DEVIATIONS)
§8: okf cannot stop a modified client without a change to autobee
§8: pointers to SECURITY_MODEL "The trust model" and "The eviction ladder"
§8: re-admission detail: an op made while partitioned passes when it sorts after the re-admission; I10 holds
§8: a granted key is not clocked until an indexer admits it; the admitted writers bound the clock size under maxOpBytes
§8: apply accepts a clock with no entry for a writer that has no gov/writer record
§8: why seqAtRemoval -1 gives the same result (autobee sorts a node after each node it links)
§8: why a revoked writer must stay in the clock (an in-flight op can cite it)
§8: two views that disagree on an admission can reject an op in the window, never admit one
§8: the grant call comes right after a successful decode; the list of checks it precedes; the grant reads op bytes alone
§8: autobee copies the key into a fixed 34-byte system key (reason for the 32-byte grant)
§8: weight is never the autobee default isIndexer ? 2 : 1; the store passes bootstrapWeight: 0; a grant at 0 opens no promotion
§8: a rejected content op gets flag/rejected/<writerKey>/<seq> (stated in §3/§4)
§8: seen/<writerKey> moves past a rejected op; admission is not retroactive
§8: the numbered single-reason order of checks (limits, forged-clock, revocation, issuer, admission, rate)
§8: the store passes optimistic: false, so autobee drops nodes of a writer it has not added
§8: a writer never stamps below the newest node its system holds
§8: a node past MAX_FORWARD_TIME_DRIFT waits with each node that links it (the constant name is dropped, "two hours" is kept)
§8: the rate limit is never a global window; "the accept and reject partition is fixed"
§8: a non-indexer writer has a budget of 1024 ops by default (follows from the ceiling and refill rules, which are kept)
§8: an indexer's accepted op adds a token to its own bucket too
§8: encrypted: true; autobee encrypts writer cores, system and view; the view needs corestore 7.12.6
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
