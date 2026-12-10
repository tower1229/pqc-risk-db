# Risk assessment issue register

Review baseline: [`6a37d16`](https://github.com/tower1229/pqc-risk-db/commit/6a37d16454aeba6e3557c5a5af5935a0cdc661d451f2c65aec665db33479dad6), schema 0.4.0 and methodology 0.2.0. Opened 2026-12-09. Updated 2026-12-10: PQC-01, PQC-03, PQC-05, and PQC-06 are closed (fixes in [`a7b4a06`](https://github.com/tower1229/pqc-risk-db/commit/a7b4a06a57cc4df0ab2949fc421dc2f6fa1a388cf50d6f918e7e2f3e701104e2) and [`7af53cb`](https://github.com/tower1229/pqc-risk-db/commit/7af53cb9b0044ba0c7f3cbbe0ee4ed9694f930b7681f1165cb6ddaf489fb8d74)); PQC-02, PQC-04, and PQC-07 through PQC-09 remain open. Synthetic inputs are regression cases, never source evidence.

Use the stable IDs in fixes and independent review. Close an entry here only when its acceptance case passes; add the fixing commit and the test or evidence receipt. This list tracks confirmed findings, not an approved migration or a new classification policy.

## P1: correctness and evidence

### PQC-01: Public output drops machine-readable applicability

**Observed on baseline.** The [short RSA signature record](../data/reviewed/entity/rsa-short-signature.yaml) contains `modulus_length < 2048`, but neither [public export](../scripts/export-public.mjs) nor the [risk lookup projection](../scripts/lookup.mjs) exposes the machine-readable rule with the assessment. Exact JOSE `RS256` resolves to a registry record and linked RSA scheme; the lookup alone cannot determine whether the classical short-modulus finding matches.

**Acceptance:** A consumer reading only public JSON can connect an observation, the applicability predicate, its scoped conclusion and its evidence. Test a known 1024-bit modulus (rule matches), known 2048-bit modulus (rule does not match; no implication of safety), and missing modulus (indeterminate). Retain the independently supported quantum conclusion for RSA signatures.

**Status (2026-12-10):** Closed in [`a7b4a06`](https://github.com/tower1229/pqc-risk-db/commit/a7b4a06a57cc4df0ab2949fc421dc2f6fa1a388cf50d6f918e7e2f3e701104e2).
**Resolution:** Export `parameter_requirements` and `parameter_rules` in [public export](../scripts/export-public.mjs), attach sorted `parameter_rule_ids` to derived assessments in [derivation](../scripts/export-data.mjs) with explicit OR (DNF) multi-rule semantics documented in [data contract](DATA_CONTRACT.md#derived-assessments), and expose only assessment-referenced `parameter_rules` in the `risk` view of [lookup](../scripts/lookup.mjs) so policy-only rules (such as `rsa-sig-verify-legacy-historic-lengths`) do not leak into `risk`. By design, `jose-rs256` (`RS256`) remains linked to the general `rsassa-pkcs1-v1-5` scheme with its `needs_parameters` gap, while short-modulus applicability rules live on `rsa-short-signature` and are now directly consumable from public JSON. Verified in `tests/query-contract/query.test.mjs` for 1024-bit (`matched`), 2048-bit (`not_matched`), missing modulus (`indeterminate`), independent `quantum-vulnerable` retention, `risk`-view isolation, and multi-rule DNF evaluation on `dsa-short-signature`.

### PQC-02: A gap can suppress a supported conclusion

**Reproduced with a synthetic case.** [Derivation](../scripts/export-data.mjs) applies an exact-scope gap before a reviewed mapping. A gap about independent information can therefore erase an already supported conclusion. Reversing precedence unconditionally would also be incorrect when the missing fact is a prerequisite of the finding itself.

**Acceptance:** With a required fact missing, keep the finding conditional or indeterminate. With an independent gap and an already applicable finding, return the finding and the gap without conflating the two. Keep conflict, missing input, and non-applicability distinguishable.

**Design direction (2026-12-10, confirmed by the maintainer; pending independent review, not implemented):** Combine two mechanisms in schema 0.5.0. (1) Prerequisites expressible as measured parameters move into `parameter_rules` and evaluate through the existing DNF path, so findings are published as conditional rather than suppressed (`dsa-short-signature` already uses this pattern, whereas `dsa-signature-fips186` uses a gap). (2) Remaining `assessment_gaps` require `gap_kind` (`prerequisite` or `independent`): a same-scope `prerequisite` gap keeps the finding at `unknown` with claim links retained, while an `independent` gap is emitted as a sibling entry in `assessments` alongside the finding. Gaps no longer silently suppress mappings. Validation rejects the direct contradiction where one scope carries both a `parameter_rules`-backed mapping and a `needs_parameters` `prerequisite` gap. Detailed draft: `pqc-risk-db-maintainer/SCHEMA-0.5.0-DRAFT.md`. Today no gap shares an exact scope with a reviewed mapping, so current outputs are unchanged.

### PQC-03: Derived assessment can hide an independent risk dimension

**Confirmed in code.** In one scope group, a classical `weak` result short-circuits derived quantum outputs. Quantum claims remain in source data. The existing short RSA record can show both because its mappings currently group separately; the issue is loss of information when both belong in one group.

**Acceptance:** A consumer can recover separate supported classical and quantum conclusions for the same assessed property without relying on editorial scope wording. Any summary label must not hide either dimension. Quantum signature forgery and future decryption of recorded traffic are different outcomes.

**Status (2026-12-10):** Closed in [`a7b4a06`](https://github.com/tower1229/pqc-risk-db/commit/a7b4a06a57cc4df0ab2949fc421dc2f6fa1a388cf50d6f918e7e2f3e701104e2).
**Resolution:** Removed the `weak` short-circuit in [derivation](../scripts/export-data.mjs) so that classical `weak` and quantum (`quantum-vulnerable`, `quantum-safe`, or `disputed`) assessments are emitted independently within the same scope. Updated [data contract](DATA_CONTRACT.md#derived-assessments), documented in [methodology](../METHODOLOGY.md#4-conflicting-evidence) why `methodology_version` remains `0.2.0` (derived-view display fix without changing mapping rules), and covered `weak` + `disputed`, `weak` + `quantum-vulnerable`, and `weak` + `quantum-safe` in `tests/data-validation/validation.test.mjs`.

### PQC-04: Equivalent scopes can evade conflict detection

**Reproduced with a synthetic case.** Identical scope text groups opposed quantum mappings into `disputed`. Changing only the capitalization of an equivalent condition yields two separate results. [Current grouping](DATA_CONTRACT.md#derived-assessments) compares strings verbatim.

**Acceptance:** Equivalent scopes group despite wording differences, while a genuinely different property, threat assumption or decision-relevant condition stays distinct. Include both a positive conflict and a negative control; do not equate arbitrary text similarity with semantic equivalence.

**Design direction (2026-12-10, confirmed by the maintainer; pending independent review, not implemented):** Option B in schema 0.5.0: controlled vocabularies (`attack-models` and `conditions`) with stable IDs derived from repository data and independently reviewed against design principles. `scope` gains single-valued `attack_model_id` (required whenever `scope.attack_model` is present, so `R16-A` mappings without an attack model remain unburdened) and `condition_ids` (for decision-relevant conditions only); derivation groups by structured fields and IDs, while free text remains for human reading and explanatory notes stay outside the vocabulary. Rejected: text normalization alone and structured-field-only grouping. Reproduced with a synthetic entity (case-only difference splits a `disputed` pair into two `assessed` results); in current reviewed data, 10 coarse groups split on wording and none has opposing quantum labels. Detailed draft: `pqc-risk-db-maintainer/SCHEMA-0.5.0-DRAFT.md`. All affected design docs will be rewritten cleanly as a whole for 0.5.0 rather than patched incrementally.

### PQC-05: Valid references can be inapplicable evidence

**Reproduced in memory.** Replacing the short RSA weakness mapping's supporting statement with the same entity's reviewed historical verification policy passes [validation](../scripts/validate-data.mjs) and still exports `weak`. A valid reviewed reference does not by itself establish applicability.

**Acceptance:** Reject that mismatch and comparable obvious use, property or parameter mismatches. Allow valid scoped supporting evidence. Structural checks complement independent review of what the source actually establishes.

**Status (2026-12-10):** Closed in [`a7b4a06`](https://github.com/tower1229/pqc-risk-db/commit/a7b4a06a57cc4df0ab2949fc421dc2f6fa1a388cf50d6f918e7e2f3e701104e2).
**Resolution:** Added scope-compatibility checks in [validation](../scripts/validate-data.mjs) for `classification_mapping` records: each cited `source_statement` is rejected if it conflicts on `security_properties`, `lifecycle_stages` (including stage-scoped policy claims mixed into unstaged mappings with disjoint usages), or scoped `parameters`, and every `security_property` declared by the mapping must be covered by at least one `source_statement` with compatible `usages` and `lifecycle_stages`. Verified with isolated negative tests (usage-only, stage-only, multi-reference mix-in bypass, partial property coverage, parameter conflict) and a positive definition+analysis control in `tests/data-validation/validation.test.mjs`.

### PQC-06: Two published mappings need narrower evidence wording

**Checked against primary sources.**

- **Sweet32:** [Blowfish](../data/reviewed/entity/blowfish.yaml), [three-key TDEA](../data/reviewed/entity/tdea-3key.yaml) and [generic 3DES/TDEA](../data/reviewed/entity/tdea-3des.yaml) need to distinguish the birthday-collision scale (about 32 GiB) from the specific plaintext-recovery demonstrations (about 785 GB in their setups). Neither is a universal recovery threshold. See the [original paper](https://sweet32.info/SWEET32_CCS16.pdf).
- **TLS 1.0/1.1:** Preserve the evidence-backed handshake-integrity finding. A negotiated version alone does not establish the prerequisites for the paper's downgrade scenario. This is separate from record confidentiality, policy prohibition, and proof about a particular deployment. See [TLS 1.0](../data/reviewed/entity/tls-1-0.yaml), [TLS 1.1](../data/reviewed/entity/tls-1-1.yaml), [RFC 8996 §3](https://www.rfc-editor.org/rfc/rfc8996.html#section-3), and the [original research §V-D](https://who.rocq.inria.fr/Gaetan.Leurent/files/SLOTH_NDSS16.pdf#page=10).

**Acceptance:** Correct the statements, linked mappings and consumer-facing summaries where necessary. Independent review confirms that the demonstrated property and prerequisites are supported by the cited passages. No live attack testing is needed.

**Status (2026-12-10):** Closed in [`7af53cb`](https://github.com/tower1229/pqc-risk-db/commit/7af53cb9b0044ba0c7f3cbbe0ee4ed9694f930b7681f1165cb6ddaf489fb8d74). Independent review passed; receipt at `pqc-risk-db-maintainer/evidence/pqc-06/REVIEW-01.md`. `reviewed_at` on the 5 affected entities, 10 changed claims, and 2 evidence records updated to `2026-12-10T03:02:00Z`.
**Resolution:** Narrowed source statements, mappings, `cryptographic_analysis`, `operational_assumptions`, and evidence excerpts in [Blowfish](../data/reviewed/entity/blowfish.yaml), [three-key TDEA](../data/reviewed/entity/tdea-3key.yaml), [generic 3DES/TDEA](../data/reviewed/entity/tdea-3des.yaml), [Sweet32 evidence](../data/reviewed/evidence/bhargavan-leurent-2016-sweet32.yaml), [TLS 1.0](../data/reviewed/entity/tls-1-0.yaml), [TLS 1.1](../data/reviewed/entity/tls-1-1.yaml), and [SLOTH evidence](../data/reviewed/evidence/sloth-ndss2016-tls10-tls11-transcript-collision.yaml), and recorded `claim_changed_at` on modified claims. Checked against Sweet32 §4.4/§4.5: separated the ~32 GiB birthday-collision scale from the concrete recovery setups (~785 GB expected; 705 GB observed for OpenVPN Blowfish-CBC in §4.4 and 610 GB observed for HTTPS 3DES-CBC in §4.5; neither as a universal recovery threshold), and clarified that negotiating TLS 1.0/1.1 alone does not establish the prerequisites of SLOTH §V-D's downgrade scenario. Verified in `tests/query-contract/query.test.mjs`.

## P2: representation and maintenance

### PQC-07: A known margin below a selected baseline is not represented distinctly

**Confirmed representation gap**, not a known wrong SHA-224 assessment in the database. [NIST IR 8547 Tables 6–8](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=25) list SHA-224 and SHA3-224 collision resistance at 112 classical bits and below Category 1, but preimage resistance at Category 3. The same report separately rates AES-128 and AES-256 as Categories 1 and 5. Existing labels do not explicitly distinguish an assessed margin below a selected baseline from missing evidence or a known effective quantum attack.

**Acceptance:** Preserve source-reported strength and category by property, with the definition of any selected baseline kept separate. A known below-baseline result must not be recast as a demonstrated break or as missing evidence. Do not alter the meaning of existing labels incidentally during format work.

**Design direction (2026-12-10, confirmed by the maintainer; pending implementation):** In Schema 0.5.0 / Methodology 0.3.0, keep the three-label `risk_level` set (`weak`, `quantum-vulnerable`, `quantum-safe`) and deliberately extend `quantum-vulnerable` with a distinct rule `M-QV-002` for properties explicitly rated below the NIST PQC Category 1 minimum floor (keeping `M-QV-001` strictly for effective quantum attacks such as Shor's algorithm). Expose sorted `rule_ids` on derived `assessments[]` so consumers distinguish `M-QV-001` from `M-QV-002`, and record structured `security_level` (`classical_security_bits` for exact values only / `null` for inequalities, `quantum_security_bits`, and `nist_security_category` supporting `below_category_1 | 1..5 | null`) on `source_statement` so stricter agency baselines (e.g., CNSA 2.0 Category 5) stay decoupled in `institutional_stances`. Acceptance criteria above will be updated accordingly alongside Methodology 0.3.0. Detailed design: `pqc-risk-db-maintainer/LEAN-SCHEMA-PROPOSAL.md`.

### PQC-08: Policy date precision does not fully encode boundary semantics

**Confirmed contract gap**, not an observed scanner incident. The [data contract](DATA_CONTRACT.md#claims-and-evidence) stores time fields and source precision but does not uniformly encode distinctions such as “after,” “by,” and “effective on.”

**Acceptance:** Preserve original wording and precision, with explicit comparable semantics where warranted by the source. Test dates on either side of “after 2030”; never invent a day for a date reported only to year precision. A policy date does not change the underlying cryptographic strength.

**Design direction (2026-12-10, confirmed by the maintainer; pending implementation):** Simplify in Schema 0.5.0 by removing all four policy date fields (`stance_date`, `applies_from`, `applies_until`, `deadline`) from `institutional_stances`. Policy timelines remain verbatim in `original_status` and cited `evidence` records (which retain `source_published_at`, `source_updated_at`, and `reviewed_at`), eliminating invented day/month precision and keeping the database focused on cryptographic risk and cited stances rather than cross-jurisdiction compliance date arithmetic. Detailed design: `pqc-risk-db-maintainer/LEAN-SCHEMA-PROPOSAL.md`.

### PQC-09: Parameter provenance and locator maintenance require manual synchronization

**Confirmed structural cost**, not a demonstrated nonlinear growth rate or mass locator failure. The [data contract](DATA_CONTRACT.md#claims-and-evidence) requires synchronization of exposed parameter values, source-statement scope values and their references. [Source policy](../SOURCE_POLICY.md#record-precise-evidence) fits distinct locator types into one textual field, limiting version-specific anchor checks.

**Acceptance:** Reduce duplicate entry without losing exact value, unit, scope or provenance. Preserve source version and the best available anchor; distinguish source-native sections, table rows or registry identities from optional pagination. Keep historical evidence independently traceable.

**Design direction (2026-12-10, confirmed by the maintainer; pending implementation):** In Schema 0.5.0, eliminate parameter duplication by recording fixed entity parameters once at top-level `parameters` linked via `parameter_claim_ids` to the defining `source_statement` (no longer duplicating them inside `source_statement.scope.parameters`; `scope.parameters` is reserved for claim-specific qualifiers such as `cipher_mode: CBC`). Keep `evidence.locator` as a single human-readable string rather than splitting into structured AST objects, while documenting in `SOURCE_POLICY.md` that version-stable native anchors (sections, table rows, registry IDs) come first with pagination optional in parentheses. Detailed design: `pqc-risk-db-maintainer/LEAN-SCHEMA-PROPOSAL.md`.

## Out of scope for this register

The 112-bit rule's strict inequality is intentional; a policy deadline does not change that fact. Restricting the CLI to bounded lookup and avoiding automatic whole-construction conclusions from components are scope choices, not data defects. Neither incomplete catalog coverage nor a lack of multi-hop evaluation is evidence of an incorrect classification.
