import type { PaymentIntent, Batch, Account, Transaction } from '../models/index.js';

export const mockAccount: Account = {
  publicKey: 'GBK42O3A623SDRH3OAK7LWY6FCR3OQ2B3E6MUPXFFZWY6MUPXFFZWY6M',
  isTreasury: true,
  balances: [
    { asset: { isNative: true }, amount: '10000.0000000' }
  ]
};

export const mockPaymentIntent: PaymentIntent = {
  id: 'intent-123',
  destination: 'GCA32O3A623SDRH3OAK7LWY6FCR3OQ2B3E6MUPXFFZWY6MUPXFFZWY6M',
  amount: '500.0000000',
  asset: { isNative: true },
  memo: 'Invoice 456'
};

export const mockBatch: Batch = {
  id: 'batch-789',
  createdAt: new Date().toISOString(),
  intents: [
    mockPaymentIntent,
    {
      ...mockPaymentIntent,
      id: 'intent-124',
      amount: '1000000.0000000', // high amount to trigger a rule
    }
  ]
};

export const mockTransaction: Transaction = {
  id: 'tx-001',
  sourceAccount: 'GBK42O3A623SDRH3OAK7LWY6FCR3OQ2B3E6MUPXFFZWY6MUPXFFZWY6M',
  fee: '0.0000100',
  memo: 'test memo',
  operations: []
};
