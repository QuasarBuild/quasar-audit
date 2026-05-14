import type { Asset } from '../models/index.js';
import type { Rule, RuleResult } from './types.js';

const KNOWN_DANGEROUS_ISSUERS = [
  'GDKDANGEROUSISSUER1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ', // Placeholder
];

export const evaluateAsset: Rule<Asset> = (asset) => {
  const findings: RuleResult[] = [];

  if (!asset.isNative) {
    if (asset.issuer && KNOWN_DANGEROUS_ISSUERS.includes(asset.issuer)) {
      findings.push({
        ruleId: 'AST-001',
        description: 'Asset issuer is on a known dangerous/unsupported list.',
        severity: 'Critical'
      });
    }
  }

  return findings;
};
