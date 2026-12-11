# Schema 0.5.0 design revision — scoped risk decisions

Final design · 2026-12-11 · baseline `feat/schema-0.5.0@c16ee07`. This amends the [0.5.0 data contract](DATA_CONTRACT.md) and [0.3.0 methodology](../METHODOLOGY.md). The reviewed baseline implements schema 0.4.0 and methodology 0.2.0. The examples below are proposed representations of selected reviewed material. All alternative cutoffs and scope changes in the rehearsals are hypothetical. The R16-A floor in this design is 112 bits.

## What the database promises

A reader can identify the cryptographic object, the use and property under assessment, the conditions under which **one** status applies, the project's reason and the supporting passages. A family, scheme, named configuration, protocol construction or registered binding can have an identity of its own. A threshold such as “RSA signature with an observed modulus below 2048 bits” normally belongs to a decision about RSA signatures. A protocol identifier can identify a construction while leaving a key size or handshake choice open.

Within one applicable case, first apply the reviewed Weak today criteria. Any qualifying R16-A, B or C finding yields `weak` and completes the decision. A covers classical strength strictly below 112 bits for the evaluated use. B requires a design defect with a published practical attack and its applicable prerequisites. C covers required encryption or authentication absent from the construction. A deprecation notice alone establishes a policy fact. For cases outside Weak today, an effective quantum attack (M-QV-001) or an authoritative below-Category-1 rating (M-QV-002) supports `quantum-vulnerable`. Authoritative evidence of resistance at or above the Category 1 floor under the stated assumptions supports `quantum-safe` (M-QS-001). A stricter institutional target belongs with that institution's stance.

`To confirm` is the fourth status. A maintainer may issue it for a reviewed question whose evidence cannot settle the outcome, with the precise uncertainty, examined sources and what would resolve it. Opposing sources require a maintainer decision with a rationale. Separate uses can have different decisions, as with collision and preimage resistance. Identity-only records can have zero decisions. A consumer with incomplete observations can still read each conditional decision. Adapters, scanner fallbacks and remediation priority belong to the consumer. An explicit product convention can be attributed as a stance if useful. Public data need no compatibility bridge for historical IDs or views.

## Disposition of the existing design

| Existing design | Action | Consequence for authors and consumers |
| --- | --- | --- |
| Entity/evidence IDs, schemes, configurations, composites, registry entries and exact namespaced identifiers | Keep | Record standardized objects and roles. Bindings identify the target and fixed parameters. Retain meaningful configuration records even when a family-level rule covers them. |
| Synthetic threshold entities, `scheme_ref`, `components`, `targets` | Adjust | Move a threshold-only record to a scoped fact/decision. Carry evidence for specializing or binding a scheme. Component roles support navigation. Judging the whole composition requires evidence for that use of the whole. |
| `source_statement`, `security_level`, `parameter_claim_ids` | Adjust | Group facts checked and corrected together. Store values in their owning group once. Preserve bounds and units. Exports can project parameters with the ID of the owning fact for each key. Remove the undifferentiated list of parameter sources. |
| `parameter_requirements`, `parameter_rules`, controlled vocabulary | Simplify | Keep typed predicates for decisive measurable quantities, established property/use names and role definitions. Preserve decisive qualitative conditions as cited text where sufficient. Add a controlled term when an actual comparison needs it. Remove compulsory paired text/IDs, global six-field equality and rule-ID bucketing as tests of semantic equivalence. |
| `classification_mapping`, automatic scope/evidence unions, `scope_override` | Replace | The maintainer approves the case and its basis. Its scope can reference an existing fact and be explicitly narrowed. Supporting a binding, attack or strength assessment are different roles. A citation to a policy passage cannot expand a conclusion. |
| Parallel classical and quantum assessments, `disputed`, `gap_kind`, `blocked_dimensions`, default `unknown` | Remove | Publish one status per applicable case. Preserve independent strength and attack facts. Qualitative limits stay with the case. A reviewed unresolved question can receive an explicit `To confirm` decision. |
| Institutional stances, source metadata, negative applicability notes, operational assumptions | Keep | Preserve source wording, dates at their published precision, prerequisites and consequences of violating them. Stances have their own scope and source links. |
| Duplicate `cryptographic_analysis`, claim edit timestamps, structured policy deadlines and `hndl` | Keep the proposed deletions | Retain supported facts, timeline wording, use boundaries and relevant historical evidence at their owning source or stance. Preserve decision-specific reasoning in a concise public reason. |
| Reviewed/candidate separation, versioned releases, reverse evidence index, full/public export | Keep and extend | Include applicable facts even when no decision cites them yet. Generate reverse links for navigation when useful. The review starts with the complete releases; authors maintain no separate candidate index. Publish reviewed data with all references resolvable. The lookup CLI can illustrate consumption. |

