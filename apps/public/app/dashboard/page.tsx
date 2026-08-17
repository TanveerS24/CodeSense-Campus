'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@codesense/auth';
import { StudentShell } from '../../components/StudentShell';

export default function StudentDashboardPage() {
  const { user } = useAuth();
  const meta = user?.user_metadata || {};
  const userName = meta.full_name?.split(' ')[0] || 'Engineer';
  const role = meta.profession_role || meta.role || 'STUDENT';
  const goal = meta.goal || 'Advanced Rust & Distributed Systems';

  return (
    <StudentShell>
      <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6">
        {/* Welcome Header */}
        <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-on-surface mb-1 tracking-tight">
              Welcome back, {userName}.
            </h2>
            <p className="text-sm md:text-base text-on-surface-variant">
              Role: <span className="text-primary font-mono font-medium">{role}</span> • Goal: <span className="text-[#ffb690]">{goal}</span>
            </p>
          </div>
          <Link
            href="/advisor"
            className="self-start md:self-auto px-4 py-2 bg-secondary/10 border border-secondary/30 text-secondary hover:bg-secondary/20 transition-all rounded-lg font-mono text-xs flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-base">psychology</span>
            AI Career Advisor &rarr;
          </Link>
        </section>

        {/* Bento Grid Layout matching Stitch "My Dashboard" */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Main Focus Card (Module 4 of 12 - Rust Memory Safety & Ownership) */}
          <div className="md:col-span-8 bg-[#0f1c2e] border border-white/10 rounded-xl p-6 relative overflow-hidden flex flex-col justify-between group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"></div>

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-2.5 py-1 bg-primary-container text-on-primary-container rounded font-mono text-xs font-semibold">
                  IN PROGRESS
                </span>
                <span className="font-mono text-xs text-on-surface-variant">
                  Module 4 of 12
                </span>
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-on-surface mb-2">
                Memory Safety &amp; Ownership
              </h3>

              <p className="text-sm text-on-surface-variant mb-6 max-w-2xl leading-relaxed">
                Mastering the borrow checker is crucial for writing safe, concurrent systems. This module covers lifetimes, smart pointers, and interior mutability.
              </p>
            </div>

            <div className="space-y-3 relative z-10">
              <div className="flex justify-between items-center font-mono text-xs">
                <span className="text-on-surface font-semibold">35% Completed</span>
                <span className="text-on-surface-variant">Est. 45 min remaining</span>
              </div>

              {/* Progress Bar (secondary color: Growth Green) */}
              <div className="w-full bg-[#293549] rounded-full h-1.5">
                <div className="bg-secondary h-1.5 rounded-full w-[35%] transition-all duration-500"></div>
              </div>

              <div className="pt-3 flex justify-end">
                <Link
                  href="/courses/c1111111-1111-1111-1111-111111111111/learn"
                  className="bg-[#ffb690] text-[#391400] px-5 py-2 rounded-lg hover:brightness-110 transition-all font-semibold text-xs flex items-center gap-2 shadow-md font-mono"
                >
                  Resume Lesson 4.1
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>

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
                <span className="text-4xl font-bold font-mono text-secondary">32</span>
                <span className="text-xs font-mono text-on-surface-variant">Days Active</span>
              </div>

              <p className="text-xs text-on-surface-variant leading-relaxed">
                You are in the top 5% of persistent students this month. Keep pushing forward!
              </p>
            </div>

            {/* AI Advisor Shortcut */}
            <div className="bg-[#142032] border border-secondary/20 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2 text-secondary">
                  <span className="material-symbols-outlined text-lg">psychology</span>
                  <h4 className="font-bold text-sm font-mono">Next Milestone Recommendation</h4>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Based on your pace, start <strong>Lock-Free Data Structures</strong> next week.
                </p>
              </div>

              <Link
                href="/advisor"
                className="mt-4 text-xs font-mono text-[#ffb690] hover:underline flex items-center gap-1 font-semibold"
              >
                Open AI Career Advisor &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Quick Launchpad Navigation */}
        <section className="space-y-4 pt-4">
          <h3 className="text-lg font-bold text-on-surface font-mono">Learning Launchpad</h3>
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
              <p className="text-xs text-on-surface-variant">Solve micro-challenges with test evaluation.</p>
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
              <h4 className="font-bold text-sm text-on-surface mb-1">Achievements & Rank</h4>
              <p className="text-xs text-on-surface-variant">View badges and Hall of Fame ranking.</p>
            </Link>
          </div>
        </section>
      </div>
    </StudentShell>
  );
}
