import crypto from 'node:crypto';
import type { Finding } from '../models/index.js';
import type { RuleResult } from '../rules/types.js';

export class FindingBuilder {
  public build(
    result: RuleResult,
    entityId: string,
    entityType: Finding['entityType']
  ): Finding {
    return {
      id: crypto.randomUUID(),
      ruleId: result.ruleId,
      description: result.description,
      severity: result.severity,
      entityId,
      entityType
    };
  }
}