The [issue register](KNOWN_ISSUES.md) remains the regression inventory. PQC-01/02/03 motivate visible predicates, scoped uncertainty and preservation of facts under a single final status. PQC-04/05/06 require semantic scope review, role-appropriate evidence and narrow attack wording. PQC-07/08/09 require property-level strength, source-precise policy wording and traceability per fixed value. Revise the old PQC-03 parallel-output regression to check a single final label. Independent source facts remain available for review. Consumers can act on a weak verdict directly.

## Minimum information model

The following are logical records. Entities can own facts and decisions in one YAML file. Evidence retains its existing record format. Common review metadata is shown once per approved revision or batch with the covered IDs, reviewer and date. The release header pins the data revision and one methodology revision for all criteria. A criterion reference resolves against this header; an old/new comparison pins both headers.

| Record | Minimum contents | Publishing invariant |
| --- | --- | --- |
| Entity | ID, kind, name, namespaced identifiers when applicable | A binding or specialization carries its evidence in a fact. Identifiers, aliases and components alone grant no risk inheritance. |
| Fact group | ID, scope, source-backed statement or typed values, evidence references with optional passage detail | Own each fixed value once per scope. Store source estimates as estimates. One group may support several jointly defined values. Keep differently scoped, independently revisable or differently sourced values in separate groups. |
| Criterion | ID, applicability, test, outcome | Define the common classification test once. Numeric criteria identify a measured quantity, unit and comparison; qualitative criteria state the required evidence. The methodology owns project thresholds. |
| Decision | ID, scope, status, criterion IDs when applicable, additional basis if needed, reason | Reviewers verify all decisive premises. `To confirm` carries the open question and reviewed basis. Each covered case resolves to one final status. Cases outside coverage can have none. |
| Evidence | ID, source identity/version, URL, durable locator, review provenance | The public path from a value or decision ends in a reopenable passage. |

**Scope and values.** A scope identifies an entity and, for a decision, one use and assessed property. Add protocol, stage, threat or prerequisites where decisive. Ordinary equality and order comparisons carry units; omission is unspecified. `eq` denotes a single source rating, including a standard's tabulated estimate. `lt`, `le`, `gt` and `ge` preserve bounds. A bounded interval carries both ends on the same quantity. Conditions in one case are conjunctive. Express alternatives as separate case branches referencing shared facts. A premise only valid for one branch cannot support a sibling. A decision has one `scope`: write it explicitly, or use `scope: {from: fact_id}` with an optional `narrow` inside that same field. Narrowing adds restrictions to the referenced scope. The referenced fact is automatically part of the basis. `basis` lists only additional supporting facts (all supporting facts for a literal scope). Publication expands the effective scope and full basis. The reason explains the judgment; every decisive qualifier belongs in the scope. Reviewing multiple facts never authorizes an automatic union of their scopes.

**Reason.** A published decision has one reason that explains the conclusion, the evidence choice and any material limits. The numeric part comes from the active versioned criterion and the applicable reviewed bound. The source uses `{{comparison}}` where that comparison belongs. A decision whose generated comparison needs no context can omit the authored reason. Qualitative and pending judgments retain the reviewed explanation. Full and risk queries and all binding projections return the same reason for the decision.

