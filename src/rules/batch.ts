import type { Batch } from '../models/index.js';
import type { Rule, RuleResult } from './types.js';
import { MAX_BATCH_SIZE } from '../config/thresholds.js';

export const evaluateBatch: Rule<Batch> = (batch) => {
  const findings: RuleResult[] = [];

  if (batch.intents.length > MAX_BATCH_SIZE) {
    findings.push({
      ruleId: 'BAT-001',
      description: `Batch size (${batch.intents.length}) exceeds the maximum allowed (${MAX_BATCH_SIZE}).`,
      severity: 'High'
    });
  }

  const destinations = batch.intents.map(i => i.destination);
  const uniqueDestinations = new Set(destinations);

  if (uniqueDestinations.size !== destinations.length) {
    findings.push({
      ruleId: 'BAT-002',
      description: 'Batch contains duplicate recipient addresses.',
      severity: 'Medium'
    });
  }

  return findings;
};
