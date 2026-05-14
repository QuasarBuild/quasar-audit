import { describe, it, expect } from 'vitest';
import { parseCsvExport } from '../src/parsers/csvExport.js';

describe('Parsers', () => {
  it('parseCsvExport handles valid csv', () => {
    const csv = `destination,amount,assetCode,assetIssuer,isNative,memo
GBK42O3A623SDRH3OAK7LWY6FCR3OQ2B3E6MUPXFFZWY6MUPXFFZWY6M,100.5,XLM,,true,Test Memo`;
    
    const intents = parseCsvExport(csv);
    expect(intents.length).toBe(1);
    expect(intents[0]?.amount).toBe('100.5');
    expect(intents[0]?.asset.isNative).toBe(true);
  });
});
