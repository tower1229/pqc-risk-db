# Source and review policy

## Select a source for each claim

| Claim | Preferred source | Scope to verify |
| --- | --- | --- |
| Definition, parameter, encoding, or construction | Governing specification, official erratum, or clearly marked draft | Version, fixed and variable parameters, prerequisites |
| Protocol identifier, code point, or OID | Official registry and defining specification | Namespace, original value, object type, bound parameters |
| Attack or cryptographic property | Applicable authoritative assessment or original cryptanalysis research | Property, attacker capabilities, conditions, complexity, limits |
| Deprecation, disallowance, or migration | Original publication from the issuer | Jurisdiction, object, use, effective date, transition period |

Blogs, search summaries, secondary databases, and AI outputs can lead to sources. Published claims need direct, applicable evidence. Preserve the source's maturity, original terms, and distinctions such as MUST, MAY, deprecated, disallowed, draft, and final. Retain exact official titles, brief source-language quotations, and original protocol values when needed for traceability. Label a separate English translation when one is provided.

## Record precise evidence

Split independently correctable facts into separate claims. Each claim should make clear what the source says, what it applies to, what the database normalized, and what remains unresolved. Follow the [data contract](docs/DATA_CONTRACT.md#claims-and-evidence) for fields and the [methodology](METHODOLOGY.md) for mappings.

Reuse an evidence ID when the publisher, version, and supporting passage are the same. Include a proposed evidence update if its existing locator or reviewed scope does not cover the new claim. Separately cite different provisions, registry rows with distinct dates, or versions where the distinction affects later review. A locator should identify the pages, sections, rows, or source code location the claim actually depends on. Registry descriptions, implementation requirements, and parameters may change independently even when they share a row.

For IANA JOSE row evidence, start the `locator` with the relative XML path from the root registry, for example `registry[@id="web-signature-encryption-algorithms"]/record[value="ES384"]`. The path uses local names in the IANA XML namespace. When one evidence record covers several rows with identical date attributes, put their exact values in the predicate separated by `or`. Put human-readable context after the path. For other sources, use the most reproducible locator available.

Record the publisher, title, URL, document ID and version if known, locator, and relevant licensing information. Include a short excerpt, paraphrase, archive link, or checksum as needed to identify what was checked. Extensive copies of third-party material require permission.

## Preserve date precision

- `source_published_at` and `source_updated_at` describe the source for the cited scope. For a registry row, use its own registration and revision dates when published. Omit the field for an unavailable date. A group Last Updated value can be recorded as group context in the locator. HTTP metadata and download dates do not establish when the cited text was revised.
- `accessed_at` is the time the cited material was successfully accessed.
- `reviewed_at` is the time the cited scope or claim was actually reviewed. A translation without source re-review keeps the existing date.
- `claim_changed_at`, if supplied, records a substantive change to the claim.

Preserve the source's year, quarter, month, or day precision. Keep missing parameters, estimates, uncertainty, and assumptions explicit.

## Submit and review changes

1. Search for stable IDs first. Put a new record under [data/candidates](data/candidates/) and edit an existing candidate in place. For existing reviewed records, propose a patch to the original paths in a focused branch and identify which claims and evidence need review.
2. Provide a handoff with the changed IDs, direct sources and locators, use and conditions, intended mappings, and unresolved gaps. Record the actual collection and review work. Use public PR text for the evidence and scope readers need.
3. Reviewers reopen the primary material. Check object identity, version, wording, parameters, use, property, attack model, normative status, dates, evidence linkage, and rights. Record the reviewer, actual date, reviewed scope, disposition, and unresolved issues in the review record. Prefer independent review. Disclose a same-person or same-agent second pass and its limits.
4. Move a new reviewed record from candidates to reviewed in one change only after the record and all its claims and dependencies have passed review. Preserve unknown assessments where identity is established and the security evidence remains incomplete. Never use synthetic fixtures as real evidence.

When a source changes, inspect the exact new version, including errata, draft amendments, and successor standards. Use `evidence_usage` in the complete export to locate affected facts and dependent mappings. Decide claim by claim what needs correction, another scope, or withdrawal. Compare the affected queries and exports against the previous data, checking both expected changes and facts that should stay stable.
