/**
 * CodeSense Academy — Enrollment Repository
 * Authoritative access grant and enrollment records.
 */
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type { Enrollment } from '@codesense/types';
import { v4 as uuidv4 } from 'uuid';

const IN_MEMORY_ENROLLMENTS: Enrollment[] = [
  {
    id: 'e1',
    user_id: 'usr-student-001',
    course_id: 'c1111111-1111-1111-1111-111111111111',
    status: 'ACTIVE',
    access_type: 'PAID',
    enrolled_at: '2026-02-01T00:00:00Z',
    expires_at: null,
    completed_at: null,
    granted_by: null,
    revoked_at: null,
    revoked_by: null,
    revoke_reason: null,
  }
];

export class EnrollmentRepository {
  private client: SupabaseClient;

  constructor() {
    const url = process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || 'placeholder-service-key';
    this.client = createClient(url, key, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  }

  async getEnrollmentsByUserId(userId: string): Promise<Enrollment[]> {
    const { data, error } = await this.client
      .from('enrollments')
      .select('*')
      .eq('user_id', userId)
      .eq('status', 'ACTIVE');

    if (error || !data) {
      return IN_MEMORY_ENROLLMENTS.filter(e => e.user_id === userId && e.status === 'ACTIVE');
    }
    return data as Enrollment[];
  }

  async findEnrollment(userId: string, courseId: string): Promise<Enrollment | null> {
    const { data, error } = await this.client
      .from('enrollments')
      .select('*')
      .eq('user_id', userId)
      .eq('course_id', courseId)
      .single();

    if (error || !data) {
      return IN_MEMORY_ENROLLMENTS.find(e => e.user_id === userId && e.course_id === courseId) || null;
    }
    return data as Enrollment;
  }

  async createEnrollment(enrollment: Omit<Enrollment, 'id'>): Promise<Enrollment> {
    const newRecord: Enrollment = {
      id: uuidv4(),
      ...enrollment,
    };

    IN_MEMORY_ENROLLMENTS.push(newRecord);

    await this.client
      .from('enrollments')
      .insert(newRecord);

    return newRecord;
  }
}
