/**
 * Stellar uses 7 decimal places for precision.
 * 1 XLM = 10,000,000 stroops.
 * We use BigInt to prevent floating point inaccuracies.
 */

// const STROOP_MULTIPLIER = 10_000_000n;

/**
 * Converts a string decimal amount to BigInt stroops.
 */
export function toStroops(amount: string): bigint {
  if (!/^\d+(\.\d{1,7})?$/.test(amount)) {
    throw new Error('Invalid amount format for BigInt conversion');
  }

  const [integerPart, decimalPart = ''] = amount.split('.');
  const paddedDecimal = decimalPart.padEnd(7, '0');
  
  return BigInt(integerPart + paddedDecimal);
}

/**
 * Converts BigInt stroops back to string decimal amount.
 */
export function fromStroops(stroops: bigint): string {
  const isNegative = stroops < 0n;
  const absStroops = isNegative ? -stroops : stroops;
  
  const str = absStroops.toString().padStart(8, '0');
  const integerPart = str.slice(0, -7) || '0';
  const decimalPart = str.slice(-7).replace(/0+$/, '');
  
  const result = decimalPart.length > 0 ? `${integerPart}.${decimalPart}` : integerPart;
  return isNegative ? `-${result}` : result;
}

export function isGreaterThan(a: string, b: string): boolean {
  return toStroops(a) > toStroops(b);
}

export function isLessThan(a: string, b: string): boolean {
  return toStroops(a) < toStroops(b);
}

export function isEqual(a: string, b: string): boolean {
  return toStroops(a) === toStroops(b);
}
