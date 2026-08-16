# CodeSense Academy — Microservices Catalog & Responsibilities

| Service Name | Port | Database Schema | Domain Responsibilities |
|---|---|---|---|
| **API Gateway** | 4000 | N/A | Request routing, JWT validation, rate limiting, correlation ID, error normalization |
| **Auth Service** | 4001 | `auth.*` (Supabase) | Login, registration, OAuth callbacks, session verification |
| **User Service** | 4002 | `users.*` | User profiles, public portfolios, preferences, settings |
| **Course Service** | 4003 | `courses.*` | Course curriculum, modules, lessons, metadata, publication state |
| **Enrollment Service** | 4004 | `enrollment.*` | Course access grants, free enrollment, access revocation |
| **Progress Service** | 4005 | `progress.*` | Lesson completion, course progress %, streak tracking |
| **Practice Service** | 4006 | `practice.*` | Coding challenges, submissions, automated test runners |
| **Project Service** | 4007 | `projects.*` | Capstone projects, rubric evaluations, submission reviews |
| **Achievement Service** | 4008 | `achievements.*` | Badges, honors, XP calculations, award rules |
| **Certificate Service** | 4009 | `certificates.*` | Certificate generation, verification hashes, public verification |
| **Commerce Service** | 4010 | `commerce.*` | Shopping cart, checkout orchestration, order state, invoices |
| **Payment Service** | 4011 | `payments.*` | Razorpay gateway integration, webhook signature verification, refunds |
| **Discount Service** | 4012 | `discounts.*` | Limited seats, coupon codes, percentage/fixed discounts |
| **Referral Service** | 4013 | `referrals.*` | 20% reward qualification, referral attribution, links |
| **Wallet Service** | 4014 | `wallet.*` | Ledger-based credit transactions, balances, deductions |
| **Notification Service** | 4015 | `notifications.*` | In-app alerts, category filtering, unread counters |
| **Communication Service** | 4016 | `communication.*` | Background email campaigns, transactional email delivery |
| **Fraud Service** | 4017 | `fraud.*` | Anomaly detection, referral abuse scoring, velocity limits |
| **Analytics Service** | 4018 | `analytics.*` | Asynchronous telemetry ingestion, engagement & revenue metrics |
| **Audit Service** | 4019 | `audit.*` | Immutable event log with actor, action, previous/new state, IP |
| **Support Service** | 4020 | `support.*` | Ticket lifecycle, agent responses, category assignment |
| **Admin Service** | 4021 | `admin.*` | Cross-domain administrative orchestration |
| **AI Recommendation Service** | 4022 | `ai.*` | Gemini AI personalized pathway recommendations & skill gap analysis |
