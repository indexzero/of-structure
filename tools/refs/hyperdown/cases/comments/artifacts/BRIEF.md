---
source_repo: "indexzero/hyperdown"
source_before: "69e1eb5"
source_after: "94a4fa3"
task: "Cut the comments of okf in hyperdown to what the code cannot say, in Simple Technical English"
repo: "/Users/cjr/Git/indexzero/hyperdown-worktrees/feat-okf-autobee-v2"
branch: "feat/okf-autobee-v2, head 69e1eb5, base main"
skills:
  - "/Users/cjr/Git/indexzero/hyperdown-worktrees/feat-okf-autobee-v2/.claude/skills/elements-of-structure/SKILL.md"
  - "/Users/cjr/Git/indexzero/hyperdown-worktrees/feat-okf-autobee-v2/.claude/skills/simple-english/SKILL.md"
tools: "/Users/cjr/Git/indexzero/of-structure-worktrees/tools/tools/bin"
checker: "/Users/cjr/Git/indexzero/orckits/indexzero/hyperdown/2026-10-autobee2/sslop/S-000/comments/same-code.mjs"
---

# Brief: cut the comments of okf

You edit the comments of the files your prompt lists, and nothing else.
Two skills govern the work. Read both SKILL.md files named above, once.
Then read nothing else for context: this brief holds the terms, the
document map and the rules you need. Do not open `okf/SPEC.md`,
`okf/GLOSSARY.md`, `okf/SECURITY_MODEL.md` or `okf/DEVIATIONS.md`, except
to confirm one heading before you point at it.

## 1. What a comment must earn (Elements of Structure)

Apply two tests to every comment.

1. Deletion test. Strike the comment and read the code again. If nothing
   is missing, delete the comment.
2. Converse test. Can a maintainer break the claim of this comment and
   not notice? If yes, the comment is a cliff sign. Keep it, shorter, at
   the line it governs.

Before you cut or keep a comment, ask: why does this comment exist, and
what purpose does it serve? These are the purposes that earn a comment,
ranked from the most valuable to the least. When you must cut, cut the
lowest-ranked reason first. When two comments serve the same purpose for
the same fact, keep one.

1. A cliff sign: an invariant, an order rule or a trap, at the line it
   governs, with what breaks if it is broken.
2. An interface contract: the preconditions, the return shape, when a
   promise settles, who owns a resource.
3. The reason that the simpler code is wrong, when the code does not
   show it.
4. A named limit: a failure mode that the design accepts.
5. In a test, why the test fails if the behavior regresses.
6. In a test, the reason for a setup that the code does not explain.
7. A pointer to the home of a design fact, such as `See SPEC §8.`
8. A JSDoc type tag.
9. A label that orients the reader in a long file.
10. A restatement of the code, or a narration of it. This earns nothing.
    Always cut it.

No file has a ratio target. A comment that serves a purpose above stays,
whatever the ratio of the file.

Keep, shortened:

- A cliff sign: an invariant, an order rule or a trap, at the line it
  governs, and what breaks if the rule is broken.
- An interface contract on an exported function or class: what a caller
  can rely on and must guarantee. Preconditions or silence.
- A named limit: a failure mode the design accepts.
- The reason that the simpler code is wrong, when the code does not show
  it.
- JSDoc type tags (`@param {T}`, `@returns {T}`, `@typedef`). Keep the
  types, shorten the prose.
- In a test: why the test fails if the behavior regresses, and the reason
  for a setup that the code does not explain (a delay, an order, a second
  peer).

Cut:

- Orchestration ids: `D-047`, `D-060 F03`, `T25`, `G33`, `G3-P5`, `AD7`,
  `R2-01`, `Q-004`, and issue numbers such as `#59`. Delete the id. If the
  id stood for a reason, write the reason in a few words.
- Line-number citations into any file: `index.js:95`, `:134`,
  `lib/writers.js:808-829`. Name the symbol instead: the function, the
  method, the field or the option. Find it in the cited file, for example
  under `okf/store/node_modules/autobee/`. Never invent a name. If you
  cannot find the symbol, name the file only, or delete the citation.
- History: what the code did before, which review found a bug, which
  round fixed it. Git holds that.
- A comment that restates the next line.
- Narration: a step-by-step account of the body.
- An essay: a block that repeats a design that a document holds. Replace
  it with its cliff signs and one pointer, such as `See SPEC §8.` The
  map in section 4 tells you which section holds what.
- Lists of tests in product comments ("New test: ...").

One fact, one home (Rule 15). These facts appear in several files. The
listed file is the home. The other files drop the fact, or point to the
home in a few words.

