/**
 * CodeSense Academy — Course Service Logic
 */
import { CourseRepository } from '../repositories/course.repository';
import type { Course, Module, Lesson, PaginationParams } from '@codesense/types';

export class CourseService {
  private courseRepo: CourseRepository;

  constructor() {
    this.courseRepo = new CourseRepository();
  }

  async listCourses(params?: PaginationParams & { category?: string; difficulty?: string; search?: string }): Promise<Course[]> {
    return this.courseRepo.listCourses(params);
  }

  async getCourseById(id: string): Promise<Course | null> {
    return this.courseRepo.getCourseById(id);
  }

  async getCourseBySlug(slug: string): Promise<Course | null> {
    return this.courseRepo.getCourseBySlug(slug);
  }

  async getCourseCurriculum(courseId: string): Promise<{ modules: (Module & { lessons: Lesson[] })[] }> {
    const modules = await this.courseRepo.getModulesByCourseId(courseId);
    const curriculum = await Promise.all(
      modules.map(async (mod) => {
        const lessons = await this.courseRepo.getLessonsByModuleId(mod.id);
        return { ...mod, lessons };
      })
    );
    return { modules: curriculum };
  }

  async getLessonContent(lessonId: string, isEnrolled: boolean): Promise<Lesson | null> {
    const lesson = await this.courseRepo.getLessonById(lessonId);
    if (!lesson) return null;

    // Rule: Public/Anonymous users can only view preview lessons
    if (!isEnrolled && !lesson.is_preview) {
      return {
        ...lesson,
        content: '🔒 Content is locked. Please enroll in this course to access the full lesson.',
        video_url: null,
      };
    }
    return lesson;
  }
}
