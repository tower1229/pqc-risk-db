# Contributing

> **Branch status (`feat/schema-0.5.0`):** Finalized target guide for Schema `0.5.0` / Methodology `0.3.0`. Current repository schemas, scripts, templates, and reviewed data on this branch remain at `0.4.0` / `0.2.0` pending migration.

Use the [data correction template](.github/ISSUE_TEMPLATE/data-correction.md) to report mistakes, missing conditions, revised sources, or disputes. Include the affected stable IDs, what the primary source states, and a locator a reviewer can reopen.

## Data contributions

Before editing or adding records, read the [data contract](docs/DATA_CONTRACT.md), [classification methodology](METHODOLOGY.md), and [source policy](SOURCE_POLICY.md#submit-and-review-changes). Start new candidates from the [entity](templates/entity.yaml) and [evidence](templates/evidence.yaml) templates:

- Record source-backed facts in `source_statement` claims and link `classification_mapping` claims through `source_claim_ids` without duplicating `scope`, `evidence_ids`, or long-form rationale in YAML.
- Reuse `active` terms from `data/vocabulary/attack-models.yaml` and `data/vocabulary/conditions.yaml` when applicable; justify any new vocabulary term in the review handoff.
- Record fixed intrinsic parameters once at top-level `parameters` with `parameter_claim_ids`, and use `parameter_rules` for measurable prerequisites rather than suppressing findings with `prerequisite` gaps.
- Write statements, conditions, and gaps in English while preserving exact official identifiers, titles, and status wording.

## Verification and pull requests

With Node.js 24, run:

```sh
npm ci --ignore-scripts
npm run check
```

For any schema, script, or query behavior change, include representative inputs and expected outputs in automated tests. Use the [pull request template](.github/PULL_REQUEST_TEMPLATE.md) to document the primary evidence, independent review outcome, and checks actually run.
