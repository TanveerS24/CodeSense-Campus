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
                  className="bg-[#ffb690] text-[#391400] px-5 py-2 rounded-lg hover:brightness-110 transition-all font-semibold text-xs flex items-center gap-2 shadow-md"
                >
                  Continue Learning
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>

          {/* 12 Day Streak / Activity Card */}
          <div className="md:col-span-4 bg-[#0f1c2e] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
            <h3 className="text-base font-bold text-on-surface mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#ffb690]">local_fire_department</span>
              12 Day Streak
            </h3>

            <div className="flex-1 flex flex-col justify-center my-2">
              <div className="grid grid-cols-7 gap-1.5 mb-2 text-center font-mono text-[10px] text-on-surface-variant font-semibold">
                <div>S</div><div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div>
              </div>

              {/* Simulated Activity Heatmap Grid matching Stitch */}
              <div className="grid grid-cols-7 gap-1.5">
                <div className="aspect-square bg-[#293549] rounded-sm"></div>
                <div className="aspect-square bg-secondary/20 rounded-sm"></div>
                <div className="aspect-square bg-secondary/40 rounded-sm"></div>
                <div className="aspect-square bg-secondary/80 rounded-sm border border-secondary"></div>
                <div className="aspect-square bg-[#293549] rounded-sm"></div>
                <div className="aspect-square bg-[#293549] rounded-sm"></div>
                <div className="aspect-square bg-[#293549] rounded-sm"></div>
                <div className="aspect-square bg-secondary/60 rounded-sm"></div>
                <div className="aspect-square bg-secondary/90 rounded-sm border border-secondary"></div>
                <div className="aspect-square bg-secondary/30 rounded-sm"></div>
                <div className="aspect-square bg-secondary/70 rounded-sm"></div>
                <div className="aspect-square bg-secondary/50 rounded-sm"></div>
                <div className="aspect-square bg-[#293549] rounded-sm"></div>
                <div className="aspect-square bg-[#293549] rounded-sm"></div>
              </div>
            </div>

            <p className="font-mono text-xs text-on-surface-variant text-center mt-2">
              Complete today&apos;s lesson to keep it going!
            </p>
          </div>

          {/* Recommended for You Section matching Stitch */}
          <div className="md:col-span-12 mt-4">
            <div className="flex justify-between items-end mb-4">
              <h3 className="text-lg font-bold text-on-surface">Recommended for You</h3>
              <Link
                href="/courses"
                className="font-mono text-xs text-primary hover:underline flex items-center gap-1"
              >
                View Catalog
                <span className="material-symbols-outlined text-xs">chevron_right</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Rec Card 1 */}
              <div className="bg-[#142032] border border-white/10 rounded-xl p-5 hover:border-white/20 transition-all group cursor-pointer">
                <div className="flex justify-between items-start mb-3">
                  <span className="material-symbols-outlined text-primary text-3xl group-hover:scale-110 transition-transform">data_object</span>
                  <span className="font-mono text-[11px] px-2 py-0.5 bg-primary/10 text-primary rounded font-semibold">Intermediate</span>
                </div>
                <h4 className="font-bold text-sm text-on-surface mb-1 group-hover:text-primary transition-colors">
                  Advanced Data Structures
                </h4>
                <p className="text-xs text-on-surface-variant mb-4 line-clamp-2">
                  Dive deep into trees, graphs, network flow, and complex algorithmic patterns.
                </p>
                <div className="flex gap-1.5">
                  <span className="px-2 py-0.5 bg-[#293549] rounded-sm font-mono text-[10px] text-on-surface-variant">Python</span>
                  <span className="px-2 py-0.5 bg-[#293549] rounded-sm font-mono text-[10px] text-on-surface-variant">C++</span>
                </div>
              </div>

              {/* Rec Card 2 */}
              <div className="bg-[#142032] border border-white/10 rounded-xl p-5 hover:border-white/20 transition-all group cursor-pointer">
                <div className="flex justify-between items-start mb-3">
                  <span className="material-symbols-outlined text-secondary text-3xl group-hover:scale-110 transition-transform">cloud</span>
                  <span className="font-mono text-[11px] px-2 py-0.5 bg-secondary/10 text-secondary rounded font-semibold">Beginner</span>
                </div>
                <h4 className="font-bold text-sm text-on-surface mb-1 group-hover:text-secondary transition-colors">
                  Introduction to AWS
                </h4>
                <p className="text-xs text-on-surface-variant mb-4 line-clamp-2">
                  Learn the core services needed to deploy scalable cloud applications.
                </p>
                <div className="flex gap-1.5">
                  <span className="px-2 py-0.5 bg-[#293549] rounded-sm font-mono text-[10px] text-on-surface-variant">DevOps</span>
                  <span className="px-2 py-0.5 bg-[#293549] rounded-sm font-mono text-[10px] text-on-surface-variant">Cloud</span>
                </div>
              </div>

              {/* Rec Card 3 */}
              <div className="bg-[#142032] border border-white/10 rounded-xl p-5 hover:border-white/20 transition-all group cursor-pointer">
                <div className="flex justify-between items-start mb-3">
                  <span className="material-symbols-outlined text-[#ffb690] text-3xl group-hover:scale-110 transition-transform">security</span>
                  <span className="font-mono text-[11px] px-2 py-0.5 bg-tertiary/10 text-tertiary rounded font-semibold">Advanced</span>
                </div>
                <h4 className="font-bold text-sm text-on-surface mb-1 group-hover:text-tertiary transition-colors">
                  Web Application Security
                </h4>
                <p className="text-xs text-on-surface-variant mb-4 line-clamp-2">
                  Identify and mitigate common security vulnerabilities in modern web applications.
                </p>
                <div className="flex gap-1.5">
                  <span className="px-2 py-0.5 bg-[#293549] rounded-sm font-mono text-[10px] text-on-surface-variant">Security</span>
                  <span className="px-2 py-0.5 bg-[#293549] rounded-sm font-mono text-[10px] text-on-surface-variant">JS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StudentShell>
  );
}
