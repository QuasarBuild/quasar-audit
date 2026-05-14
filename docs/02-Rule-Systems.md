# 02 Rule Systems

Rules are pure functions that evaluate an entity and return an array of `RuleResult`.

## Implemented Rules
- **Account Rules**: Evaluates active status and trustlines.
- **Amount Rules**: Validates amounts against max thresholds and non-zero constraints.
- **Asset Rules**: Flags unsupported or dangerous asset issuers.
- **Batch Rules**: Evaluates batch sizes and duplicate recipients.
- **Memo Rules**: Enforces length constraints and flags suspicious content (e.g., XSS).
- **Payment Link Rules**: Ensures HTTPS usage.
- **Treasury Rules**: Verifies multisig and threshold setups.
- **Webhook Rules**: Detects stale payloads.