**Reuse.** A reviewed binding states which use and property a scheme implements and which parameters remain variable. A family decision is discoverable through that binding only within the reviewed range of reuse. Match the assessed use and property at each step. A JOSE signature binding uses `digital-signature` and carries `protocol: JWS`. Intersect the restrictions along the path with the family case. Its JOSE projection retains JWS even when the family fact is protocol-independent. A conflicting protocol makes that path inapplicable. A component edge, such as a hash inside a MAC, does not license transfer of a signature collision finding. A nonconforming deployment can still be assessed for the underlying cryptographic operation while its conformance is recorded separately.

**Review coverage.** A fact that bears on a numeric criterion must encode the quantity, unit and supported bound in its own scope, including when it clears the current floor. If a source cannot supply a usable bound, keep its qualitative finding and flag its scope for manual review when the criterion changes. Resolve multiple facts about the same quantity within the case before deciding. An exact estimate may refine a weaker bound; incompatible estimates require adjudication. An unresolved comparison is never grounds by itself for a quantum-safe decision.

**Publication.** The public projection expands a decision into entity, effective case, final status, reason, criterion ID/version and supporting fact/evidence references. Publish shared objects once and retain the scoped paths to them. Before release, compare proposed decisions for the same object/use/property, including applicable family decisions. Resolve overlap by partitioning the cases or issuing a single reviewed decision for their intersection. A broad quantum fact is valid background for a weak case; it does not create a competing final decision. Check typed intervals mechanically; reviewers resolve qualitative overlap and conflicting sources. A revised source, withdrawn fact or changed criterion cannot leave a stale decision in the new release. Publish the coherent reviewed revision atomically.

## Finding the work when knowledge changes

**Enumerate both releases.** Walk the union of old and proposed entity IDs, their facts, all published decisions and both versions of reviewed binding paths. Include identity-only entities, missing inputs, additions, withdrawals and objects with no old hit. Within that inventory consider the union of old applicability, new applicability and every case previously justified by the changed criterion. A removed criterion has an empty new range. For a source or binding change, consider both endpoints and both revisions, including newly supported cases. A reverse index may speed up a walk; the full inventory defines its coverage.

**Select differences.** For `strength < T`, the membership change from cutoff A to cutoff B lies in `[min(A,B), max(A,B))` in either direction. Compare that band with the fact's supported values within the applicable use, property and case. Disjoint values keep the criterion result. Values wholly within the band flip; a partial intersection needs refinement or individual review even when both whole-fact summaries say “indeterminate”. This shortcut applies only on shared scope with the same quantity, unit and strict comparator. Added/removed scopes, changed comparators or qualitative premises use the old and new criteria in full. If applicability or overlap cannot be excluded, retain the case for review. A changed explanation, fact or path can require review even when the status is unchanged.

**Compare the published answer.** Build old and proposed cases from their own premises. Compare use, property, effective conditions, status, criteria, full supporting basis, provenance and reason; a changed family case also requires comparison of its public projections through applicable bindings. A new winning criterion replaces the old decision's conditions and evidence with those supported by the new basis. Group identical determinate differences for batch approval. Send only unresolved differences (including missing premises, conflicting evidence and unclear scope) for individual adjudication. A maintainer can conclude `To confirm` with a reason. Derive unchanged entries and coverage totals from the comparison; one methodology-version bump alone does not reopen every unchanged row.

**Release check.** Record the two revisions, trigger and disposition of each difference (new, replaced, withdrawn or individually resolved), including affected projected cases. For each old decision, record which parts of its effective scope are retained, replaced or withdrawn. A replacement covers only the intersection justified by its new premises. Record the disposition and reason for the remainder. The parts must be disjoint and together cover the whole old scope. An uncovered part or conflicting dispositions keep the review open. Require a decision for every newly settled case, and verify the reader-visible case on every affected binding. Keep unresolved work in the review queue until the release is coherent. No per-entity candidate flags are needed.

## Three design checks on reviewed records

These YAML fragments use the proposed field names. Entity and evidence IDs reuse the existing corpus where suitable. The new subject `rsa-signatures` denotes RSA signing broadly, including short keys outside current FIPS approval. Each fragment shows the relevant slice of a release; source metadata lives in the linked reviewed records.

### 1. Short RSA and the JOSE RS256 binding

