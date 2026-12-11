# Classification methodology

Version 0.3.0 · 2026-12-10

> **Branch status (`feat/schema-0.5.0`):** Finalized target methodology for Schema `0.5.0` / Methodology `0.3.0`. Current repository schemas, scripts, and reviewed data on this branch remain at `0.4.0` / `0.2.0` pending migration.

## 1. Assessment scope and layers

Classify a defined object strictly for the parameters, use, security property, attack model, and decision-relevant conditions supported by the cited primary source. A conclusion for one use does not transfer to other uses of an algorithm, and a component assessment does not automatically apply to a composite construction.

The database separates factual source records from derived risk conclusions:

| Layer | Role |
| --- | --- |
| `source_statement` | A single source-backed fact, its scope, cited evidence, and optional objective `security_level` |
| `classification_mapping` | A lean rule binding linking same-entity `source_claim_ids` to a `rule_id`, `methodology_version`, and `risk_level` |
| `assessments` | Derived per-scope conclusions and gaps combining reviewed mappings, `parameter_rules`, and `assessment_gaps` |
| `institutional_stances` | An institution's or registry's stated position in its original wording and scope |

Reviewed `classification_mapping` claims depend strictly on reviewed `source_statement` claims and inherit their effective scope and evidence unless explicitly narrowed by `scope_override` (see the [data contract](docs/DATA_CONTRACT.md#effective-scope-inheritance-and-validation)). Extended analytical reasoning belongs in review records rather than inside YAML claim text.

## 2. Classification rules

### Weak today (`weak`)

R16 defines three criteria for a classical `weak` assessment. Any one criterion supports a scoped `weak` mapping when backed by reviewed `source_statement` claims covering the use, security property, applicable parameters or attack conditions, and primary evidence.

| Rule | Criterion | Required evidence |
| --- | --- | --- |
| `R16-A` | Classical security strength strictly below 112 bits for the evaluated use | Cite an applicable standard's table or row, or original cryptanalysis connecting the strength to the relevant parameters and property. Exactly 112 bits is outside `R16-A`. A threshold comparison alone does not establish practical compromise of a specific deployment. [NIST SP 800-57 Part 1 Rev. 5 §5.6.1, Tables 2 and 3](https://doi.org/10.6028/NIST.SP.800-57pt1r5) |
| `R16-B` | A design flaw with a publicly demonstrated practical attack | Cite the original research and define the broken property, construction, attack model, and prerequisites. Results specific to an implementation or deployment establish only that scope. |
| `R16-C` | The scheme lacks the encryption or authentication protection being evaluated | Cite the specification defining the construction and identify the missing protection (such as peer authentication in anonymous key exchange or bulk encryption in null cipher suites). The missing protection must be relevant to the evaluated use. |

Deprecation notices, migration deadlines, and legacy labels alone do not qualify for `weak`. For example, SHA-1's signature collision assessment stays scoped to collision resistance and does not transfer to HMAC uses. Implementation, deployment, and institutional policy belong in their own scopes.

### Quantum-vulnerable (`quantum-vulnerable`)

`quantum-vulnerable` covers two distinct rules. Both use the `quantum-vulnerable` label, and derived `assessments` expose `rule_ids` so consumers can separate an effective quantum break (`M-QV-001`) from a below-baseline post-quantum security margin (`M-QV-002`):

| Rule | Criterion | Required evidence |
| --- | --- | --- |
| `M-QV-001` | Known effective quantum attack on the evaluated security property (e.g., Shor's algorithm against RSA, ECC, or finite-field discrete logarithms) | Cite a reviewed authoritative assessment or original quantum cryptanalysis defining the attack model, parameters, property, and conditions. A CRQC assumption describes a modeled adversary and does not establish that such a machine exists today. |
| `M-QV-002` | Authoritative rating explicitly below the NIST PQC Category 1 minimum post-quantum baseline (e.g., NIST IR 8547 rating SHA-224 / SHA3-224 collision resistance as `< Category 1`) | Cite the authoritative assessment establishing the below-Category-1 rating for the specific security property and use, and record the objective strength in `source_statement.security_level` (`nist_security_category: below_category_1`). |

**NIST PQC Category 1 baseline anchor:** `M-QV-002` is anchored strictly to the NIST PQC Category 1 minimum floor. A stricter institutional baseline (for example, CNSA 2.0 requiring Category 5 / AES-256) does not reclassify a Category 1 algorithm (such as AES-128) from `quantum-safe` to `quantum-vulnerable`; stricter agency baselines are preserved separately in `institutional_stances` and evaluated by consumers against `security_level`. A generic search speedup or unratified margin commentary without an authoritative below-Category-1 rating does not qualify for `M-QV-001` or `M-QV-002`.

### Quantum-safe (`quantum-safe`)

| Rule | Criterion | Required evidence |
| --- | --- | --- |
| `M-QS-001` | Reviewed authoritative evidence supports resistance to known quantum attacks at or above the NIST PQC Category 1 floor under the stated parameters, use, and operating assumptions | Cite the governing standard or authoritative evaluation, preserve the attack model and decisive operating prerequisites (such as RBG strength or state persistence), and record objective strength in `security_level` when stated. |

A post-quantum name, standardization listing, quantum-resistant component in a composite, or mere absence of a published attack is insufficient on its own to assign `M-QS-001`.

## 3. Risk labels and assessment status

The database uses three classification `risk_level` labels (`weak`, `quantum-vulnerable`, `quantum-safe`) plus `unknown` when an assessment is blocked, missing evidence, or disputed:

| `assessment_status` | `risk_level` | Interpretation |
| --- | --- | --- |
| `assessed` | `weak`, `quantum-vulnerable`, or `quantum-safe` | One or more reviewed mappings satisfy the applicable rule(s) in this scope (see `rule_ids`) |
| `needs_parameters` or `needs_context` | `unknown` | Missing parameters or deployment context could change the conclusion |
| `unassessed` or `disputed` | `unknown` | Insufficient reviewed evidence or an unresolved disagreement between opposing quantum assessments |
| `not_applicable` | Omitted | The record or scope poses no directly assessable cryptographic question (e.g., a pure `registry_mapping`) |

Keep known facts, objective strengths, and gaps distinct:

- **Gap classification (`gap_kind`):** Express measurable parameter prerequisites as `parameter_rules` whenever possible so findings publish conditionally instead of turning `unknown`. For remaining `assessment_gaps`, distinguish `gap_kind: prerequisite` (blocks a same-scope conclusion at `unknown` while retaining claim links, optionally restricted via `blocked_dimensions` to `classical` or `quantum` so one dimension does not suppress the other) from `gap_kind: independent` (always reported as a sibling entry without suppressing supported conclusions).
- **Objective strength (`security_level`):** Record exact classical bits, exact quantum bits, and NIST PQC security category on `source_statement` when explicitly stated by the source. Never round inequalities (such as `< 112` or `<= 80`) into exact bit counts.
- **Orthogonal status fields:** `review_status` describes evidence verification; `specification_status` describes source maturity; `assessment_status` describes what scoped evidence supports; lookup status (`matched`, `ambiguous`, `unrecognized`) describes identifier resolution.

## 4. Conflicting evidence

Scope equivalence is evaluated strictly on the six structured scope fields—`usages`, `security_properties`, `parameters`, `lifecycle_stages`, `attack_model_id`, and `condition_ids`—not on free-text wording. Always verify whether two findings differ in parameters, uses, properties, attack models, or decisive conditions before treating them as conflicting.

- **Different scopes:** Remain separate assessments.
- **Same scope, classical vs. quantum:** Classical `weak` assessments and quantum assessments (`quantum-vulnerable`, `quantum-safe`, or `disputed`) are emitted independently so neither dimension obscures the other.
- **Same scope and `parameter_rule_ids`, opposing quantum assessments:** Reviewed `quantum-safe` and `quantum-vulnerable` mappings in the same effective grouping key and `parameter_rule_ids` bucket yield `assessment_status: disputed` and `risk_level: unknown`, linked to both sets of claims. Opposing quantum mappings conditioned on distinct `parameter_rule_ids` remain separate conditional assessments.
- **Supersession:** Preserve historical scope and source versions when a newer authoritative source revises an earlier assessment.

See the [data contract](docs/DATA_CONTRACT.md#derived-assessments) for the exact grouping, gap precedence, and materialization algorithm. Any change to a classification rule requires a methodology version increment, re-verification of affected mappings, and updated regression tests. Follow the [source policy](SOURCE_POLICY.md) for primary-source verification.
