import { describe, it, expect } from 'vitest';
import { MarkdownReporter } from '../src/reporters/MarkdownReporter.js';
import { ReportBuilder } from '../src/engine/ReportBuilder.js';

describe('Reporters', () => {
  it('MarkdownReporter generates valid MD', () => {
    const builder = new ReportBuilder();
    const report = builder.build([], [], []);
    
    const reporter = new MarkdownReporter();
    const md = reporter.generate(report, false);
    
    expect(md).toContain('# Quasar Operational Risk Report');
    expect(md).toContain('No findings detected.');
  });
});
