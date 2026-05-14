import { AuditEngine } from '../src/index.js';
import { mockPaymentIntent } from '../src/mocks/index.js';
import { MarkdownReporter } from '../src/reporters/index.js';

// review-intent is just reviewing a batch with 1 intent since AuditEngine handles batches
const engine = new AuditEngine();

const batch = {
  id: 'single-intent-batch',
  createdAt: new Date().toISOString(),
  intents: [mockPaymentIntent]
};

const report = engine.runAudit({ 
  targetType: 'Batch', 
  targetId: batch.id, 
  config: { maxBatchSize: 1000, maxXlmAmount: 100000, redactPii: true } 
}, batch);

const reporter = new MarkdownReporter();
console.log(reporter.generate(report, false));
