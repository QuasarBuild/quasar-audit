# 12 Limitations

It is critical to understand what Quasar-audit **cannot** do:

1. **No Network Verification**: It does not poll Horizon to verify if a source account currently has sufficient balances.
2. **No Custody**: It cannot sign or submit transactions.
3. **No Cryptographic Guarantees**: It does not verify the mathematical validity of a Stellar XDR envelope.
4. **Static Rule Set**: Unless dynamically updated, rules rely on static thresholds defined in `thresholds.ts`.

Always use Quasar-audit in conjunction with standard financial operations controls (e.g., Maker-Checker workflows).
