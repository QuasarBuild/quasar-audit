# 03 Severity Scoring

The `SeverityScorer` aggregates findings to produce an overall risk rating.

## Levels
- **Critical (100)**: Immediate action required. Fund loss or severe operational failure imminent.
- **High (75)**: Major risk. Address before proceeding.
- **Medium (50)**: Notable risk. Review carefully.
- **Low (25)**: Minor issue. Proceed with caution.
- **Info (0)**: Informational finding.

The overall risk score is determined by the highest severity finding.
