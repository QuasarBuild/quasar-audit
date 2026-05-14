import type { Webhook } from '../models/index.js';
import type { Rule, RuleResult } from './types.js';

const STALE_WEBHOOK_MS = 5 * 60 * 1000; // 5 minutes

export const evaluateWebhook: Rule<Webhook> = (webhook) => {
  const findings: RuleResult[] = [];

  const timestamp = webhook.payload['timestamp'];
  
  if (!timestamp) {
    findings.push({
      ruleId: 'WHK-001',
      description: 'Webhook payload does not contain a timestamp for freshness validation.',
      severity: 'Medium'
    });
  } else {
    const payloadTime = new Date(timestamp as string).getTime();
    if (isNaN(payloadTime)) {
      findings.push({
        ruleId: 'WHK-002',
        description: 'Webhook timestamp is invalid.',
        severity: 'Medium'
      });
    } else if (Date.now() - payloadTime > STALE_WEBHOOK_MS) {
      findings.push({
        ruleId: 'WHK-003',
        description: 'Webhook payload is stale (older than 5 minutes). Possible replay attack.',
        severity: 'High'
      });
    }
  }

  return findings;
};