| Fact | Home |
|---|---|
| What apply accepts, rejects and grants | `okf/core/lib/apply.js` |
| How the store uses autobee: options, weights, host calls, replication, swarm, firewall | `okf/store/lib/bundle.js` |
| Why okf relies on each autobee behavior, with autobee source citations | `okf/DEVIATIONS.md`, section "Substrate behaviour that okf relies on"; point, do not repeat |
| seq is the position of the node in the core of its writer | `SPEC §3`, as a pointer |
| Validation of metadata and of the boot configuration | `okf/store/lib/metadata.js` |
| Writability (`assertWritable`) | `okf/store/lib/bundle.js` |
| Ingest, its preflight, its pending record and the watcher | `okf/faces/lib/ingest.js` |
| Import and generations | `okf/faces/lib/import.js`, and `SPEC §10` for the design |
| The trust model and the eviction ladder | `okf/SECURITY_MODEL.md`, as a pointer |

A test can name the rule that it tests and point to where the rule
lives. It does not repeat the rationale.

## 2. How to write the comments that stay (Simple English)

Comments are descriptive text. Apply these rules to every comment you
keep or rewrite:

1. Sentences of 25 words or fewer. One claim per sentence.
2. Simple tenses and active voice. Name the actor: "apply rejects the
   op", not "the op is rejected". No present perfect.
3. Modals: can, will, must. Never should, would, may, might, could.
4. Complete grammar: articles, "that", no contractions.
5. No semicolons and no em dashes. Write two sentences, or name the
   relation ("because", "so", "but").
6. One word, one meaning. Use the terms of section 3, and no synonyms
   for them. Use "make sure that" for check, verify, confirm, validate,
   ensure. Use "configuration" for config, settings, options.
7. State the fact, not its importance. Delete: simply, just, robust,
   crucial, "in order to", "note that", "it is worth noting".
8. A warning puts the condition or the command first, then the risk:
   "Do not call `host.removeWriter`. The clock rule then cannot run on
   every peer."
9. Do not change code, identifiers, commands, flags, file paths, quoted
   errors or facts.

Possessives are good English: write "autobee's system" and "core's
apply", not "the system of autobee" or "the apply of core".

Match the comment markers of the file (`//` or `/** */`).

## 3. The terms, one meaning each

Use these words for these things, and no others.

