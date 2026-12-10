# PQC Risk DB

> **Branch status (`feat/schema-0.5.0`):** Documentation on this branch reflects the finalized target design for Schema `0.5.0` / Methodology `0.3.0`. Schemas, vocabularies, scripts, and reviewed YAML are pending migration from `0.4.0` / `0.2.0`.

Source-backed data on cryptographic risks for scanners and researchers. Each assessment applies to a specific use, parameter set, security property, attack model, and decision-relevant condition, with direct links to primary evidence.

## Query and export the data

From the repository root, using Node.js 24:

```sh
npm ci --ignore-scripts
npm run --silent lookup -- --view risk sha1-signature-hash
```

The SHA-1 result reports `weak` (`R16-A` / `R16-B`) for collision resistance in digital signatures. In each derived assessment, inspect `scope`, `rule_ids`, `security_level` (when present), `parameter_rule_ids` (when conditional), and `missing_information` alongside `risk_level`. Follow `claim_ids` to the claims, then `evidence_ids` to the primary URL and locator. `HMAC-SHA1` currently returns `unrecognized` and does not inherit the signature assessment.

```sh
npm run --silent lookup -- --view risk rsa-signature-fips186
npm run --silent lookup -- --view policy rsa-signature-fips186
npm run --silent lookup -- ES384 iana.jose.alg
npm run --silent export:public > /tmp/pqc-risk-db.json
npm run check
```

Read `assessments` against the [classification methodology](METHODOLOGY.md#3-risk-labels-and-assessment-status) (`0.3.0`):

- `risk_level` is `weak`, `quantum-vulnerable` (`M-QV-001` for known effective quantum attacks; `M-QV-002` for ratings explicitly below NIST PQC Category 1), `quantum-safe` (`M-QS-001`), or `unknown` (for `needs_parameters`, `needs_context`, `unassessed`, or `disputed`).
- `assessment_status: not_applicable` omits `risk_level`; this applies both to pure `registry_mapping` records (follow `targets` and `linked_entities` for the bound scheme's separately scoped assessments) and to scoped `assessment_gaps` marking a mechanism as inapplicable (for example, non-CBC cipher suites for a CBC-only attack).
- The `policy` view returns `institutional_stances` in their original wording with supporting claims and primary evidence.

## Data architecture and contributions

- [Reviewed YAML](data/reviewed/) is the lean single source of truth (facts in `source_statement`, lean rule links in `classification_mapping`, canonical IDs in `data/vocabulary/`). `export:public` and `export:data` compile deterministic JSON with materialized mapping scopes, evidence links, derived `assessments`, and vocabulary definitions. See the [data contract](docs/DATA_CONTRACT.md) (`0.5.0`).
- The [NIST IR 8547 source matrix](docs/IR8547_SOURCE_MATRIX.md) documents all 46 items in Tables 2–8 and links the institutional guidance checked on December 9, 2026.
- See [coverage](docs/COVERAGE.md) for tracked standards, registry samples, and known gaps.
- See the [issue register](docs/KNOWN_ISSUES.md) for confirmed assessment and data-contract findings.
- Follow the [contribution guide](CONTRIBUTING.md) to submit evidence or report a [data correction](.github/ISSUE_TEMPLATE/data-correction.md).
- See the [license status](LICENSE_POLICY.md) for project and third-party material.
