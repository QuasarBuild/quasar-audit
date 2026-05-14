// Default thresholds for rule evaluations
export const MAX_BATCH_SIZE = Number(process.env['MAX_BATCH_SIZE']) || 1000;
export const MAX_XLM_AMOUNT = Number(process.env['MAX_XLM_AMOUNT']) || 100000;
export const MAX_MEMO_LENGTH = 28;

// Risk score thresholds
export const RISK_SCORE_INFO = 0;
export const RISK_SCORE_LOW = 25;
export const RISK_SCORE_MEDIUM = 50;
export const RISK_SCORE_HIGH = 75;
export const RISK_SCORE_CRITICAL = 100;
