import { AuditEngine } from '../src/index.js';
import { mockTransaction } from '../src/mocks/index.js';
import { HtmlReporter } from '../src/reporters/index.js';
import fs from 'node:fs';

const engine = new AuditEngine();

const report = engine.runAudit({ 
  targetType: 'Transaction', 
  targetId: mockTransaction.id, 
  config: { maxBatchSize: 1000, maxXlmAmount: 100000, redactPii: true } 
}, mockTransaction);

const reporter = new HtmlReporter();
const html = reporter.generate(report, true);

const outPath = './report.html';
fs.writeFileSync(outPath, html);
console.log(`Report generated at ${outPath}`);
