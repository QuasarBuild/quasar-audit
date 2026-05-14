import type { Transaction, Finding, Report } from '../models/index.js';
import { RuleRunner } from '../engine/RuleRunner.js';
import { ReportBuilder } from '../engine/ReportBuilder.js';
import { SeverityScorer } from '../engine/SeverityScorer.js';
import { evaluateTransaction } from '../rules/index.js';
import { logger } from '../utils/logger.js';

export class TransactionReviewService {
  private ruleRunner: RuleRunner;
  private reportBuilder: ReportBuilder;
  private severityScorer: SeverityScorer;

  constructor() {
    this.ruleRunner = new RuleRunner();
    this.reportBuilder = new ReportBuilder();
    this.severityScorer = new SeverityScorer();
  }

  public review(transaction: Transaction): Report {
    logger.info({ transactionId: transaction.id }, 'Starting transaction review');
    const findings: Finding[] = [];

    findings.push(...this.ruleRunner.run(transaction, transaction.id, 'Transaction', [evaluateTransaction]));

    const risk = this.severityScorer.calculateRisk(findings);
    logger.info({ transactionId: transaction.id, risk }, 'Transaction review completed');

    const limitations = [
      'This review does not validate cryptographic signatures.',
      'Does not ensure sufficient balance on source account at submission time.'
    ];

    const remediation = [
      'Inspect memo contents if flagged for suspicious data.',
      'Ensure fee meets network requirements before submission.'
    ];

    return this.reportBuilder.build(findings, limitations, remediation);
  }
}
