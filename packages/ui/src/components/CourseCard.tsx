/**
 * CodeSense Academy — Course Card Component
 */
import { cn } from '@codesense/utils';
import type { Course } from '@codesense/types';
import { Card } from './Card';

export interface CourseCardProps {
  course: Course;
  progress?: number;
  onClick?: () => void;
  className?: string;
}

const difficultyColors: Record<string, string> = {
  BEGINNER: 'text-secondary bg-secondary/10',
  INTERMEDIATE: 'text-primary bg-primary/10',
  ADVANCED: 'text-tertiary bg-tertiary/10',
};

export function CourseCard({ course, progress, onClick, className }: CourseCardProps) {
  return (
    <Card
      variant="interactive"
      padding="md"
      className={cn('flex flex-col', className)}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') onClick(); } : undefined}
    >
      {/* Thumbnail */}
      {course.thumbnail_url && (
        <div className="w-full aspect-video rounded-lg overflow-hidden mb-md bg-surface-container-highest">
          <img
            src={course.thumbnail_url}
            alt={course.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-start mb-sm">
        <span className="material-symbols-outlined text-primary text-3xl">
          {course.category === 'web' ? 'code' : course.category === 'data' ? 'data_object' : 'terminal'}
        </span>
        <span
          className={cn(
            'font-label-sm text-label-sm px-2 py-1 rounded',
            difficultyColors[course.difficulty] ?? 'text-on-surface-variant bg-surface-container-high',
          )}
        >
          {course.difficulty.charAt(0) + course.difficulty.slice(1).toLowerCase()}
        </span>
      </div>

      {/* Title & Description */}
      <h4 className="font-body-lg text-body-lg font-semibold mb-xs group-hover:text-primary transition-colors line-clamp-2">
        {course.title}
      </h4>
      <p className="font-label-sm text-label-sm text-on-surface-variant mb-md line-clamp-2">
        {course.short_description}
      </p>

      {/* Tags */}
      <div className="flex gap-xs flex-wrap mt-auto">
        {course.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 bg-surface-container-highest rounded-sm font-code-md text-code-md text-on-surface-variant text-xs"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Progress bar (if enrolled) */}
      {progress !== undefined && (
        <div className="mt-md">
          <div className="flex justify-between items-center font-label-sm text-label-sm mb-xs">
            <span className="text-on-surface-variant">{progress}% complete</span>
          </div>
          <div className="w-full bg-surface-container-highest rounded-full h-1">
            <div
              className="bg-secondary h-1 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Price */}
      {!progress && (
        <div className="mt-md pt-md border-t border-white/5">
          <span className="font-headline-md text-headline-md text-on-surface">
            {course.is_free ? 'Free' : `₹${course.price}`}
          </span>
        </div>
      )}
    </Card>
  );
}
