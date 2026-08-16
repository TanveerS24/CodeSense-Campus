/**
 * CodeSense Academy — Course Types
 */

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  short_description: string;
  thumbnail_url: string | null;
  instructor_id: string;
  category: string;
  tags: string[];
  difficulty: CourseDifficulty;
  language: string;
  status: CourseStatus;
  is_free: boolean;
  price: number;
  currency: string;
  estimated_duration_hours: number;
  total_lessons: number;
  total_modules: number;
  prerequisites: string[];
  learning_outcomes: string[];
  created_at: string;
  updated_at: string;
  published_at: string | null;
}

export interface Module {
  id: string;
  course_id: string;
  title: string;
  description: string;
  order: number;
  total_lessons: number;
  estimated_duration_minutes: number;
  created_at: string;
  updated_at: string;
}

export interface Lesson {
  id: string;
  module_id: string;
  course_id: string;
  title: string;
  description: string;
  type: LessonType;
  content: string | null;
  video_url: string | null;
  order: number;
  estimated_duration_minutes: number;
  is_preview: boolean;
  resources: LessonResource[];
  created_at: string;
  updated_at: string;
}

export interface LessonResource {
  id: string;
  lesson_id: string;
  title: string;
  type: ResourceType;
  url: string;
}

export type CourseStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
export type CourseDifficulty = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
export type LessonType = 'TEXT' | 'VIDEO' | 'QUIZ' | 'CHALLENGE' | 'PROJECT';
export type ResourceType = 'PDF' | 'LINK' | 'FILE' | 'CODE';
