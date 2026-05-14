import type { Report } from '../models/index.js';
import { writeCsv } from '../utils/csv.js';
import { redactObject } from '../utils/redact.js';

export class CsvReporter {
  public generate(report: Report, redact: boolean = true): string {
    const r = redact ? redactObject(report) : report;

    const data = r.findings.map(f => ({
      reportId: r.id,
      timestamp: r.timestamp,
      findingId: f.id,
      ruleId: f.ruleId,
      severity: f.severity,
      entityType: f.entityType,
      entityId: f.entityId,
      description: f.description
    }));

    return writeCsv(data);
  }
}
