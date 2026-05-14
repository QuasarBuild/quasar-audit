/**
 * Redacts sensitive information from text or objects.
 */

export function redactString(text: string): string {
  if (!text) return text;
  // Mask generic Stellar secret keys (starts with S, 56 chars)
  return text.replace(/S[A-Z0-9]{55}/g, '[REDACTED_SECRET]');
}

export function redactObject<T>(obj: T): T {
  if (!obj) return obj;
  if (typeof obj !== 'object') return obj;

  const newObj: any = Array.isArray(obj) ? [] : {};
  
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = (obj as any)[key];
      const lowerKey = key.toLowerCase();
      
      if (lowerKey.includes('secret') || lowerKey.includes('password') || lowerKey.includes('token') || lowerKey.includes('hmac')) {
        newObj[key] = '[REDACTED]';
      } else if (typeof value === 'object') {
        newObj[key] = redactObject(value);
      } else if (typeof value === 'string') {
        newObj[key] = redactString(value);
      } else {
        newObj[key] = value;
      }
    }
  }
  
  return newObj as T;
}
