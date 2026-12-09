# PQC Risk DB

Source-backed data on cryptographic risks for scanners and researchers. Each assessment applies to a specific use, set of parameters, security property, and attack model. Evidence records identify the original documents and where to look.

## Query the data

From the repository root, using Node.js 24:

```sh
npm ci --ignore-scripts
npm run --silent lookup -- --view risk sha1-signature-hash
```

The SHA-1 result reports `weak` for collision resistance in digital signatures. In each assessment, read `scope` and `missing_information` together with `risk_level`. Follow `claim_ids` to the claims, then `evidence_ids` to the original URL and locator. HMAC-SHA1 currently returns `unrecognized` and does not inherit the signature assessment.

```sh
npm run --silent lookup -- --view risk rsa-signature-fips186
npm run --silent lookup -- --view policy rsa-signature-fips186
npm run --silent lookup -- ES384 iana.jose.alg
npm run --silent export:public > /tmp/pqc-risk-db.json
npm run check
```

Read `assessments` for the four [risk labels](METHODOLOGY.md#3-risk-labels-and-assessment-status). A reported `unknown` identifies a gap or unresolved conflict. A pure registry record has `not_applicable` and omits `risk_level`. Follow its `targets` and the query's `linked_entities` to see the scheme and its separately scoped assessments. The policy view provides institutional guidance with its own evidence and effective dates.

## Data and contributions

- [Reviewed YAML](data/reviewed/) is the data source. The [data contract](docs/DATA_CONTRACT.md) describes the records, queries, and deterministic exports.
- The [NIST IR 8547 source matrix](docs/IR8547_SOURCE_MATRIX.md) documents all 46 items in Tables 2–8 and links the institutional guidance checked on December 9, 2026.
- See [coverage](docs/COVERAGE.md) for the tracked standards, registry samples, and known gaps.
- See the [issue register](docs/KNOWN_ISSUES.md) for confirmed assessment and data-contract findings.
- Follow the [contribution guide](CONTRIBUTING.md) to submit evidence or report a [data correction](.github/ISSUE_TEMPLATE/data-correction.md).
- See the [license status](LICENSE_POLICY.md) for project and third-party material.
