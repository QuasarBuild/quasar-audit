import { z } from 'zod';

// Base Types
export const AssetSchema = z.object({
  isNative: z.boolean(),
  code: z.string().max(12).optional(),
  issuer: z.string().length(56).startsWith('G').optional(),
}).refine(data => {
  if (data.isNative) return true;
  return !!data.code && !!data.issuer;
}, "Issued assets must have a code and issuer.");

export const AmountSchema = z.string().regex(/^\d+(\.\d{1,7})?$/, "Invalid Stellar amount format (max 7 decimals)");

export const AccountSchema = z.object({
  publicKey: z.string().length(56).startsWith('G'),
  isTreasury: z.boolean().default(false),
  balances: z.array(z.object({
    asset: AssetSchema,
    amount: AmountSchema
  })).optional(),
});

// Risk & Findings
export const SeveritySchema = z.enum(['Info', 'Low', 'Medium', 'High', 'Critical']);

export const FindingSchema = z.object({
  id: z.string().uuid(),
  ruleId: z.string(),
  description: z.string(),
  severity: SeveritySchema,
  entityId: z.string(),
  entityType: z.enum(['Account', 'Transaction', 'PaymentIntent', 'PaymentLink', 'Batch', 'Webhook', 'Treasury']),
});

export const RiskSchema = z.object({
  severity: SeveritySchema,
  score: z.number().min(0).max(100),
});

// Treasury & Workflows
export const TreasurySchema = z.object({
  address: z.string().length(56).startsWith('G'),
  signers: z.array(z.object({
    key: z.string(),
    weight: z.number()
  })),
  thresholds: z.object({
    low: z.number(),
    medium: z.number(),
    high: z.number()
  })
});

export const PaymentIntentSchema = z.object({
  id: z.string(),
  destination: z.string().length(56).startsWith('G'),
  amount: AmountSchema,
  asset: AssetSchema,
  memo: z.string().max(28).optional(), // Max memo text length
});

export const PaymentLinkSchema = z.object({
  id: z.string(),
  url: z.string().url(),
  intent: PaymentIntentSchema,
});

export const BatchSchema = z.object({
  id: z.string(),
  createdAt: z.string().datetime(),
  intents: z.array(PaymentIntentSchema),
});

export const TransactionSchema = z.object({
  id: z.string(),
  sourceAccount: z.string().length(56).startsWith('G'),
  fee: AmountSchema,
  memo: z.string().optional(),
  operations: z.array(z.any()), // Simplified for audit scope
});

export const WebhookSchema = z.object({
  id: z.string(),
  event: z.string(),
  payload: z.record(z.any()),
  signature: z.string(),
});

export const AuditConfigSchema = z.object({
  maxBatchSize: z.number().positive(),
  maxXlmAmount: z.number().positive(),
  redactPii: z.boolean().default(true),
});

export const AuditSchema = z.object({
  targetType: z.enum(['Batch', 'Transaction', 'Webhook', 'Treasury']),
  targetId: z.string(),
  config: AuditConfigSchema,
});

export const ReportSchema = z.object({
  id: z.string().uuid(),
  timestamp: z.string().datetime(),
  findings: z.array(FindingSchema),
  summary: z.object({
    total: z.number(),
    critical: z.number(),
    high: z.number(),
    medium: z.number(),
    low: z.number(),
    info: z.number(),
  }),
  limitations: z.array(z.string()),
  remediationGuidance: z.array(z.string()),
});
