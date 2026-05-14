import pino from 'pino';

export const logger = pino({
  level: process.env['LOG_LEVEL'] || 'info',
  transport: process.env['NODE_ENV'] !== 'production' ? {
    target: 'pino-pretty',
    options: {
      colorize: true,
      ignore: 'pid,hostname',
    }
  } : undefined,
  redact: {
    paths: ['publicKey', 'secret', 'password', 'token', 'apiKey', '*.publicKey'],
    censor: '[REDACTED]'
  }
});
