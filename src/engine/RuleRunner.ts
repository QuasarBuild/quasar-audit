import type { Finding } from '../models/index.js';
import type { Rule } from '../rules/types.js';
import { FindingBuilder } from './FindingBuilder.js';

export class RuleRunner {
  private findingBuilder: FindingBuilder;

  constructor() {
    this.findingBuilder = new FindingBuilder();
  }

  public run<T>(
    entity: T,
    entityId: string,
    entityType: Finding['entityType'],
    rules: Rule<T>[],
    context?: any
  ): Finding[] {
    const findings: Finding[] = [];

    for (const rule of rules) {
      const results = rule(entity, context);
      for (const result of results) {
        findings.push(this.findingBuilder.build(result, entityId, entityType));
      }
    }

    return findings;
  }
}
