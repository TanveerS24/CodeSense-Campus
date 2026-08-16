/**
 * CodeSense Academy — Enrollment Types
 */

export interface Enrollment {
  id: string;
  user_id: string;
  course_id: string;
  status: EnrollmentStatus;
  access_type: AccessType;
  enrolled_at: string;
  expires_at: string | null;
  completed_at: string | null;
  granted_by: string | null;
  revoked_at: string | null;
  revoked_by: string | null;
  revoke_reason: string | null;
}

export type EnrollmentStatus = 'ACTIVE' | 'EXPIRED' | 'REVOKED' | 'COMPLETED';
export type AccessType = 'FREE' | 'PAID' | 'ADMIN_GRANT' | 'REFERRAL';
