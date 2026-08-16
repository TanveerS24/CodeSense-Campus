/**
 * CodeSense Academy — Course Controller
 */
import { Request, Response } from 'express';
import { CourseService } from '../services/course.service';
import pino from 'pino';

const logger = pino({ level: process.env.LOG_LEVEL ?? 'debug', base: { service: 'course-service' } });
const courseService = new CourseService();

export class CourseController {
  async listCourses(req: Request, res: Response) {
    try {
      const { category, difficulty, search, page, per_page } = req.query as Record<string, string>;
      const courses = await courseService.listCourses({
        category,
        difficulty,
        search,
        page: page ? Number(page) : 1,
        per_page: per_page ? Number(per_page) : 20,
      });
      res.json({ success: true, data: courses });
    } catch (err: any) {
      logger.error({ error: err.message }, 'Failed to list courses');
      res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to retrieve courses' } });
    }
  }

  async getCourseById(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const course = await courseService.getCourseById(id);
      if (!course) {
        return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Course not found' } });
      }
      res.json({ success: true, data: course });
    } catch (err: any) {
      res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to retrieve course' } });
    }
  }

  async getCourseBySlug(req: Request, res: Response) {
    try {
      const slug = String(req.params.slug);
      const course = await courseService.getCourseBySlug(slug);
      if (!course) {
        return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Course not found' } });
      }
      res.json({ success: true, data: course });
    } catch (err: any) {
      res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to retrieve course' } });
    }
  }

  async getCurriculum(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const curriculum = await courseService.getCourseCurriculum(id);
      res.json({ success: true, data: curriculum });
    } catch (err: any) {
      res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to retrieve curriculum' } });
    }
  }

  async getLesson(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const userId = req.headers['x-user-id'] as string;
      const isEnrolled = !!userId;
      const lesson = await courseService.getLessonContent(id, isEnrolled);
      if (!lesson) {
        return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Lesson not found' } });
      }
      res.json({ success: true, data: lesson });
    } catch (err: any) {
      res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to retrieve lesson' } });
    }
  }
}
