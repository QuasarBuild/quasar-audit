import type { PaymentLink } from '../models/index.js';
import type { Rule, RuleResult } from './types.js';
import { evaluatePaymentIntent } from './paymentIntent.js';

export const evaluatePaymentLink: Rule<PaymentLink> = (link) => {
  const findings: RuleResult[] = [];

  if (!link.url.startsWith('https://')) {
    findings.push({
      ruleId: 'LNK-001',
      description: 'Payment link URL does not use HTTPS.',
      severity: 'Critical'
    });
  }

  findings.push(...evaluatePaymentIntent(link.intent));

  return findings;
};
