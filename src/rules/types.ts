import type { Severity } from '../models/index.js';

export interface RuleResult {
  ruleId: string;
  description: string;
  severity: Severity;
}

export type Rule<T> = (entity: T, context?: any) => RuleResult[];
