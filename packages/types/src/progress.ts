/**
 * CodeSense Academy — Progress Types
 */

export interface LessonProgress {
  id: string;
  user_id: string;
  lesson_id: string;
  course_id: string;
  module_id: string;
  status: ProgressStatus;
  started_at: string;
  completed_at: string | null;
  time_spent_seconds: number;
}

export interface CourseProgress {
  user_id: string;
  course_id: string;
  completed_lessons: number;
  total_lessons: number;
  completion_percentage: number;
  current_lesson_id: string | null;
  current_module_id: string | null;
  started_at: string;
  last_activity_at: string;
}

export interface LearningStreak {
  user_id: string;
  current_streak: number;
  longest_streak: number;
  last_activity_date: string;
  streak_start_date: string;
}

export type ProgressStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
