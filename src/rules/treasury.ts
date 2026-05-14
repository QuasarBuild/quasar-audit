import type { Treasury } from '../models/index.js';
import type { Rule, RuleResult } from './types.js';

export const evaluateTreasury: Rule<Treasury> = (treasury) => {
  const findings: RuleResult[] = [];

  if (treasury.signers.length === 0) {
    findings.push({
      ruleId: 'TRS-001',
      description: 'Treasury has no configured signers.',
      severity: 'Critical'
    });
  } else if (treasury.signers.length === 1) {
    findings.push({
      ruleId: 'TRS-002',
      description: 'Treasury relies on a single signer. Consider multisig for improved security.',
      severity: 'High'
    });
  }

  const totalWeight = treasury.signers.reduce((sum, s) => sum + s.weight, 0);
  if (totalWeight < treasury.thresholds.high) {
    findings.push({
      ruleId: 'TRS-003',
      description: `Total signer weight (${totalWeight}) is less than the high threshold (${treasury.thresholds.high}). Operations requiring high threshold cannot be executed.`,
      severity: 'Critical'
    });
  }

  return findings;
};
