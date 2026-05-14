import type { Account } from '../models/index.js';
import type { Rule, RuleResult } from './types.js';

export const evaluateAccount: Rule<Account> = (account) => {
  const findings: RuleResult[] = [];

  if (account.balances && account.balances.length === 0) {
    findings.push({
      ruleId: 'ACC-001',
      description: 'Account has no balances and may be inactive or unfunded.',
      severity: 'Medium'
    });
  }

  // Example: warn if treasury account lacks multiple trustlines
  if (account.isTreasury && account.balances && account.balances.length < 2) {
    findings.push({
      ruleId: 'ACC-002',
      description: 'Treasury account has very few trustlines. Verify operational readiness.',
      severity: 'Low'
    });
  }

  return findings;
};
