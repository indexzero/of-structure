---
source_repo: "indexzero/hyperdown"
source_before: "42278d5"
source_after: "d156bbe71662ceddec7ad3be166a89d86ea04ef5"
---

## 8. Governance and the append-only guarantee

### Append-only

Append-only is a constant of the vault metadata. `init` writes it, open loads it, and no op can represent it. The wire contract holds no op that destroys bytes.

- `DeleteConcept` writes a tombstone. The concept leaves materialize, `index.md` and `path/`, and its bytes and `_id` remain.
- `UndeleteConcept` restores the concept and writes the audit record `flag/undelete/<id>/<tag>`.
- A write to a tombstoned concept lands, and apply flags it `flag/writeafterdelete`.

### Governance ops

`AddWriter`, `RemoveWriter` and `SetWriterPolicy` need an indexer issuer. apply reads `gov/writer/<issuer>` at the linearized position of the op, and rejects any other issuer `policy-governance`. apply also rejects these ops:

- A `RemoveWriter` that leaves zero indexers (`policy-governance`).
- An `AddWriter` with `indexer: false` that demotes the last live indexer (`policy-governance`).
- An `AddWriter` whose key is not 32 bytes (`bad-writer-key`).
- An `AddWriter` whose `swarmKey` is not 32 bytes (`bad-swarm-key`).

A rejected governance op changes no `gov/` key. An accepted `AddWriter` stores its `swarmKey` on `gov/writer/<key>`, and the swarm firewall of every peer admits that key.

The key of the vault creator is the genesis indexer. apply seeds its record with no `swarmKey`, and the invite binds the swarm key of the creator to `genesisKey`. A folded `RemoveWriter` takes the swarm key of the removed writer out of the allowlist of every peer.

### Revocation

Revocation is causal and in-band, never positional. For a `RemoveWriter`, apply records in `gov/removed/<key>` the clock of the op and `seqAtRemoval`: the entry of that clock for the removed writer, or -1 with no entry.

apply runs the revocation check only where `gov/removed/<key>` exists at the linearized position of the op, so it binds only ops that sort after the removal. It rejects two kinds of op from the removed writer `revoked`:

- An op with a seq above `seqAtRemoval`, whatever its clock claims.
- An op at `seq <= seqAtRemoval` whose clock does not strictly precede the revocation clock. The test compares every entry.

These rules support the check:

- apply rejects an op whose self entry in the clock does not equal its seq (`forged-clock`).
- The store puts into each clock the self entry, an entry for each writer with a `gov/writer` record, and no other key.
- apply never deletes a `gov/writer` record, so a revoked writer stays in the clock.
- apply never calls `host.removeWriter`, so each node of a revoked writer keeps linearizing on every peer.
- An accepted `AddWriter` that names a revoked writer deletes `gov/removed/<key>`.

**Revocation stops cooperating clients only. A revoked key with a modified client can keep writing until the next generation. Quorum-signed revocation epochs are the planned fix.**

### The grant, and admission before effect

apply MUST call `host.addWriter(key, { weight: 0 })` for every `AddWriter` op that it folds, accepted or rejected, before every check that can reject the op. A reorder can change the outcome of those checks. apply grants only a 32-byte key.

The grant makes the key an autobee writer, so its nodes reach apply. Membership comes only from `gov/`: only an accepted `AddWriter` writes `gov/writer/<key>`.

The ops of a writer take effect only after the `AddWriter` of an indexer admits its key. Genesis alone needs no `AddWriter`. apply rejects each op of a writer with no `gov/writer` record at the linearized position of the op:

- A content op is rejected `not-a-writer`. It takes no rate token and changes no `c/` key.
- A governance op is rejected `policy-governance`.

The store refuses an append until `db.writable` is true, that is until autobee adds the writer. `db.writable` is not membership: a rejected `AddWriter` or a forged approval makes a key writable, and apply then rejects each op of that key.

### Order, rate limit and encryption

Every writer has weight 0, so autobee orders nodes by timestamp, then writer key, then length. A writer stamps a node with its own wall clock, so a slow clock loses each LWW race (§5). A peer does not process a node whose timestamp is more than two hours past its own clock, and autobee bounds no timestamp in the past. The op field `at` orders nothing.

The rate limit is a token bucket per writer:

- The ceiling is the `rateCeiling` of the `gov/writer` record, else `rate.defaultCeiling`, 1024 by default.
- A bucket starts full at admission, and the bucket of genesis at its first op.
- An accepted op of an indexer takes one token and adds one to every bucket, up to its ceiling.

okf supports `encryptionKey`, end to end.
