# CodeSense Academy — Domain Events Architecture

## Event Envelope Specification

Every asynchronous domain event emitted across services adheres to the following envelope:

```typescript
interface DomainEvent<T = Record<string, unknown>> {
  event_id: string;          // UUID v4
  event_type: string;        // e.g. "PaymentCompleted"
  timestamp: string;         // ISO 8601 UTC
  source_service: string;    // e.g. "payment-service"
  correlation_id: string;    // Distributed request tracing ID
  version: number;           // Schema version (default 1)
  payload: T;                // Typed event data
}
```

## Idempotency Rule (Non-Negotiable)

Consumers must store processed `event_id` keys in an idempotency table or Redis key with TTL. If an event is received more than once, it must be discarded immediately without repeating side effects (e.g. creating duplicate access grants, sending duplicate emails, or crediting referral wallets twice).

## Key Event Streams

```
1. PaymentCompleted (source: payment-service)
   ├── Enrollment Service → Grants active course access (AccessGranted)
   ├── Referral Service → Qualifies 20% commission (ReferralQualified)
   ├── Wallet Service → Credits ledger for qualified referrer (WalletCredited)
   ├── Notification Service → Emits in-app alert (NotificationCreated)
   ├── Communication Service → Dispatches invoice email
   └── Audit Service → Records immutable financial transaction

2. CourseCompleted (source: progress-service)
   ├── Achievement Service → Evaluates badge & XP rules (BadgeAwarded)
   ├── Certificate Service → Generates verifiable PDF hash (CertificateIssued)
   ├── Notification Service → Sends celebration alert
   └── Analytics Service → Increments completion rate
```
