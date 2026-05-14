import { describe, it, expect } from 'vitest';
import { AuditEngine } from '../src/engine/AuditEngine.js';
import { mockBatch } from '../src/mocks/index.js';

describe('AuditEngine', () => {
  it('should evaluate a batch and produce a report', () => {
    const engine = new AuditEngine();
    const report = engine.runAudit({ targetType: 'Batch', targetId: mockBatch.id, config: { maxBatchSize: 1000, maxXlmAmount: 100000, redactPii: true } }, mockBatch);
    
    expect(report.id).toBeDefined();
    expect(report.summary.total).toBeGreaterThan(0);
    // mockBatch has an intent with 1000000 XLM which triggers the AMT-002 rule (Medium)
    expect(report.summary.medium).toBeGreaterThan(0);
  });
});
