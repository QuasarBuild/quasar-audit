import crypto from 'node:crypto';
import type { Report, Finding } from '../models/index.js';

export class ReportBuilder {
  public build(findings: Finding[], limitations: string[], remediationGuidance: string[]): Report {
    const summary = {
      total: findings.length,
      critical: findings.filter(f => f.severity === 'Critical').length,
      high: findings.filter(f => f.severity === 'High').length,
      medium: findings.filter(f => f.severity === 'Medium').length,
      low: findings.filter(f => f.severity === 'Low').length,
      info: findings.filter(f => f.severity === 'Info').length,
    };

    return {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      findings,
      summary,
      limitations,
      remediationGuidance
    };
  }
}
