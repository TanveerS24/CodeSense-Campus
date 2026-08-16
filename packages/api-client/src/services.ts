/**
 * CodeSense Academy — Domain API Service Modules
 *
 * Pre-configured API methods for each microservice domain.
 * Frontend code calls these instead of making raw HTTP requests.
 */
import { ApiClient } from './client';
import type {
  Course,
  User,
  UserProfile,
  Enrollment,
  CourseProgress,
  LearningStreak,
  Notification,
  Achievement,
  UserAchievement,
  Certificate,
  Challenge,
  Submission,
  Project,
  ProjectSubmission,
  CartItem,
  Order,
  Payment,
  Discount,
  Referral,
  ReferralCode,
  WalletBalance,
  WalletTransaction,
  SupportTicket,
  PaginationParams,
} from '@codesense/types';

// ── Course API ──────────────────────────────────────────────
export function createCourseApi(client: ApiClient) {
  return {
    list: (params?: PaginationParams & { category?: string; difficulty?: string; search?: string }) =>
      client.get<Course[]>('/api/v1/courses', params as Record<string, string>),
    getById: (id: string) => client.get<Course>(`/api/v1/courses/${id}`),
    getBySlug: (slug: string) => client.get<Course>(`/api/v1/courses/slug/${slug}`),
    getFeatured: () => client.get<Course[]>('/api/v1/courses/featured'),
    getCategories: () => client.get<string[]>('/api/v1/courses/categories'),
  };
}

// ── User API ────────────────────────────────────────────────
export function createUserApi(client: ApiClient) {
  return {
    getProfile: () => client.get<UserProfile>('/api/v1/users/me/profile'),
    updateProfile: (data: Partial<UserProfile>) => client.patch<UserProfile>('/api/v1/users/me/profile', data),
    getPublicProfile: (userId: string) => client.get<UserProfile>(`/api/v1/users/${userId}/profile`),
    getPreferences: () => client.get<User>('/api/v1/users/me/preferences'),
    updatePreferences: (data: Record<string, unknown>) => client.patch<User>('/api/v1/users/me/preferences', data),
  };
}

// ── Enrollment API ──────────────────────────────────────────
export function createEnrollmentApi(client: ApiClient) {
  return {
    enroll: (courseId: string) => client.post<Enrollment>('/api/v1/enrollments', { course_id: courseId }),
    getMyCourses: () => client.get<Enrollment[]>('/api/v1/enrollments/me'),
    checkAccess: (courseId: string) => client.get<{ has_access: boolean }>(`/api/v1/enrollments/access/${courseId}`),
  };
}

// ── Progress API ────────────────────────────────────────────
export function createProgressApi(client: ApiClient) {
  return {
    getCourseProgress: (courseId: string) => client.get<CourseProgress>(`/api/v1/progress/courses/${courseId}`),
    completeLesson: (lessonId: string) => client.post<void>(`/api/v1/progress/lessons/${lessonId}/complete`),
    getStreak: () => client.get<LearningStreak>('/api/v1/progress/streak'),
  };
}

// ── Practice API ────────────────────────────────────────────
export function createPracticeApi(client: ApiClient) {
  return {
    getChallenges: (params?: PaginationParams) => client.get<Challenge[]>('/api/v1/practice/challenges', params as Record<string, string>),
    getChallenge: (id: string) => client.get<Challenge>(`/api/v1/practice/challenges/${id}`),
    submit: (challengeId: string, code: string, language: string) =>
      client.post<Submission>(`/api/v1/practice/challenges/${challengeId}/submit`, { code, language }),
    getSubmissions: (challengeId: string) => client.get<Submission[]>(`/api/v1/practice/challenges/${challengeId}/submissions`),
  };
}

// ── Project API ─────────────────────────────────────────────
export function createProjectApi(client: ApiClient) {
  return {
    getProjects: (courseId: string) => client.get<Project[]>(`/api/v1/projects`, { course_id: courseId } as Record<string, string>),
    getProject: (id: string) => client.get<Project>(`/api/v1/projects/${id}`),
    submitProject: (projectId: string, data: { repo_url: string; demo_url?: string }) =>
      client.post<ProjectSubmission>(`/api/v1/projects/${projectId}/submit`, data),
    getSubmissions: (projectId: string) => client.get<ProjectSubmission[]>(`/api/v1/projects/${projectId}/submissions`),
  };
}

