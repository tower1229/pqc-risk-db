# Source and review policy

> **Branch status (`feat/schema-0.5.0`):** Finalized target policy for Schema `0.5.0` / Methodology `0.3.0`. Current repository schemas, scripts, and reviewed data on this branch remain at `0.4.0` / `0.2.0` pending migration.

## Select a source for each claim

| Claim | Preferred source | Scope to verify |
| --- | --- | --- |
| Definition, parameter, encoding, or construction | Governing specification, official erratum, or clearly marked draft | Version, fixed vs. variable parameters, prerequisites |
| Protocol identifier, code point, or OID | Official registry and defining specification | Namespace, exact registered value, object type, bound parameters |
| Attack, security strength, or cryptographic property | Authoritative standards assessment or original cryptanalysis research | Security property, attacker model, decisive conditions, exact strength vs. inequality, limits |
| Institutional stance, deprecation, or migration guidance | Original publication from the issuing institution | Jurisdiction, target object, scoped use, original wording (including any stated timeline text) |

Blogs, search summaries, secondary databases, and AI outputs may help discover primary sources, but published claims require direct, applicable primary evidence. Preserve source maturity, original terminology, and normative distinctions (`MUST`, `MAY`, `Deprecated`, `Disallowed`, `Legacy use`, `draft`, `final`). Retain exact official titles, brief source-language quotations, and exact protocol values where needed for traceability; label any separate English translation explicitly.

## Record precise evidence

Split independently correctable facts into separate `source_statement` claims. Keep each `source_statement` focused on what the primary source establishes, its exact scope, and—when explicitly given as an exact value—its objective `security_level`. Keep classification reasoning out of YAML claim text: record the rule binding in `classification_mapping` (citing `source_claim_ids`, inheriting effective scope and evidence per the [data contract](docs/DATA_CONTRACT.md#effective-scope-inheritance-and-validation)) and store detailed review reasoning in the review receipt.

Reuse an evidence ID when publisher, document version, and supporting passage match. Update the evidence record if its existing `locator` or reviewed scope does not cover a new claim. Cite distinct provisions, registry rows with distinct dates, or document versions separately whenever the distinction could affect future re-review.

### Locator conventions

Keep `evidence.locator` as a single reproducible string. Put **version-stable native anchors first**, and place optional page numbers in parentheses as supplemental navigation:

- **Standards and papers:** Section number, table, row, or figure first, with optional page numbers in parentheses—for example, `§3 Table 2 (pp. 9–10)` or `§4.5, Table 2 (p. 11)`.
- **RFCs:** Section or appendix identifier—for example, `§3` or `Appendix A.1`.
- **IANA JOSE registry XML rows:** Start with the relative XML path from the root registry using local names in the IANA XML namespace, for example `registry[@id="web-signature-encryption-algorithms"]/record[value="ES384"]`. When one evidence record covers multiple rows sharing identical date attributes, combine their exact values with `or` in the predicate, followed by concise human-readable context.
- **Other primary sources:** Use the most durable structural anchor available (clause, table row, registry key, or source path and symbol).

Record `publisher`, `title`, `url`, `document_id`, `document_version`, `locator`, and `license_note` on every evidence record. Include a short `excerpt`, `archive_url`, or `content_sha256` where helpful to identify what was verified. Extensive reproduction of third-party material requires permission.

### Controlled vocabulary discipline

When assigning `scope.attack_model_id` and `scope.condition_ids`:

- Select an existing `active` term from `data/vocabulary/attack-models.yaml` or `data/vocabulary/conditions.yaml` whenever the semantics match.
- Add a new `attack_model_id` only for a genuinely distinct attacker capability or attack model.
- Add a new `condition_id` only when a condition is **decision-relevant** (removing it would alter applicability, the conclusion, or conflict grouping) and is **not** already represented by `parameters`, `parameter_rules`, `usages`, `security_properties`, or `lifecycle_stages`. Leave explanatory notes, hardness assumptions, and gap text in free-text `conditions` or `missing_information`.

## Preserve date precision

Date fields are kept strictly to source traceability and review provenance:

- `source_published_at` and `source_updated_at` (on `evidence`) record the source's own publication and revision dates for the cited scope, preserving year, quarter, month, or day precision (`YYYY`, `YYYY-Qn`, `YYYY-MM`, or `YYYY-MM-DD`). For registry rows, use the row's own registration and revision dates when published; omit unavailable dates rather than inventing precision. HTTP metadata and download timestamps do not establish when cited text was revised.
- `accessed_at` (on `evidence`) records the UTC timestamp when the cited material was successfully accessed.
- `reviewed_at` (on `evidence`, `entity`, `claims`, and vocabulary terms) records when that scope was actually reviewed. A translation or editorial touch without source re-review keeps the existing `reviewed_at`.

Claim edit history is tracked in Git rather than a separate claim-change timestamp. Institutional policy timelines (such as deprecation or disallowance years) are preserved verbatim in `institutional_stances[].original_status` and in cited evidence—never invent month/day bounds to populate structured policy date fields. Keep missing parameters, inequalities, uncertainty, and assumptions explicit.

## Submit and review changes

1. Search existing stable IDs first. Place new unreviewed records under [data/candidates](data/candidates/) and edit existing candidates in place. For existing reviewed records, propose a patch on a focused branch and list every affected record, claim, vocabulary term, and evidence ID requiring review.
2. Provide a handoff summarizing changed IDs, direct source URLs and locators, effective scopes (including any `scope_override`, `attack_model_id`, `condition_ids`, and `gap_kind`), intended mappings, and unresolved gaps. Record the actual collection and review work; keep public PR text focused on verifiable evidence and scope.
3. Reviewers reopen the primary material independently. Verify object identity, document version, wording, fixed vs. scoped parameters, objective `security_level` exactness, effective mapping scope, vocabulary IDs, `gap_kind` (inspecting derived `assessments` output to confirm every `prerequisite` gap matches its intended mapping's effective grouping key), normative status, evidence dates, linkage, and licensing. Record the actual reviewer, date, reviewed scope, disposition, and any corrections in the review record. Prefer independent review; explicitly disclose a same-person or same-agent second pass and its limits.
4. Promote a new record from `data/candidates/` to `data/reviewed/` in one atomic change only after the record, all of its claims, all referenced vocabulary terms, and all dependent evidence records pass review. Preserve `unknown` assessments where identity is established but security evidence remains incomplete. Never place synthetic fixtures or placeholder URLs in `data/`.

When a primary source changes, inspect the exact new version (including errata, amendments, and successor standards). Use `evidence_usage` from `npm run --silent export:data` to find every affected `source_statement` and dependent `classification_mapping`. Re-evaluate claim by claim whether to update, split scope, or withdraw, and compare `export:public` and representative `lookup` outputs before and after the change.
