# Risk assessment issue register

The review began on 2026-12-09 with Schema 0.4.0 / Methodology 0.2.0 at [6a37d16](https://github.com/tower1229/pqc-risk-db/commit/6a37d16454aeba6e3557c5a5af5935a0cdc661d451f2c65aec665db33479dad6). The 0.5.0 acceptance cases are reproduced in the [release review](reviews/README.md). Synthetic inputs are regression cases.

Use the stable IDs in fixes and independent review. Close an entry here only when its acceptance case passes; add the fixing commit and the test or evidence receipt. This list tracks confirmed findings, not an approved migration or a new classification policy.

## P1: correctness and evidence

### PQC-01: Public output drops machine-readable applicability

**Observed on baseline.** The [short RSA signature record](../data/reviewed/entity/rsa-signatures.yaml) contains `modulus_length < 2048`, but neither [public export](../scripts/export-public.mjs) nor the [risk lookup projection](../scripts/lookup.mjs) exposes the machine-readable rule with the assessment. Exact JOSE `RS256` resolves to a registry record and linked RSA scheme; the lookup alone cannot determine whether the classical short-modulus finding matches.

**Acceptance:** A consumer reading only public JSON can connect an observation, the applicability predicate, its scoped conclusion and its evidence. Test a known 1024-bit modulus (rule matches), known 2048-bit modulus (rule does not match; no implication of safety), and missing modulus (indeterminate). Retain the independently supported quantum conclusion for RSA signatures.

**Status (2026-12-10):** Closed in [`a7b4a06`](https://github.com/tower1229/pqc-risk-db/commit/a7b4a06a57cc4df0ab2949fc421dc2f6fa1a388cf50d6f918e7e2f3e701104e2).
**0.5.0 result.** Typed predicates are public on each applicable case. The RSA regression covers 1024, 1536 and 2048 bits and unknown modulus. Policy facts retain the separate historical length sets.

### PQC-02: A gap can suppress a supported conclusion

**Reproduced with a synthetic case.** [Derivation](../scripts/export-data.mjs) applies an exact-scope gap before a reviewed mapping. A gap about independent information can therefore erase an already supported conclusion. Reversing precedence unconditionally would also be incorrect when the missing fact is a prerequisite of the finding itself.

**Acceptance:** With a required fact missing, keep the finding conditional or indeterminate. With an independent gap and an already applicable finding, return the finding and the gap without conflating the two. Keep conflict, missing input, and non-applicability distinguishable.

**0.5.0 result.** Missing input leaves a conditional branch for the reader. An explicit `to-confirm` entry requires a reviewed question, supporting facts and a resolution condition.

### PQC-03: Derived assessment can hide an independent risk dimension

**Confirmed in code.** In one scope group, a classical `weak` result short-circuits derived quantum outputs. Quantum claims remain in source data. The existing short RSA record can show both because its mappings currently group separately; the issue is loss of information when both belong in one group.

**Acceptance:** A consumer can recover separate supported classical and quantum conclusions for the same assessed property without relying on editorial scope wording. Any summary label must not hide either dimension. Quantum signature forgery and future decryption of recorded traffic are different outcomes.

**Status (2026-12-10):** Closed in [`a7b4a06`](https://github.com/tower1229/pqc-risk-db/commit/a7b4a06a57cc4df0ab2949fc421dc2f6fa1a388cf50d6f918e7e2f3e701104e2).
**0.5.0 result.** Each applicable case has one final status and independent facts remain public. The formal short RSA cases and the winning-criterion regression verify precedence.

### PQC-04: Equivalent scopes can evade conflict detection

**Reproduced with a synthetic case.** Identical scope text groups opposed quantum mappings into `disputed`. Changing only the capitalization of an equivalent condition yields two separate results. Baseline `0.4.0` grouping compares strings verbatim.

**Acceptance:** Equivalent scopes group despite wording differences, while a genuinely different property, threat assumption or decision-relevant condition stays distinct. Include both a positive conflict and a negative control; do not equate arbitrary text similarity with semantic equivalence.

**0.5.0 result.** The validator checks overlap of intervals and explicit exclusions across direct decisions and projections. Different prose alone cannot certify disjointness. Opposing facts require a maintainer adjudication with source links.

### PQC-05: Valid references can be inapplicable evidence

**Reproduced in memory.** Replacing the short RSA weakness mapping's supporting statement with the same entity's reviewed historical verification policy passes [validation](../scripts/validate-data.mjs) and still exports `weak`. A valid reviewed reference does not by itself establish applicability.

**Acceptance:** Reject that mismatch and comparable obvious use, property or parameter mismatches. Allow valid scoped supporting evidence. Structural checks complement independent review of what the source actually establishes.

**Status (2026-12-10):** Closed in [`a7b4a06`](https://github.com/tower1229/pqc-risk-db/commit/a7b4a06a57cc4df0ab2949fc421dc2f6fa1a388cf50d6f918e7e2f3e701104e2).
**0.5.0 result.** A decisive fact must cover the case for its use, property, stage and conditions. Each reusable binding checks use and property and carries the path evidence.

### PQC-06: Two published mappings need narrower evidence wording

**Checked against primary sources.**

- **Sweet32:** [Blowfish](../data/reviewed/entity/blowfish.yaml), [three-key TDEA](../data/reviewed/entity/tdea-3key.yaml) and [generic 3DES/TDEA](../data/reviewed/entity/tdea-3des.yaml) need to distinguish the birthday-collision scale (about 32 GiB) from the specific plaintext-recovery demonstrations (about 785 GB in their setups). Neither is a universal recovery threshold. See the [original paper](https://sweet32.info/SWEET32_CCS16.pdf).
- **TLS 1.0/1.1:** Preserve the evidence-backed handshake-integrity finding. A negotiated version alone does not establish the prerequisites for the paper's downgrade scenario. This is separate from record confidentiality, policy prohibition, and proof about a particular deployment. See [TLS 1.0](../data/reviewed/entity/tls-1-0.yaml), [TLS 1.1](../data/reviewed/entity/tls-1-1.yaml), [RFC 8996 §3](https://www.rfc-editor.org/rfc/rfc8996.html#section-3), and the [original research §V-D](https://who.rocq.inria.fr/Gaetan.Leurent/files/SLOTH_NDSS16.pdf#page=10).

**Acceptance:** Correct the statements, linked mappings and consumer-facing summaries where necessary. Independent review confirms that the demonstrated property and prerequisites are supported by the cited passages. No live attack testing is needed.

**Status (2026-12-10):** Closed in [`7af53cb`](https://github.com/tower1229/pqc-risk-db/commit/7af53cb9b0044ba0c7f3cbbe0ee4ed9694f930b7681f1165cb6ddaf489fb8d74). Independent review passed; receipt at `pqc-risk-db-maintainer/evidence/pqc-06/REVIEW-01.md`. `reviewed_at` on the 5 affected entities, 10 changed claims, and 2 evidence records updated to `2026-12-10T03:02:00Z`.
**0.5.0 result.** The scoped Sweet32 and TLS decisions preserve the primary evidence and operating preconditions. Query regressions check CBC, traffic scale and downgrade boundaries.

## P2: representation and maintenance

### PQC-07: A known margin below a selected baseline is not represented distinctly

**Confirmed representation gap**, not a known wrong SHA-224 assessment in the database. [NIST IR 8547 Tables 6–8](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=25) list SHA-224 and SHA3-224 collision resistance at 112 classical bits and below Category 1, but preimage resistance at Category 3. The same report separately rates AES-128 and AES-256 as Categories 1 and 5. Existing `0.2.0` labels do not distinguish an assessed margin below the NIST PQC Category 1 minimum baseline from missing evidence or a known effective quantum attack.

**Acceptance (updated for Methodology 0.3.0):** Preserve source-reported exact strength and category by property in `security_level` (never rounding inequalities into exact bit counts), with stricter agency baselines kept separate in `institutional_stances`. Under Methodology `0.3.0`, represent an authoritative rating below NIST PQC Category 1 under `quantum-vulnerable` via rule `M-QV-002` while keeping `M-QV-001` strictly for effective quantum attacks, and expose sorted `rule_ids` on derived `assessments` so consumers distinguish `M-QV-001`, `M-QV-002`, and missing evidence without ambiguity.

**0.5.0 result.** Strength and category are typed values, separate from the winning verdict. M-QV-002 uses a below-Category-1 rating for the evaluated property. Higher organizational targets remain policy.

### PQC-08: Policy date precision does not fully encode boundary semantics

**Confirmed contract gap**, not an observed scanner incident. The `0.4.0` data contract stored policy date fields (`stance_date`, `applies_from`, `applies_until`, `deadline`) without uniformly encoding distinctions such as “after,” “by,” and “effective on.”

**Acceptance.** Preserve the original wording of institutional timelines and the source dates at their documented precision.

**0.5.0 result.** Stances preserve source wording and evidence dates. Old structured timeline fields are retained in the migration receipt for comparison.

### PQC-09: Parameter provenance and locator maintenance require manual synchronization

**Confirmed structural cost**, not a demonstrated nonlinear growth rate or mass locator failure. The `0.4.0` data contract required manual duplication of fixed entity parameters inside defining `source_statement.scope.parameters`, and [source policy](../SOURCE_POLICY.md#record-precise-evidence) did not prioritize version-stable native anchors ahead of pagination in `evidence.locator`.

**Acceptance.** Preserve exact fixed values, units, scope and provenance with a single fact per group. Keep stable evidence locators and historical source context.

**0.5.0 result.** Each fixed parameter belongs to a fact. ES384 binds the curve and hash through the algorithm definition and keeps encoding lengths on a distinct passage. The encoding-removal regression checks the two paths.

## Out of scope for this register

The 112-bit rule's strict inequality is intentional; a policy deadline does not change that fact. Restricting the CLI to bounded lookup and avoiding automatic whole-construction conclusions from components are scope choices, not data defects. Neither incomplete catalog coverage nor a lack of multi-hop evaluation is evidence of an incorrect classification.
