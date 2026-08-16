# CodeSense Academy — Database Schema & Isolation Strategy

## Overview

CodeSense Academy utilizes **Supabase PostgreSQL** as its underlying database engine, but strictly adheres to **schema-per-service isolation**.

Under no circumstances may a service query or manipulate a table residing outside its dedicated schema. Cross-domain interactions occur strictly via synchronous REST APIs or asynchronous domain events.

```sql
-- Schema Initialization Script

-- 1. Identity & Auth (Managed by Supabase Auth engine)
-- Schema: auth.*

-- 2. User Service
CREATE SCHEMA IF NOT EXISTS users;

CREATE TABLE IF NOT EXISTS users.profiles (
    user_id UUID PRIMARY KEY,
    display_name TEXT NOT NULL,
    bio TEXT,
    avatar_url TEXT,
    website TEXT,
    github_url TEXT,
    linkedin_url TEXT,
    location TEXT,
    is_public BOOLEAN DEFAULT true,
    skills TEXT[] DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS users.preferences (
    user_id UUID PRIMARY KEY,
    email_notifications BOOLEAN DEFAULT true,
    in_app_notifications BOOLEAN DEFAULT true,
    marketing_emails BOOLEAN DEFAULT false,
    theme TEXT DEFAULT 'dark',
    language TEXT DEFAULT 'en'
);

-- 3. Course Service
CREATE SCHEMA IF NOT EXISTS courses;

CREATE TABLE IF NOT EXISTS courses.courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    short_description TEXT NOT NULL,
    thumbnail_url TEXT,
    instructor_id TEXT NOT NULL,
    category TEXT NOT NULL,
    tags TEXT[] DEFAULT '{}',
    difficulty TEXT NOT NULL,
    language TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'DRAFT',
    is_free BOOLEAN DEFAULT false,
    price NUMERIC(10, 2) DEFAULT 0.00,
    currency TEXT DEFAULT 'INR',
    estimated_duration_hours INTEGER DEFAULT 0,
    total_lessons INTEGER DEFAULT 0,
    total_modules INTEGER DEFAULT 0,
    prerequisites TEXT[] DEFAULT '{}',
    learning_outcomes TEXT[] DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    published_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS courses.modules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES courses.courses(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    "order" INTEGER NOT NULL,
    total_lessons INTEGER DEFAULT 0,
    estimated_duration_minutes INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS courses.lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    module_id UUID REFERENCES courses.modules(id) ON DELETE CASCADE,
    course_id UUID REFERENCES courses.courses(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    type TEXT NOT NULL,
    content TEXT,
    video_url TEXT,
    "order" INTEGER NOT NULL,
    estimated_duration_minutes INTEGER DEFAULT 0,
    is_preview BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Enrollment Service
CREATE SCHEMA IF NOT EXISTS enrollment;

CREATE TABLE IF NOT EXISTS enrollment.enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    course_id UUID NOT NULL,
    status TEXT NOT NULL DEFAULT 'ACTIVE',
    access_type TEXT NOT NULL,
    enrolled_at TIMESTAMPTZ DEFAULT NOW(),
    expires_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    granted_by UUID,
    revoked_at TIMESTAMPTZ,
    revoked_by UUID,
    revoke_reason TEXT,
    UNIQUE(user_id, course_id)
);

-- 5. Wallet Service (Ledger-Based)
CREATE SCHEMA IF NOT EXISTS wallet;

CREATE TABLE IF NOT EXISTS wallet.balances (
    user_id UUID PRIMARY KEY,
    balance NUMERIC(10, 2) NOT NULL DEFAULT 0.00 CHECK (balance >= 0),
    currency TEXT DEFAULT 'INR',
    last_updated TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS wallet.ledger (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    type TEXT NOT NULL,
    amount NUMERIC(10, 2) NOT NULL,
    balance_after NUMERIC(10, 2) NOT NULL,
    currency TEXT DEFAULT 'INR',
    description TEXT NOT NULL,
    reference_type TEXT,
    reference_id TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Audit Service (Immutable)
CREATE SCHEMA IF NOT EXISTS audit;

CREATE TABLE IF NOT EXISTS audit.logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    timestamp TIMESTAMPTZ DEFAULT NOW(),
    actor_id TEXT NOT NULL,
    actor_role TEXT NOT NULL,
    action TEXT NOT NULL,
    target_type TEXT NOT NULL,
    target_id TEXT NOT NULL,
    reason TEXT,
    previous_state JSONB,
    new_state JSONB,
    request_id TEXT NOT NULL,
    ip_address TEXT,
    user_agent TEXT
);
```