| Term | Meaning |
|---|---|
| concept | one unit of knowledge, one markdown document in a bundle. It survives a rename. |
| `_id` | the stable identity of a concept. Minted once from the tag of the creating op, or adopted from a file. Never derived from path or content. |
| `_rev` | the revHash of the current head revision of a concept, in the frontmatter of its file. |
| revHash | SHA-256 over the base pointer and the NFC text of one body revision. |
| tag (opId) | the identifier of one op: `writerKey ‖ seq`. apply derives it from the node, never from the payload. |
| seq | the position of the node of an op in the core of its writer, `node.length - 1`. Same on every peer. Can have gaps. |
| position | the same thing as seq, said of a node. |
| `seen/<writerKey>` | the last folded position of that writer plus one. View state that apply writes for every node. |
| ordinal (`ord`) | the global apply count at which a path was set. Not seq. |
| clock | the vector clock in an op: the self entry and one entry per writer with a `gov/writer` record. Every entry is a position. |
| op | one semantic write appended to the core of a writer: CreateConcept, SetField, AddTag, RemTag, SetBody, SetPath, DeleteConcept, UndeleteConcept, ResolveConflict, AddWriter, RemoveWriter, SetWriterPolicy. |
| apply | the pure function that folds the linearized ops into the view. No clock, no randomness, no peer-local reads. |
| view | the key/value state that apply produces and peers converge on. |
| keyspace | the key layout of the view: `c/`, `path/`, `link/`, `bl/`, `wanted/`, `wantedrank/`, `log/`, `flag/`, `seen/`, `gov/`, `rate/`, `revbybase/`. |
| writer | a participant with one input core, identified by a public key. A writer is a member once an accepted AddWriter writes its `gov/writer` record. |
| indexer | a writer that can issue AddWriter, RemoveWriter and SetWriterPolicy. Not autobee's `isIndexer`, which is always false here. |
| genesis | the creator of the vault, the first indexer, seeded without an AddWriter. |
| grant | the call `host.addWriter(key, { weight: 0 })` that apply makes for every AddWriter it folds, accepted or rejected. A grant makes a key an autobee writer. It gives no membership. |
| admission | an accepted AddWriter from an indexer. It writes `gov/writer/<key>`. Only then do the ops of that writer take effect. |
| membership | having a `gov/writer` record. Decided by apply, in `gov/`. Not `db.writable`. |
| weight | the autobee standing of a writer. Every okf writer stands at 0, genesis too. |
| revocation | a RemoveWriter that writes `gov/removed/<key>` with the clock of the removal and `seqAtRemoval`. apply rejects a later op of that key as `revoked`. |
| `seqAtRemoval` | the last position of the removed writer that the remover had folded. |
| rejection | apply records an op it does not accept under `flag/rejected/<writerKey>/<seq>` with one reason: `not-a-writer`, `policy-governance`, `revoked`, `forged-clock`, `reserved-key`, `reserved-path`, `unsafe-path`, `duplicate-id`, `mint-collision-risk`, `bad-resolve`, `empty-type`, `oversize-op`, `bad-writer-key`, `bad-swarm-key`. |
| flag | a view record under `flag/` that says something needs attention. Families: conflict, clobber, staletag, pathcollision, writeafterdelete, undelete, rejected, squat. |
| `wanted/` | the demand index of link targets that do not resolve. Not a flag. |
| LWW register | a value where the last write in linearization order wins. Every frontmatter key except `tags`, and `path`. |
| OR-set | the merge rule of `tags`: concurrent adds union, a remove cites observed tags. |
| revision | one immutable body version under `c/<id>/rev/<revHash>`, with its base. |
| head | the current revision of a concept. |
| base | the revision that a SetBody cites. A null base with a head present cites the head. |
| conflict | two revisions that cite the same non-null base. Cleared only by ResolveConflict. |
| mint | to create an `_id` from the tag of the creating op. |
| adopt | to create a concept with an `_id` that a file supplies. |
| squat | a mint whose derived id is already taken. apply mints a fallback id and records `flag/squat`. |
| path | the location of a concept: flat, bundle-relative, an LWW register. Not identity. |
| conflicted copy | the file of a path collision loser, at `<path>.conflict-<8 hex>`. |
| casefold | NFC then lowercase. Collision checks compare casefolded paths. |
| rate ceiling, token bucket | the rate limit of a writer: one token per accepted indexer op, capped at `rateCeiling`, default 1024. |
| vault | the multi-writer store: autobee over corestore. The source of truth. |
| bundle | the directory of markdown files that materialize writes. A projection of the view, never authoritative. The code and the CLI say `face` and `<face-dir>` for the same thing. Keep those identifiers as they are. In prose, write bundle. |
| materialize | to project the view to a bundle: one file per live concept, `index.md`, `log.md`. Byte-deterministic. |
| ingest | to turn edits of files into the smallest set of ops. |
| watcher | the live ingest that watches a bundle directory. |
| emission manifest | the peer-local record of the paths and hashes that materialize last wrote. A file whose bytes differ from it is never deleted. |
| pending record | `<bundle>/.okf-pending.json`: the concept that an incomplete ingest gave a file with no `_id`. |
| oversize preflight | ingest refuses a file whose encoded set-body op exceeds `maxOpBytes`, before it appends anything. |
| generation | one vault, one key set, one log. The next generation is `materialize`, then `auto-okf import` into a new directory. |
| import | the command that creates a fresh vault from a bundle with `_id` adoption. It reads the bundle once and writes nothing to it. |
| predecessor | the vault before a generation. `--predecessor` records its key as `predecessorKey`. |
| fidelity check | import compares the notes that the new vault would write with the notes of the bundle, byte for byte, without `_rev`. |
| lossy report | `report.lossy` of materialize: each value that the bundle cannot hold, paths that fold together included. |
| claim file | `okf-import-claim`, which one import holds in `<new-dir>` with an exclusive open. |
| metadata | `okf-vault.json`: the constants of a vault. `appendOnly`, `limits`, `rate`, `schemaVersion`, `generation`, `predecessorKey`, `swarm`. Version 2 is a closed document. |
| invite | the metadata file that a joiner needs. |
| swarm key | the persistent key pair of a store for the swarm, `store.createKeyPair('auto-okf/swarm')`. |
| allowlist | the swarm keys that the firewall admits: `metadata.swarm.allow`, the `swarmKey` of each `gov/writer` record, and the local file `okf-swarm-allow.json`. |
| genesis key | `metadata.swarm.genesis`, the swarm key of the creator. A folded RemoveWriter of the creator cuts it. |
| firewall | the hyperswarm hook that admits only allowlisted swarm keys. |
| bootstrap | the private DHT node, `auto-okf bootstrap`. The public DHT needs `--public-dht`. |
| ban table | the bounded list, 64 entries, of peers that the firewall refused. |
| autobee | the multi-writer Hyperbee substrate, pinned at 2.12.1. Not autobase. |
| append-only | the metadata constant: no op reduces the log. DeleteConcept is a tombstone. |
| invariants I1 to I11 | I1 determinism, I2 convergence, I3 rebuild equivalence, I4 no silent loss, I5 OR-set law, I6 LWW law, I7 conflict lifecycle, I8 index coherence, I9 bundle determinism, I10 governance, I11 generation roundtrip. |

