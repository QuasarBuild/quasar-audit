import { WebhookSchema } from '../validation/index.js';
import type { Webhook } from '../models/index.js';
import crypto from 'node:crypto';

/**
 * Parses a raw webhook payload, optionally verifying the HMAC signature.
 */
export function parseWebhookPayload(raw: unknown, secret?: string): Webhook {
  const webhook = WebhookSchema.parse(raw);
  
  if (secret) {
    const payloadString = JSON.stringify(webhook.payload);
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(payloadString)
      .digest('hex');
      
    if (expectedSignature !== webhook.signature) {
      throw new Error('Webhook signature verification failed');
    }
  }
  
  return webhook;
}
