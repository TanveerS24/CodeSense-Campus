/**
 * CodeSense Academy — User Data & Learning State Hook
 *
 * Manages reactive, persistent user learning progress, course enrollments,
 * streak tracking, XP score, challenge submissions, and achievements for the authenticated user.
 */
'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useAuth, resolveUserProfile, type UserProfileInfo } from './auth-provider';

export interface EnrolledCourseProgress {
  courseId: string;
  courseTitle: string;
  courseSlug: string;
  category: string;
  difficulty: string;
  currentModule: number;
  totalModules: number;
  currentLessonTitle: string;
  completedLessons: string[];
  progressPercent: number;
  lastActiveAt: string;
}

export interface UserLearningState {
  enrolledCourses: EnrolledCourseProgress[];
  activeCourseId: string | null;
  completedChallenges: string[];
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  completedProjects: string[];
  unlockedBadgeIds: string[];
}

const DEFAULT_COURSES: Record<string, { title: string; slug: string; category: string; difficulty: string; totalModules: number }> = {
  'c1111111-1111-1111-1111-111111111111': {
    title: 'Advanced Rust Concepts & Systems Architecture',
    slug: 'advanced-rust-systems',
    category: 'systems',
    difficulty: 'ADVANCED',
    totalModules: 12,
  },
  'c2222222-2222-2222-2222-222222222222': {
    title: 'Advanced Data Structures & Algorithmic Patterns',
    slug: 'advanced-data-structures',
    category: 'data',
    difficulty: 'INTERMEDIATE',
    totalModules: 8,
  },
  'c3333333-3333-3333-3333-333333333333': {
    title: 'Introduction to AWS & Cloud Infrastructure',
    slug: 'introduction-to-aws-cloud',
    category: 'cloud',
    difficulty: 'BEGINNER',
    totalModules: 6,
  },
  'c4444444-4444-4444-4444-444444444444': {
    title: 'Web Application Security & Offensive Defense',
    slug: 'web-application-security',
    category: 'security',
    difficulty: 'ADVANCED',
    totalModules: 10,
  },
};

