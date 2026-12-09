# Coverage

The denominators below apply to the stated source or sample. Queries may resolve additional linked objects, and the surrounding protocols or registries may contain additional entries.

| Source and scope | Coverage and known gaps |
| --- | --- |
| [NIST SP 800-57 Part 1 Rev. 5](https://doi.org/10.6028/NIST.SP.800-57pt1r5), Table 3 | SHA-1 collision resistance for digital signatures is covered under R16-A. Other usages, including HMAC, require separate evidence. |
| [FIPS 203](https://doi.org/10.6028/NIST.FIPS.203) §8 Table 2 | 3/3 ML-KEM parameter sets, with parameter values, minimum RBG strength, and conditional quantum assessments. |
| [NIST IR 8547](https://doi.org/10.6028/NIST.IR.8547) §2.1.1 | 3/3 traditional FIPS 186 signature families, with their CRQC attack model. |
| NIST IR 8547 §4.1.1 Table 2 | 3/3 traditional signature families in the transition table. Includes the strength thresholds and two transition stages, with separate federal priority system guidance. Specific historical verification uses need additional applicable guidance. |
| [FIPS 204](https://doi.org/10.6028/NIST.FIPS.204) | 3/3 ML-DSA parameter sets. ML-DSA-44 has two categories depending on the key generation RBG strength. |
| [FIPS 205](https://doi.org/10.6028/NIST.FIPS.205) | 12/12 SLH-DSA parameter sets. Direct signing and use with pre-hashing have separate conditions. |
| [IANA TLS Cipher Suites](https://www.iana.org/assignments/tls-parameters/tls-parameters.xhtml#tls-parameters-4) | 1/1 selected row, 0x13,0x01. The suite alone leaves handshake context unresolved. |
| IANA JOSE and [RFC 7518 §3.5](https://www.rfc-editor.org/rfc/rfc7518.html#section-3.5) | 3/3 PS signature identifiers. Each links to RSASSA-PSS and leaves the actual modulus length open. |
| IANA JOSE and [RFC 7518 §3.3](https://www.rfc-editor.org/rfc/rfc7518.html#section-3.3) | 3/3 RS signature identifiers with source-backed hashes, key length requirements, and row dates. Each links to RSASSA-PKCS1-v1_5. |
| IANA JOSE and [RFC 7518 §3.4](https://www.rfc-editor.org/rfc/rfc7518.html#section-3.4) | 1/1 selected row, ES384. Links to ECDSA with P-384 and SHA-384. Signature encoding is recorded separately from the scheme binding. |
| IANA JOSE and [RFC 9864 §4.1](https://www.rfc-editor.org/rfc/rfc9864.html#section-4.1) | 3/3 alg identifiers, including the former and current EdDSA requirements and two parameter-specific replacements. |

Report incorrect scope or a revised source through the [data correction template](../.github/ISSUE_TEMPLATE/data-correction.md).
