# Data contract 0.5.0

> **Branch status (`feat/schema-0.5.0`):** Finalized target specification for Schema `0.5.0` and Methodology `0.3.0`. Schemas, controlled vocabularies, scripts, and reviewed YAML on this branch are pending migration from `0.4.0` / `0.2.0`; do not merge this branch until implementation, migration, and `npm run check` pass.

The [common](../schemas/common.schema.json), [entity](../schemas/entity.schema.json), [evidence](../schemas/evidence.schema.json), and `schemas/vocabulary.schema.json` schemas define field types and required properties for schema version `0.5.0`. The classification methodology version is `0.3.0` (see the [methodology](../METHODOLOGY.md)).

Source YAML under `data/reviewed/` is the lean, reviewable single source of truth; compiled JSON emitted by `export:data` and `export:public` materializes inherited mapping scopes, evidence links, derived assessments, and controlled vocabulary metadata for direct consumption by scanners and tools.

## Records and identity

Each YAML file under `data/reviewed/` or `data/candidates/` contains one entity or one evidence record. Record IDs are globally unique across entities and evidence, and `claim_id` values are globally unique across the repository. Every entity has one of four `entity_type` values:

- `scheme` describes an algorithm or scheme. `parameter_set_fixed` can be `true`, `false`, or `null`.
- `configuration` identifies a `scheme_ref` and a nonempty set of fixed `parameters` (`parameter_set_fixed: true`).
- `composite_profile` identifies `components`, their roles, conditions, and `profile_constraints`. Assessments of a composite require evidence applying to the whole construction.
- `registry_mapping` describes a registered identifier, its `registry` status, and any supported `targets` bindings. A registry record carries only `source_statement` claims, and a record with empty `targets` must explain the missing target in `gaps`.

Resolve registry identifiers by exact `namespace` and `value`. Official names and equivalent names belong in `synonyms`. Copy registry descriptions into source claims and keep same-name objects in different registry fields distinct. A registered value with its own status, binding, or replacement relationship is modeled as its own `registry_mapping` record.

A registry's `original_status` preserves the most recently reviewed source wording. `previous_statuses`, when available, preserves verified historical wording in chronological order. `migration_candidates` describes replacement targets, their usages, limitations, and supporting claims. Selecting a fully specified identifier and migrating to a post-quantum scheme are distinct operations.

For IANA JOSE records, `identifiers[].claim_ids` supports identity, `registry.claim_ids` supports current implementation requirements, `targets[].claim_ids` supports scheme bindings and their defined parameters, and separately fixed encoding details link through `parameter_claim_ids`. For `ES384`, the scheme binding fixes the named curve and signature hash while component and JWS signature lengths are encoding details. For the `RS` and `PS` series, the key-size requirement and an observed modulus length are separate facts. Preserve distinctions between unspecified inputs, permitted absence, defaults under documented conditions, and invalid missing fields. The CLI performs no protocol parsing or general condition evaluation.

## Controlled vocabularies

Two controlled vocabulary files define stable semantic identifiers used in `scope`:

- `data/vocabulary/attack-models.yaml` (`vocabulary: attack_models`): canonical attacker/threat models referenced by `scope.attack_model_id`.
- `data/vocabulary/conditions.yaml` (`vocabulary: conditions`): decision-relevant applicability conditions referenced by `scope.condition_ids`.

Each vocabulary file uses `schema_version: 0.5.0`, `record_type: vocabulary`, `vocabulary` (`attack_models` or `conditions`), and a `terms` array of `{ term_id, label, definition, status, introduced_in, reviewed_at }` objects (`status` is `active` or `deprecated`; `term_id` follows the repository ID syntax and is unique within its vocabulary).

- `scope.attack_model_id` is a single stable ID (multiple threat models on one entity are represented as separate mappings). Whenever free-text `scope.attack_model` is present, `scope.attack_model_id` is required (`dependentRequired`); omitting `attack_model` when `attack_model_id` is set is permitted. Mappings without an attack model (such as threshold-based `R16-A` mappings) omit both fields.
- `scope.condition_ids` is an array of unique term IDs reserved strictly for decision-relevant conditions—conditions whose removal would change applicability, the resulting conclusion, or conflict grouping. Explanatory context, mathematical hardness assumptions, non-extrapolation warnings, and conditions already captured by structured fields (`parameters`, `parameter_rules`, `usages`, `security_properties`, `lifecycle_stages`) remain in free-text `conditions`, `gaps`, or `missing_information` and do not receive vocabulary IDs.