```yaml
release: {data_revision: design-rehearsal, methodology_revision: 0.3.0}
entities:
  - {id: rsa-signatures, kind: scheme, name: RSA digital signatures}
  - {id: rsassa-pkcs1-v1-5, kind: scheme, name: RSASSA-PKCS1-v1_5}
  - {id: jose-rs256, kind: registry_mapping, name: RS256, identifiers: [{namespace: iana.jose.alg, value: RS256}]}
  - {id: jose-rs384, kind: registry_mapping, name: RS384, identifiers: [{namespace: iana.jose.alg, value: RS384}]}
  - {id: jose-rs512, kind: registry_mapping, name: RS512, identifiers: [{namespace: iana.jose.alg, value: RS512}]}
facts:
  - id: jose-rs256-settings
    scope: {entity: jose-rs256, use: digital-signature, protocol: JWS, property: signature-authenticity}
    values: {binding: rsassa-pkcs1-v1-5, signature_hash: SHA-256}
    evidence: [rfc7518-jose-rs]
  - id: jose-rs384-binding
    scope: {entity: jose-rs384, use: digital-signature, protocol: JWS, property: signature-authenticity}
    values: {binding: rsassa-pkcs1-v1-5, signature_hash: SHA-384}
    evidence: [rfc7518-jose-rs]
  - id: jose-rs512-binding
    scope: {entity: jose-rs512, use: digital-signature, protocol: JWS, property: signature-authenticity}
    values: {binding: rsassa-pkcs1-v1-5, signature_hash: SHA-512}
    evidence: [rfc7518-jose-rs]
  - id: jose-rs256-key-requirement
    scope: {entity: jose-rs256, use: digital-signature, protocol: JWS}
    values: {required_modulus_length: {ge: 2048, unit: bits}}
    evidence: [rfc7518-jose-rs]
  - id: rsassa-pkcs1-v1-5-definition
    scope: {entity: rsassa-pkcs1-v1-5, use: digital-signature, property: signature-authenticity}
    values: {specializes: rsa-signatures}
    evidence: [rfc8017-rsassa-pkcs1-v1-5]
  - id: rsa-short-sig-range-strength
    scope: {entity: rsa-signatures, use: digital-signature, property: signature-authenticity, when: {observed_modulus_length: {lt: 2048, unit: bits}}}
    values: {classical_strength: {lt: 112, unit: bits}}
    evidence: [nist-sp800-131ar2-table2-digital-signatures, nist-sp800-57pt1r5-table2-asymmetric-strengths]
criteria:
  - {id: R16-A, applies_to: assessed-classical-strength, test: {classical_strength: {lt: 112, unit: bits}}, outcome: weak}
decisions:
  - id: rsa-short-signature-strength
    scope: {from: rsa-short-sig-range-strength}
    status: weak
    criteria: [R16-A]
    reason: The supported strength range lies wholly below the R16-A floor.
```

Review the two binding steps for JWS signature authenticity. A bare RS256 identifier fixes SHA-256 and exposes the conditional RSA decision. It supplies no observed key length. For an observed 1024-bit signature operation, the public answer is **weak** under R16-A, and the key also violates the JOSE minimum. At 2048 bits the short-key predicate is false. A separate reviewed RSA strength and quantum assessment supports the 2048-bit result in case 2. This decision never cites the historical verification policy. A changed JOSE minimum reopens the conformance fact; a changed RSA strength fact reopens the weak decision and the paths that display it. [RS256](../data/reviewed/entity/jose-rs256.yaml) · [Scheme definition](../data/reviewed/entity/rsassa-pkcs1-v1-5.yaml) · [Short RSA strength and policy](../data/reviewed/entity/rsa-signatures.yaml)

### 2. Change the R16-A floor from 112 to 128 in a rehearsal

