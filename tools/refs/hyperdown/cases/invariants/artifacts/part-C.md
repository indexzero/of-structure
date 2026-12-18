---
source_repo: "indexzero/hyperdown"
source_before: "42278d5"
source_after: "d156bbe71662ceddec7ad3be166a89d86ea04ef5"
---

## 9. Faces

### materialize

- `materialize(dir)` writes an OKF v0.1 bundle. Every byte is a function of the view (I9).
- Each live concept gives `<path>.md`: the frontmatter in the §6 order, then the head text and no other revision.
- Each directory gets a derived `index.md`, and the root a derived `log.md`, whose entries come from `log/`.
- A YAML scalar is double-quoted only if YAML otherwise reinterprets it. Lists are flow-style. Lines end in LF.
- Each write is atomic, with a containment check and a lock per path that ingest shares.

### The emission manifest

- The manifest is peer-local: the path and content hash of each file that materialize last wrote.
- materialize removes a file only if this run did not write it and its bytes match its entry.
- materialize never deletes or overwrites a `.md` file whose bytes differ from its entry, or that has no entry. It reports the file as pending-ingest.
- Ingest skips a file whose bytes match its entry.
- `materialize --force-mirror` restores unconditional mirroring.
- Exit codes: `0` for a clean run, `3` when only pending-ingest files remain, `1` for a failure, which includes an unsafe path. A stale file, a generated file that a person edited, is a notice.

### Ingest

Ingest turns the edits of a file into the smallest set of ops, never an op for a whole file. It compares each frontmatter key except `_id` and `_rev` with the view. The watcher reads a file only after its writes settle.

| Edit on disk | Ops |
|---|---|
| a changed key | `SetField`, `AddTag` or `RemTag` |
| a removed key | `SetField` with an empty array |
| a removed `tags` key | `RemTag` for every observed token |
| a changed body | one `SetBody` that cites the `_rev` of the file |
| a known `_id` at a new path | `SetPath` |
| no `_id` | a mint |
| an unknown `_id` | an adoption, under §6 |
| a deleted file | `DeleteConcept`, behind a confirmation guard |
| `index.md` or `log.md` | none |

- If two files hold one `_id`, the file at the view path of that `_id` is the original. Each other file is a copy: it gets a new concept, and the watcher emits `'copy'`.
- A vanished path MUST NOT emit `DeleteConcept` from the event that noticed it. The watcher deletes only when no ingest is pending or in flight. `scan()` ingests each file, and then deletes.

### Links

- apply, not ingest, extracts the links of each head text into `link/`, `bl/` and `wanted/`.
- A link whose target path holds no concept goes to `wanted/`, never to `flag/`. `wantedrank/` ranks `wanted/` by referrer count. The entry clears when a concept lands on the path.
- On every op that changes the path or liveness of a concept, apply resolves the affected edges again (I8). An edge to a vacated path moves from `bl/` to `wanted/`, and back when a concept occupies the path.

#### Extraction, normative

- Only CommonMark inline and reference links count. Autolinks and images do not.
- Extraction skips fenced code, indented code and inline code spans.
- A target with a URI scheme, or in protocol-relative form, is a citation, not a link.
- A target with a `/` prefix resolves from the bundle root. Any other target resolves from the directory of the source concept, with `.` and `..` normalized.
- A target that escapes the bundle root gives no link.
- Extraction strips the fragment and one trailing `.md`, and NFC-normalizes. The result keys `link/`.
- A `SetPath` resolves the relative links of its concept again.

### Ingest: preflight, pending files and scope

- Ingest refuses a file whose encoded `set-body` op exceeds `maxOpBytes` (§3), before it appends any op for that file.
- A pending file has no `_id` of its own: a note without `_id`, or a copy. Its ingest makes its concept, and the next materialize stamps its `_id`.
- `<bundle>/.okf-pending.json` records each pending file: its path, the sha256 of its bytes, and the view path of its concept (`at`).
- A later ingest takes the recorded concept only if the file is at the recorded path, or if the same bytes are at another path and the recorded path is gone. The second case moves the concept.
- `scan()` tries the delete of each path that the manifest or the record lists and the disk no longer holds. The delete of a pending path deletes the recorded concept, behind the guard.

### Per-file state vocabulary (ADR-002)

`status` reports one state per file and changes nothing. The names are a contract.

| State | Meaning |
|---|---|
| `in-log` | the bytes match the projection of the log |
| `pending-ingest` | not in the log, and ingest can make a concept |
| `dirty` | in the log, and the bytes differ |
| `absent` | in the log, missing from disk |
| `foreign` | not in the log or the manifest, and ingest cannot make a concept |

