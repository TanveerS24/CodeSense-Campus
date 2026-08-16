# CodeSense Academy — Authentication & Authorization

## Architecture

Authentication is powered by **Supabase Auth** as the authoritative identity provider, supporting:
1. **Email & Password** (with email verification and password reset)
2. **Google OAuth**
3. **GitHub OAuth**

## Strict Security Rules

1. **Free Course ≠ Anonymous Access**: Public visitors may browse course catalogs, syllabus outlines, and preview lessons. All interactive learning environments, progress recording, and locked lesson contents **strictly require an authenticated session and an active enrollment**.
2. **No Frontend Trust**: The frontend client never asserts authoritative user roles, permissions, enrollment statuses, wallet balances, or pricing.
3. **Token Verification**: Every request passing through the API Gateway has its Supabase JWT cryptographically validated via `verifyToken()`. The gateway injects verified identity headers (`X-User-ID`, `X-User-Email`, `X-User-Role`) when proxying to downstream microservices.

## Gateway Auth Flow

```
Frontend Request
      │ (Bearer JWT)
      ▼
API Gateway
  ├─ Validates JWT with Supabase Admin SDK
  ├─ Rejects invalid/expired tokens (401 Unauthorized)
  ├─ Enforces RBAC roles (ADMIN, SUPER_ADMIN) on protected routes (403 Forbidden)
  └─ Attaches X-User-ID & X-Correlation-ID headers
      │
      ▼
Domain Microservices
```