```yaml
facts:
  - id: rsa-2048-config-binding
    scope: {entity: rsa-2048-signature, use: digital-signature, property: signature-authenticity}
    values: {specializes: rsa-signatures, fixed_modulus_length: {eq: 2048, unit: bits}}
    evidence: [nist-sp800-57pt1r5-table2-asymmetric-strengths, fips186-5-dsa-rsa-ecdsa-scope]
  - id: rsa-2048-sig-classical-strength
    scope: {entity: rsa-signatures, use: digital-signature, property: signature-authenticity, when: {observed_modulus_length: {eq: 2048, unit: bits}}}
    values: {classical_strength: {eq: 112, unit: bits}}
    evidence: [nist-sp800-57pt1r5-table2-asymmetric-strengths]
  - id: rsa-2048-sig-crqc
    scope: {entity: rsa-signatures, use: digital-signature, property: signature-authenticity, when: {observed_modulus_length: {eq: 2048, unit: bits}}, threat: cryptanalytically relevant quantum computer}
    statement: A cryptanalytically relevant quantum computer running Shor's algorithm threatens RSA signature authenticity.
    evidence: [nist-ir8547-signatures]
  - id: rsa-1024-sig-classical-strength
    scope: {entity: rsa-1024-signature, use: digital-signature, property: signature-authenticity}
    values: {classical_strength: {le: 80, unit: bits}}
    evidence: [nist-sp800-57pt1r5-table2-asymmetric-strengths]
  - id: dsa-2048-256-strength-floor
    scope: {entity: dsa-signature-fips186, use: digital-signature, property: signature-authenticity, when: {L: {eq: 2048, unit: bits}, N: {eq: 256, unit: bits}}}
    values: {classical_strength: {ge: 112, unit: bits}}
    evidence: [nist-sp800-131ar2-table2-digital-signatures]
decisions:
  - id: rsa-2048-signature-authenticity
    scope: {from: rsa-2048-sig-crqc}
    status: quantum-vulnerable
    criteria: [M-QV-001]
    basis: [rsa-2048-sig-classical-strength]
    reason: The reviewed 2048-bit table rating clears the current R16-A floor. Under the stated CRQC assumption, RSA signing is vulnerable.
```

The RSA strength table directly supports the family case at exactly 2048 modulus bits. The configuration binds to that case. The RS schemes reach it via their reviewed RSA signature specialization. The CRQC premise uses the reviewed RSA signature-family assessment at that size. An arbitrary configuration finding cannot be promoted to a family fact through a parent pointer alone. [RSA family scope](../data/reviewed/entity/rsa-signature-fips186.yaml) · [RS scheme quantum basis](../data/reviewed/entity/rsassa-pkcs1-v1-5.yaml)

The DSA fact isolates one explicitly named parameter pair from the reviewed range statement. Its lower bound comes from the 131A table. The old claim also discusses short keys and other parameter pairs; copy only the supported branch and review its new scope. The table below tests what that particular bound proves. A narrower independent estimate, if available, belongs in the individual review. [DSA range statement](../data/reviewed/entity/dsa-signature-fips186.yaml) · [131A table evidence](../data/reviewed/evidence/nist-sp800-131ar2-table2-digital-signatures.yaml)

| Reviewed fact | Old R16-A | Hypothetical R16-A | Re-review result |
| --- | --- | --- | --- |
| RSA-2048, table rating 112 bits | Excluded | Matches | Batch candidate. The same signature case changes from quantum-vulnerable to weak. Its previous criterion list contained only M-QV-001. |
| RSA-1024, at most 80 bits | Matches | Matches | Keep weak and refresh the comparison in the published reason. |
| DSA (2048, 256), at least 112 bits | Excluded | Indeterminate | Individual review. Preserve the bound and check further evidence before deciding this case. |

Scanning the three classical-strength facts finds the newly weak RSA case even if the index of old R16-A *decisions* is empty for that case. The quantum-source record and the ES384 encoding lengths are outside this numeric comparison. A separate strict-comparison control at exactly 128 is excluded by both thresholds. [RSA-2048](../data/reviewed/entity/rsa-2048-signature.yaml) · [RSA-1024](../data/reviewed/entity/rsa-1024-signature.yaml)

### 3. ES384 binding and encoding provenance

