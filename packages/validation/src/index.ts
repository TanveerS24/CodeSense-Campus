/**
 * CodeSense Academy — Shared Validation Schemas
 *
 * Zod schemas used for input validation on both client and server.
 * Server MUST re-validate — never trust client-only validation.
 */
import { z } from 'zod';

// ── Auth ────────────────────────────────────────────────────
export const signInSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const signUpSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  full_name: z.string().min(2, 'Name must be at least 2 characters').max(100),
});

export const resetPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
});

// ── User ────────────────────────────────────────────────────
export const updateProfileSchema = z.object({
  display_name: z.string().min(2).max(50).optional(),
  bio: z.string().max(500).optional(),
  website: z.string().url().optional().or(z.literal('')),
  github_url: z.string().url().optional().or(z.literal('')),
  linkedin_url: z.string().url().optional().or(z.literal('')),
  location: z.string().max(100).optional(),
  is_public: z.boolean().optional(),
  skills: z.array(z.string()).max(20).optional(),
});

// ── Course ──────────────────────────────────────────────────
export const createCourseSchema = z.object({
  title: z.string().min(3).max(200),
  description: z.string().min(10).max(5000),
  short_description: z.string().min(10).max(300),
  category: z.string().min(1),
  tags: z.array(z.string()).max(10),
  difficulty: z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED']),
  language: z.string().min(1),
  is_free: z.boolean(),
  price: z.number().min(0),
  currency: z.string().default('INR'),
  estimated_duration_hours: z.number().min(0),
  prerequisites: z.array(z.string()),
  learning_outcomes: z.array(z.string()),
});

// ── Enrollment ──────────────────────────────────────────────
export const enrollSchema = z.object({
  course_id: z.string().uuid(),
});

// ── Commerce ────────────────────────────────────────────────
export const addToCartSchema = z.object({
  course_id: z.string().uuid(),
});

export const checkoutSchema = z.object({
  coupon_code: z.string().optional(),
  use_wallet_credit: z.boolean().default(false),
});

// ── Payment Verification ────────────────────────────────────
export const verifyPaymentSchema = z.object({
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().min(1),
});

// ── Discount ────────────────────────────────────────────────
export const createDiscountSchema = z.object({
  code: z.string().min(3).max(30).regex(/^[A-Z0-9_-]+$/, 'Code must be uppercase alphanumeric'),
  type: z.enum(['PERCENTAGE', 'FIXED']),
  value: z.number().positive(),
  min_order_amount: z.number().min(0).optional(),
  max_discount_amount: z.number().positive().optional(),
  applicable_course_ids: z.array(z.string().uuid()).optional(),
  total_seats: z.number().int().positive().optional(),
  usage_limit_per_user: z.number().int().positive().default(1),
  starts_at: z.string().datetime(),
  expires_at: z.string().datetime(),
});

export const validateCouponSchema = z.object({
  code: z.string().min(1),
  course_ids: z.array(z.string().uuid()),
});

// ── Support ─────────────────────────────────────────────────
export const createTicketSchema = z.object({
  subject: z.string().min(5).max(200),
  description: z.string().min(10).max(5000),
  category: z.string().min(1),
});

export const addTicketMessageSchema = z.object({
  message: z.string().min(1).max(5000),
});

// ── Pagination ──────────────────────────────────────────────
export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  per_page: z.coerce.number().int().min(1).max(100).default(20),
  sort_by: z.string().optional(),
  sort_order: z.enum(['asc', 'desc']).default('desc'),
});

// ── Practice ────────────────────────────────────────────────
export const submitChallengeSchema = z.object({
  code: z.string().min(1).max(50000),
  language: z.string().min(1),
});

// ── Project ─────────────────────────────────────────────────
export const submitProjectSchema = z.object({
  repo_url: z.string().url(),
  demo_url: z.string().url().optional(),
});

// ── Referral ────────────────────────────────────────────────
export const applyReferralSchema = z.object({
  code: z.string().min(1).max(20),
});
