import { AuditEngine } from '../src/index.js';
import { mockBatch } from '../src/mocks/index.js';
import { JsonReporter } from '../src/reporters/index.js';

const engine = new AuditEngine();

const report = engine.runAudit({ 
  targetType: 'Batch', 
  targetId: mockBatch.id, 
  config: { maxBatchSize: 1000, maxXlmAmount: 100000, redactPii: true } 
}, mockBatch);

const reporter = new JsonReporter();
console.log(reporter.generate(report, true));
