import { BatchSchema } from '../validation/index.js';
import type { Batch } from '../models/index.js';

/**
 * Parses a raw JSON payload into a validated Batch model.
 */
export function parsePayoutBatch(raw: unknown): Batch {
  return BatchSchema.parse(raw);
}