export function useUserData() {
  const { user, updateUserMetadata } = useAuth();
  const profile: UserProfileInfo = useMemo(() => resolveUserProfile(user), [user]);

  const storageKey = useMemo(() => {
    return user ? `codesense_learning_state_${user.id}` : 'codesense_learning_state_guest';
  }, [user]);

  const getInitialState = (): UserLearningState => {
    const today = new Date().toISOString().split('T')[0];
    return {
      enrolledCourses: [],
      activeCourseId: null,
      completedChallenges: [],
      xp: 0,
      streakDays: 1,
      lastActiveDate: today,
      completedProjects: [],
      unlockedBadgeIds: [],
    };
  };

  const [learningState, setLearningState] = useState<UserLearningState>(getInitialState);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on user change
  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as UserLearningState;
        // Verify streak
        const today = new Date().toISOString().split('T')[0];
        const lastDate = parsed.lastActiveDate;
        let streak = parsed.streakDays || 1;

        if (lastDate && lastDate !== today) {
          const diffDays = Math.floor(
            (new Date(today).getTime() - new Date(lastDate).getTime()) / (1000 * 60 * 60 * 24),
          );
          if (diffDays === 1) {
            streak += 1;
          } else if (diffDays > 1) {
            streak = 1;
          }
          parsed.streakDays = streak;
          parsed.lastActiveDate = today;
          localStorage.setItem(storageKey, JSON.stringify(parsed));
        }

        setLearningState(parsed);
      } else {
        const initial = getInitialState();
        setLearningState(initial);
      }
    } catch {
      setLearningState(getInitialState());
    } finally {
      setIsLoaded(true);
    }
  }, [storageKey]);

  // Save to localStorage helper
  const saveState = useCallback(
    (newState: UserLearningState) => {
      setLearningState(newState);
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem(storageKey, JSON.stringify(newState));
        } catch (e) {
          console.error('Failed to save learning state', e);
        }
      }
    },
    [storageKey],
  );

  // Enroll in a course
  const enrollInCourse = useCallback(
    (courseId: string) => {
      const courseInfo = DEFAULT_COURSES[courseId] || {
        title: 'Custom Course',
        slug: 'custom',
        category: 'systems',
        difficulty: 'INTERMEDIATE',
        totalModules: 10,
      };

      setLearningState((prev) => {
        const exists = prev.enrolledCourses.some((c) => c.courseId === courseId);
        if (exists) {
          const updated: UserLearningState = { ...prev, activeCourseId: courseId };
          saveState(updated);
          return updated;
        }

        const newCourse: EnrolledCourseProgress = {
          courseId,
          courseTitle: courseInfo.title,
          courseSlug: courseInfo.slug,
          category: courseInfo.category,
          difficulty: courseInfo.difficulty,
          currentModule: 1,
          totalModules: courseInfo.totalModules,
          currentLessonTitle: 'Module 1: Foundations & Architecture Setup',
          completedLessons: [],
          progressPercent: 0,
          lastActiveAt: new Date().toISOString(),
        };

        const updated: UserLearningState = {
          ...prev,
          enrolledCourses: [newCourse, ...prev.enrolledCourses],
          activeCourseId: courseId,
          xp: prev.xp + 25, // First enrollment bonus
        };

        saveState(updated);
        return updated;
      });
    },
    [saveState],
  );

  // Complete a lesson
  const completeLesson = useCallback(
    (courseId: string, lessonId: string, xpGained = 100) => {
      setLearningState((prev) => {
        const courses = prev.enrolledCourses.map((c) => {
          if (c.courseId !== courseId) return c;
          const completedSet = new Set([...c.completedLessons, lessonId]);
          const completedCount = completedSet.size;
          const totalLessonsEstimate = c.totalModules * 3;
          const pct = Math.min(100, Math.round((completedCount / totalLessonsEstimate) * 100));
          const currentMod = Math.min(c.totalModules, Math.floor(completedCount / 3) + 1);

          return {
            ...c,
            completedLessons: Array.from(completedSet),
            progressPercent: pct,
            currentModule: currentMod,
            lastActiveAt: new Date().toISOString(),
          };
        });

        const newXp = prev.xp + xpGained;
        const newBadges = [...prev.unlockedBadgeIds];
        if (newXp >= 100 && !newBadges.includes('first-lesson')) {
          newBadges.push('first-lesson');
        }
        if (newXp >= 500 && !newBadges.includes('xp-builder')) {
          newBadges.push('xp-builder');
        }

        const updated: UserLearningState = {
          ...prev,
          enrolledCourses: courses,
          xp: newXp,
          unlockedBadgeIds: newBadges,
        };

        saveState(updated);
        return updated;
      });
    },
    [saveState],
  );

  // Complete a practice challenge
  const completeChallenge = useCallback(
    (challengeId: string, xpGained = 50) => {
      setLearningState((prev) => {
        if (prev.completedChallenges.includes(challengeId)) {
          return prev;
        }

        const newXp = prev.xp + xpGained;
        const newBadges = [...prev.unlockedBadgeIds];
        if (!newBadges.includes('challenge-solver')) {
          newBadges.push('challenge-solver');
        }

        const updated: UserLearningState = {
          ...prev,
          completedChallenges: [...prev.completedChallenges, challengeId],
          xp: newXp,
          unlockedBadgeIds: newBadges,
        };

        saveState(updated);
        return updated;
      });
    },
    [saveState],
  );

  // Submit a project
  const submitProject = useCallback(
    (projectId: string, xpGained = 250) => {
      setLearningState((prev) => {
        if (prev.completedProjects.includes(projectId)) {
          return prev;
        }

        const newXp = prev.xp + xpGained;
        const newBadges = [...prev.unlockedBadgeIds, 'microservices-architect'];

        const updated: UserLearningState = {
          ...prev,
          completedProjects: [...prev.completedProjects, projectId],
          xp: newXp,
          unlockedBadgeIds: Array.from(new Set(newBadges)),
        };

        saveState(updated);
        return updated;
      });
    },
    [saveState],
  );

  // Update profile metadata directly (role, goal, city, etc.)
  const updateProfile = useCallback(
    async (metadata: { fullName?: string; role?: string; goal?: string; city?: string; state?: string; country?: string }) => {
      return updateUserMetadata(metadata);
    },
    [updateUserMetadata],
  );

  // Computed active course progress
  const activeCourse = useMemo(() => {
    if (!learningState.enrolledCourses.length) return null;
    if (learningState.activeCourseId) {
      const found = learningState.enrolledCourses.find(
        (c) => c.courseId === learningState.activeCourseId,
      );
      if (found) return found;
    }
    return learningState.enrolledCourses[0];
  }, [learningState]);

  return {
    profile,
    learningState,
    isLoaded,
    activeCourse,
    enrollInCourse,
    completeLesson,
    completeChallenge,
    submitProject,
    updateProfile,
  };
}
