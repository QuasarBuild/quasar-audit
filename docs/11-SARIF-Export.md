# 11 SARIF Export

*(Note: Full SARIF mapping is on the Roadmap).*

SARIF (Static Analysis Results Interchange Format) allows finding data to be ingested natively by GitHub Advanced Security and other SAST tools.

A future `SarifReporter` will map:
- `Severity` -> SARIF `level` (error, warning, note)
- `RuleId` -> SARIF `ruleId`
- `EntityId` -> SARIF `physicalLocation` (logical approximation)
