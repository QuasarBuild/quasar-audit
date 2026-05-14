import type { PaymentIntent } from '../models/index.js';
import type { Rule, RuleResult } from './types.js';
import { evaluateAmount } from './amount.js';
import { evaluateAsset } from './asset.js';
import { evaluateMemo } from './memo.js';

export const evaluatePaymentIntent: Rule<PaymentIntent> = (intent) => {
  const findings: RuleResult[] = [];

  findings.push(...evaluateAmount(intent.amount));
  findings.push(...evaluateAsset(intent.asset));
  findings.push(...evaluateMemo(intent.memo));

  return findings;
};