// ── Achievement API ─────────────────────────────────────────
export function createAchievementApi(client: ApiClient) {
  return {
    getMyAchievements: () => client.get<UserAchievement[]>('/api/v1/achievements/me'),
    getAllAchievements: () => client.get<Achievement[]>('/api/v1/achievements'),
  };
}

// ── Certificate API ─────────────────────────────────────────
export function createCertificateApi(client: ApiClient) {
  return {
    getMyCertificates: () => client.get<Certificate[]>('/api/v1/certificates/me'),
    verify: (certificateNumber: string) => client.get<Certificate>(`/api/v1/certificates/verify/${certificateNumber}`),
  };
}

// ── Commerce API ────────────────────────────────────────────
export function createCommerceApi(client: ApiClient) {
  return {
    getCart: () => client.get<CartItem[]>('/api/v1/commerce/cart'),
    addToCart: (courseId: string) => client.post<CartItem>('/api/v1/commerce/cart', { course_id: courseId }),
    removeFromCart: (itemId: string) => client.delete<void>(`/api/v1/commerce/cart/${itemId}`),
    checkout: (data: { coupon_code?: string; use_wallet_credit?: boolean }) =>
      client.post<Order>('/api/v1/commerce/checkout', data),
    getOrders: () => client.get<Order[]>('/api/v1/commerce/orders'),
    getOrder: (id: string) => client.get<Order>(`/api/v1/commerce/orders/${id}`),
  };
}

// ── Payment API ─────────────────────────────────────────────
export function createPaymentApi(client: ApiClient) {
  return {
    createPayment: (orderId: string) => client.post<Payment>(`/api/v1/payments/create`, { order_id: orderId }),
    verifyPayment: (data: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) =>
      client.post<Payment>('/api/v1/payments/verify', data),
  };
}

// ── Discount API ────────────────────────────────────────────
export function createDiscountApi(client: ApiClient) {
  return {
    validate: (code: string, courseIds: string[]) =>
      client.post<Discount>('/api/v1/discounts/validate', { code, course_ids: courseIds }),
    getActive: () => client.get<Discount[]>('/api/v1/discounts/active'),
  };
}

// ── Referral API ────────────────────────────────────────────
export function createReferralApi(client: ApiClient) {
  return {
    getMyCode: () => client.get<ReferralCode>('/api/v1/referrals/me/code'),
    getMyReferrals: () => client.get<Referral[]>('/api/v1/referrals/me'),
    applyReferralCode: (code: string) => client.post<void>('/api/v1/referrals/apply', { code }),
  };
}

// ── Wallet API ──────────────────────────────────────────────
export function createWalletApi(client: ApiClient) {
  return {
    getBalance: () => client.get<WalletBalance>('/api/v1/wallet/balance'),
    getTransactions: (params?: PaginationParams) =>
      client.get<WalletTransaction[]>('/api/v1/wallet/transactions', params as Record<string, string>),
  };
}

// ── Notification API ────────────────────────────────────────
export function createNotificationApi(client: ApiClient) {
  return {
    getNotifications: (params?: PaginationParams) =>
      client.get<Notification[]>('/api/v1/notifications', params as Record<string, string>),
    markAsRead: (id: string) => client.patch<void>(`/api/v1/notifications/${id}/read`),
    markAllRead: () => client.post<void>('/api/v1/notifications/read-all'),
    getUnreadCount: () => client.get<{ count: number }>('/api/v1/notifications/unread-count'),
  };
}

// ── Support API ─────────────────────────────────────────────
export function createSupportApi(client: ApiClient) {
  return {
    createTicket: (data: { subject: string; description: string; category: string }) =>
      client.post<SupportTicket>('/api/v1/support/tickets', data),
    getMyTickets: () => client.get<SupportTicket[]>('/api/v1/support/tickets/me'),
    getTicket: (id: string) => client.get<SupportTicket>(`/api/v1/support/tickets/${id}`),
    addMessage: (ticketId: string, message: string) =>
      client.post<void>(`/api/v1/support/tickets/${ticketId}/messages`, { message }),
  };
}

// ── AI Recommendation API ───────────────────────────────────
export function createRecommendationApi(client: ApiClient) {
  return {
    getRecommendations: () => client.get<Course[]>('/api/v1/recommendations'),
    getSkillGap: () => client.get<{ skills: string[]; recommendations: string[] }>('/api/v1/recommendations/skill-gap'),
    getLearningPath: () => client.get<Course[]>('/api/v1/recommendations/learning-path'),
  };
}
