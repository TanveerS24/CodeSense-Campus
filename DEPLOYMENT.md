# CodeSense Academy — Production Deployment Guide

## Production Architecture

- **Domain**: `https://academy.codesense.me`
- **Frontend Applications**: Deployed independently to Vercel or AWS Amplify
  - Public App (`academy.codesense.me`)
  - Student App (`app.academy.codesense.me`)
  - Commerce App (`checkout.academy.codesense.me`)
  - Admin App (`admin.academy.codesense.me`)
- **API Gateway & Microservices**: Containerized Docker microservices deployed to Railway, Fly.io, or AWS ECS.
- **Database & Identity**: Supabase Cloud PostgreSQL with connection pooling (PgBouncer).

## Environment Setup Checklist

1. Populate `.env` from `.env.example`
2. Set Supabase URL, Service Role Key, and Anon Key
3. Set Razorpay API Key & Secret
4. Set Google Gemini AI Key
5. Configure Supabase Auth redirect URLs to include `https://academy.codesense.me/auth/callback`
