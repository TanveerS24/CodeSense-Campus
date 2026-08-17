import { z } from 'zod';

/**
 * Environment variable schema shared across all services.
 * Each service picks the variables it needs from this schema.
 */
export const envSchema = z.object({
  // ── Core ──────────────────────────────────────────────────
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('debug'),

  // ── Supabase ──────────────────────────────────────────────
  SUPABASE_URL: z.string().url(),
  SUPABASE_ANON_KEY: z.string().min(1).optional(),
  SUPABASE_PUBLISHABLE_KEY: z.string().min(1).optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
  SUPABASE_SECRET_KEY: z.string().min(1).optional(),
  SUPABASE_JWT_SECRET: z.string().min(1).optional(),
  SUPABASE_JWKS_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1).optional(),

  // ── API Gateway ───────────────────────────────────────────
  API_GATEWAY_PORT: z.coerce.number().default(4000),
  API_GATEWAY_CORS_ORIGIN: z.string().default('http://localhost:3000'),

  // ── Service Ports ─────────────────────────────────────────
  AUTH_SERVICE_PORT: z.coerce.number().default(4001),
  USER_SERVICE_PORT: z.coerce.number().default(4002),
  COURSE_SERVICE_PORT: z.coerce.number().default(4003),
  ENROLLMENT_SERVICE_PORT: z.coerce.number().default(4004),
  PROGRESS_SERVICE_PORT: z.coerce.number().default(4005),
  PRACTICE_SERVICE_PORT: z.coerce.number().default(4006),
  PROJECT_SERVICE_PORT: z.coerce.number().default(4007),
  ACHIEVEMENT_SERVICE_PORT: z.coerce.number().default(4008),
  CERTIFICATE_SERVICE_PORT: z.coerce.number().default(4009),
  COMMERCE_SERVICE_PORT: z.coerce.number().default(4010),
  PAYMENT_SERVICE_PORT: z.coerce.number().default(4011),
  DISCOUNT_SERVICE_PORT: z.coerce.number().default(4012),
  REFERRAL_SERVICE_PORT: z.coerce.number().default(4013),
  WALLET_SERVICE_PORT: z.coerce.number().default(4014),
  NOTIFICATION_SERVICE_PORT: z.coerce.number().default(4015),
  COMMUNICATION_SERVICE_PORT: z.coerce.number().default(4016),
  FRAUD_SERVICE_PORT: z.coerce.number().default(4017),
  ANALYTICS_SERVICE_PORT: z.coerce.number().default(4018),
  AUDIT_SERVICE_PORT: z.coerce.number().default(4019),
  SUPPORT_SERVICE_PORT: z.coerce.number().default(4020),
  ADMIN_SERVICE_PORT: z.coerce.number().default(4021),
  AI_RECOMMENDATION_SERVICE_PORT: z.coerce.number().default(4022),

  // ── Service URLs ──────────────────────────────────────────
  AUTH_SERVICE_URL: z.string().url().default('http://localhost:4001'),
  USER_SERVICE_URL: z.string().url().default('http://localhost:4002'),
  COURSE_SERVICE_URL: z.string().url().default('http://localhost:4003'),
  ENROLLMENT_SERVICE_URL: z.string().url().default('http://localhost:4004'),
  PROGRESS_SERVICE_URL: z.string().url().default('http://localhost:4005'),
  PRACTICE_SERVICE_URL: z.string().url().default('http://localhost:4006'),
  PROJECT_SERVICE_URL: z.string().url().default('http://localhost:4007'),
  ACHIEVEMENT_SERVICE_URL: z.string().url().default('http://localhost:4008'),
  CERTIFICATE_SERVICE_URL: z.string().url().default('http://localhost:4009'),
  COMMERCE_SERVICE_URL: z.string().url().default('http://localhost:4010'),
  PAYMENT_SERVICE_URL: z.string().url().default('http://localhost:4011'),
  DISCOUNT_SERVICE_URL: z.string().url().default('http://localhost:4012'),
  REFERRAL_SERVICE_URL: z.string().url().default('http://localhost:4013'),
  WALLET_SERVICE_URL: z.string().url().default('http://localhost:4014'),
  NOTIFICATION_SERVICE_URL: z.string().url().default('http://localhost:4015'),
  COMMUNICATION_SERVICE_URL: z.string().url().default('http://localhost:4016'),
  FRAUD_SERVICE_URL: z.string().url().default('http://localhost:4017'),
  ANALYTICS_SERVICE_URL: z.string().url().default('http://localhost:4018'),
  AUDIT_SERVICE_URL: z.string().url().default('http://localhost:4019'),
  SUPPORT_SERVICE_URL: z.string().url().default('http://localhost:4020'),
  ADMIN_SERVICE_URL: z.string().url().default('http://localhost:4021'),
  AI_RECOMMENDATION_SERVICE_URL: z.string().url().default('http://localhost:4022'),

  // ── Frontend ──────────────────────────────────────────────
  PUBLIC_APP_PORT: z.coerce.number().default(3000),
  STUDENT_APP_PORT: z.coerce.number().default(3001),
  COMMERCE_APP_PORT: z.coerce.number().default(3002),
  ADMIN_APP_PORT: z.coerce.number().default(3003),

  // ── Razorpay ──────────────────────────────────────────────
  RAZORPAY_KEY_ID: z.string().optional(),
  RAZORPAY_KEY_SECRET: z.string().optional(),
  RAZORPAY_WEBHOOK_SECRET: z.string().optional(),

  // ── Gemini AI ─────────────────────────────────────────────
  GEMINI_API_KEY: z.string().optional(),

  // ── Application ───────────────────────────────────────────
  SITE_URL: z.string().url().default('http://localhost:3000'),
  ACADEMY_DOMAIN: z.string().default('https://academy.codesense.me'),

  // ── Rate Limiting ─────────────────────────────────────────
  RATE_LIMIT_WINDOW_MS: z.coerce.number().default(60000),
  RATE_LIMIT_MAX_REQUESTS: z.coerce.number().default(100),

  // ── Referral ──────────────────────────────────────────────
  REFERRAL_REWARD_PERCENTAGE: z.coerce.number().default(20),
});

export type EnvConfig = z.infer<typeof envSchema>;

/**
 * Parse and validate a partial set of environment variables.
 * Each service should call this with its own subset.
 */
export function parseEnv<T extends z.ZodRawShape>(
  schema: z.ZodObject<T>,
  env: Record<string, string | undefined> = process.env as Record<string, string | undefined>,
): z.infer<z.ZodObject<T>> {
  const result = schema.safeParse(env);
  if (!result.success) {
    console.error('❌ Invalid environment variables:');
    console.error(result.error.flatten().fieldErrors);
    throw new Error('Invalid environment configuration');
  }
  return result.data;
}
