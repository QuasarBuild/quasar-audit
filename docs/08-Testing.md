# 08 Testing

Quasar-audit is designed for highly deterministic testing. We use `vitest` for fast execution.

## Fixtures
Testing relies heavily on the `src/mocks/index.ts` file which defines static, known-state entities. By passing these through the pure rule functions, we guarantee consistent results.

## Running Tests
\`\`\`bash
npm run test
npm run test:watch
\`\`\`
