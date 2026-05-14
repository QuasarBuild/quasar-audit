import { z } from 'zod';
import * as schemas from '../validation/index.js';

export type Asset = z.infer<typeof schemas.AssetSchema>;
export type Amount = z.infer<typeof schemas.AmountSchema>;
export type Account = z.infer<typeof schemas.AccountSchema>;
export type Severity = z.infer<typeof schemas.SeveritySchema>;
export type Finding = z.infer<typeof schemas.FindingSchema>;
export type Risk = z.infer<typeof schemas.RiskSchema>;
export type Treasury = z.infer<typeof schemas.TreasurySchema>;
export type PaymentIntent = z.infer<typeof schemas.PaymentIntentSchema>;
export type PaymentLink = z.infer<typeof schemas.PaymentLinkSchema>;
export type Batch = z.infer<typeof schemas.BatchSchema>;
export type Transaction = z.infer<typeof schemas.TransactionSchema>;
export type Webhook = z.infer<typeof schemas.WebhookSchema>;
export type AuditConfig = z.infer<typeof schemas.AuditConfigSchema>;
export type Audit = z.infer<typeof schemas.AuditSchema>;
export type Report = z.infer<typeof schemas.ReportSchema>;
