---
source_repo: "indexzero/hyperdown"
source_before: "42278d5"
source_after: "d156bbe71662ceddec7ad3be166a89d86ea04ef5"
title: "Places that cite the SPEC for a rule the SPEC never stated"
count: 41
source: "the three editors of INVARIANTS.md, part A, B and C"
---

# Rules that live only in code

Each place below cites a SPEC section. The old SPEC did not state the rule
in that section, so INVARIANTS.md does not state it either. The code is
the only statement of each one.

## Rejection reasons that the SPEC never named

- `okf/core/lib/apply.js:324`, `okf/core/test/apply/paths.test.js:59`: `oversize-op`, `oversize-path`, `depth-exceeded`. The SPEC gave the limits and their order, not the names.
- `okf/core/lib/ops.js:77`, `okf/core/test/codec.test.js:68`: `unknown-msgid`, `undecodable`, and "decode never throws".
- `okf/core/lib/apply.js:262`, `:414`: `apply-error`.
- `okf/core/lib/apply.js:726`, `okf/core/test/canonical.test.js:19`, `:38`: `bad-value`.
- `okf/core/test/apply/conflicts.test.js:141`: `bad-base`.
- `okf/core/test/apply/identity.test.js:70`, `okf/faces/test/import.test.js:307`: `bad-id`.
- `okf/core/lib/ops.js:101`: a missing or malformed clock is rejected `forged-clock`.

## Rules of apply

- `okf/core/lib/apply.js:124`: the namespace policy of §8. Prefix matching by path segment after NFC, and an empty list matches every path.
- `okf/core/lib/apply.js:138`: what "strictly precede" means for two clocks.
- `okf/core/lib/apply.js:628`, `okf/core/test/apply/governance.test.js:321`: the order of the checks inside one op.
- `okf/core/lib/apply.js:639`: policy checks the claimed path of a creation.
- `okf/core/lib/apply.js:966`: an undeleted concept claims its path again with a new `ord`.
- `okf/core/lib/apply.js:104`, `okf/core/test/apply/paths.test.js:46`: a backslash, a drive letter and an empty or dot segment are `unsafe-path`.
- `okf/core/lib/apply.js:86`: one trailing `.md` is stripped, without regard to case.
- `okf/core/lib/apply.js:723`, `okf/core/schema/build.js:43`, `okf/core/lib/canonical.js:187`: `SetField.value` is any JSON, and a canonical array is sorted by byte form with no repeats.
- `okf/core/schema/build.js:20`, `okf/core/test/codec.test.js:89`, `okf/store/README.md:215`: the wire form of the clock.
- `okf/harness/lib/coherence.js:7`, the header of `okf/core/lib/keyspace.js`: the escape scheme of keys.

## Rules of links

- `okf/core/test/links.test.js:145`, `:160`, `okf/core/lib/links.js:36`: a target that normalizes to the bundle root, or that is only `.md`, gives no link.
- `okf/core/test/links.test.js:151`: `.md` is stripped in any case.
- `okf/core/test/links.test.js:46`, `:51`: labels match without case, and the first definition wins.

## Rules of the store

- `okf/store/lib/metadata.js:73`, `:163`, `:164`, `okf/store/README.md:114`, `okf/examples/slop-archive/archive.js:80`: the field `appendOnly`, its value `true`, and a tampered document that refuses to open.
- `okf/README.md:110`, `okf/store/lib/bundle.js:678`: the code `VAULT_NOT_WRITABLE`.
- `okf/store/lib/bundle.js:755`, `okf/store/README.md:316`: `VAULT_REVOKED`.
- `okf/store/test/swarm.test.js:3`: the announce topic `sha256('auto-okf/2' ‖ db.discoveryKey)`.
- `okf/SECURITY_MODEL.md:68`, `okf/store/test/metadata.test.js:370`: the new vault of a generation has a new vault key.

## Rules of materialize, ingest and import

- `okf/faces/test/generation.test.js:215`: ordinary ingest ignores every dot path.
- `okf/faces/lib/materialize.js:120`: ingest keeps only string tags.
- `okf/faces/lib/yaml.js:157`: a Date becomes an `xsd:dateTime` string.
- `okf/faces/lib/yaml.js:103`: the exact layout of a note.
- `okf/faces/README.md:104`: the file name `.okf-manifest.json`.
- `okf/faces/README.md:296`: the code `IMPORT_DIR_NOT_EMPTY`.
- `okf/faces/lib/materialize.js:273`, `okf/faces/README.md:337`: `report.ok` does not read `report.lossy`.
- `okf/cli/README.md:193`: exit 1 comes before exit 3.
- `okf/faces/test/ingest.test.js:235`: materialize never writes a double `.conflict-` suffix.

## Statements about the SPEC that were false

- `okf/README.md:199`: "SPEC §11 maps each invariant to the suite". §11 held no mapping.
- `okf/SECURITY_MODEL.md:625`: "no read ACL finer than the vault" as a non-goal of §12. §12 did not have it.

## Places where the code and the SPEC disagreed

- `okf/core/test/apply/identity.test.js:22`: the code protects the future mints of any key with a `seen/` value. The SPEC said "a current or former writer". INVARIANTS keeps the SPEC wording.
- `okf/faces/lib/view.js:76`: the code uses `meta.type` as a fallback for corrupt state. The SPEC said that materialize never reads `meta.type`. INVARIANTS states only the first-element rule.
- `okf/core/test/apply/merge-fields.test.js:83`, `okf/core/lib/apply.js:632`: a `CreateConcept` with an empty type is rejected `empty-type`. The SPEC named only the `SetField` case.

## Dead links

- `okf/README.md:84` links to `./SPEC.md`.
- `okf/faces/README.md:139-147` cites three subheadings of §9 that INVARIANTS folds into "Ingest".
