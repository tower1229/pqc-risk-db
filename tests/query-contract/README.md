# Query and release tests

Run `npm test` from a checkout containing the historical `c16ee07` revision. The release tests invoke the official public exporter, read the snapshot from a temporary directory and verify the complete migration and all four rehearsals. The query tests exercise the same resolved facts, cases and bindings returned by the CLI.

Run `npm run check:release` to retain the public and full exports, hypothetical snapshots and comparison receipts for inspection.
