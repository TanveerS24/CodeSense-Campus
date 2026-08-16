/**
 * CodeSense Academy — Domain Event Types
 */

export interface DomainEvent<T = Record<string, unknown>> {
  event_id: string;
  event_type: EventType;
  timestamp: string;
  source_service: string;
  correlation_id: string;
  version: number;
  payload: T;
}

export type EventType =
  // Auth
  | 'UserRegistered'
  | 'UserLoggedIn'
  // User
  | 'UserUpdated'
  | 'UserSuspended'
  | 'UserRestored'
  // Course
  | 'CourseCreated'
  | 'CoursePublished'
  | 'CourseUnpublished'
  | 'CourseArchived'
  // Enrollment
  | 'EnrollmentCreated'
  | 'AccessGranted'
  | 'AccessRevoked'
  | 'AccessExpired'
  // Progress
  | 'LessonStarted'
  | 'LessonCompleted'
  | 'ModuleCompleted'
  | 'CourseCompleted'
  // Practice
  | 'ChallengeSubmitted'
  | 'ChallengePassed'
  // Project
  | 'ProjectSubmitted'
  | 'ProjectReviewed'
  // Commerce
  | 'OrderCreated'
  | 'OrderCompleted'
  // Payment
  | 'PaymentCreated'
  | 'PaymentCompleted'
  | 'PaymentFailed'
  | 'RefundCompleted'
  // Discount
  | 'DiscountCreated'
  | 'DiscountUsed'
  | 'DiscountExpired'
  // Referral
  | 'ReferralCreated'
  | 'ReferralQualified'
  | 'ReferralRewarded'
  | 'ReferralReversed'
  // Achievement
  | 'BadgeAwarded'
  | 'HonorAwarded'
  // Certificate
  | 'CertificateIssued'
  | 'CertificateRevoked'
  // Notification
  | 'NotificationCreated'
  // Fraud
  | 'FraudDetected'
  | 'FraudDecisionMade'
  // Admin
  | 'RoleChanged'
  | 'PermissionChanged'
  | 'FeatureFlagChanged'
  | 'PlatformSettingChanged';

// ── Audit Event ─────────────────────────────────────────────
export interface AuditEvent {
  id: string;
  timestamp: string;
  actor_id: string;
  actor_role: string;
  action: string;
  target_type: string;
  target_id: string;
  reason: string | null;
  previous_state: Record<string, unknown> | null;
  new_state: Record<string, unknown> | null;
  request_id: string;
  ip_address: string | null;
  user_agent: string | null;
}
