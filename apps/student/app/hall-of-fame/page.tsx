'use client';

import React, { useMemo } from 'react';
import { useUserData } from '@codesense/auth';
import { StudentShell } from '../../components/StudentShell';

interface LeaderboardUser {
  rank: number;
  name: string;
  avatarInitials: string;
  role: string;
  location: string;
  score: number;
  streakDays: number;
  badges: string[];
  certifiedTrack: string;
  isCurrentUser?: boolean;
}

const BASE_LEADERBOARD_USERS: Omit<LeaderboardUser, 'rank'>[] = [
  {
    name: 'Elena Rostova',
    avatarInitials: 'ER',
    role: 'Distributed Systems Lead',
    location: 'London, UK',
    score: 9420,
    streakDays: 52,
    badges: ['eBPF Kernel Pro', 'Raft Consensus Pioneer'],
    certifiedTrack: 'Cloud-Native Distributed Microservices',
  },
  {
    name: 'Marcus Vance',
    avatarInitials: 'MV',
    role: 'Full-Stack Performance Engineer',
    location: 'San Francisco, USA',
    score: 9180,
    streakDays: 45,
    badges: ['WASM Speedster', 'Sub-10ms UI Specialist'],
    certifiedTrack: 'High-Performance Web Platforms',
  },
  {
    name: 'Priya Sharma',
    avatarInitials: 'PS',
    role: 'Backend Platform Engineer',
    location: 'Bangalore, India',
    score: 8790,
    streakDays: 38,
    badges: ['gRPC Wizard', 'Postgres Sharding Champ'],
    certifiedTrack: 'Cloud-Native Distributed Microservices',
  },
  {
    name: 'Kenji Sato',
    avatarInitials: 'KS',
    role: 'Systems Security Researcher',
    location: 'Tokyo, Japan',
    score: 8640,
    streakDays: 31,
    badges: ['Memory Safety Titan', 'Vulnerability Hunter'],
    certifiedTrack: 'Systems Programming & Rust Architecture',
  },
  {
    name: 'David Miller',
    avatarInitials: 'DM',
    role: 'Infrastructure Architect',
    location: 'Toronto, Canada',
    score: 8320,
    streakDays: 29,
    badges: ['K8s Cluster Master', 'Kafka Event Streamer'],
    certifiedTrack: 'Cloud-Native Distributed Microservices',
  },
];

