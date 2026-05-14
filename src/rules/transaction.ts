import type { Transaction } from '../models/index.js';
import type { Rule, RuleResult } from './types.js';
import { evaluateMemo } from './memo.js';

export const evaluateTransaction: Rule<Transaction> = (transaction) => {
  const findings: RuleResult[] = [];

  if (transaction.operations.length === 0) {
    findings.push({
      ruleId: 'TXN-001',
      description: 'Transaction contains no operations.',
      severity: 'Low'
    });
  }

  findings.push(...evaluateMemo(transaction.memo));

  return findings;
};
