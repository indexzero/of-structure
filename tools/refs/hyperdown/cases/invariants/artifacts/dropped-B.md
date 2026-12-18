---
source_repo: "indexzero/hyperdown"
source_before: "42278d5"
source_after: "d156bbe71662ceddec7ad3be166a89d86ea04ef5"
---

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
