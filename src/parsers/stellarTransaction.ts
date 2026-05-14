import { TransactionSchema } from '../validation/index.js';
import type { Transaction } from '../models/index.js';

/**
 * Parses a raw JSON object into a validated Transaction model.
 */
export function parseStellarTransaction(raw: unknown): Transaction {
  // In a real scenario, this might take an XDR string and use stellar-sdk to decode it.
  // For the audit scope, we assume a structured JSON representation of the transaction.
  return TransactionSchema.parse(raw);
}
