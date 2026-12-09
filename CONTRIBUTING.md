# Contributing

Use the [data correction template](.github/ISSUE_TEMPLATE/data-correction.md) for mistakes, missing conditions, revised sources, or disputes. Include the affected stable IDs, what the original material says, and a location a reviewer can reopen.

For a data contribution, check the [data contract](docs/DATA_CONTRACT.md) and follow the [source policy](SOURCE_POLICY.md#submit-and-review-changes). The [entity](templates/entity.yaml) and [evidence](templates/evidence.yaml) examples are starting points for new candidates. Use English for summaries, conditions, and gaps and preserve official values under the source policy.

With Node.js 24, run `npm ci --ignore-scripts` and `npm run check`. For a behavior change, include a representative input and expected result. Use the [pull request template](.github/PULL_REQUEST_TEMPLATE.md) to record the evidence and checks actually performed.