```yaml
entities:
  - {id: jose-es384, kind: registry_mapping, name: ES384, identifiers: [{namespace: iana.jose.alg, value: ES384}]}
facts:
  - id: jose-es384-binding
    scope: {entity: jose-es384, use: digital-signature, protocol: JWS, property: signature-authenticity}
    values: {binding: ecdsa-signature-fips186, named_curve: P-384, signature_hash: SHA-384}
    evidence: [rfc7518-jose-es384]
    passage: Section 3.4, ES384 algorithm row and signature definition
  - id: jose-es384-signature-encoding
    scope: {entity: jose-es384, use: digital-signature, protocol: JWS}
    values: {ecdsa_component_length: {eq: 384, unit: bits}, jws_signature_length: {eq: 96, unit: octets}}
    evidence: [rfc7518-jose-es384]
    passage: Section 3.4, ECDSA signature validation and fixed-width R and S encoding
```

Reading the JWS length leads to 96 octets → encoding fact → RFC 7518 §3.4 encoding passage. Reading P-384 leads to the binding fact and the algorithm definition. Both paths reuse one evidence record. A change to the encoding passage selects both groups for initial source review. If the binding passage is unchanged, record it as checked; reopen only encoding-dependent outputs. As a negative control, omit the encoding group: a projected 96-octet value must disappear or fail provenance validation. Neither the binding nor registry registration can justify retaining it. These identity/encoding facts do not issue an ES384 risk decision. [ES384 entity](../data/reviewed/entity/jose-es384.yaml) · [Evidence and locator](../data/reviewed/evidence/rfc7518-jose-es384.yaml)

## Four coverage regressions

Run each change against a fresh copy of the baseline in memory. The scope-removal trial uses the literal usage value `key-establishment`. Other uses such as `key-agreement` remain in scope.

| Trial | Inputs and expected disposition | Negative control |
| --- | --- | --- |
| 1. A criterion loses part of its scope | Remove `key-establishment` from R16-A. Enumerating old and new releases finds the two previous explicit R16-A mappings on `rsa-1024-key-establishment` and `rsa-short-key-establishment`. Retire their R16-A justification and reassess the surviving cases against the remaining criteria. Reconcile each old scope against the two dispositions in the table below. | The RSA signature mappings still qualify where their existing predicates hold. Filtering on the new scope alone misses both exits. Submitting only the two replacement ID pairs or omitting either withdrawal must fail reconciliation. |
| 2. Both interval summaries stay indeterminate | For the DSA (2048, 256) fact `strength >= 112`, rehearse `<120` → `<128`. The fact intersects the changed band [120,128), so queue individual review even though both summaries are indeterminate. The reverse change has the same affected band. | In both directions exactly 120 changes membership and exactly 128 does not. The RSA upper bound of 80 is disjoint and stays matched. No exact DSA strength or changed DSA status follows from this exercise. |
| 3. A changed family case reaches every applicable binding | For 112 → 128 the changed case is RSA signature authenticity with a 2048-bit modulus. Compare its projection on the named configuration and through RSASSA-PKCS1-v1_5 to all three reviewed JOSE RS identifiers. With an observed 2048-bit key and under the old CRQC assumption, each changes from quantum-vulnerable to weak. The new weak case is also visible without that threat premise. Match use and property at each hop. Retain JWS, the identifier's binding fact and its distinct hash in each JOSE projection. | At 1024 bits the short-key decision remains weak. A bare RS identifier exposes the condition without supplying the modulus. Reject a projection with JWS dropped and a path with incompatible use, property or protocol. The signature decision cannot reach RSA key transport. |
| 4. Changing the winner removes old conditions | Rebuild the 2048-bit decision below. Keep use, property and exact modulus. Replace M-QV-001, the CRQC qualifier, quantum basis and explanation with the matching R16-A basis and reason. The old quantum fact remains available on its own. | Merely changing the old status to weak must fail comparison with the expected complete decision, even if a status-only diff would pass. |

### Trial 1 · dispositions for the two outgoing decisions

Both rows concern RSA key establishment and the secrecy of the established key. Let **Q** denote the reviewed threat premise that a cryptanalytically relevant quantum computer runs Shor's algorithm. Each old `weak` decision covered its stated modulus range independently of Q. Partition that range for this hypothetical change as follows.

