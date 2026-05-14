import type { AuditConfig } from '../models/index.js';
import { MAX_BATCH_SIZE, MAX_XLM_AMOUNT } from './thresholds.js';

export const DEFAULT_AUDIT_CONFIG: AuditConfig = {
  maxBatchSize: MAX_BATCH_SIZE,
  maxXlmAmount: MAX_XLM_AMOUNT,
  redactPii: true
};
