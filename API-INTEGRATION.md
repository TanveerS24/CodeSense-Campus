# CodeSense Academy — API Integration Guide

## Overview

All frontend applications communicate with backend microservices exclusively via `@codesense/api-client` which routes calls through the **API Gateway** (`http://localhost:4000` or production domain `https://academy.codesense.me`).

## Initializing API Modules

```typescript
import {
  ApiClient,
  createCourseApi,
  createUserApi,
  createEnrollmentApi,
  createProgressApi,
  createPracticeApi
} from '@codesense/api-client';

const client = new ApiClient({
  baseUrl: process.env.NEXT_PUBLIC_GATEWAY_URL || 'http://localhost:4000',
  getAccessToken: async () => {
    // Retrieves current JWT from Supabase session
    return supabase.auth.getSession().then(s => s.data.session?.access_token ?? null);
  }
});

export const courseApi = createCourseApi(client);
export const userApi = createUserApi(client);
export const enrollmentApi = createEnrollmentApi(client);
export const progressApi = createProgressApi(client);
export const practiceApi = createPracticeApi(client);
```

## Integrating External Contracts (Project Owner APIs)

When updated API contracts or OpenAPI schemas are supplied by the project owner:
1. Update types in `packages/types/`
2. Update validation schemas in `packages/validation/`
3. Update endpoints in `packages/api-client/src/services.ts`
4. Update corresponding domain controllers in `services/<domain-service>/src/controllers/`