| Old decision | Old observed modulus (bits) | Within the old scope where Q holds | Remainder of that old scope |
| --- | --- | --- | --- |
| `rsa-1024-ke-r16-a` | `= 1024` | Replace with `rsa-1024-ke-qv` under Q. | Withdraw the former `weak` verdict outside Q. |
| `rsa-short-ke-r16-a` | `< 2048` | Replace with `rsa-short-ke-qv` under Q, restricted to this modulus range. | Withdraw the former `weak` verdict outside Q. |

Both withdrawals have the same reason. In this trial R16-A no longer covers this use and the remaining reviewed mapping supports only a conditional `quantum-vulnerable` verdict. With the threat unspecified, the reader sees that conditional verdict. The withdrawal supplies no independent status. At 1024 bits both old records need a disposition and their outcomes agree. At 1536 bits only the short-modulus row applies. At 2048 bits neither row applies.

### Trial 4 · complete replacement

Expected proposed decision for trial 4 (hypothetical revision only). The one fact referenced by its scope supplies the complete direct basis; JOSE projections also identify the facts along their binding path.

```yaml
decisions:
  - id: rsa-2048-signature-authenticity
    scope: {from: rsa-2048-sig-classical-strength}
    status: weak
    criteria: [R16-A]
    reason: The 112-bit RSA table rating falls below the trial 128-bit R16-A floor.
```

## Verification scope

The evidence rehearsal holds the 0.3.0 criteria fixed and applies a hypothetical RSA-2048 signing erratum, then a source revision and an evidence-choice explanation edit. Enumerate every applicable 2048-bit signature-authenticity binding. Check that the original source remains traceable, the correction gets its own evidence record and the same-status changes appear in both direct and projected comparison rows. [Hypothetical evidence correction](reviews/README.md#hypothetical-evidence-correction)

To repeat the design checks, load the three baseline YAML fragments and the fourth fragment as the expected replacement. Compare their source references with the reviewed dataset at `c16ee07`. Enumerate entities before applying any old/new criterion filter. For case 1 check missing, 1024 and 2048 modulus inputs; for case 2 evaluate the bounds in both directions; for case 3 project fixed values with and without the encoding group. The four trial rows specify the expected differences and controls.

**Final design verification · 2026-12-11.** The in-memory check loaded the four YAML fragments, the trial 1 disposition table and the reviewed corpus at `c16ee07` using Node 24. All 13 example facts resolved to evidence with passage locators across seven distinct records.

1. **Scope removal passed.** Enumerating 88 entities found 23 old R16-A mappings. Twenty-one retained their justification. Each of the two exits had a Q-qualified replacement and an explicit withdrawal for its remaining scope. The 1024-, 1536- and 2048-bit controls matched two rows, one row and zero rows respectively. Submitting only the ID pairs failed. Removing either withdrawal independently also failed. [RSA-1024 key establishment](../data/reviewed/entity/rsa-1024-key-establishment.yaml) · [Short RSA key establishment](../data/reviewed/entity/rsa-key-establishment.yaml)
2. **Interval changes passed.** Both directions between 120 and 128 selected the DSA lower bound for review. Exactly 120 changed membership and exactly 128 retained its result. The RSA upper bound of 80 stayed below both thresholds. Lowering 112 to 80 made that bound indeterminate.
3. **Binding projections passed.** The fixed configuration and all three RS identifiers reached the changed 2048-bit case. Each JOSE path matched use and property at both hops and preserved JWS, its hash and both binding facts. Removing JWS from the projection failed validation. Conflicting protocol, use or property yielded no projection. An unspecified modulus exposed conditional decisions. The 1024-bit case stayed weak. [RS384](../data/reviewed/entity/jose-rs384.yaml) · [RS512](../data/reviewed/entity/jose-rs512.yaml)
4. **Winner change passed.** Rebuilding the 2048-bit decision at the trial floor reproduced the expected scope, status, criterion, basis, evidence and reason. The CRQC premise disappeared from the weak decision. Relabelling the old decision alone failed comparison.

The ES384 provenance control also passed. Removing its encoding fact left only the curve and hash in the parameter projection.

The scope-removal inventory covered the reviewed corpus. The remaining checks covered the specified design examples. End-to-end release acceptance requires comparing both complete published projections once the design is implemented.
