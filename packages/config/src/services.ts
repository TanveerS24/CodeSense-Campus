/**
 * Service registry — maps service names to their URL env var keys.
 */
export const services = {
  auth: 'AUTH_SERVICE_URL',
  user: 'USER_SERVICE_URL',
  course: 'COURSE_SERVICE_URL',
  enrollment: 'ENROLLMENT_SERVICE_URL',
  progress: 'PROGRESS_SERVICE_URL',
  practice: 'PRACTICE_SERVICE_URL',
  project: 'PROJECT_SERVICE_URL',
  achievement: 'ACHIEVEMENT_SERVICE_URL',
  certificate: 'CERTIFICATE_SERVICE_URL',
  commerce: 'COMMERCE_SERVICE_URL',
  payment: 'PAYMENT_SERVICE_URL',
  discount: 'DISCOUNT_SERVICE_URL',
  referral: 'REFERRAL_SERVICE_URL',
  wallet: 'WALLET_SERVICE_URL',
  notification: 'NOTIFICATION_SERVICE_URL',
  communication: 'COMMUNICATION_SERVICE_URL',
  fraud: 'FRAUD_SERVICE_URL',
  analytics: 'ANALYTICS_SERVICE_URL',
  audit: 'AUDIT_SERVICE_URL',
  support: 'SUPPORT_SERVICE_URL',
  admin: 'ADMIN_SERVICE_URL',
  aiRecommendation: 'AI_RECOMMENDATION_SERVICE_URL',
} as const;

export type ServiceName = keyof typeof services;

/**
 * API Gateway route mapping — service name to URL prefix.
 */
export const gatewayRoutes: Record<string, ServiceName> = {
  '/api/v1/auth': 'auth',
  '/api/v1/users': 'user',
  '/api/v1/courses': 'course',
  '/api/v1/enrollments': 'enrollment',
  '/api/v1/progress': 'progress',
  '/api/v1/practice': 'practice',
  '/api/v1/projects': 'project',
  '/api/v1/achievements': 'achievement',
  '/api/v1/certificates': 'certificate',
  '/api/v1/commerce': 'commerce',
  '/api/v1/payments': 'payment',
  '/api/v1/discounts': 'discount',
  '/api/v1/referrals': 'referral',
  '/api/v1/wallet': 'wallet',
  '/api/v1/notifications': 'notification',
  '/api/v1/communications': 'communication',
  '/api/v1/fraud': 'fraud',
  '/api/v1/analytics': 'analytics',
  '/api/v1/audit': 'audit',
  '/api/v1/support': 'support',
  '/api/v1/admin': 'admin',
  '/api/v1/recommendations': 'aiRecommendation',
};
