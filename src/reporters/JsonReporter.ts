import type { Report } from '../models/index.js';
import { redactObject } from '../utils/redact.js';

export class JsonReporter {
  public generate(report: Report, redact: boolean = true): string {
    const finalReport = redact ? redactObject(report) : report;
    return JSON.stringify(finalReport, null, 2);
  }
}
