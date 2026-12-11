# Schema 0.6.0 revision

Schema 0.6.0 publishes an optional `parameter_domain` on definition facts. A minor schema revision identifies exports using the new field. The publisher reads 0.5.0 and 0.6.0 source records. Use 0.6.0 on records that author a domain. The same lookup validates and loads either published schema version from disk. A 0.5.0 snapshot contains only its own facts and can establish no subsequently added domain.

The first domain records the three FIPS 203 ML-KEM parameter sets on the family. Each variant fixes its canonical value through a source-backed specialization with `reuse: false`. A variant query checks an explicitly supplied value against that identity and the applicable family domain. The existing parameter-set entities retain their decisions and evidence. OpenSSL's `AES256-SHA` is now an exact identifier backed by the same suite definition as the IANA code point.

Lookup records the identity match separately from each decision's applicability. It retains projected proof paths and reports unresolved predicates and exclusions per branch. A zero-decision query returns relevant definition facts and locators where available. The four formal risk states and Methodology 0.3.0 stay in force.

The first new risk projection reuses the existing SHA-1 signature collision-resistance decision for RSASSA-PKCS1-v1_5 when the selected hash is SHA-1. Its binding cites RFC 8017 §8.2 and Appendix A.2.4. The reviewed X25519MLKEM768 component paths cite RFC 10024 and supply navigation without transferring component verdicts. The original direct decisions and existing projections retain their published scope and evidence.

The [data contract](DATA_CONTRACT.md) specifies the authored field and query response. The [release review](reviews/README.md) gives the commands for replaying the observation-query matrix.
