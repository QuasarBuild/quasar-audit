# 10 CI Integration

Quasar-audit is designed to run in continuous integration pipelines.

## GitHub Actions Example
You can run a script that exits with a non-zero code if the `Risk Score` is too high.

```yaml
name: Quasar Audit Review
on: [pull_request]

jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - run: node scripts/ci-audit.js
```

In `ci-audit.js`, you can check if `report.summary.critical > 0` and call `process.exit(1)`.
