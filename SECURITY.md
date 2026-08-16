# CodeSense Academy — Security Architecture & RBAC

## Defense-in-Depth Model

Security is enforced at 4 distinct layers:

1. **Edge / Reverse Proxy**: Rate limiting (100 req/min default), CORS origin locking, Helmet security headers (CSP, HSTS, X-Frame-Options).
2. **API Gateway**: Cryptographic Supabase JWT verification, role-based route gating (`ADMIN`, `SUPER_ADMIN`).
3. **Domain Microservices**: Re-verification of user context, ownership validation (`user_id === req.user.id`), business rule assertion.
4. **Database Level**: Schema-level user permissions, Row Level Security (RLS) policies on Supabase tables.

## Super Admin & Role Hierarchy

```
SUPER_ADMIN (Full platform permissions, feature flag toggles, emergency lockouts)
  ▲
  ├── ADMIN (User suspension, manual refunds, curriculum publishing)
  ├── INSTRUCTOR (Curriculum authoring, submission grading)
  ├── SUPPORT (Ticket response, customer queries)
  ├── ANALYST (Read-only analytics and cohort metrics)
  └── STUDENT (Self-enrollment, challenge submissions, wallet credits)
```

## Security Test Vectors

- **Anonymous Course Access**: Blocked (`401 Unauthorized` / `403 Forbidden`).
- **Student accessing Admin Routes**: Blocked (`403 Forbidden`).
- **Price or Discount Tampering**: Denied by backend Commerce & Payment authoritative calculation.
- **Cross-User Data Manipulation**: Blocked via `X-User-ID` check in domain controllers.
