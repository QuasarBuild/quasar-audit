# 04 Security Posture

## Scope
This toolkit focuses strictly on *operational review, validation, and risk-flagging*. 

## Non-Custodial
The toolkit handles zero private keys. It contains no signing logic and no capabilities to submit transactions to the Stellar network.

## Redaction
The system uses `pino` for logging and custom redaction utilities to ensure that PII (Personally Identifiable Information) and sensitive data (such as API keys or Webhook HMAC secrets) are masked before they are written to logs or output reports.
