/**
 * CodeSense Academy — Notification, Achievement, Certificate Types
 */

// ── Notifications ───────────────────────────────────────────
export interface Notification {
  id: string;
  user_id: string;
  type: NotificationType;
  title: string;
  message: string;
  is_read: boolean;
  action_url: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
  read_at: string | null;
}

export type NotificationType =
  | 'COURSE'
  | 'ACHIEVEMENT'
  | 'PAYMENT'
  | 'REFERRAL'
  | 'LEARNING'
  | 'ANNOUNCEMENT'
  | 'CERTIFICATE'
  | 'SECURITY'
  | 'SYSTEM';

// ── Achievements ────────────────────────────────────────────
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: AchievementCategory;
  criteria: Record<string, unknown>;
  created_at: string;
}

export interface UserAchievement {
  id: string;
  user_id: string;
  achievement_id: string;
  achievement: Achievement;
  awarded_at: string;
  is_public: boolean;
}

export type AchievementCategory =
  | 'LEARNING'
  | 'STREAK'
  | 'PRACTICE'
  | 'PROJECT'
  | 'COMMUNITY'
  | 'SPECIAL';

// ── Certificates ────────────────────────────────────────────
export interface Certificate {
  id: string;
  user_id: string;
  course_id: string;
  certificate_number: string;
  issued_at: string;
  verification_url: string;
  is_revoked: boolean;
  revoked_at: string | null;
  revoked_reason: string | null;
}

// ── Practice ────────────────────────────────────────────────
export interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  language: string;
  starter_code: string;
  test_cases: TestCase[];
  solution: string | null;
  hints: string[];
  course_id: string | null;
  lesson_id: string | null;
  created_at: string;
}

export interface TestCase {
  id: string;
  input: string;
  expected_output: string;
  is_hidden: boolean;
}

export interface Submission {
  id: string;
  user_id: string;
  challenge_id: string;
  code: string;
  language: string;
  status: SubmissionStatus;
  passed_tests: number;
  total_tests: number;
  execution_time_ms: number | null;
  memory_used_kb: number | null;
  error_output: string | null;
  submitted_at: string;
}

export type SubmissionStatus = 'PENDING' | 'RUNNING' | 'PASSED' | 'FAILED' | 'ERROR' | 'TIMEOUT';

// ── Projects ────────────────────────────────────────────────
export interface Project {
  id: string;
  course_id: string;
  title: string;
  description: string;
  requirements: string[];
  starter_repo_url: string | null;
  difficulty: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  estimated_hours: number;
  created_at: string;
}

export interface ProjectSubmission {
  id: string;
  user_id: string;
  project_id: string;
  repo_url: string;
  demo_url: string | null;
  status: ProjectSubmissionStatus;
  feedback: string | null;
  score: number | null;
  submitted_at: string;
  reviewed_at: string | null;
}

export type ProjectSubmissionStatus = 'SUBMITTED' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED' | 'REVISION_REQUESTED';

// ── Support ─────────────────────────────────────────────────
export interface SupportTicket {
  id: string;
  user_id: string;
  subject: string;
  description: string;
  category: string;
  priority: TicketPriority;
  status: TicketStatus;
  assigned_to: string | null;
  created_at: string;
  updated_at: string;
  resolved_at: string | null;
}

export interface TicketMessage {
  id: string;
  ticket_id: string;
  sender_id: string;
  sender_role: 'USER' | 'SUPPORT';
  message: string;
  created_at: string;
}

export type TicketPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'WAITING_ON_USER' | 'RESOLVED' | 'CLOSED';
