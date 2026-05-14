import type { Finding, Risk } from '../models/index.js';
import {
  RISK_SCORE_INFO,
  RISK_SCORE_LOW,
  RISK_SCORE_MEDIUM,
  RISK_SCORE_HIGH,
  RISK_SCORE_CRITICAL
} from '../config/thresholds.js';

/**
 * Aggregates findings to produce an overall risk severity and score.
 */
export class SeverityScorer {
  public calculateRisk(findings: Finding[]): Risk {
    if (findings.length === 0) {
      return { severity: 'Info', score: RISK_SCORE_INFO };
    }

    let hasCritical = false;
    let hasHigh = false;
    let hasMedium = false;
    let hasLow = false;

    let score = 0;

    for (const finding of findings) {
      switch (finding.severity) {
        case 'Critical':
          hasCritical = true;
          score = Math.max(score, RISK_SCORE_CRITICAL);
          break;
        case 'High':
          hasHigh = true;
          score = Math.max(score, RISK_SCORE_HIGH);
          break;
        case 'Medium':
          hasMedium = true;
          score = Math.max(score, RISK_SCORE_MEDIUM);
          break;
        case 'Low':
          hasLow = true;
          score = Math.max(score, RISK_SCORE_LOW);
          break;
        case 'Info':
        default:
          score = Math.max(score, RISK_SCORE_INFO);
          break;
      }
    }

    let overallSeverity = 'Info';
    if (hasCritical) overallSeverity = 'Critical';
    else if (hasHigh) overallSeverity = 'High';
    else if (hasMedium) overallSeverity = 'Medium';
    else if (hasLow) overallSeverity = 'Low';

    return { severity: overallSeverity as any, score };
  }
}
