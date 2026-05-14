import type { Report } from '../models/index.js';
import { redactObject } from '../utils/redact.js';

export class MarkdownReporter {
  public generate(report: Report, redact: boolean = true): string {
    const r = redact ? redactObject(report) : report;

    let md = `# Quasar Operational Risk Report
**Report ID**: ${r.id}
**Timestamp**: ${r.timestamp}

## Summary
- **Total Findings**: ${r.summary.total}
- **Critical**: ${r.summary.critical}
- **High**: ${r.summary.high}
- **Medium**: ${r.summary.medium}
- **Low**: ${r.summary.low}
- **Info**: ${r.summary.info}

## Findings
`;

    if (r.findings.length === 0) {
      md += `*No findings detected.*\n\n`;
    } else {
      for (const f of r.findings) {
        md += `### [${f.ruleId}] ${f.severity} Risk: ${f.entityType} (${f.entityId})
${f.description}\n\n`;
      }
    }

    md += `## Limitations\n`;
    for (const lim of r.limitations) {
      md += `- ${lim}\n`;
    }

    md += `\n## Remediation Guidance\n`;
    for (const rem of r.remediationGuidance) {
      md += `- ${rem}\n`;
    }

    return md;
  }
}
