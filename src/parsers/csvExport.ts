import { parseCsv } from '../utils/csv.js';
import { PaymentIntentSchema } from '../validation/index.js';
import type { PaymentIntent } from '../models/index.js';

/**
 * Parses a CSV export file into an array of PaymentIntents.
 * Expected CSV format: id, destination, amount, assetCode, assetIssuer, isNative, memo
 */
export function parseCsvExport(csvText: string): PaymentIntent[] {
  const rows = parseCsv(csvText);
  return rows.map(row => {
    return PaymentIntentSchema.parse({
      id: row['id'] || `csv-${Date.now()}-${Math.random()}`,
      destination: row['destination'],
      amount: row['amount'],
      asset: {
        isNative: row['isNative'] === 'true' || row['assetCode'] === 'XLM',
        code: row['assetCode'] === 'XLM' ? undefined : row['assetCode'],
        issuer: row['assetIssuer'] || undefined
      },
      memo: row['memo'] || undefined
    });
  });
}
