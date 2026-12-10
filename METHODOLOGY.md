# Classification methodology

Version 0.2.0 · 2026-12-07 (derived-view clarification 2026-12-10)

## 1. Assessment scope

Classify a defined object for the parameters, use, security property, attack model, and conditions the cited source supports. A conclusion for one use does not transfer to all uses of an algorithm. A component assessment does not automatically apply to the construction that uses it.

| Field | Meaning |
| --- | --- |
| `cryptographic_analysis` | A source's assessment of a cryptographic property, with its conditions and limits |
| `institutional_stances` | An institution's or registry's stated position within its scope and time period |
| `assessments` | The database's classification and gaps derived from reviewed claims |

Record a `source_statement` for the source's finding. A separate `classification_mapping` cites the supporting statements through `source_claim_ids` and records the evidence, `rule_id`, `methodology_version`, and rationale. Reviewed mappings depend on reviewed statements.

## 2. Rules

### Weak today (`weak`)

R16 defines three criteria for a weak assessment. Any one criterion can support a scoped assessment when the entry includes its use, parameters, rationale, source claims, and precise evidence.

| Rule | Criterion | Required evidence |
| --- | --- | --- |
| R16-A | Classical security strength below 112 bits for the evaluated use | Cite an applicable standard's table or row, or original analysis connecting the strength to the relevant parameters and property. Exactly 112 bits is outside this rule. A threshold comparison alone provides no evidence that a particular instance has been broken in practice. [NIST SP 800-57 Part 1 Rev. 5 §5.6.1, Tables 2 and 3](https://doi.org/10.6028/NIST.SP.800-57pt1r5) |
| R16-B | A design flaw with a publicly demonstrated practical attack | Cite the original research and define the broken property, construction, and conditions. Results specific to an implementation or deployment establish only that scope. |
| R16-C | The scheme lacks the encryption or authentication protection being evaluated | Cite the specification that defines the construction and identify the missing protection, such as peer authentication for anonymous key exchange. The evaluated protection must be relevant to the scheme's purpose. |

Deprecation, deadlines, and legacy names alone do not qualify. The SHA-1 signature assessment concerns collision resistance and leaves HMAC uses separately scoped. If a weak assessment needs missing information, retain applicable independently supported quantum findings and report the gap. Implementation, deployment, and migration information belongs in its own scope.

### M-QV-001 (`quantum-vulnerable`)

A reviewed source supports a known effective quantum attack on the specified security property. Record the model, parameters, and attack conditions. An assessment under a CRQC assumption describes a modeled adversary and does not establish that such a machine is available today. A lower security margin or a generic search speedup alone is insufficient.

### M-QS-001 (`quantum-safe`)

A reviewed source supports resistance to known quantum attacks under the stated parameters, use, and assumptions. Preserve the scope, status of the source, and review date. A post-quantum name, listing, component, or absence of a published attack alone is insufficient.

## 3. Risk labels and assessment status

| `assessment_status` | `risk_level` | Interpretation |
| --- | --- | --- |
| `assessed` | `weak`, `quantum-vulnerable`, or `quantum-safe` | A reviewed mapping satisfies the applicable rule |
| `needs_parameters` or `needs_context` | `unknown` | A parameter or use could change the result |
| `unassessed` or `disputed` | `unknown` | There is insufficient evidence or an unresolved disagreement |
| `not_applicable` | Omitted | The row itself has no assessable question, as with a pure registry identifier |

Keep the known facts and missing information. When several gaps apply, choose the status for the direct blocker and retain the other reasons. Review status describes source checking. Specification status describes source maturity. Assessment status describes what the scoped evidence supports. Resolution results such as `unrecognized` and `ambiguous` are returned by lookup.

## 4. Conflicting evidence

Compare parameter values, uses, properties, versions, attack models, and policy scopes before declaring a conflict. Keep separately scoped results. In an identical scope, supported classical weaknesses and quantum assessments are emitted independently so that neither dimension hides the other. Opposing quantum assessments in that scope produce `disputed` with `unknown` and links to both claims. Preserve supersession and historical scope when a newer source replaces an older one. See the [data contract](docs/DATA_CONTRACT.md#derived-assessments) for grouping and precedence.

A change to a classification rule calls for a methodology version change and review of the affected mappings and regressions. Emitting classical `weak` and quantum assessments independently in the derived view removes display shadowing without changing any R16, M-QV-001, or M-QS-001 mapping rule, so `methodology_version` remains `0.2.0`. Follow the [source policy](SOURCE_POLICY.md) for evidence review.
