# NIST IR 8547 Source Matrix (Tables 2–8)

**Weekly baseline completed on 2026-12-09.** All 46 source items have a
documented disposition. All 26 core items in Tables 2–5 have reviewed database
coverage. Rows 24–26 are available as `ml-kem-512`, `ml-kem-768`, and
`ml-kem-1024`, with separate evidence for Table 5 and its selection guidance.
The 20 items in Tables 6–8 are delivered in this report. Of these, SHA-1 has
partial database coverage and 19 have no matching reviewed record. The
public export at the Table 5 milestone contained 40 entities, 46 evidence records, and 214 claims.
The dated snapshots and row-level baseline counts below preserve the original
comparison.

Baseline checkout: `tower1229/pqc-risk-db` at
`2b23713ec5e14210e32e53699221587ed0cfcf067469ed81fc3eb43e5e736b10`
(`master`, merge of PR #11). Compared against `npm run --silent export:data`
from that tree (35 reviewed entities, 35 reviewed evidence records).

**After the Table 3 stateful signature review (2026-12-09).** Reviewed records
for rows 19 and 20 are available as `lms-hss-sp800208` and
`xmss-xmssmt-sp800208`. With these additions, 23 of the 26 core items are
covered. The remaining three are partially covered ML-KEM rows in Table 5.
Across all 46 items, 23 are covered, 4 partial, and 19 absent. The export at
this stage contains 40 entities and 44 evidence records.

**Subsequent coverage at `aca70f1` (2026-12-09).** [PR #12](https://github.com/tower1229/pqc-risk-db/pull/12)
added reviewed records for Table 4 rows 21–23: `ffc-dh-mqv-sp80056a`,
`ecc-dh-mqv-sp80056a`, and `rsa-key-establishment-sp80056b`. The resulting
export has 38 entities and 39 evidence records. Across the 46 items, 21 are
covered, 4 partial, and 21 absent. Within the 26 core items (Tables 2–5), 21
are covered, 3 partial (Table 5), and 2 absent (Table 3). The row-level coverage
and baseline count table below refer to `2b23713`.

Primary source: [NIST IR 8547](https://doi.org/10.6028/NIST.IR.8547),
*Transition to Post-Quantum Cryptography Standards*, October 2026 Final
([CSRC final record](https://csrc.nist.gov/pubs/ir/8547/final); document
history Draft 2024-11-12, Final 2026-10-27; PDF
`https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf`). Tables 2–8 are
in §4.1.1–§4.1.3 (printed pages 15–19; PDF pages 22–26).

## Counting rules

Denominator for Tables 2–8:

`3 + 17 + 3 + 3 + 3 + 1 + 16 = 46`

| Table | Rule used here | Count |
| --- | --- | ---: |
| 2 | One row per signature family | 3 |
| 3 | Expand ML-DSA (3) and SLH-DSA (12 named parameter sets); count LMS/HSS once and XMSS/XMSSMT once | 17 |
| 4 | One row per key-establishment family | 3 |
| 5 | One row per ML-KEM parameter set | 3 |
| 6 | One row per AES key size | 3 |
| 7 | One named AEAD parameter set | 1 |
| 8 | One row per named hash/XOF variant; record collision strength/category, preimage strength/category, and any XOF “large enough output” premise | 16 |

HQC standardization status is tracked separately and is **not** in the 46.

Coverage labels (relative to this baseline export only):

| Label | Meaning |
| --- | --- |
| `covered` | Stable ID(s) exist and the IR 8547 table conclusion for that object/use is in reviewed scope |
| `partial` | Related ID(s) exist, but scope, property, or IR 8547 locator is incomplete for this row |
| `absent` | No matching reviewed entity or evidence in the baseline export |
| `absent (sibling branch)` | Absent in baseline; work may exist on another unmerged branch and is not credited until accepted |

Sibling branches noted but **not** merged into this matrix: `data/ir8547-table3-lms-xmss`, `data/ir8547-table4-key-est`.

---

## Table 2 — Quantum-vulnerable digital signature algorithms

Source locator: [§4.1.1, Table 2 (printed p. 15 / PDF p. 22)](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=22).
Related CRQC discussion: [§2.1.1 (printed p. 3 / PDF p. 10)](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=10).

Official transition for all three rows: **Deprecated after 2030; Disallowed
after 2035**, under NIST standards and guidelines, with earlier federal
priority constraints via EO 14412 / OMB M-26-15 as stated after the table.

| # | Row | Object / use | Official conclusion | Baseline ID(s) | Coverage |
| ---: | --- | --- | --- | --- | --- |
| 1 | ECDSA [FIPS 186] | Digital signatures; parameters ≥ 112 bits classical security strength | Deprecated after 2030; disallowed after 2035 | `ecdsa-signature-fips186`; evidence `nist-ir8547-signatures`, `nist-ir8547-signature-transition`, `nist-ir8547-transition-status`, `eo14412-priority-signatures`, `omb-m2615-signature-phase` | `covered` — CRQC, deprecation, disallowance, priority deadlines, and legacy-verification boundary present. Strength floor is recorded as the family threshold; concrete curves remain out of this family record. |
| 2 | EdDSA [FIPS 186] | Digital signatures; parameters ≥ 128 bits classical security strength | Deprecated after 2030; disallowed after 2035 | `eddsa-signature-fips186`; same IR 8547 / EO / OMB evidence family | `covered` — same transition and CRQC scope as ECDSA; EdDSA-specific ≥128-bit threshold retained in claims. |
| 3 | RSA [FIPS 186] | Digital signatures; parameters ≥ 112 bits classical security strength | Deprecated after 2030; disallowed after 2035 | `rsa-signature-fips186`; same IR 8547 / EO / OMB evidence family | `covered` — family-level CRQC and transition covered. Actual modulus length for a deployment is not fixed by this family record (`rsassa-*` / JOSE rows leave key length open where the source does). |

---

## Table 3 — Post-quantum digital signature algorithms

Source locator: [§4.1.1, Table 3 (printed p. 16 / PDF p. 23)](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=23).
Pre-hash paragraph immediately under the table: digest for pre-hashing must
provide at least the same classical security strength as the parameter set.
ML-DSA-44 footnote 2: category drops to 1 if approved RBG security strength is
below 192 bits.

| # | Row / named set | Object / use | Official conclusion | Baseline ID(s) | Coverage |
| ---: | --- | --- | --- | --- | --- |
| 4 | ML-DSA-44 | PQ digital signature (FIPS 204) | Classical 128 bits; security category 2, or category 1 if RBG &lt; 192 bits | `ml-dsa-44`; evidence `nist-ir8547-pq-signatures-table3`, `fips204-signature-parameter-sets` | `covered` — both categories, pure signing, pre-hash condition, and sizes present. |
| 5 | ML-DSA-65 | PQ digital signature (FIPS 204) | Classical 192 bits; category 3 | `ml-dsa-65`; same evidence pair | `covered` |
| 6 | ML-DSA-87 | PQ digital signature (FIPS 204) | Classical 256 bits; category 5 | `ml-dsa-87`; same evidence pair | `covered` |
| 7 | SLH-DSA-SHA2-128s | PQ digital signature (FIPS 205) | Classical 128 bits; category 1 | `slh-dsa-sha2-128s`; `nist-ir8547-pq-signatures-table3`, `fips205-signature-parameter-sets` | `covered` |
| 8 | SLH-DSA-SHA2-128f | PQ digital signature (FIPS 205) | Classical 128 bits; category 1 | `slh-dsa-sha2-128f` | `covered` |
| 9 | SLH-DSA-SHAKE-128s | PQ digital signature (FIPS 205) | Classical 128 bits; category 1 | `slh-dsa-shake-128s` | `covered` |
| 10 | SLH-DSA-SHAKE-128f | PQ digital signature (FIPS 205) | Classical 128 bits; category 1 | `slh-dsa-shake-128f` | `covered` |
| 11 | SLH-DSA-SHA2-192s | PQ digital signature (FIPS 205) | Classical 192 bits; category 3 | `slh-dsa-sha2-192s` | `covered` |
| 12 | SLH-DSA-SHA2-192f | PQ digital signature (FIPS 205) | Classical 192 bits; category 3 | `slh-dsa-sha2-192f` | `covered` |
| 13 | SLH-DSA-SHAKE-192s | PQ digital signature (FIPS 205) | Classical 192 bits; category 3 | `slh-dsa-shake-192s` | `covered` |
| 14 | SLH-DSA-SHAKE-192f | PQ digital signature (FIPS 205) | Classical 192 bits; category 3 | `slh-dsa-shake-192f` | `covered` |
| 15 | SLH-DSA-SHA2-256s | PQ digital signature (FIPS 205) | Classical 256 bits; category 5 | `slh-dsa-sha2-256s` | `covered` |
| 16 | SLH-DSA-SHA2-256f | PQ digital signature (FIPS 205) | Classical 256 bits; category 5 | `slh-dsa-sha2-256f` | `covered` |
| 17 | SLH-DSA-SHAKE-256s | PQ digital signature (FIPS 205) | Classical 256 bits; category 5 | `slh-dsa-shake-256s` | `covered` |
| 18 | SLH-DSA-SHAKE-256f | PQ digital signature (FIPS 205) | Classical 256 bits; category 5 | `slh-dsa-shake-256f` | `covered` |
| 19 | LMS, HSS [SP 800-208] | Stateful hash-based signatures (group) | With SHA-256/192 or SHAKE256/192 → 192 bits / category 3; with SHA-256 or SHAKE256 → 256 bits / category 5. Intended for constrained uses (e.g. software/firmware signing), not general use (§2.1.1). | — | `absent (sibling branch)` — not in baseline export; do not credit `data/ir8547-table3-lms-xmss` until accepted. |
| 20 | XMSS, XMSSMT [SP 800-208] | Stateful hash-based signatures (group) | Same classical strength / category pairs as LMS/HSS for the listed hash options; same stateful operational caveats (§2.1.1). | — | `absent (sibling branch)` — same as LMS/HSS. |

Scope note on existing ML-DSA / SLH-DSA records: IR 8547 Table 3 categories and
the pre-hash strength rule are linked. FIPS size/assessment claims remain the
parameter source of truth. Stateful HBS rows are the Table 3 gap on this
baseline.

---

## Table 4 — Quantum-vulnerable key-establishment schemes

Source locator: [§4.1.2, Table 4 (printed pp. 16–17 / PDF pp. 23–24)](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=23)
(continued on [PDF p. 24](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=24)).

Official transition for all three rows: **Deprecated after 2030; Disallowed
after 2035**. Application-specific guidance may call for earlier migration to
address harvest-now-decrypt-later risk. IR 8547 separately reports that OMB
M-26-15 requires federal agencies to migrate high-value assets, high-impact
systems, and other systems with highly sensitive data to quantum-resistant
key establishment by 2030-12-31.

| # | Row | Object / use | Official conclusion | Baseline ID(s) | Coverage |
| ---: | --- | --- | --- | --- | --- |
| 21 | Finite field DH and MQV [SP 800-56A] | Key establishment; ≥ 112 bits classical security strength | Deprecated after 2030; disallowed after 2035 | — | `absent (sibling branch)` — baseline has no FF DH/MQV entity; `data/ir8547-table4-key-est` not credited. |
| 22 | Elliptic curve DH and MQV [SP 800-56A] | Key establishment; ≥ 112 bits classical security strength | Deprecated after 2030; disallowed after 2035 | — | `absent (sibling branch)` |
| 23 | RSA [SP 800-56B] | Key establishment; ≥ 112 bits classical security strength | Deprecated after 2030; disallowed after 2035 | — | `absent (sibling branch)` — distinct from `rsa-signature-fips186` (signature use under FIPS 186). |

---

## Table 5 — Post-quantum key-establishment schemes

Source locator: [§4.1.2, Table 5 (printed p. 17 / PDF p. 24)](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=24).
Prose under the table: ML-KEM is currently the only approved PQ public-key
key-establishment scheme; NIST recommends **ML-KEM-768** as the default
parameter set, and states that other parameter sets may be used where
ML-KEM-768 is impractical or when higher security is required.

| # | Row | Object / use | Official conclusion | Baseline ID(s) | Coverage |
| ---: | --- | --- | --- | --- | --- |
| 24 | ML-KEM-512 | PQ key establishment (FIPS 203) | Classical 128 bits; category 1 | `ml-kem-512`; evidence `fips203-parameter-sets`, `fips203-csrc-abstract` | `partial` — FIPS 203 parameters, RBG floor, and conditional quantum assessment present. No IR 8547 Table 5 evidence ID; IR 8547 “only approved PQ KE / default 768” prose not recorded. |
| 25 | ML-KEM-768 | PQ key establishment (FIPS 203) | Classical 192 bits; category 3; NIST default recommendation in IR 8547 | `ml-kem-768`; same FIPS 203 evidence (+ errata claim) | `partial` — same FIPS coverage; **default-parameter recommendation from IR 8547 Table 5 prose is missing**. |
| 26 | ML-KEM-1024 | PQ key establishment (FIPS 203) | Classical 256 bits; category 5 | `ml-kem-1024` | `partial` — same pattern as ML-KEM-512. |

---

## Table 6 — Block ciphers

Source locator: [§4.1.3, Table 6 (printed p. 18 / PDF p. 25)](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=25).
Context: approved symmetric primitives with ≥128 bits classical security are
assessed at least Category 1 for PQC security-category purposes; 112-bit
symmetric standards are to be disallowed in 2030 (see SP 800-131A).

| # | Row | Object / use | Official conclusion | Baseline ID(s) | Coverage |
| ---: | --- | --- | --- | --- | --- |
| 27 | AES-128 [FIPS 197] | Block cipher | Classical 128 bits; category 1 | — (`tls-aes-128-gcm-sha256` is a TLS 1.3 suite sample only) | `absent` — no standalone AES-128 entity; suite record explicitly leaves a separate AES-128-GCM entity out of scope. |
| 28 | AES-192 [FIPS 197] | Block cipher | Classical 192 bits; category 3 | — | `absent` |
| 29 | AES-256 [FIPS 197] | Block cipher | Classical 256 bits; category 5 | — | `absent` |

---

## Table 7 — AEAD

Source locator: [§4.1.3, Table 7 (printed p. 18 / PDF p. 25)](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=25).

| # | Row | Object / use | Official conclusion | Baseline ID(s) | Coverage |
| ---: | --- | --- | --- | --- | --- |
| 30 | Ascon-AEAD128 [SP 800-232] | Authenticated encryption with associated data | Classical 128 bits; category 1 | — | `absent` |

---

## Table 8 — Hash functions and XOFs

Source locator: [§4.1.3, Table 8 (printed pp. 18–19 / PDF pp. 25–26)](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=25)
(continued on [PDF p. 26](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=26)).

Footnote 3: preimage strength is the work to find a first or second preimage
with high probability (`2^N` work ⇒ N-bit preimage strength). Footnote 4:
SHA-1 is deprecated for remaining technical applications and disallowed in
FIPS-validated modules after 2030. SHAKE / Ascon-XOF / Ascon-CXOF rows carry
the premise **“assuming large enough output size.”**

| # | Named variant | Collision (classical / category) | Preimage (classical / category) | XOF output premise | Baseline ID(s) | Coverage |
| ---: | --- | --- | --- | --- | --- | --- |
| 31 | SHA-1 [FIPS 180] | &lt;80 bits / &lt;1 | 160 bits / 1 | — | `sha1-signature-hash`; evidence `nist-sp800-57pt1r5-sha1-signature-strength` | `partial` — collision weakness for **digital-signature** use is covered from SP 800-57 Part 1 Rev. 5, not from IR 8547 Table 8. Preimage figures, IR 8547 categories, and the FIPS-module disallowance-after-2030 footnote are not on this record. |
| 32 | SHA-224 [FIPS 180] | 112 bits / &lt;1 | 224 bits / 3 | — | — (`fips180-4-sha2-digest-sizes` is digest-size evidence for JOSE PS rows only) | `absent` for IR 8547 Table 8 |
| 33 | SHA-512/224 [FIPS 180] | 112 bits / &lt;1 | 224 bits / 3 | — | — | `absent` |
| 34 | SHA-256 [FIPS 180] | 128 bits / 2 | 256 bits / 5 | — | — | `absent` |
| 35 | SHA-512/256 [FIPS 180] | 128 bits / 2 | 256 bits / 5 | — | — | `absent` |
| 36 | SHA-384 [FIPS 180] | 192 bits / 4 | 384 bits / 5 | — | — | `absent` |
| 37 | SHA-512 [FIPS 180] | 256 bits / 5 | 512 bits / 5 | — | — | `absent` |
| 38 | SHA3-224 [FIPS 202] | 112 bits / &lt;1 | 224 bits / 3 | — | — | `absent` |
| 39 | SHA3-256 [FIPS 202] | 128 bits / 2 | 256 bits / 5 | — | — | `absent` |
| 40 | SHAKE128 [FIPS 202] | 128 bits / 2 | 128 bits / 2 | large enough output size | — | `absent` |
| 41 | SHA3-384 [FIPS 202] | 192 bits / 4 | 384 bits / 5 | — | — | `absent` |
| 42 | SHA3-512 [FIPS 202] | 256 bits / 5 | 512 bits / 5 | — | — | `absent` |
| 43 | SHAKE256 [FIPS 202] | 256 bits / 5 | 256 bits / 5 | large enough output size | — | `absent` |
| 44 | Ascon-Hash256 [SP 800-232] | 128 bits / 2 | 128 bits / 2 | — | — | `absent` |
| 45 | Ascon-XOF128 [SP 800-232] | 128 bits / 2 | 128 bits / 2 | large enough output size | — | `absent` |
| 46 | Ascon-CXOF128 [SP 800-232] | 128 bits / 2 | 128 bits / 2 | large enough output size | — | `absent` |

---

## HQC (not in the 46)

| Topic | Source locator | Official status | Baseline ID(s) | Coverage |
| --- | --- | --- | --- | --- |
| HQC as alternate KEM | [IR 8547 §2.1.2 (PDF p. 11)](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=11); [IR 8547 Table 5 prose (PDF p. 24)](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=24); [NIST IR 8545 (March 2025 Final)](https://csrc.nist.gov/pubs/ir/8545/final) | Selected for standardization as an alternative to ML-KEM (IR 8545); a FIPS specifying HQC-KEM is under development; after publication it will also be an approved PQ key-establishment scheme | — | `absent` — track separately; do not fold into Table 5 ML-KEM rows |

---

## Count summary (baseline export)

| Bucket | Items | `covered` | `partial` | `absent` / `absent (sibling branch)` |
| --- | ---: | ---: | ---: | ---: |
| Table 2 | 3 | 3 | 0 | 0 |
| Table 3 | 17 | 15 | 0 | 2 |
| Table 4 | 3 | 0 | 0 | 3 |
| Table 5 | 3 | 0 | 3 | 0 |
| Table 6 | 3 | 0 | 0 | 3 |
| Table 7 | 1 | 0 | 0 | 1 |
| Table 8 | 16 | 0 | 1 | 15 |
| **Total** | **46** | **18** | **4** | **24** |
| HQC (extra) | 1 | 0 | 0 | 1 |

Main gaps on this baseline:

1. Table 3 stateful groups: LMS/HSS and XMSS/XMSSMT.
2. Entire Table 4 (FF DH/MQV, EC DH/MQV, RSA key establishment).
3. IR 8547 Table 5 framing (especially ML-KEM-768 as default) not cited on existing ML-KEM entities.
4. Entire Tables 6–7 (AES-* and Ascon-AEAD128).
5. Table 8 almost entirely missing; SHA-1 is only partial via SP 800-57 signature-collision scope.

---

## Institutional policy cross-check (short)

Fixed checklist (checked as of 2026-12-09). These are **not** part of the 46.
Spot-checks: ML-KEM-768 divergence, AES-128 contrast, and MAS P019 consultation
status.

| Publisher / instrument (source & locator) | Force / status | Applies to | Parameters or dates checked | Spot-check notes |
| --- | --- | --- | --- | --- |
| **NSA** — CNSA 2.0 (CNSSP 15 algorithm suite); [CSI CNSA 2.0 FAQ Ver. 2.2 (Oct 2026), p. 7 algorithm table & Timeframe](https://media.defense.gov/2022/Sep/07/2003071836/-1/-1/0/CSI_CNSA_2.0_FAQ_.PDF#page=7) | Binding for National Security Systems using public algorithms; commercial/DIB guidance via NSA CSI | NSS (and related vendor products for NSS) | Key establishment: **ML-KEM-1024** for all classification levels. Symmetric: **AES-256** for all classification levels. Timelines in FAQ/CNSSP 15 include new acquisitions by 2027-01-01, phase-out of NSS equipment and services without CNSA 2.0 support by 2030-12-31 unless granted an exception, and use of CNSA 2.0 by 2031-12-31 unless otherwise noted. [FAQ timeframe, p. 17](https://media.defense.gov/2022/Sep/07/2003071836/-1/-1/1/CSI_CNSA_2.0_FAQ_.PDF#page=17). | **ML-KEM-768**: not the CNSA 2.0 KE parameter (contrast NIST IR 8547 default 768). **AES-128**: not approved in CNSA 2.0 (AES-256 only). |
| **ASD** — Information Security Manual, *Guidelines for Cryptography*, **December 2026** ([web](https://www.cyber.gov.au/ism/latest/guidelines-for-cryptography); [PDF, 3 Dec 2026](https://www.cyber.gov.au/sites/default/files/2026-11/23.%20ISM%20-%20Guidelines%20for%20cryptography%20%28December%202026%29.pdf), controls `ISM-1995`, `ISM-1769`, `ISM-1770`, `ISM-1917`) | ASD ISM controls for Australian government systems (control applicability NC/OS/P/S/TS as marked) | Australian government / ISM-aligned systems | `ISM-1995` (NC, OS, P, S, TS): ML-KEM-768 or ML-KEM-1024 for session-key encapsulation, preferably 1024; **ML-KEM-768 not approved beyond 2030**. `ISM-1769` (NC, OS, P, S): AES-128, AES-192, or AES-256, preferably AES-256. `ISM-1770` (TS): AES-192 or AES-256, preferably AES-256 (AES-128 not listed for TS). Accompanying guidance: AES-128 and AES-192 will not be approved beyond 2030. `ISM-1917` (NC, OS, P, S, TS): new crypto equipment, applications, and libraries intended beyond 2030 must support ML-DSA-87, ML-KEM-1024, SHA-384, SHA-512, and AES-256 by 2030. | **ML-KEM-768**: allowed now, sunset after 2030 (stricter than NIST’s ongoing default). **AES-128**: currently usable only for NC/OS/P/S under `ISM-1769` (not listed for TS under `ISM-1770`), with preference for AES-256, and not approved beyond 2030. |
| **UK NCSC** — [*Timelines for migration to post-quantum cryptography* (published 2025-03-20)](https://www.ncsc.gov.uk/guidance/pqc-migration-timelines) (Key milestones section) | Non-binding national guidance | UK organisations, especially large orgs / CNI / bespoke IT | By **2028**: discovery + initial plan. By **2031**: highest-priority migrations + refined plan. By **2035**: complete migration of systems, services, and products. | Does not prescribe ML-KEM-768 vs 1024 in the timeline document; dates are planning milestones, not algorithm mandates. |
| **MAS** — [*Technology Risk Management Guidelines* (18 Jan 2021)](https://www.mas.gov.sg/regulation/guidelines/technology-risk-management-guidelines) ([PDF, §10.1–10.2, pp. 36–37](https://www.mas.gov.sg/-/media/mas/regulations-and-financial-stability/regulatory-and-supervisory-framework/risk-management/trm-guidelines-18-january-2021.pdf)) | Supervisory guidelines for Singapore FIs | Financial institutions in Singapore | §10.1: use algorithms from well-established international standards; choose algorithm and key length to meet security objectives; monitor cryptanalysis and update as needed. No named PQC parameter sets or migration dates in §10. | **AES-128 / ML-KEM-768**: not named; parameter choice is risk-based under TRM, not a fixed suite. |
| **MAS** — [Consultation Paper **P019-2026** (6–23 Nov 2026)](https://www.mas.gov.sg/publications/consultations/2026/consultation-paper-on-quantum-safe-migration-guidance-and-timelines-for-the-financial-sector) ([PDF, §§1.1, 2.2–2.6](https://www.mas.gov.sg/-/media/mas-media-library/publications/consultations/trpd/2026/p019-2026-november-2026-consultation-paper-on-quantumsafe-migration-guidance-and-timelines-for-the-f.pdf)), proposed Circular on Financial Sector Quantum-Safe Migration Guidance and Timelines | **Consultation closed (2026-11-23); proposed Circular not legally binding; no final Circular observed as of 2026-12-09** | All Singapore FIs; additional expectations for CIIOs, DSIBs, and NETS (§2.4) | Proposed indicative dates (§§2.3–2.4): plan by **2027-12-31** (CIIOs/DSIBs/NETS submit plan to MAS by **2027-06-30**); critical systems by **2030-12-31**; remaining systems by **2034-12-31**; CII systems for CIIOs by **2029-12-31** (§2.5 notes timelines may be revised). Cross-refers CSA Handbook / QRI; supplementary to TRM Notice/Guidelines (§2.6). | **Consultation status**: closed after 2026-11-23; supervisory expectations and dates remain proposed as of 2026-12-09. Paper does not name ML-KEM-768 or AES-128. |
| **CSA (Singapore)** — [Quantum-Safe Migration Handbook V1 (16 Jul 2026), p. 26 algorithm table](https://www.csa.gov.sg/resources/publications/quantum-safe-handbook-and-quantum-readiness-index/); [Advisory on Quantum-Safe Migration for Organisations (14 Oct 2026)](https://www.csa.gov.sg/alerts-and-advisories/advisories/advisory-on-quantum-safe-migration-for-organisations/) (end-2027 plan); [AD-2026-020 (4 Dec 2026)](https://www.csa.gov.sg/alerts-and-advisories/advisories/ad-2026-020/) (current CII requirement & general target) | CII Owners are **required** to meet CII system migration deadline (AD-2026-020); guidance / self-assessment (Handbook & QRI) and **encouraged** timeline for other organisations | Organisations in Singapore, with distinct requirement for CII Owners vs. general organisations | Handbook p. 26: recommend ML-KEM / ML-DSA / SLH-DSA (LMS/XMSS for firmware signing only); recommend **AES-256**; deprecate AES below 128-bit and hashes below 256-bit output; HQC noted as pending standardisation. Oct 2026 Advisory: aim to have a migration plan by **end-2027**. AD-2026-020: CII Owners **required** to complete migration of CII systems by **end-2031**; other organisations **encouraged** to complete migration by **2035**. | **ML-KEM-768**: Handbook recommends ML-KEM as a family, without locking 768 vs 1024. **AES-128**: example risk narrative treats AES-128 as weakened under Grover; migration guidance points to AES-256. |

### Spot-check verdict

| Check | Result |
| --- | --- |
| ML-KEM-768 across institutions | NIST IR 8547 recommends 768 as default (allowing other sets where impractical or higher security is required); ASD allows 768 only through 2030 and prefers 1024 (`ISM-1995`); NSA CNSA 2.0 requires 1024; CSA recommends ML-KEM without fixing 768; MAS TRM/P019 do not name it. Baseline DB has `ml-kem-768` from FIPS 203 only — no institutional-policy claims. |
| AES-128 contrast | IR 8547 Table 6 lists AES-128 at category 1; CNSA 2.0 rejects AES-128 (AES-256 only); ASD allows AES-128 only for NC/OS/P/S under `ISM-1769` (not listed for TS under `ISM-1770`) and phases AES-128 out after 2030; CSA steers to AES-256. Baseline has no AES-128 primitive entity. |
| MAS P019 status | Closed consultation (closed 2026-11-23) on a **non-binding** proposed Circular; no final Circular observed as of 2026-12-09. |

---

## Method notes

- Export command: `npm run --silent export:data` on the baseline worktree.
- IR 8547 PDF text extraction used for Tables 2–8; Table 4’s RSA/[SP 800-56B]
  label is layout-split in the PDF text layer but is the third table row (count
  3) consistent with the List of Tables and §4.1.2 prose.
- Institutional rows cite the publisher pages/PDFs named above; they are a
  fixed external checklist, not claims already loaded into the risk DB.
- To record subsequent coverage, re-run the export at the merged commit and
  identify the affected rows in a dated update alongside the original baseline.
