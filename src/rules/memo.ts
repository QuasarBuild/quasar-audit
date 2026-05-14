import type { Rule, RuleResult } from './types.js';
import { MAX_MEMO_LENGTH } from '../config/thresholds.js';

export const evaluateMemo: Rule<string | undefined> = (memo) => {
  const findings: RuleResult[] = [];

  if (!memo) {
    return findings;
  }

  if (memo.length > MAX_MEMO_LENGTH) {
    findings.push({
      ruleId: 'MEM-001',
      description: `Memo length (${memo.length}) exceeds Stellar maximum of ${MAX_MEMO_LENGTH} bytes.`,
      severity: 'High'
    });
  }

  // Check for suspicious patterns like obvious SQL injection or scripts
  const suspiciousPatterns = [/<script>/i, /javascript:/i, /SELECT.*FROM/i];
  if (suspiciousPatterns.some(pattern => pattern.test(memo))) {
    findings.push({
      ruleId: 'MEM-002',
      description: 'Memo contains suspicious or potentially malicious content.',
      severity: 'Medium'
    });
  }

  return findings;
};
