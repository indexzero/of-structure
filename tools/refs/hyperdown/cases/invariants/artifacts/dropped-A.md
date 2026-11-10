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
