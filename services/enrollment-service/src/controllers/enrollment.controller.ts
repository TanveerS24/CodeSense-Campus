/**
 * CodeSense Academy — Enrollment Controller
 */
import { Request, Response } from 'express';
import { EnrollmentService } from '../services/enrollment.service';
import { enrollSchema } from '@codesense/validation';
import pino from 'pino';

const logger = pino({ level: process.env.LOG_LEVEL ?? 'debug', base: { service: 'enrollment-service' } });
const enrollmentService = new EnrollmentService();

export class EnrollmentController {
  async getMyEnrollments(req: Request, res: Response) {
    try {
      const userId = req.headers['x-user-id'] as string;
      if (!userId) {
        return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'User context required' } });
      }
      const enrollments = await enrollmentService.getMyEnrollments(userId);
      res.json({ success: true, data: enrollments });
    } catch (err: any) {
      logger.error({ error: err.message }, 'Failed to fetch enrollments');
      res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to retrieve enrollments' } });
    }
  }

  async enroll(req: Request, res: Response) {
    try {
      const userId = req.headers['x-user-id'] as string;
      if (!userId) {
        return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Authentication required to enroll' } });
      }

      const validation = enrollSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({
          success: false,
          error: { code: 'VALIDATION_ERROR', message: 'Invalid enrollment request', details: validation.error.flatten().fieldErrors }
        });
      }

      const enrollment = await enrollmentService.enrollFreeCourse(userId, validation.data.course_id);
      logger.info({ userId, courseId: validation.data.course_id }, 'User enrolled in course');
      res.status(201).json({ success: true, data: enrollment });
    } catch (err: any) {
      logger.error({ error: err.message }, 'Enrollment failed');
      res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Enrollment failed' } });
    }
  }

  async checkAccess(req: Request, res: Response) {
    try {
      const userId = req.headers['x-user-id'] as string;
      const courseId = String(req.params.courseId);
      if (!userId) {
        return res.json({ success: true, data: { has_access: false } });
      }
      const hasAccess = await enrollmentService.checkAccess(userId, courseId);
      res.json({ success: true, data: { has_access: hasAccess } });
    } catch (err: any) {
      res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to check access' } });
    }
  }
}
