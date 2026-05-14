import { BatchReviewService } from '../services/BatchReviewService.js';
import { TransactionReviewService } from '../services/TransactionReviewService.js';
import type { Audit, Report, Batch, Transaction } from '../models/index.js';

/**
 * Main orchestrator for running audits based on configuration.
 */
export class AuditEngine {
  private batchReview: BatchReviewService;
  private transactionReview: TransactionReviewService;

  constructor() {
    this.batchReview = new BatchReviewService();
    this.transactionReview = new TransactionReviewService();
  }

  public runAudit(audit: Audit, targetData: unknown): Report {
    switch (audit.targetType) {
      case 'Batch':
        // Assuming targetData has been parsed into a Batch
        return this.batchReview.review(targetData as Batch);
      case 'Transaction':
        return this.transactionReview.review(targetData as Transaction);
      default:
        throw new Error(`Audit for target type ${audit.targetType} is not yet supported via general orchestrator.`);
    }
  }
}
