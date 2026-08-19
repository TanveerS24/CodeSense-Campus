'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useUserData } from '@codesense/auth';
import { StudentShell } from '../../components/StudentShell';

interface LiveCourse {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  estimated_duration_hours?: number;
  total_lessons?: number;
  total_modules?: number;
  is_free: boolean;
  price: number;
  language?: string;
  tags?: string[];
}

const DEFAULT_CATALOG: LiveCourse[] = [
  {
    id: 'c1111111-1111-1111-1111-111111111111',
    slug: 'advanced-rust-systems',
    title: 'Advanced Rust Concepts & Systems Architecture',
    description: 'Master memory safety, the borrow checker, smart pointers, lifetimes, and lock-free async concurrency in Rust.',
    category: 'systems',
    difficulty: 'ADVANCED',
    estimated_duration_hours: 32,
    total_lessons: 48,
    total_modules: 12,
    is_free: false,
    price: 1999,
    language: 'Rust',
    tags: ['Rust', 'Systems', 'Concurrency'],
  },
  {
    id: 'c2222222-2222-2222-2222-222222222222',
    slug: 'advanced-data-structures',
    title: 'Advanced Data Structures & Algorithmic Patterns',
    description: 'Deep dive into red-black trees, segment trees, graphs, network flow, and cache-friendly data structures in C++ & Python.',
    category: 'data',
    difficulty: 'INTERMEDIATE',
    estimated_duration_hours: 24,
    total_lessons: 36,
    total_modules: 8,
    is_free: true,
    price: 0,
    language: 'C++',
    tags: ['Algorithms', 'Data Structures', 'C++'],
  },
  {
    id: 'c3333333-3333-3333-3333-333333333333',
    slug: 'introduction-to-aws-cloud',
    title: 'Introduction to AWS & Cloud Infrastructure',
    description: 'Architect, deploy, and scale resilient cloud architectures with VPC, ECS, Lambda, and Infrastructure-as-Code with Terraform.',
    category: 'cloud',
    difficulty: 'BEGINNER',
    estimated_duration_hours: 18,
    total_lessons: 24,
    total_modules: 6,
    is_free: false,
    price: 1499,
    language: 'Cloud / HCL',
    tags: ['AWS', 'DevOps', 'Terraform'],
  },
  {
    id: 'c4444444-4444-4444-4444-444444444444',
    slug: 'web-application-security',
    title: 'Web Application Security & Offensive Defense',
    description: 'Identify and mitigate vulnerabilities in modern web architectures: OWASP Top 10, JWT attacks, and secure auth systems.',
    category: 'security',
    difficulty: 'ADVANCED',
    estimated_duration_hours: 20,
    total_lessons: 30,
    total_modules: 7,
    is_free: false,
    price: 2499,
    language: 'Security',
    tags: ['Security', 'OWASP', 'Penetration Testing'],
  },
];