## 10. Generations: materialize, then import

- A generation is an act of the operator, never an op: `materialize`, then `auto-okf import`, which fills a new vault from the bundle with `_id` adoption.
- import reads the bundle once, writes nothing to it and opens no predecessor vault.
- A generation is the only way to reclaim bytes or to redact. The old vault stays on each replica until that replica is destroyed.
- Live state and identity cross (I11). Old revisions, attribution and clocks do not.
- For an encrypted vault, materialize says that the bundle is plaintext, and writes `.okf-encrypted` at its root before the first plaintext write.

### Rules of import

import refuses each of these before any write:

- A `<new-dir>` that is pinned, not empty, or not a directory.
- A `.conflict-<hex>` note.
- A note at or under a name that starts with `.okf-`, casefolded.
- A note with no `_id` (`IMPORT_MISSING_ID`).
- An entry that is not a regular file or a directory.
- A bundle with `.okf-encrypted`, without `--encryption-key` (`IMPORT_ENCRYPTION_KEY_REQUIRED`).

During and after the import:

- import first creates the claim file `okf-import-claim` in `<new-dir>` with an exclusive open. A second import refuses with `IMPORT_DIR_CLAIMED` and removes nothing.
- Import-mode ingest reads every `.md` file, dot segments included, except `index.md` and `log.md`. It ignores the manifest and `.okf-pending.json`, and treats every `_rev` as absent (`base: null`).
- The notes that a materialize of the new vault writes must equal the notes of the bundle, byte for byte, without the `_rev` lines. A difference fails with `IMPORT_FIDELITY`, and the error lists each one.
- On a failure, import removes what it created. A `<new-dir>` that existed stays, empty.

The new vault:

- A writer keypair MUST NOT recur across generations. The store derives the writer cores under the namespace `generation`: `'root'`, or `sha256(predecessorKey bytes)`.
- `--predecessor` records `predecessorKey`, unsigned and never verified. Consumers MUST treat cross-generation identity as trusted-operator scope. A joiner needs the new `okf-vault.json` to derive the namespace.
- `--metadata` carries `limits`, `rate` and `schemaVersion`, never the `swarm` allowlist. The invite lists only the swarm key of the peer that ran the import, and an indexer admits each writer again.

### What the bundle cannot hold

- The bundle omits a scalar `null`, writes only the first `type` value, and writes a reference or an object as a string.
- Two paths that fold together (NFC, then lowercase) are one path on a case-insensitive file system.
- materialize reads back each note and lists each difference from the view in `report.lossy`, as `{ id, path, key, before, after }`.
- `auto-okf materialize` warns for each entry and exits `1`. The operator fixes each value in the vault before the import.

## 11. Invariants

Each invariant has at least one test.

- I1: apply is a pure function of the linearized op sequence. It reads no clock, no randomness and no peer-local state.
- I2: peers that exchanged all ops have bit-identical views, by a hash of the full range scan.
- I3: a rebuild from scratch equals the incremental view.
- I4: the effect of no op disappears without a flag. A `wanted/` entry is demand, not loss.
- I5: after a concurrent add and a remove that did not observe it, the tag is present.
- I6: the result of a register depends only on the linearized order.
- I7: siblings on one non-null base stay until `ResolveConflict`. A `wanted/` entry clears when a concept lands on its path. A `pathcollision` flag clears when the loser gets a free path.
- I8: `path/`, `link/`, `bl/`, `wanted/`, `wantedrank/` and `revbybase/` derive from `c/` alone at every quiescent point. The `path/` winner comes from the `ord` in `c/<id>/path`.
- I9: converged peers write byte-identical bundles.
- I10: an op that governance rejects never changes `c/`, and the partition into applied and rejected ops is replay-stable.
- I11: a generation keeps the `_id`, `type`, fields, tags, path and head body of every live concept, byte for byte, except what the bundle cannot hold (§10).

## 12. Non-goals (v1)

v1 has no merge policy per key, no atomic subtree move, no text CRDT for bodies and no HTTP API.

## 13. Deliverables

The packages are `@auto-okf/core` (ops, apply, keyspace), `@auto-okf/store` (the vault on autobee, metadata, governance, replication, backpressure), `@auto-okf/faces` (materialize, ingest, import) and `@auto-okf/cli` (the `auto-okf` command).

## 14. Acceptance

I1 to I11 each pass. A generation round-trips a bundle byte for byte, without the `_rev` lines, `index.md` and `log.md`, which re-derive.