Validation rejects any `scope.attack_model_id` or `scope.condition_ids` entry not defined in the corresponding vocabulary file. Terms with `status: deprecated` remain accepted by validation so existing reviewed records stay valid until re-reviewed, while new submissions and reviews must select `status: active` terms (see the [source policy](../SOURCE_POLICY.md#controlled-vocabulary-discipline)).

## Claims and evidence

Schema `0.5.0` separates source-backed facts from classification conclusions and removes duplicated scaffolding (`cryptographic_analysis`, `hndl`, claim-level `gaps`, `claim_changed_at`, `classification_mapping.rationale`, and policy date fields on `institutional_stances`):

- **`source_statement` (facts layer):** Records one source-backed fact with `claim_id`, `basis: source_statement`, `statement`, `scope`, `evidence_ids`, `review_status`, and `reviewed_at`, plus optional `security_level`. Keep classification reasoning out of `statement`.
  - Optional `security_level` records source-reported objective security strength for the scoped property as `{ classical_security_bits, quantum_security_bits, nist_security_category }`, with at least one non-`null` field. `classical_security_bits` and `quantum_security_bits` accept positive numbers or `null` and **must only be populated when the source states an exact value** (including single-point standard table ratings such as `56`, `112`, or `224` in NIST SP 800-57 Table 2 or RFC 9142 Table 4, even when accompanying prose says "approximately"); when a source gives only an inequality or unbound range (such as `<= 80` or `< 112`), leave the numeric field `null` and keep the inequality in `statement` and `parameter_rules`. `nist_security_category` accepts `below_category_1`, `1`, `2`, `3`, `4`, `5`, or `null`.
- **`classification_mapping` (conclusions layer):** Records only `claim_id`, `basis: classification_mapping`, `source_claim_ids` (one or more same-entity `source_statement` IDs), `rule_id` (`R16-A`, `R16-B`, `R16-C`, `M-QV-001`, `M-QV-002`, or `M-QS-001`), `methodology_version` (`0.3.0`), `risk_level` (`weak`, `quantum-vulnerable`, or `quantum-safe`), `review_status`, `reviewed_at`, and optionally `scope_override` and a concise single-sentence `note`. In source YAML, `classification_mapping` **must not** contain `statement`, `rationale`, `scope`, or `evidence_ids`; effective `scope` and `evidence_ids` are inherited from `source_claim_ids` (see below) and materialized into exported JSON.
- **Parameters and provenance:** Fixed intrinsic entity parameters are recorded once in top-level `parameters` and linked via `parameter_claim_ids` to defining `source_statement` claims on the same entity. Reviewed records with nonempty `parameters` require nonempty `parameter_claim_ids` pointing to reviewed `source_statement` claims. Defining `source_statement` claims do not need to duplicate fixed entity parameters inside `scope.parameters`; if a claim does specify a parameter in `scope.parameters` with the same name as a fixed entity parameter, its value and unit must match. Reserve `scope.parameters` for claim-specific qualifiers (such as `cipher_mode: CBC` or `keying_option: 2TDEA`). Reuse the same parameter key and unit for the same quantity across entities.
- **`parameter_requirements` and `parameter_rules`:** Express measurable prerequisites (such as key or modulus lengths) in machine-readable form rather than suppressing conclusions with gaps. Each rule's `all_of` conditions are validated against declared `parameter_requirements` for name, value type, and unit.
- **`institutional_stances`:** Preserves `institution`, `document_version`, `scope`, `original_status`, and `claim_ids` (citing `source_statement` claims). Policy timelines remain verbatim in `original_status` and in cited `evidence` records rather than separate policy date fields.
- **`operational_assumptions`, `gaps`, and `assessment_gaps`:** `operational_assumptions` records factual operating prerequisites and their `violation_effect`. Entity-level `gaps` records negative applicability boundaries and anti-misclassification notes. `assessment_gaps` records scoped assessment blockers or independent evidence gaps, each requiring `gap_kind` (`prerequisite` or `independent`), `assessment_status`, `scope`, `claim_ids`, and `missing_information`.
- **Review metadata and dates:** `review_status` and `reviewed_at` record review disposition and timestamp; reviewed entities, claims, and evidence require a non-`null` `reviewed_at` datetime, and reviewed claims require reviewed evidence and reviewed `source_claim_ids`. Change history is tracked in Git rather than `claim_changed_at`. See the [source policy](../SOURCE_POLICY.md) for source publication/update dates and locator conventions.

## Effective scope inheritance and validation

Validation (`scripts/validate-data.mjs`) and dataset derivation (`scripts/export-data.mjs`) share one canonical resolution function for every `classification_mapping`:

1. **Effective `evidence_ids`:** Strictly the deduplicated, sorted union of `evidence_ids` across all `source_claim_ids` cited by the mapping.
2. **Analysis vs. definition sources:** Among a mapping's `source_claim_ids`, claims with nonempty `scope.security_properties` are *analysis statements*; claims without `scope.security_properties` are *definition statements*. Every mapping must cite at least one analysis statement.
3. **Effective `scope` resolution:**
   - **Single analysis statement (no `scope_override`):** The mapping directly inherits that sole analysis statement's `scope`. Definition statements' `scope` fields (`parameters`, `usages`, `conditions`, `lifecycle_stages`) are **not** merged into the mapping's effective scope.
   - **Multiple analysis statements:** The mapping **must** specify `scope_override`.
   - **Explicit `scope_override` (with one or more analysis statements):** The mapping's effective `scope` is `scope_override`, which must include nonempty `security_properties` and pass field-level compatibility validation against the cited sources:
     - `usages` (if present) must be a subset of the union of `usages` across cited analysis statements.
     - `security_properties` must be a subset of the union across cited analysis statements; every cited analysis statement must overlap `scope_override.security_properties`; and every property in `scope_override.security_properties` must be covered by at least one cited analysis statement with compatible `usages` and `lifecycle_stages`.
     - `lifecycle_stages` (if present) must be a subset of the union across cited analysis statements. Any cited source declaring `lifecycle_stages` must be compatible with `scope_override` (overlapping `lifecycle_stages` when `scope_override` is staged, or overlapping `usages` when `scope_override` is unstaged).
     - `parameters` must retain all scoped qualifier parameters present on cited analysis statements (so distinct parameter branches such as `hash_variant` or `cipher_mode` cannot collapse silently) and must not conflict in value or unit with any cited source's `scope.parameters` or with any top-level entity `parameters`.
     - `attack_model_id`: if any cited analysis statement specifies `attack_model_id`, `scope_override.attack_model_id` must be present and belong to the cited analysis statements' `attack_model_id` set.
     - `condition_ids`: must include the union of `condition_ids` across all cited analysis statements (it may retain them or narrow further, never drop a decisive condition). When an entity has both a broad summary analysis statement and narrower branch-specific analysis statements (for example, distinct RBG-strength branches yielding different NIST security categories), each branch mapping should cite its corresponding branch analysis statement directly rather than mixing a broader `condition_id` into the same mapping.
4. **Additional structural invariants:**
   - `rule_id` must match `risk_level` (`R16-A/B/C -> weak`, `M-QV-001/M-QV-002 -> quantum-vulnerable`, `M-QS-001 -> quantum-safe`).
   - Within a single mapping's cited sources, or across mappings sharing the same effective grouping key and `risk_level`, any conflicting non-`null` values in `security_level` fail validation. Conflicting `security_level` values across opposing quantum labels in a `disputed` scope are permitted because they reflect the documented disagreement itself.
   - A direct contradiction in the same effective grouping key—having both a reviewed mapping linked to `parameter_rules` and an `assessment_gap` with `gap_kind: prerequisite` and `assessment_status: needs_parameters`—fails validation.

## Derived assessments

Export derives `assessments` for each reviewed entity from its `assessment_gaps` and reviewed `classification_mapping` claims using each item's effective `scope`:

1. **Structured grouping key:** Grouping and gap matching use only the six structured scope fields: sorted unique `usages`, sorted unique `security_properties`, key-sorted `parameters` (omitted when empty), sorted unique `lifecycle_stages`, `attack_model_id`, and sorted unique `condition_ids` (omitted when empty). Free-text `attack_model` and `conditions` do **not** affect grouping or equivalence.
2. **Rendered `assessments[].scope`:** Each derived assessment emits the normalized structured grouping fields and preserves human-readable `conditions` (deduplicated sorted union from the group's contributing mappings or gap) and `attack_model` (preserved verbatim when a single distinct text exists in the group, or falling back to the `attack_model_id` vocabulary `label` when equivalent texts merged). This preserves the scope's human-readable `conditions` and `attack_model` context for consumers reading only `export:public`.
3. **Prerequisite vs. independent gaps (`gap_kind`):**
   - If one or more `assessment_gaps` with `gap_kind: prerequisite` match a grouping key, reviewed mappings in that key are suppressed; their `claim_ids` are merged into the matching prerequisite gap assessment(s), which retain `gap_kind: prerequisite` and yield `risk_level: unknown` (omitting `risk_level` for `not_applicable`).
   - If a grouping key has only `gap_kind: independent` gaps (or no gaps), any independent gap is emitted as a sibling entry in `assessments` (retaining `gap_kind: independent` without absorbing mapping `claim_ids`), and reviewed mappings in that key are evaluated normally.
4. **Independent classical and quantum dimensions:** Within each unblocked grouping key, classical `weak` mappings and quantum mappings are emitted independently so neither dimension hides the other. Opposing quantum mappings (`quantum-safe` and `quantum-vulnerable`) in the same grouping key yield `assessment_status: disputed` and `risk_level: unknown` carrying all opposing `claim_ids`.
5. **Derived assessment fields:**
   - Mapping-derived entries (`assessed` and `disputed`) carry sorted unique `rule_ids` (allowing consumers to distinguish `M-QV-001` from `M-QV-002` and `R16-A/B/C`).
   - When `parameter_rules` reference a mapping or its supporting `source_claim_ids`, the derived assessment carries sorted unique `parameter_rule_ids`. Multiple `parameter_rule_ids` combine in disjunctive normal form (OR across listed rules; AND across each rule's `all_of` conditions): the assessment applies if any listed rule matches, does not apply if all listed rules evaluate to not matched, and is indeterminate if no rule matches and at least one rule cannot be evaluated due to missing or unit-mismatched inputs.
   - When cited `source_statement` claims provide `security_level`, the derived assessment merges them into `assessments[].security_level` with all three keys present (`null` for unset fields); for `disputed` entries with disagreeing source `security_level` values, `security_level` is omitted.
6. **Fallback assessment:** With no mappings or gaps, a `registry_mapping` yields `not_applicable` with no `risk_level`; other entities yield `unassessed` with `risk_level: unknown`.

Consume derived `assessments` and follow `claim_ids` to trace each conclusion back to its `source_statement` claims and `evidence` records.

## Queries and exports

### Compiled JSON exports

Both exports exclude `candidates/`, include `schema_version: "0.5.0"` and `methodology_version: "0.3.0"`, use deterministic ordering, emit top-level `vocabulary: { attack_models, conditions }`, and **materialize** effective `scope` and `evidence_ids` onto every `classification_mapping` claim so downstream scanners do not need to implement scope inheritance:

- `npm run --silent export:public` emits the scanner-oriented public dataset: `schema_version`, `methodology_version`, `vocabulary`, `entities` (`id`, `name`, `entity_type`, `identifiers`, `synonyms`, `parameters`, `parameter_claim_ids`, `parameter_requirements`, `parameter_rules`, `scheme_ref`, `components`, `targets`, `assessments`, `institutional_stances`, `operational_assumptions`, `gaps`, and materialized `claims`), and `evidence` (`id`, `publisher`, `title`, `url`, `document_id`, `document_version`, `locator`, `source_published_at`, `source_updated_at`, `specification_status`, `reviewed_at`, `license_note`). Within public `claims`, each `source_statement` exposes `claim_id`, `basis`, `statement`, `scope`, `evidence_ids`, and optional `security_level`; each `classification_mapping` exposes `claim_id`, `basis`, `source_claim_ids`, `rule_id`, `methodology_version`, `risk_level`, materialized `scope`, materialized `evidence_ids`, and optional `note` (omitting `scope_override`, `review_status`, and `reviewed_at`).
- `npm run --silent export:data` emits the complete reviewed dataset (`entities`, `evidence`, `vocabulary`) plus `evidence_usage`, a reverse index mapping each evidence ID to all direct and mapping-inherited `{ entity_id, claim_id }` references.

Compared with `0.4.0`, public JSON in `0.5.0` intentionally removes four categories of fields: entity-level `cryptographic_analysis`, `classification_mapping.statement`, `classification_mapping.rationale` (replaced by optional `note`), and the four policy date fields on `institutional_stances` (`stance_date`, `applies_from`, `applies_until`, `deadline`). Entity-level `gaps` is added to `export:public` so negative applicability boundaries remain visible to public consumers, and materialized `scope` and `evidence_ids` remain present on every exported `classification_mapping`.

### Lookup CLI

`npm run --silent lookup -- [--view full|risk|policy] <name-or-identifier> [namespace]` returns `matched`, `ambiguous`, or `unrecognized`. IDs, names, and synonyms match case-insensitively; `identifiers` match exact values, and an explicit `namespace` restricts matching to identifiers in that namespace.

- `full` (default): returns complete reviewed records (including materialized mapping `scope` and `evidence_ids`).
- `risk`: returns `assessments`, `targets` (if present), `parameters` and `parameter_claim_ids` (if present), `parameter_requirements` (if present), only those `parameter_rules` referenced by `assessments[].parameter_rule_ids` (excluding policy-only rules), and the supporting `claims` and `evidence`—also including any reviewed `source_statement` on the entity that carries `security_level` even when not referenced by a mapping.
- `policy`: returns `institutional_stances` and their supporting `claims` and `evidence`. An empty list means no applicable stance has been recorded for the matched entity.

`full` and `risk` views return one layer of directly linked reviewed `targets` in `linked_entities`. Only direct matches count toward the lookup status; each linked entity retains its own scope and assessments.
