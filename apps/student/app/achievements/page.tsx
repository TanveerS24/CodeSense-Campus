'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@codesense/auth';
import { StudentShell } from '../../components/StudentShell';

interface AchievementBadge {
  id: string;
  title: string;
  icon: string;
  category: 'Systems' | 'Architecture' | 'Streak' | 'Community';
  unlockedAt: string | null;
  description: string;
}

const BADGES: AchievementBadge[] = [
  {
    id: 'rust-pointer-master',
    title: 'Zero-Cost Pointer Master',
    icon: 'memory',
    category: 'Systems',
    unlockedAt: 'Unlocked Aug 14, 2026',
    description: 'Successfully completed Module 4: Box, Arc, and RefCell interior mutability concurrency challenges.',
  },
  {
    id: 'streak-champion-30',
    title: '30-Day Terminal Streak',
    icon: 'local_fire_department',
    category: 'Streak',
    unlockedAt: 'Unlocked Aug 16, 2026',
    description: 'Submitted verified code solutions for 30 consecutive days without breaking streak.',
  },
  {
    id: 'microservices-architect',
    title: 'Distributed Systems Pioneer',
    icon: 'hub',
    category: 'Architecture',
    unlockedAt: 'In Progress (80%)',
    description: 'Deployed multi-container gRPC service mesh with Kafka event bus.',
  },
  {
    id: 'ebpf-kernel-profiler',
    title: 'eBPF Kernel Profiler',
    icon: 'speed',
    category: 'Systems',
    unlockedAt: 'Locked',
    description: 'Attach custom eBPF probes to Linux network sockets and analyze microsecond latency trace points.',
  },
];

export default function AchievementsPage() {
  const { user } = useAuth();
  const meta = user?.user_metadata || {};
  const userName = meta.full_name || 'Engineer';
  const role = meta.profession_role || meta.role || 'DEVELOPER';

  return (
    <StudentShell>
      <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="material-symbols-outlined text-secondary text-2xl">emoji_events</span>
              <h2 className="text-2xl md:text-3xl font-bold text-on-surface">
                Achievements &amp; Global Rank
              </h2>
            </div>
            <p className="text-sm text-on-surface-variant font-mono">
              Earn cryptographic skill badges, advance through tiers, and climb the CodeSense Hall of Fame.
            </p>
          </div>

          <a
            href="http://localhost:3000/hall-of-fame"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 bg-[#ffb690] text-[#391400] rounded-lg font-bold text-xs font-mono flex items-center gap-1.5 self-start md:self-auto hover:brightness-110 shadow-md transition-all"
          >
            Public Hall of Fame ↗
          </a>
        </section>

        {/* User Stats Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#142032] border border-white/10 rounded-xl p-5 space-y-1">
            <span className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">Global Rank</span>
            <div className="text-3xl font-bold text-primary font-mono">#14</div>
            <p className="text-[11px] text-secondary font-mono">Top 1% Worldwide</p>
          </div>

          <div className="bg-[#142032] border border-white/10 rounded-xl p-5 space-y-1">
            <span className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">Engineering XP</span>
            <div className="text-3xl font-bold text-[#ffb690] font-mono">7,420</div>
            <p className="text-[11px] text-on-surface-variant/80 font-mono">+350 XP this week</p>
          </div>

          <div className="bg-[#142032] border border-white/10 rounded-xl p-5 space-y-1">
            <span className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">Active Streak</span>
            <div className="text-3xl font-bold text-secondary font-mono flex items-center gap-1">
              <span>32</span>
              <span className="text-xl">🔥</span>
            </div>
            <p className="text-[11px] text-on-surface-variant/80 font-mono">Personal Best: 32 Days</p>
          </div>

          <div className="bg-[#142032] border border-white/10 rounded-xl p-5 space-y-1">
            <span className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">Badges Unlocked</span>
            <div className="text-3xl font-bold text-on-surface font-mono">8 / 14</div>
            <p className="text-[11px] text-primary font-mono">Level 4: Master Builder</p>
          </div>
        </section>

        {/* Badges Grid */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-on-surface font-mono">Your Skill Badges</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BADGES.map((badge) => {
              const isUnlocked = badge.unlockedAt && !badge.unlockedAt.includes('Locked');
              const isPending = badge.unlockedAt?.includes('In Progress');

              return (
                <div
                  key={badge.id}
                  className={`bg-[#0f1c2e] border rounded-xl p-5 flex items-start gap-4 transition-all ${
                    isUnlocked
                      ? 'border-white/10 hover:border-primary/40'
                      : isPending
                      ? 'border-secondary/30 bg-[#0f1c2e]/60'
                      : 'border-white/5 opacity-60'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                      isUnlocked
                        ? 'bg-primary-container text-on-primary-container'
                        : isPending
                        ? 'bg-secondary/15 text-secondary'
                        : 'bg-white/5 text-on-surface-variant/40'
                    }`}
                  >
                    <span className="material-symbols-outlined text-2xl">{badge.icon}</span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-on-surface">{badge.title}</h4>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#142032] border border-white/10 text-on-surface-variant">
                        {badge.category}
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {badge.description}
                    </p>
                    <span
                      className={`text-[11px] font-mono block pt-1 ${
                        isUnlocked
                          ? 'text-secondary font-semibold'
                          : isPending
                          ? 'text-[#ffb690] font-semibold'
                          : 'text-on-surface-variant/50'
                      }`}
                    >
                      {badge.unlockedAt}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </StudentShell>
  );
}
