/**
 * CodeSense Academy — Enrollment Business Logic
 * Authoritative course access enforcement.
 */
import { EnrollmentRepository } from '../repositories/enrollment.repository';
import type { Enrollment } from '@codesense/types';

export class EnrollmentService {
  private repo: EnrollmentRepository;

  constructor() {
    this.repo = new EnrollmentRepository();
  }

  async getMyEnrollments(userId: string): Promise<Enrollment[]> {
    return this.repo.getEnrollmentsByUserId(userId);
  }

  async checkAccess(userId: string, courseId: string): Promise<boolean> {
    const enrollment = await this.repo.findEnrollment(userId, courseId);
    return enrollment?.status === 'ACTIVE';
  }

  async enrollFreeCourse(userId: string, courseId: string): Promise<Enrollment> {
    const existing = await this.repo.findEnrollment(userId, courseId);
    if (existing && existing.status === 'ACTIVE') {
      return existing;
    }

    return this.repo.createEnrollment({
      user_id: userId,
      course_id: courseId,
      status: 'ACTIVE',
      access_type: 'FREE',
      enrolled_at: new Date().toISOString(),
      expires_at: null,
      completed_at: null,
      granted_by: null,
      revoked_at: null,
      revoked_by: null,
      revoke_reason: null,
    });
  }

  async grantPaidAccess(userId: string, courseId: string): Promise<Enrollment> {
    return this.repo.createEnrollment({
      user_id: userId,
      course_id: courseId,
      status: 'ACTIVE',
      access_type: 'PAID',
      enrolled_at: new Date().toISOString(),
      expires_at: null,
      completed_at: null,
      granted_by: null,
      revoked_at: null,
      revoked_by: null,
      revoke_reason: null,
    });
  }
}
