# CodeSense Academy

> Learn. Practice. Build. Prove.

A production-grade, microservice-based learning platform for software engineers.

## Architecture

- **4 Frontend Apps**: Public, Student, Commerce, Admin
- **23 Backend Microservices**: Domain-oriented, independently deployable
- **Shared Packages**: Design system, UI components, Auth, API client, Types, Validation, Utils, Config
- **Auth**: Supabase Auth (Email/Password, Google, GitHub OAuth)
- **Database**: Supabase PostgreSQL with schema-per-service isolation
- **Payments**: Razorpay
- **AI**: Google Gemini
- **Event Architecture**: Domain events with idempotent consumers

## Quick Start

### Prerequisites

- Node.js >= 20
- pnpm >= 9
- Supabase project (URL + keys in `.env`)

### Setup

```bash
# Clone
git clone <repo-url> && cd codesense-academy

# Install dependencies
pnpm install

# Copy environment template
cp .env.example .env
# Fill in your Supabase keys, Razorpay keys, etc.

# Start all services in dev mode
pnpm dev
```

### Project Structure

```
codesense-academy/
├── apps/
│   ├── public/       # Course discovery & marketing (Next.js)
│   ├── student/      # Authenticated student app (Next.js)
│   ├── commerce/     # Cart, checkout, payments (Next.js)
│   └── admin/        # Administration panel (Next.js)
│
├── packages/
│   ├── design-system/  # Stitch design tokens + Tailwind preset
│   ├── ui/             # Shared React component library
│   ├── auth/           # Supabase Auth wrapper
│   ├── api-client/     # Typed HTTP client for all services
│   ├── types/          # Shared TypeScript types
│   ├── validation/     # Zod validation schemas
│   ├── utils/          # Utility functions
│   └── config/         # Environment config + service registry
│
├── services/
│   ├── api-gateway/    # Reverse proxy + auth + rate limiting
│   ├── auth-service/   # Supabase Auth integration
│   ├── user-service/   # User profiles & preferences
│   ├── course-service/ # Courses, modules, lessons
│   └── ...             # 19 more domain microservices
│
├── turbo.json          # Turborepo build pipeline
├── pnpm-workspace.yaml # Workspace definitions
└── .env.example        # Environment variable template
```

### Key Commands

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start all apps and services in dev mode |
| `pnpm build` | Build all packages, apps, and services |
| `pnpm lint` | Lint all workspaces |
| `pnpm test` | Run all tests |
| `pnpm typecheck` | TypeScript type checking |

### Service Ports

| Service | Port |
|---------|------|
| Public App | 3000 |
| Student App | 3001 |
| Commerce App | 3002 |
| Admin App | 3003 |
| API Gateway | 4000 |
| Auth Service | 4001 |
| User Service | 4002 |
| Course Service | 4003 |
| Enrollment Service | 4004 |
| Progress Service | 4005 |

See `.env.example` for the full port listing.

## Documentation

- [Architecture](./ARCHITECTURE.md)
- [API Integration](./API-INTEGRATION.md)
- [Authentication](./AUTHENTICATION.md)
- [Security](./SECURITY.md)
- [Events](./EVENTS.md)
- [Database](./DATABASE.md)
- [Testing](./TESTING.md)
- [Deployment](./DEPLOYMENT.md)

## License

Proprietary — CodeSense.