## 4. Where each design fact lives

Point with the section number. Confirm the heading with grep before you
point.

`okf/SPEC.md`:

| Section | Holds |
|---|---|
| §0 | ground rules, autobase forbidden, copy-don't-depend |
| §1 | the autobee contract and the pins: constructor options, apply, host, instance, corestore floor 7.12.6, hyperswarm 4.17.0 |
| §2 | the log is the source of truth, bundles are projections |
| §3 | op schema, clock, `at`, tag, seq as position, gaps, limits (64 KiB, path 1024 bytes, depth 64) |
| §4 | the view keyspace and the flag lifecycle |
| §5 | merge rules: OR-set tags, LWW registers, reserved keys, revisions, base discipline, ResolveConflict, `type` |
| §6 | `_id` and `_rev`, mint, adopt, squat, `duplicate-id`, `mint-collision-risk`, frontmatter order |
| §7 | paths: LWW, casefold collisions, conflicted copies, reserved names, `unsafe-path`, no directory moves |
| §8 | governance: append-only, indexer issuer, revocation and `seqAtRemoval`, re-admission, clock contents, the grant rule, admission before effect, timestamp order, rate limiting, encryption |
| §9 | materialize (`index.md`, `log.md`, YAML, emission manifest, atomic writes) and the ingest watcher (frontmatter diff, `_id` rules, conflicted copies, deletion order, tombstones, directory rescans, links, oversize preflight, pending files, path-scoped ingest, status vocabulary) |
| §10 | generations: materialize then import, refusals, the claim file, import-mode ingest, fresh keypairs, metadata, the fidelity check, cleanup, the lossy report |
| §11 | invariants I1 to I11 |
| §12 | non-goals and known limitations |
| §13 | deliverables |
| §14 | acceptance |

`okf/SECURITY_MODEL.md`: "The trust model", "The eviction ladder", "The
adversaries", "Defenses, all in apply", "The ingest boundary", "What the
substrate decides, and what okf decides", "The generation chain is
provenance, not proof", "Guaranteed versus best-effort".

`okf/DEVIATIONS.md`: "Substrate behaviour that okf relies on
(autobee@2.12.1)" holds every autobee internal that okf depends on, with
its source citation and the tests that cover it. A product comment that
explains an autobee internal points there instead.

## 5. Hard rules

- Comments only. Do not change code, strings, test names or the
  formatting of code lines. A test name that holds an id such as `D-060`
  is a string: leave it. You can delete whole comment lines, and the
  blank lines that a deletion leaves doubled.
- Touch only the files that your prompt lists. Never touch `vault-ld/`,
  `okf/core/spec/`, documents, or any `node_modules`.
- No git command that changes state: no add, commit, stash, checkout,
  restore, reset. Read-only git is fine.
- Do not run `pnpm test` or the harness. Other editors work in the same
  tree at the same time. `node --check <file>` is fine.
- Scratch files go under
  `/Users/cjr/Git/indexzero/orckits/indexzero/hyperdown/2026-10-autobee2/sslop/S-000/comments/<your-label>/`,
  never under /tmp.
- Do not read session transcripts.

## 6. Before you finish

Run these from the repo root and put the output in your report:

```sh
T=/Users/cjr/Git/indexzero/of-structure-worktrees/tools/tools/bin
node /Users/cjr/Git/indexzero/orckits/indexzero/hyperdown/2026-10-autobee2/sslop/S-000/comments/same-code.mjs HEAD <your files>
$T/comment-count <your files>
$T/comment-lint <your files>
```

`same-code.mjs` must print "code unchanged" for every file and exit 0.
If it does not, fix your edit. Each `Comments.LoadBearingLink`,
`Comments.LineNumber` and `Comments.Tombstone` finding that remains must
have a reason in your report. An `Essay` that remains must be a contract
that needs its length. Say why.

## 7. Report

Write the report in prose, in the style of section 2. Per file: comment
lines before and after, the kinds you cut, each finding that remains and
why it stays, and each fact that you turned into a pointer, with its
target.
