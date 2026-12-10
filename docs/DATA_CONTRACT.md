# Data contract 0.4.0

The [common](../schemas/common.schema.json), [entity](../schemas/entity.schema.json), and [evidence](../schemas/evidence.schema.json) schemas define field types and required properties. The classification methodology version is 0.2.0.

## Records and identity

Each YAML file contains one entity or one evidence record. Record IDs are unique across both types and claim IDs are globally unique. Entities have one of four types:

- `scheme` describes an algorithm or scheme. `parameter_set_fixed` can be true, false, or null.
- `configuration` identifies a scheme and a nonempty set of fixed parameters.
- `composite_profile` identifies components, their roles, and conditions. Assessments of the composite require evidence applying to the whole construction.
- `registry_mapping` describes an identifier, its original registry status, and any supported target bindings. A record with no target identifies the missing target in `gaps`.

Resolve registry identifiers by exact namespace and value. An official name or equivalent name can be a synonym for the same entity. Copy registry descriptions into source claims and keep same-name objects in other registry fields distinct. A registered value with its own status, binding, or replacement relationship is a registry record with claims supporting those facts.

A registry's `original_status` preserves the most recently reviewed source wording. `previous_statuses`, when available, preserves verified historical wording in chronological order. `migration_candidates` describes replacements, their purposes, evidence, and applicability. Choosing a fully specified identifier and moving to a post-quantum scheme are different operations.

For JOSE, `identifiers[].claim_ids` supports identity and `registry.claim_ids` supports current implementation requirements. `targets[].claim_ids` supports scheme bindings and their defined parameters. Separately fixed encoding details go in `parameter_claim_ids`. For ES384, the scheme binding fixes the named curve and signature hash, while the component and JWS signature lengths are encoding details. For the RS and PS series, the key size requirement and the observed modulus length are separate facts. Preserve distinctions between unspecified inputs, permitted absence, defaults under documented conditions, and invalid missing fields. The CLI performs no protocol parsing or general condition evaluation.

## Claims and evidence

- A `source_statement` summarizes one source-backed fact. Its `evidence_ids` and `scope` preserve the evidence, use, property, attack model, parameters, stage, and conditions.
- A `classification_mapping` records a rule, methodology version, label, rationale, and `source_claim_ids` pointing to reviewed source statements on the same entity. See the [methodology](../METHODOLOGY.md) for applicability.
- Top-level `parameters` provides values and units for consumers. Every parameter on a reviewed record must match a reviewed source statement's `scope.parameters` by name, value, and unit through `parameter_claim_ids`. Reuse the same key and unit for the same quantity. Examples include `named_curve` with no unit, `signature_hash`, `ecdsa_component_length` in bits, and `jws_signature_length` in octets.
- `institutional_stances` preserves the issuer, source version, original wording, scoping conditions, and supporting claims. `deadline` is a migration completion date; `applies_from` and `applies_until` are the bounds of the stated period. Keep the source's date precision.
- `review_status` and `reviewed_at` describe the disposition and timing of source review. Reviewed records and claims require a date. See the [source policy](../SOURCE_POLICY.md) for publication and revision dates, versions, and locators.

The public YAML and full query no longer carry embedded audit identity objects in `review`. `export:public` exposes `parameter_requirements`, `parameter_rules`, and derived `assessments[].parameter_rule_ids` alongside the existing public entity, claim, and evidence fields. Evidence URLs, versions, locators, review dates, and claim links remain available.

## Derived assessments

Each `assessment_gaps` entry gives a `scope`, an `assessment_status`, `missing_information`, and supporting `claim_ids`. Export derives `assessments` from these gaps and reviewed mappings:

1. Group by the entire scope. Scope lists are treated as unordered sets for grouping, and string values are compared verbatim. Use consistent wording for equivalent conditions and keep scopes distinct where their meaning differs.
2. A matching explicit gap takes precedence and carries the applicable claim IDs. Such a gap yields `unknown`, with `risk_level` omitted for `not_applicable`.
3. In a scope with no explicit gap, classical `weak` mappings and quantum mappings are emitted independently so that neither dimension hides the other. Opposing quantum mappings in the same scope yield `disputed` and `unknown`, with both claim IDs. When `parameter_rules` reference a mapping or its supporting source claims, the derived assessment carries their sorted `parameter_rule_ids`. Multiple `parameter_rule_ids` on one assessment combine in disjunctive normal form (OR across listed rules, where each rule's `all_of` conditions are ANDed): the assessment applies if any listed rule matches, does not apply if all listed rules evaluate to not matched, and is indeterminate if no rule matches and at least one rule cannot be evaluated due to missing or unit-mismatched inputs. Mappings for different scopes remain separate.
4. With no mappings or gaps, a plain registry mapping yields `not_applicable` with no `risk_level`. Other entities yield `unassessed` and `unknown`.

Consume the derived `assessments` and use `claim_ids` to trace them to the sources.

## Queries and exports

`npm run --silent lookup -- [--view full|risk|policy] <name-or-identifier> [namespace]` returns `matched`, `ambiguous`, or `unrecognized`. IDs, names, and synonyms match case-insensitively. Identifiers match exact values. An explicit namespace restricts the search to identifiers in that namespace.

The default view returns full records. The risk view includes assessments, cryptographic analyses, scheme parameters, `parameter_requirements`, the `parameter_rules` referenced by `assessments[].parameter_rule_ids` (excluding policy-only rules), and the claims and sources supporting them. The policy view includes institutional stances and their claim and source chains. An empty stance list means no applicable stance has been recorded for the matched entity. Full and risk views return one layer of directly linked reviewed `targets` in `linked_entities`. Only direct matches count toward the lookup status. Each linked entity retains its own scope and assessments.

`npm run --silent export:public` emits the subset intended for scanners and other data consumers. `npm run --silent export:data` emits the complete reviewed dataset and `evidence_usage`, a reverse index of direct evidence references and references through mapping dependencies. Both exports include version fields and deterministic ordering. Candidate records are excluded from lookups and exports.
