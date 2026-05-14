# 09 Extending Rules

Adding a new rule is straightforward due to the modular design.

## Steps to Add a Rule

1. **Define Logic**: Create a new file in `src/rules/` (e.g., `customRule.ts`).
2. **Implement Signature**: Ensure it matches the `Rule<T>` interface.
   ```typescript
   import type { Rule, RuleResult } from './types.js';
   import type { PaymentIntent } from '../models/index.js';

   export const myCustomRule: Rule<PaymentIntent> = (intent) => {
     const findings: RuleResult[] = [];
     if (intent.memo === 'SECRET') {
       findings.push({ ruleId: 'CUS-001', description: 'Found secret memo', severity: 'High' });
     }
     return findings;
   };
   ```
3. **Register**: Add it to the array of rules passed into `RuleRunner.run()` in the appropriate Service (e.g., `BatchReviewService.ts`).