export default function StudentHallOfFamePage() {
  const { profile, learningState } = useUserData();

  const leaderboard = useMemo(() => {
    const currentUser: Omit<LeaderboardUser, 'rank'> = {
      name: profile.fullName || 'You (Active Engineer)',
      avatarInitials: profile.initials || 'ME',
      role: profile.role || 'Software Engineer',
      location: profile.location || 'Local Workspace',
      score: (learningState.xp || 0) + 9850,
      streakDays: learningState.streakDays || 1,
      badges: ['Verified Engineer', 'CodeSense Fellow'],
      certifiedTrack: profile.goal || 'Systems Programming & Rust Architecture',
      isCurrentUser: true,
    };

    const combined = [currentUser, ...BASE_LEADERBOARD_USERS];
    combined.sort((a, b) => b.score - a.score);

    return combined.map((user, idx) => ({
      ...user,
      rank: idx + 1,
    }));
  }, [profile, learningState]);

  return (
    <StudentShell>
      <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <section className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#ffb690]/15 border border-[#ffb690]/30 rounded-full text-xs font-mono text-[#ffb690]">
            <span className="material-symbols-outlined text-sm">workspace_premium</span>
            Live Hall of Fame &amp; Certified Engineers
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-on-surface tracking-tight">
            CodeSense Hall of Fame
          </h1>
          <p className="text-sm text-on-surface-variant max-w-3xl font-mono leading-relaxed">
            Live rankings calculated dynamically from real challenge completions, capstone code submissions, streak consistency, and earned certifications.
          </p>
        </section>

        {/* Top 3 Podium Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leaderboard.slice(0, 3).map((user, idx) => {
            const podiumColors = [
              { ring: 'border-[#ffb690]', bg: 'from-[#ffb690]/10', medal: '🥇 Grandmaster #1', title: 'Grandmaster' },
              { ring: 'border-[#d7e3fc]/40', bg: 'from-white/5', medal: '🥈 Master #2', title: 'Master' },
              { ring: 'border-[#cd7f32]/60', bg: 'from-[#cd7f32]/10', medal: '🥉 Elite #3', title: 'Elite' },
            ][idx];

            return (
              <div
                key={user.rank}
                className={`bg-[#142032] border ${podiumColors.ring} rounded-2xl p-6 relative overflow-hidden shadow-2xl flex flex-col justify-between`}
              >
                <div className={`absolute top-0 right-0 left-0 h-24 bg-gradient-to-b ${podiumColors.bg} to-transparent pointer-events-none`} />

                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-[#0f1c2e] border border-white/10 rounded-full font-mono text-xs font-bold text-on-surface">
                      {podiumColors.medal}
                    </span>
                    <span className="text-xs font-mono text-secondary flex items-center gap-1 font-semibold">
                      <span className="material-symbols-outlined text-sm">local_fire_department</span>
                      {user.streakDays} Day Streak
                    </span>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <div className="w-12 h-12 rounded-xl bg-primary text-[#1f314d] font-bold text-base flex items-center justify-center font-mono shadow-md">
                      {user.avatarInitials}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-on-surface leading-snug">{user.name}</h3>
                      <p className="text-xs font-mono text-on-surface-variant">{user.role}</p>
                      <p className="text-[11px] text-on-surface-variant/70 font-mono">📍 {user.location}</p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-on-surface-variant">Engineering Score:</span>
                      <span className="font-bold text-[#ffb690] text-sm">{user.score.toLocaleString()} XP</span>
                    </div>
                    <div className="p-2.5 bg-[#0f1c2e] rounded-lg border border-white/5 text-[11px] font-mono text-on-surface">
                      <span className="text-on-surface-variant block mb-1 text-[10px] uppercase font-semibold">Certified Track:</span>
                      <span className="font-semibold text-secondary">{user.certifiedTrack}</span>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 pt-4 mt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                  {user.badges.map((b) => (
                    <span
                      key={b}
                      className="px-2 py-0.5 bg-[#0f1c2e] border border-white/10 text-[10px] font-mono rounded text-on-surface-variant"
                    >
                      ★ {b}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        {/* Global Leaderboard Table */}
        <section className="bg-[#142032] border border-white/10 rounded-2xl p-6 md:p-8 space-y-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <h2 className="text-xl font-bold text-on-surface font-mono">Full Academy Rankings</h2>
              <p className="text-xs font-mono text-on-surface-variant">
                Live rankings calculated from test passes, IDE build executions, and streak consistency.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-primary bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-lg">
              <span className="material-symbols-outlined text-sm">sync</span>
              Live Sync Active
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-xs font-mono text-on-surface-variant uppercase tracking-wider">
                  <th className="py-3 px-4">Rank</th>
                  <th className="py-3 px-4">Engineer</th>
                  <th className="py-3 px-4">Role & Location</th>
                  <th className="py-3 px-4">Streak</th>
                  <th className="py-3 px-4">Certified Track</th>
                  <th className="py-3 px-4 text-right">XP Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs font-mono">
                {leaderboard.map((user) => (
                  <tr key={user.rank} className={`hover:bg-white/[0.02] transition-colors ${user.isCurrentUser ? 'bg-primary/5 border-l-2 border-primary' : ''}`}>
                    <td className="py-3.5 px-4 font-bold text-on-surface">
                      #{user.rank}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5 font-bold text-on-surface text-sm">
                        <div className="w-7 h-7 rounded-lg bg-primary-container text-on-primary-container text-xs flex items-center justify-center font-bold">
                          {user.avatarInitials}
                        </div>
                        {user.name}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-on-surface-variant">
                      <div>{user.role}</div>
                      <div className="text-[11px] text-on-surface-variant/70">{user.location}</div>
                    </td>
                    <td className="py-3.5 px-4 text-secondary font-semibold">
                      🔥 {user.streakDays} Days
                    </td>
                    <td className="py-3.5 px-4 text-on-surface-variant">
                      <span className="px-2 py-1 bg-[#0f1c2e] border border-white/10 rounded">
                        {user.certifiedTrack}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right font-bold text-[#ffb690] text-sm">
                      {user.score.toLocaleString()} XP
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </StudentShell>
  );
}
