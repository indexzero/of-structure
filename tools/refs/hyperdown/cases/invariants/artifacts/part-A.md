---
source_repo: "indexzero/hyperdown"
source_before: "42278d5"
source_after: "d156bbe71662ceddec7ad3be166a89d86ea04ef5"
---

## 0. Role and ground rules

auto-okf is a multi-writer store for OKF bundles on autobee. `@auto-okf/*` packages MUST NOT import from `@autovault-ld/*`. okf holds its own copies of `keyspace.js`, `canonical.js` and `revhash.js`.

## 1. Primary sources

`okf/store/package.json` pins autobee at exactly `2.12.1`, corestore at `7.16.1` and hyperswarm at `4.17.0`. apply uses this hyperbee2 surface of the view: `get`, `write()` batches with `tryPut`, `tryDelete` and `flush`, and `createReadStream`.

## 2. Architecture: the log is the source of truth

The op log on autobee, one core per writer, is the source of truth. The bundle and the view are projections, and neither is authoritative. Bundle edits enter the log as ops (§9), and a converged view can write the bundle again byte for byte.

## 3. Op schema

hyperschema and hyperdispatch generate the codec, committed under `spec/`. The wire contract is append-only: no command id and no field is ever reordered or removed.

```
id  wire name          op               fields
 0  create-concept     CreateConcept    id?, path, type            no id: mint. id: adopt (§6)
 1  set-field          SetField         id, key, value             LWW array register (§5)
 2  add-tag            AddTag           id, value                  OR-set add on `tags` (§5)
 3  rem-tag            RemTag           id, value, tags[]          OR-set remove by cited tags (§5)
 4  set-body           SetBody          id, base?, text            immutable revision (§5)
 5  set-path           SetPath          id, path                   rename (§7)
 6  delete-concept     DeleteConcept    id                         tombstone (§8)
 7  undelete-concept   UndeleteConcept  id
 8  resolve-conflict   ResolveConflict  id, keep, supersede[], text?   (§5)
 9  add-writer         AddWriter        key, indexer, swarmKey?    governance (§8)
10  remove-writer      RemoveWriter     key
11  set-writer-policy  SetWriterPolicy  key, namespacePrefixes[], rateCeiling

Every op also carries `clock` and `at`.
```

- The seq of an op is the position of its node in its writer's core, `node.length - 1`: unforgeable, and the same on every peer.
- apply MUST take the seq from the position for every node, accepted or rejected, and records seq plus one in `seen/<writerKey>`.
- An empty block takes a position and never reaches apply, so seqs can have gaps.
- For a node without a positive integer `length`, apply throws and autobee closes.
- The tag (opId) is `writerKey || seq` in hex, the seq in minimal lowercase hex. apply derives it from the node, never from the payload.
- `clock` is the writer's vector clock: the op's own position, and the last folded position (`seen/` minus one) of each writer that §8 names.
- `at` is the writer's wall-clock milliseconds at append. It is never an input to merge, order or conflict detection, and is the sole source of the `log.md` date headings. A missing or garbage `at` is no rejection, and materializes as `1970-01-01`.
- Every string is NFC-normalized before keying, hashing or comparison.
- apply rejects an undecodable or oversize op into `flag/rejected/<writerKey>/<seq>`. apply MUST NOT throw.
- The limits, in fixed check order, with one recorded reason:

```
1  op     at most 64 KiB (65536 bytes)   before decode
2  path   at most 1024 bytes             after decode
3  path   at most 64 deep                after decode
```

## 4. View keyspace

Escaping is mandatory: no user string goes raw into a key.

```
c/<id>/meta                    { type, created: tag, deleted?: tag }
c/<id>/f/<key>                 field state: LWW array register, or OR-set element map
c/<id>/path                    current path { path, tag, ord }. ord is the global
                               apply ordinal (the count of nodes linearized so
                               far) at which the path was set
c/<id>/body                    head revision pointer (revHash)
c/<id>/rev/<revHash>           immutable revision { base, text, writer, at }
revbybase/<id>/<base>/<rev>    revisions by base, derived from c/<id>/rev/
path/<path>                    the id that holds the path
link/<from-id>/<to-path>       outbound links, extracted from the body (§9)
bl/<to-id>/<from-id>           backlinks, resolved links only
wanted/<path>/<from-id>        demand: one key per unresolved referrer. Not a flag
wantedrank/<inv-count>/<path>  rank of wanted paths, rewritten when a referrer
                               count changes. inv-count = MAX - count as a
                               16-digit zero-padded decimal, MAX = 10^16 - 1,
                               so an ascending scan gives the most wanted first
log/<ordinal>                  narration records for log.md (§9)
flag/<family>/...              conflict, clobber, staletag, pathcollision,
                               writeafterdelete, undelete, rejected, squat
seen/<writerKey>               last folded position + 1 (§3)
gov/writer/<key>               { indexer, namespacePrefixes, rateCeiling, swarmKey? }
gov/removed/<key>              revocation clock and seqAtRemoval (§8)
rate/<writerKey>               token-bucket state (§8)
```

