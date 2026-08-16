# CodeSense Academy — Architecture

## System Overview

```
                         USERS
                           |
                           v
                    CDN / WAF
                           |
                           v
                      API GATEWAY (:4000)
                           |
       ┌───────────────────┼────────────────────┐
       |                   |                    |
       v                   v                    v
   AUTH SERVICE       USER SERVICE        COURSE SERVICE
     (:4001)           (:4002)              (:4003)
       |                   |                    |
       └───────────────────┼────────────────────┘
                           |
       ┌───────────────────┼────────────────────┐
       |                   |                    |
       v                   v                    v
   ENROLLMENT          PROGRESS             PRACTICE
     (:4004)           (:4005)              (:4006)
       |                   |                    |
       └───────────────────┼────────────────────┘
                           |
       ┌───────────────────┼────────────────────┐
       |                   |                    |
       v                   v                    v
   COMMERCE            PAYMENT              DISCOUNT
     (:4010)           (:4011)              (:4012)
       |                   |                    |
       └───────────────────┼────────────────────┘
                           |
       ┌───────────────────┼────────────────────┐
       |                   |                    |
       v                   v                    v
   REFERRAL             WALLET               FRAUD
     (:4013)           (:4014)              (:4017)
       |                   |                    |
       └───────────────────┼────────────────────┘
                           |
       ┌───────────────────┼────────────────────┐
       |                   |                    |
       v                   v                    v
 NOTIFICATION        COMMUNICATION          ANALYTICS
     (:4015)           (:4016)              (:4018)
                           |
       ┌───────────────────┼────────────────────┐
       |                   |                    |
       v                   v                    v
   ACHIEVEMENT          AUDIT               SUPPORT
     (:4008)           (:4019)              (:4020)
                           |
                           v
                     ADMIN SERVICE
                       (:4021)
```

## Key Principles

1. **Domain Ownership**: Each microservice owns its business domain and data
2. **Schema Isolation**: Services use separate PostgreSQL schemas within Supabase
3. **API-Driven Communication**: Services talk through REST APIs, never direct DB access
4. **Event-Driven Side Effects**: Non-critical operations triggered via domain events
5. **Security at Every Layer**: Frontend → Gateway → Service → Database
6. **Idempotent Consumers**: All event handlers support safe replay

## Frontend Architecture

Four independent Next.js applications sharing a common component library:

- **Public** (:3000) — Course discovery, marketing, SEO-optimized
- **Student** (:3001) — Authenticated learning experience
- **Commerce** (:3002) — Cart, checkout, payments
- **Admin** (:3003) — Administrative panel with RBAC

All apps consume:
- `@codesense/ui` — Shared React components
- `@codesense/design-system` — Stitch design tokens
- `@codesense/auth` — Supabase Auth wrapper
- `@codesense/api-client` — Typed API client
- `@codesense/types` — Shared TypeScript types
- `@codesense/validation` — Zod schemas
- `@codesense/utils` — Utility functions

## Database Strategy

Single Supabase PostgreSQL instance with **schema-per-service** isolation:

```sql
auth.*           -- Supabase Auth (managed)
users.*          -- User Service
courses.*        -- Course Service
enrollment.*     -- Enrollment Service
progress.*       -- Progress Service
commerce.*       -- Commerce Service
payments.*       -- Payment Service
-- etc.
```

Each service's database role has `GRANT` access only to its own schema.