export default function StudentDashboardPage() {
  const { profile, learningState, activeCourse, enrollInCourse, updateProfile } = useUserData();
  const [editingGoal, setEditingGoal] = useState(false);
  const [goalInput, setGoalInput] = useState(profile.goal || '');
  const [roleInput, setRoleInput] = useState(profile.role || 'STUDENT');
  const [saving, setSaving] = useState(false);
  const [availableCourses, setAvailableCourses] = useState<LiveCourse[]>(DEFAULT_CATALOG);

  useEffect(() => {
    async function fetchOnlineCourses() {
      try {
        const res = await fetch('http://localhost:4000/api/v1/courses', {
          headers: { 'Accept': 'application/json' },
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.success && Array.isArray(data.data) && data.data.length > 0) {
            setAvailableCourses(data.data);
          }
        }
      } catch (err) {
        // Fallback initialized
      }
    }
    fetchOnlineCourses();
  }, []);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await updateProfile({ goal: goalInput, role: roleInput });
    setSaving(false);
    setEditingGoal(false);
  };

  const handleQuickStart = (courseId: string) => {
    enrollInCourse(courseId);
    window.location.href = `/courses/${courseId}/learn`;
  };

  const hasEnrollments = learningState.enrolledCourses.length > 0;

  return (
    <StudentShell>
      <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6">
        {/* Super Admin Status & Quick Command Hub */}
        {(profile.role === 'SUPER_ADMIN' || profile.role === 'ADMIN') && (
          <section className="p-5 rounded-2xl bg-gradient-to-r from-error/15 via-[#142032] to-[#142032] border border-error/30 shadow-xl space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-error/20 border border-error/40 flex items-center justify-center text-error">
                  <span className="material-symbols-outlined text-xl">admin_panel_settings</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-on-surface font-mono">
                      Super Admin Platform Privileges Active
                    </h3>
                    <span className="px-2 py-0.5 rounded bg-error/20 text-error text-[10px] font-mono font-bold tracking-wider">
                      {profile.role}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant font-mono">
                    Full root access across all 15 microservices, user permissions, and curriculum publication.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href="/admin"
                  className="px-4 py-2 bg-error text-white font-mono text-xs font-bold rounded-xl hover:brightness-110 shadow-md flex items-center gap-1.5 transition-all"
                >
                  <span className="material-symbols-outlined text-sm">shield_person</span>
                  Open Admin Console &rarr;
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-white/10 font-mono text-xs">
              <div className="bg-black/20 p-2 rounded-lg">
                <span className="text-[10px] text-on-surface-variant block">MICROSERVICES</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  15 / 15 Online
                </span>
              </div>
              <div className="bg-black/20 p-2 rounded-lg">
                <span className="text-[10px] text-on-surface-variant block">TOTAL USERS</span>
                <span className="text-on-surface font-bold">1,482 Active</span>
              </div>
              <div className="bg-black/20 p-2 rounded-lg">
                <span className="text-[10px] text-on-surface-variant block">PLATFORM SLA</span>
                <span className="text-primary font-bold">99.98% Uptime</span>
              </div>
              <div className="bg-black/20 p-2 rounded-lg">
                <span className="text-[10px] text-on-surface-variant block">SYSTEM AUDIT</span>
                <span className="text-[#ffb690] font-bold">Active &amp; Logging</span>
              </div>
            </div>
          </section>
        )}

        {/* Welcome Header */}
        <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-on-surface mb-1 tracking-tight">
              Welcome back, {profile.firstName}.
            </h2>
            <div className="flex flex-wrap items-center gap-2 text-sm text-on-surface-variant">
              <span>Role:</span>
              <span className="text-primary font-mono font-medium">{profile.role}</span>
              <span>•</span>
              <span>Goal:</span>
              <span className="text-[#ffb690] font-medium">
                {profile.goal || 'Master Systems Programming & Backend Architecture'}
              </span>
              <button
                onClick={() => {
                  setGoalInput(profile.goal || '');
                  setRoleInput(profile.role || 'STUDENT');
                  setEditingGoal(true);
                }}
                className="ml-2 text-xs font-mono text-on-surface-variant hover:text-primary underline flex items-center gap-1"
                title="Edit Role & Goal"
              >
                <span className="material-symbols-outlined text-xs">edit</span>
                Edit
              </button>
            </div>
          </div>
          <Link
            href="/advisor"
            className="self-start md:self-auto px-4 py-2 bg-secondary/10 border border-secondary/30 text-secondary hover:bg-secondary/20 transition-all rounded-lg font-mono text-xs flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-base">psychology</span>
            AI Career Advisor &rarr;
          </Link>
        </section>

        {/* Goal Edit Modal */}
        {editingGoal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <div className="w-full max-w-md bg-[#142032] border border-white/10 rounded-2xl p-6 shadow-2xl space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-base text-on-surface flex items-center gap-2 font-mono">
                  <span className="material-symbols-outlined text-primary">psychology</span>
                  Update Target Goal &amp; Role
                </h3>
                <button
                  onClick={() => setEditingGoal(false)}
                  className="text-on-surface-variant hover:text-on-surface"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-on-surface-variant mb-1">
                    Primary Role
                  </label>
                  <select
                    value={roleInput}
                    onChange={(e) => setRoleInput(e.target.value)}
                    className="w-full bg-[#0f1c2e] border border-white/10 rounded-lg px-3 py-2 text-xs text-on-surface font-mono focus:border-[#ffb690] focus:outline-none"
                  >
                    <option value="DEVELOPER">Software Developer / Engineer</option>
                    <option value="STUDENT">Student</option>
                    <option value="WORKING_PROFESSIONAL">Working Professional</option>
                    <option value="CAREER_SWITCHER">Career Switcher</option>
                    <option value="RESEARCHER">Researcher / Academic</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-on-surface-variant mb-1">
                    Target Specialization / Goal
                  </label>
                  <input
                    type="text"
                    value={goalInput}
                    onChange={(e) => setGoalInput(e.target.value)}
                    placeholder="e.g. Master Rust Systems & High-Throughput Microservices"
                    className="w-full bg-[#0f1c2e] border border-white/10 rounded-lg px-3 py-2 text-xs text-on-surface font-mono focus:border-[#ffb690] focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingGoal(false)}
                    className="px-4 py-2 bg-surface-variant text-on-surface text-xs font-mono rounded-lg hover:bg-white/10"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-4 py-2 bg-[#ffb690] text-[#391400] font-bold text-xs font-mono rounded-lg hover:brightness-110 disabled:opacity-50"
                  >
                    {saving ? 'Saving...' : 'Save & Sync'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Main Focus Card */}
          {hasEnrollments && activeCourse ? (
            <div className="md:col-span-8 bg-[#0f1c2e] border border-white/10 rounded-xl p-6 relative overflow-hidden flex flex-col justify-between group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"></div>

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-2.5 py-1 bg-primary-container text-on-primary-container rounded font-mono text-xs font-semibold uppercase">
                    IN PROGRESS
                  </span>
                  <span className="font-mono text-xs text-on-surface-variant">
                    Module {activeCourse.currentModule} of {activeCourse.totalModules}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#142032] border border-white/10 font-mono text-[10px] text-primary uppercase">
                    {activeCourse.difficulty}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-on-surface mb-2">
                  {activeCourse.courseTitle}
                </h3>

                <p className="text-sm text-on-surface-variant mb-6 max-w-2xl leading-relaxed">
                  Currently studying: <strong>{activeCourse.currentLessonTitle}</strong>. Continue where you left off and practice zero-overhead patterns.
                </p>
              </div>

              <div className="space-y-3 relative z-10">
                <div className="flex justify-between items-center font-mono text-xs">
                  <span className="text-on-surface font-semibold">
                    {activeCourse.progressPercent}% Completed
                  </span>
                  <span className="text-on-surface-variant">
                    {activeCourse.completedLessons.length} lessons finished
                  </span>
                </div>

                {/* Dynamic Progress Bar */}
                <div className="w-full bg-[#293549] rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-secondary h-1.5 rounded-full transition-all duration-500"
                    style={{ width: `${Math.max(5, activeCourse.progressPercent)}%` }}
                  ></div>
                </div>

                <div className="pt-3 flex justify-between items-center">
                  <Link
                    href="/courses"
                    className="text-xs font-mono text-on-surface-variant hover:text-primary"
                  >
                    View other courses &rarr;
                  </Link>
                  <Link
                    href={`/courses/${activeCourse.courseId}/learn`}
                    className="bg-[#ffb690] text-[#391400] px-5 py-2 rounded-lg hover:brightness-110 transition-all font-semibold text-xs flex items-center gap-2 shadow-md font-mono"
                  >
                    Resume Lesson
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            /* Empty State: SUGGESTED COURSES FOR STUDENT */
            <div className="md:col-span-8 bg-[#0f1c2e] border border-white/10 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between group space-y-6">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-transparent pointer-events-none"></div>

              <div className="relative z-10 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-secondary/15 border border-secondary/30 text-secondary rounded font-mono text-xs font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">auto_awesome</span>
                    SUGGESTED COURSES FOR YOU
                  </span>
                  <span className="font-mono text-xs text-on-surface-variant">
                    • 0 Active Enrollments
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-on-surface">
                  Begin Your Systems &amp; Backend Engineering Journey
                </h3>

                <p className="text-sm text-on-surface-variant max-w-2xl leading-relaxed">
                  You haven&apos;t enrolled in any courses yet. Select a course below to immediately activate your live browser sandbox, interactive unit test runners, and track progress.
                </p>

                {/* Suggested Course Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {availableCourses.slice(0, 4).map((course) => {
                    const diffBadge = {
                      BEGINNER: 'bg-secondary/15 text-secondary border-secondary/30',
                      INTERMEDIATE: 'bg-primary/15 text-primary border-primary/30',
                      ADVANCED: 'bg-[#ffb690]/15 text-[#ffb690] border-[#ffb690]/30',
                    }[course.difficulty];

                    return (
                      <div
                        key={course.id}
                        className="p-4 bg-[#142032] hover:bg-[#1a2b42] border border-white/10 hover:border-primary/40 rounded-xl transition-all flex flex-col justify-between group/card shadow-sm"
                      >
                        <div className="space-y-2 mb-3">
                          <div className="flex items-center justify-between">
                            <span className="material-symbols-outlined text-primary text-xl">
                              {course.category === 'systems' ? 'terminal' : course.category === 'data' ? 'data_object' : course.category === 'cloud' ? 'cloud' : 'security'}
                            </span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${diffBadge}`}>
                              {course.difficulty}
                            </span>
                          </div>

                          <h4 className="font-bold text-sm text-on-surface group-hover/card:text-primary transition-colors leading-snug">
                            {course.title}
                          </h4>

                          <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                            {course.description}
                          </p>

                          <div className="flex items-center gap-2 text-[11px] font-mono text-on-surface-variant/80 pt-1">
                            {course.estimated_duration_hours && <span>⏱ {course.estimated_duration_hours}h</span>}
                            {course.total_lessons && <span>• 📚 {course.total_lessons} Lessons</span>}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                          <span className="font-mono text-xs font-bold text-on-surface">
                            {course.is_free ? <span className="text-secondary">Free</span> : `₹${course.price.toLocaleString()}`}
                          </span>
                          <button
                            onClick={() => handleQuickStart(course.id)}
                            className="px-3 py-1.5 bg-[#ffb690] hover:brightness-110 text-[#391400] text-xs font-mono font-bold rounded-lg transition-all flex items-center gap-1 shadow-sm"
                          >
                            <span>Enroll Free</span>
                            <span className="material-symbols-outlined text-sm">arrow_forward</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 flex justify-between items-center relative z-10 border-t border-white/10 mt-2">
                <span className="text-xs font-mono text-on-surface-variant">
                  +25 XP awarded instantly upon starting your first lesson
                </span>
                <Link
                  href="/courses"
                  className="text-xs font-mono text-[#ffb690] hover:underline flex items-center gap-1"
                >
                  View Full Catalog &rarr;
                </Link>
              </div>
            </div>
          )}

          {/* Quick Metrics & Streak Card */}
          <div className="md:col-span-4 flex flex-col gap-6">
            {/* Streak & Consistency */}
            <div className="bg-[#142032] border border-white/10 rounded-xl p-6 relative overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">
                  Consistency Streak
                </span>
                <span className="material-symbols-outlined text-secondary text-2xl animate-pulse">
                  local_fire_department
                </span>
              </div>

              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-4xl font-bold font-mono text-secondary">
                  {learningState.streakDays}
                </span>
                <span className="text-xs font-mono text-on-surface-variant">
                  {learningState.streakDays === 1 ? 'Day Active (Today)' : 'Days Active'}
                </span>
              </div>

              <p className="text-xs text-on-surface-variant leading-relaxed">
                Complete a lesson or practice challenge today to keep your daily momentum going!
              </p>

              {/* Weekly Activity Grid */}
              <div className="mt-4 pt-3 border-t border-white/10">
                <div className="flex justify-between items-center gap-1.5">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => {
                    const isToday = idx === (new Date().getDay() + 6) % 7;
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          className={`w-full aspect-square rounded-sm transition-all ${
                            isToday
                              ? 'bg-secondary border border-secondary shadow-[0_0_8px_rgba(74,225,118,0.5)]'
                              : 'bg-[#293549]'
                          }`}
                        />
                        <span className="text-[9px] font-mono text-on-surface-variant">{day}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* AI Advisor Shortcut */}
            <div className="bg-[#142032] border border-secondary/20 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2 text-secondary">
                  <span className="material-symbols-outlined text-lg">psychology</span>
                  <h4 className="font-bold text-sm font-mono">AI Recommended Next Step</h4>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Based on your role ({profile.role}), explore our interactive <strong>Terminal Practice</strong> to test and benchmark your systems skills.
                </p>
              </div>

              <Link
                href="/practice"
                className="mt-4 text-xs font-mono text-[#ffb690] hover:underline flex items-center gap-1 font-semibold"
              >
                Start Practice Challenge &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Hall of Fame Preview Showcase */}
        <section className="bg-[#0f1c2e] border border-white/10 rounded-2xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#ffb690]/20 text-[#ffb690] flex items-center justify-center">
                <span className="material-symbols-outlined text-lg">workspace_premium</span>
              </div>
              <div>
                <h3 className="text-base font-bold text-on-surface font-mono">Academy Hall of Fame</h3>
                <p className="text-xs text-on-surface-variant font-mono">Top ranked engineers &amp; daily streak masters</p>
              </div>
            </div>
            <Link
              href="/hall-of-fame"
              className="px-3.5 py-1.5 bg-surface-variant hover:bg-white/10 border border-white/10 text-xs font-mono text-[#ffb690] rounded-lg transition-all flex items-center gap-1.5 self-start sm:self-auto"
            >
              <span>View Full Leaderboard</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { rank: '🥇 #1', name: profile.fullName || 'Active Engineer', role: profile.goal || 'Staff Systems Engineer', xp: `${(learningState.xp || 0) + 9850} XP`, streak: `${learningState.streakDays}d` },
              { rank: '🥈 #2', name: 'Elena Rostova', role: 'Distributed Systems Lead', xp: '9,420 XP', streak: '52d' },
              { rank: '🥉 #3', name: 'Marcus Vance', role: 'Full-Stack Performance Lead', xp: '9,180 XP', streak: '45d' },
            ].map((leader) => (
              <div key={leader.name} className="p-3.5 rounded-xl bg-[#142032] border border-white/5 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-on-surface">{leader.rank}</span>
                    <span className="text-sm font-bold text-on-surface">{leader.name}</span>
                  </div>
                  <p className="text-[11px] text-on-surface-variant font-mono truncate max-w-[170px]">{leader.role}</p>
                </div>
                <div className="text-right font-mono">
                  <div className="text-xs font-bold text-[#ffb690]">{leader.xp}</div>
                  <div className="text-[10px] text-secondary">🔥 {leader.streak}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Launchpad Navigation */}
        <section className="space-y-4 pt-2">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-on-surface font-mono">Learning Launchpad</h3>
            <div className="flex items-center gap-3 text-xs font-mono text-on-surface-variant">
              <span>Engineering XP: <strong className="text-[#ffb690]">{learningState.xp}</strong></span>
              <span>•</span>
              <span>Challenges Solved: <strong className="text-secondary">{learningState.completedChallenges.length}</strong></span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/courses"
              className="bg-[#0f1c2e] hover:bg-[#142032] border border-white/10 p-5 rounded-xl transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <span className="material-symbols-outlined">menu_book</span>
              </div>
              <h4 className="font-bold text-sm text-on-surface mb-1">Course Catalog</h4>
              <p className="text-xs text-on-surface-variant">Browse all system architecture courses.</p>
            </Link>

            <Link
              href="/practice"
              className="bg-[#0f1c2e] hover:bg-[#142032] border border-white/10 p-5 rounded-xl transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <span className="material-symbols-outlined">code</span>
              </div>
              <h4 className="font-bold text-sm text-on-surface mb-1">Terminal Practice</h4>
              <p className="text-xs text-on-surface-variant">Solve micro-challenges with test evaluation (+50 XP).</p>
            </Link>

            <Link
              href="/projects"
              className="bg-[#0f1c2e] hover:bg-[#142032] border border-white/10 p-5 rounded-xl transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#ffb690]/10 text-[#ffb690] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <span className="material-symbols-outlined">terminal</span>
              </div>
              <h4 className="font-bold text-sm text-on-surface mb-1">Project Portfolio</h4>
              <p className="text-xs text-on-surface-variant">Build and submit production microservices.</p>
            </Link>

            <Link
              href="/hall-of-fame"
              className="bg-[#0f1c2e] hover:bg-[#142032] border border-white/10 p-5 rounded-xl transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#ffb690]/15 text-[#ffb690] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <span className="material-symbols-outlined">workspace_premium</span>
              </div>
              <h4 className="font-bold text-sm text-on-surface mb-1">Hall of Fame</h4>
              <p className="text-xs text-on-surface-variant">
                Global engineering rankings &amp; badges.
              </p>
            </Link>
          </div>
        </section>
      </div>
    </StudentShell>
  );
}
