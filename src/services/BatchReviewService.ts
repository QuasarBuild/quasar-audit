import type { Batch, Finding, Report } from '../models/index.js';
import { RuleRunner } from '../engine/RuleRunner.js';
import { ReportBuilder } from '../engine/ReportBuilder.js';
import { SeverityScorer } from '../engine/SeverityScorer.js';
import { evaluateBatch, evaluatePaymentIntent } from '../rules/index.js';
import { logger } from '../utils/logger.js';

export class BatchReviewService {
  private ruleRunner: RuleRunner;
  private reportBuilder: ReportBuilder;
  private severityScorer: SeverityScorer;

  constructor() {
    this.ruleRunner = new RuleRunner();
    this.reportBuilder = new ReportBuilder();
    this.severityScorer = new SeverityScorer();
  }

  public review(batch: Batch): Report {
    logger.info({ batchId: batch.id }, 'Starting batch review');
    const findings: Finding[] = [];

    // Evaluate Batch level rules
    findings.push(...this.ruleRunner.run(batch, batch.id, 'Batch', [evaluateBatch]));

    // Evaluate individual Intents
    for (const intent of batch.intents) {
      findings.push(...this.ruleRunner.run(intent, intent.id, 'PaymentIntent', [evaluatePaymentIntent]));
    }

    const risk = this.severityScorer.calculateRisk(findings);
    logger.info({ batchId: batch.id, risk }, 'Batch review completed');

    const limitations = [
      'This is an operational risk review, not a formal security audit.',
      'Does not verify destination account trustlines beyond basic structure.'
    ];

    const remediation = [
      'Review all High and Critical findings before proceeding with payout.',
      'Ensure destination accounts are verified against sanctions lists.'
    ];

    return this.reportBuilder.build(findings, limitations, remediation);
  }
}
