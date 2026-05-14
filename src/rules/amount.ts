import type { Amount } from '../models/index.js';
import type { Rule, RuleResult } from './types.js';
import { isGreaterThan, toStroops } from '../utils/amount.js';
import { MAX_XLM_AMOUNT } from '../config/thresholds.js';

export const evaluateAmount: Rule<Amount> = (amount) => {
  const findings: RuleResult[] = [];
  
  if (toStroops(amount) === 0n) {
    findings.push({
      ruleId: 'AMT-001',
      description: 'Payment amount is exactly zero.',
      severity: 'High'
    });
  } else if (isGreaterThan(amount, MAX_XLM_AMOUNT.toString())) {
    findings.push({
      ruleId: 'AMT-002',
      description: `Amount exceeds the configured maximum threshold of ${MAX_XLM_AMOUNT}.`,
      severity: 'Medium'
    });
  }

  return findings;
};
