# 06 Parsers

Parsers are responsible for mapping external data shapes into the strongly typed Zod `Models` used internally by the engine.

## Available Parsers
- `parseStellarTransaction`: Validates JSON payloads representing transactions.
- `parsePayoutBatch`: Validates JSON batch objects.
- `parseWebhookPayload`: Validates webhook payloads, optionally verifying HMAC signatures.
- `parseCsvExport`: Converts tabular CSV data into `PaymentIntent` arrays.
