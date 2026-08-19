'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useUserData } from '@codesense/auth';
import { StudentShell } from '../../components/StudentShell';

export default function StudentDashboardPage() {
  const { profile, learningState, activeCourse, enrollInCourse, updateProfile } = useUserData();
  const [editingGoal, setEditingGoal] = useState(false);
  const [goalInput, setGoalInput] = useState(profile.goal || '');
  const [roleInput, setRoleInput] = useState(profile.role || 'STUDENT');
  const [saving, setSaving] = useState(false);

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
                    What is your target engineering goal?
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={goalInput}
                    onChange={(e) => setGoalInput(e.target.value)}
                    placeholder="e.g. Master Rust systems programming, build distributed microservices..."
                    className="w-full bg-[#0f1c2e] border border-white/10 rounded-lg p-3 text-xs text-on-surface font-mono placeholder:text-on-surface-variant/40 focus:border-[#ffb690] focus:outline-none leading-relaxed"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingGoal(false)}
                    className="px-4 py-2 border border-white/10 rounded-lg text-xs font-mono text-on-surface-variant hover:bg-white/5"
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
          {activeCourse ? (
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
            <div className="md:col-span-8 bg-[#0f1c2e] border border-white/10 rounded-xl p-6 relative overflow-hidden flex flex-col justify-between group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"></div>

              <div className="relative z-10 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 bg-secondary/15 border border-secondary/30 text-secondary rounded font-mono text-xs font-semibold">
                    READY TO START
                  </span>
                  <span className="font-mono text-xs text-on-surface-variant">
                    Personalized Track for {profile.role}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-on-surface">
                  Start Your Systems &amp; Backend Engineering Journey
                </h3>

                <p className="text-sm text-on-surface-variant max-w-2xl leading-relaxed">
                  Tailored for your objective: &ldquo;{profile.goal || 'Master Systems Programming & Backend Microservices'}&rdquo;. Choose a foundational course below to start writing code and compiling in the cloud.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={() => handleQuickStart('c1111111-1111-1111-1111-111111111111')}
                    className="p-3 bg-[#142032] hover:bg-[#1a2b42] border border-white/10 hover:border-primary/40 rounded-lg text-left transition-all group/card"
                  >
                    <div className="flex items-center gap-2 font-bold text-xs text-on-surface mb-1 group-hover/card:text-primary">
                      <span className="material-symbols-outlined text-sm text-primary">terminal</span>
                      Advanced Rust Architecture
                    </div>
                    <p className="text-[11px] text-on-surface-variant">Lifetimes, concurrency, and memory safety.</p>
                  </button>

                  <button
                    onClick={() => handleQuickStart('c2222222-2222-2222-2222-222222222222')}
                    className="p-3 bg-[#142032] hover:bg-[#1a2b42] border border-white/10 hover:border-secondary/40 rounded-lg text-left transition-all group/card"
                  >
                    <div className="flex items-center gap-2 font-bold text-xs text-on-surface mb-1 group-hover/card:text-secondary">
                      <span className="material-symbols-outlined text-sm text-secondary">data_object</span>
                      Advanced Data Structures
                    </div>
                    <p className="text-[11px] text-on-surface-variant">High-performance trees, graphs, and algorithms.</p>
                  </button>
                </div>
              </div>

              <div className="pt-4 flex justify-between items-center relative z-10 border-t border-white/10 mt-4">
                <span className="text-xs font-mono text-on-surface-variant">
                  +25 XP awarded upon enrollment
                </span>
                <Link
                  href="/courses"
                  className="bg-[#ffb690] text-[#391400] px-5 py-2 rounded-lg hover:brightness-110 transition-all font-semibold text-xs flex items-center gap-2 font-mono shadow-md"
                >
                  Browse All Courses &rarr;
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

        {/* Quick Launchpad Navigation */}
        <section className="space-y-4 pt-4">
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
              href="/achievements"
              className="bg-[#0f1c2e] hover:bg-[#142032] border border-white/10 p-5 rounded-xl transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <span className="material-symbols-outlined">emoji_events</span>
              </div>
              <h4 className="font-bold text-sm text-on-surface mb-1">Achievements &amp; Rank</h4>
              <p className="text-xs text-on-surface-variant">
                {learningState.unlockedBadgeIds.length} Badges Unlocked • View Hall of Fame.
              </p>
            </Link>
          </div>
        </section>
      </div>
    </StudentShell>
  );
}
