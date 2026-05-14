# 01 Architecture

The Quasar-audit toolkit follows a pure, deterministic engine design.

## Core Flow
1. **Parsers**: Raw inputs (JSON, CSV, Webhooks) are ingested and converted into validated TypeScript `Models` via Zod.
2. **Engine**: The `AuditEngine` acts as the orchestrator.
3. **Services**: Specialized services (e.g., `BatchReviewService`) determine which rules to run.
4. **Rule Runner**: The `RuleRunner` executes isolated rules against the models.
5. **Severity Scorer**: Results are aggregated by the `SeverityScorer` into a unified risk metric.
6. **Reporters**: The `ReportBuilder` structures the output, which is formatted by various `Reporters` (JSON, Markdown, HTML, CSV).

## Immutability and State
The system is stateless. It relies entirely on the provided input models and mock configurations, ensuring deterministic, reproducible audits.
