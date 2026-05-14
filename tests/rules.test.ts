import { describe, it, expect } from 'vitest';
import { evaluateAmount } from '../src/rules/amount.js';
import { evaluateMemo } from '../src/rules/memo.js';

describe('Rules', () => {
  it('evaluateAmount flags high amounts', () => {
    const findings = evaluateAmount('99999999.0000000');
    expect(findings.length).toBe(1);
    expect(findings[0]?.ruleId).toBe('AMT-002');
  });

  it('evaluateAmount flags zero amounts', () => {
    const findings = evaluateAmount('0.0000000');
    expect(findings.length).toBe(1);
    expect(findings[0]?.severity).toBe('High');
  });

  it('evaluateMemo flags script tags', () => {
    const findings = evaluateMemo('<script>alert(1)</script>');
    expect(findings.length).toBe(1);
    expect(findings[0]?.ruleId).toBe('MEM-002');
  });
});