The I2 view hash includes the bookkeeping families `seen/`, `rate/`, `revbybase/` and `wantedrank/`, and materialize excludes them.

## 5. Merge semantics: fixed defaults

The rules are frozen.

- Only `tags` is an OR-set. Concurrent adds union, and an add wins over a concurrent remove that did not observe it.
- A `RemTag` cites every observed tag of the value, which the client computes. Citing an already-removed tag is a no-op, so concurrent removes never flag.
- Citing a never-observed tag has no effect, and apply records it once under `flag/staletag/<id>/<value>/<tag>`.
- Every other frontmatter key is an LWW array register under linearization order, and its value is a canonical array. An empty state materializes as the key omitted. A supersession by another writer with a different value writes `flag/clobber/<id>/<key>/<tag>`.
- apply rejects `reserved-key` a `SetField` whose `key`, after NFC, is exactly `tags`, `_id` or `_rev`. `_id` and `_rev` are never fields.
- materialize emits the first element of the `type` register as the scalar `type`. apply rejects `empty-type` a `SetField` on `type` with an empty array or a sole empty string. No accepted op makes `type` empty.

Every `SetBody` makes an immutable revision, keyed by its revHash:

```
revHash = SHA-256( len(base) || base || len(text) || utf8(NFC(text)) )

len()      an 8-byte big-endian length
base       the 64-character lowercase hex string
null base  encodes as len(0), eight zero bytes
```

- Two revisions on the same non-null base are siblings: apply keeps both, under exactly one `flag/conflict/<id>/<a>/<b>`.
- A `SetBody` with a null base cites the head, if one exists.
- A `SetBody` whose base is absent from `c/<id>/rev/` is stored and flagged `flag/conflict/<id>/<head>/<new>`, with `-` for no head. It never becomes head until a `ResolveConflict` selects it.
- apply rejects `bad-resolve` a `ResolveConflict` unless `keep` and every `supersede` entry exist under `c/<id>/rev/` and at least one cited flag is open. So the first valid resolve wins.
- A valid one makes `keep` the head and clears the cited `flag/conflict` entries, which nothing else clears. With `text`, apply synthesizes one revision with `base = keep` as the new head.

## 6. Identity: `_id` and `_rev`

`_id` is the stable identity of a concept, set exactly once. A tombstone keeps it.

- A `CreateConcept` with no `id` mints: the `_id` is the tag of the creating op.
- A `CreateConcept` with an `id` adopts it. An adopted id MUST match `^[0-9a-f]{2,128}$` after NFC.
- apply rejects `duplicate-id` an adoption of an id that is already in `c/`. Creation never updates.
- For a mint whose tag is already in `c/`, apply mints the fallback id below instead, with the smallest `k >= 1` that gives an unseen id, and records the permanent `flag/squat/<squatted-id>/<tag>`.
- apply rejects `mint-collision-risk` an adopted id that equals a 64-hex writer key, or whose `writerKey` prefix is a current or former writer with `seq >=` the `seen/` value of that writer.
- apply policy-checks an op on an existing concept against the concept's current path, never an op-claimed path.
- `_rev` is the revHash of the body head at materialize. On ingest, the `base` of a `SetBody` is the `_rev` of the file.
- For a file without `_rev`, the `base` is the current head, or null if no revision exists.
- The frontmatter order is `_id`, `_rev`, `type`, then the other keys, canonically sorted.

```
fallback id = SHA-256( writerKey || seq || k ), as 64 hex

writerKey  the raw 32 bytes
seq, k     u64 LE
```

## 7. Paths, renames, collisions

`path` is an LWW register on the concept, not identity. A path is NFC-normalized and stored without the `.md` suffix. Reservation and collision checks compare casefolded, NFC-normalized components.

apply rejects `reserved-path` a path whose terminal component casefolds to `index` or `log` or matches `\.conflict-[0-9a-f]{8,}$`. It rejects `unsafe-path` a path that is absolute or escapes the bundle root.

- A rename and a concurrent edit merge: the edit targets the `_id`.
- Of two concurrent renames, the linearization winner holds, and apply records the loser in `flag/clobber/<id>/path/<tag>`.
- Of two concepts on one path, the first wins: the claim with the lower `ord` (§4) holds `path/<path>`.
- The loser is flagged `flag/pathcollision/<path>/<loser-id>` and materializes at `<path>.conflict-<first-8-hex-of-SHA-256(_id)>`. Two losers of one path that collide on 8 hex take the full 64 hex. materialize MUST NOT emit two concepts to one file.
- The flag clears when the claim of the loser stops colliding.
- apply detects casefold collisions on every peer and platform. The loser is flagged and materialized the same way, and keeps `path/<its exact path>`.
- Subtree moves do not exist in v1. A directory move is one `SetPath` per concept, with no atomicity.
