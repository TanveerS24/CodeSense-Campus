'use client';

import React from 'react';
import Link from 'next/link';
import { useUserData } from '@codesense/auth';
import { StudentShell } from '../../components/StudentShell';

interface AchievementBadge {
  id: string;
  title: string;
  icon: string;
  category: 'Systems' | 'Architecture' | 'Streak' | 'Community';
  description: string;
  requiredXp?: number;
  requiredStreak?: number;
}

const ALL_BADGES: AchievementBadge[] = [
  {
    id: 'first-lesson',
    title: 'Hello Systems Engineer',
    icon: 'terminal',
    category: 'Systems',
    description: 'Enrolled in your first course and completed an initial architecture module.',
    requiredXp: 25,
  },
  {
    id: 'challenge-solver',
    title: 'Terminal Problem Solver',
    icon: 'code',
    category: 'Systems',
    description: 'Successfully passed all unit tests and submitted a live terminal coding challenge.',
    requiredXp: 50,
  },
  {
    id: 'streak-starter',
    title: 'Daily Streak Starter',
    icon: 'local_fire_department',
    category: 'Streak',
    description: 'Active for consecutive learning days building momentum.',
    requiredStreak: 3,
  },
  {
    id: 'rust-pointer-master',
    title: 'Zero-Cost Pointer Master',
    icon: 'memory',
    category: 'Systems',
    description: 'Mastered Box, Arc, and RefCell interior mutability concurrency challenges.',
    requiredXp: 250,
  },
  {
    id: 'microservices-architect',
    title: 'Distributed Systems Pioneer',
    icon: 'hub',
    category: 'Architecture',
    description: 'Architected and submitted a production capstone microservices project.',
    requiredXp: 500,
  },
  {
    id: 'ebpf-kernel-profiler',
    title: 'eBPF Kernel Profiler',
    icon: 'speed',
    category: 'Systems',
    description: 'Attach custom eBPF probes to Linux network sockets and analyze microsecond latency trace points.',
    requiredXp: 1000,
  },
];

export default function AchievementsPage() {
  const { profile, learningState } = useUserData();
  const xp = learningState.xp;
  const streak = learningState.streakDays;
  const unlockedBadges = ALL_BADGES.filter(
    (b) =>
      learningState.unlockedBadgeIds.includes(b.id) ||
      (b.requiredXp && xp >= b.requiredXp) ||
      (b.requiredStreak && streak >= b.requiredStreak),
  );

  const rank = xp > 1000 ? '#48' : xp > 500 ? '#124' : xp > 100 ? '#389' : '#850+';
  const tier = xp > 1000 ? 'Tier 1: Grandmaster' : xp > 500 ? 'Tier 2: Senior Builder' : xp > 100 ? 'Tier 3: Engineer' : 'Tier 4: Apprentice';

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
              Achievements and XP for <span className="text-primary font-semibold">{profile.fullName}</span> ({profile.role}).
            </p>
          </div>

          <Link
            href="/hall-of-fame"
            className="px-4 py-2 bg-[#ffb690] text-[#391400] rounded-lg font-bold text-xs font-mono flex items-center gap-1.5 self-start md:self-auto hover:brightness-110 shadow-md transition-all"
          >
            Public Hall of Fame ↗
          </Link>
        </section>

        {/* User Stats Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#142032] border border-white/10 rounded-xl p-5 space-y-1">
            <span className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">Global Rank</span>
            <div className="text-3xl font-bold text-primary font-mono">{rank}</div>
            <p className="text-[11px] text-secondary font-mono">{tier}</p>
          </div>

          <div className="bg-[#142032] border border-white/10 rounded-xl p-5 space-y-1">
            <span className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">Engineering XP</span>
            <div className="text-3xl font-bold text-[#ffb690] font-mono">{xp.toLocaleString()}</div>
            <p className="text-[11px] text-on-surface-variant/80 font-mono">Earned from real code tests</p>
          </div>

          <div className="bg-[#142032] border border-white/10 rounded-xl p-5 space-y-1">
            <span className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">Active Streak</span>
            <div className="text-3xl font-bold text-secondary font-mono flex items-center gap-1">
              <span>{streak}</span>
              <span className="text-xl">🔥</span>
            </div>
            <p className="text-[11px] text-on-surface-variant/80 font-mono">
              {streak === 1 ? '1 Day Active' : `${streak} Days Active`}
            </p>
          </div>

          <div className="bg-[#142032] border border-white/10 rounded-xl p-5 space-y-1">
            <span className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">Badges Unlocked</span>
            <div className="text-3xl font-bold text-on-surface font-mono">
              {unlockedBadges.length} / {ALL_BADGES.length}
            </div>
            <p className="text-[11px] text-primary font-mono">
              {unlockedBadges.length > 0 ? `${unlockedBadges.length} unlocked` : 'Complete lessons to unlock'}
            </p>
          </div>
        </section>

        {/* Badges Grid */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-on-surface font-mono">Your Skill Badges</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ALL_BADGES.map((badge) => {
              const isUnlocked = unlockedBadges.some((b) => b.id === badge.id);

              return (
                <div
                  key={badge.id}
                  className={`bg-[#0f1c2e] border rounded-xl p-5 flex items-start gap-4 transition-all ${
                    isUnlocked
                      ? 'border-white/10 hover:border-primary/40'
                      : 'border-white/5 opacity-60'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                      isUnlocked
                        ? 'bg-primary-container text-on-primary-container shadow-md'
                        : 'bg-white/5 text-on-surface-variant/40'
                    }`}
                  >
                    <span className="material-symbols-outlined text-2xl">{badge.icon}</span>
                  </div>

                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-on-surface">{badge.title}</h4>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#142032] border border-white/10 text-on-surface-variant">
                        {badge.category}
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {badge.description}
                    </p>
                    <div className="pt-1 flex items-center justify-between text-[11px] font-mono">
                      <span
                        className={
                          isUnlocked ? 'text-secondary font-semibold' : 'text-on-surface-variant/60'
                        }
                      >
                        {isUnlocked ? '✓ Unlocked' : '🔒 Locked'}
                      </span>
                      {!isUnlocked && badge.requiredXp && (
                        <span className="text-[#ffb690] text-[10px]">Requires {badge.requiredXp} XP</span>
                      )}
                      {!isUnlocked && badge.requiredStreak && (
                        <span className="text-secondary text-[10px]">Requires {badge.requiredStreak} Day Streak</span>
                      )}
                    </div>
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
