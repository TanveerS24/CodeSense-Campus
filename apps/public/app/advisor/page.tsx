'use client';

import React, { useState, useEffect } from 'react';
import { useUserData } from '@codesense/auth';
import { StudentShell } from '../../components/StudentShell';

interface Message {
  role: 'user' | 'advisor';
  content: string;
  recommendations?: Array<{
    id?: string;
    title: string;
    reason: string;
    difficulty: string;
    path: string;
  }>;
}

export default function AdvisorPage() {
  const { profile, updateProfile, enrollInCourse } = useUserData();
  const userName = profile.fullName;
  const role = profile.role;
  const location = profile.location;
  const goal = profile.goal || 'Master Systems Programming & Backend Architecture';

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [editingGoal, setEditingGoal] = useState(false);
  const [newGoal, setNewGoal] = useState(profile.goal || '');

  useEffect(() => {
    // Generate initial personalized greeting and courses based on registered goal & role
    const initialGreeting = `Hello ${userName}! I'm your CodeSense AI Career & Learning Advisor. I see you're registered as a ${role}${location ? ` from ${location}` : ''} focusing on: "${goal}". Based on your target objective, I have tailored your custom learning pathway below. How can I assist you with your roadmap today?`;

    setMessages([
      {
        role: 'advisor',
        content: initialGreeting,
        recommendations: [
          {
            id: 'c1111111-1111-1111-1111-111111111111',
            title: 'Advanced Rust Systems Architecture',
            reason: `Targeted for your goal: "${goal}". Master zero-cost abstractions, memory management, and concurrent systems.`,
            difficulty: 'Advanced',
            path: '/courses/c1111111-1111-1111-1111-111111111111/learn',
          },
          {
            id: 'c3333333-3333-3333-3333-333333333333',
            title: 'Distributed Microservices & Cloud Infrastructure',
            reason: `Directly bridges the gap for ${role}s building scalable production backend services.`,
            difficulty: 'Intermediate',
            path: '/courses/c3333333-3333-3333-3333-333333333333/learn',
          },
        ],
      },
    ]);
  }, [userName, role, location, goal]);

  const handleUpdateGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({ goal: newGoal });
    setEditingGoal(false);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input;
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userText }]);
    setLoading(true);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: 'advisor',
          content: `Great question regarding "${userText}". To accelerate your progress toward "${goal}" as a ${role}, I recommend focusing on low-latency architectural patterns, high-concurrency event loops, and end-to-end security compliance.`,
          recommendations: [
            {
              id: 'c4444444-4444-4444-4444-444444444444',
              title: 'Web Application Security & Offensive Defense',
              reason: 'Essential for hardening microservices against adversarial exploits and vulnerability vectors.',
              difficulty: 'Advanced',
              path: '/courses/c4444444-4444-4444-4444-444444444444/learn',
            },
          ],
        },
      ]);
      setLoading(false);
    }, 1000);
  };

  const handleStartRecommendation = (rec: { id?: string; path: string }) => {
    if (rec.id) {
      enrollInCourse(rec.id);
    }
    window.location.href = rec.path;
  };

  return (
    <StudentShell>
      <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6">
        {/* Header matching Stitch "Learning Advisor" */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary text-2xl">psychology</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-on-surface">AI Learning Advisor</h2>
              <p className="text-xs font-mono text-on-surface-variant">
                Personalized Career Pathway for <span className="text-primary font-semibold">{userName}</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setNewGoal(profile.goal || '');
                setEditingGoal(true);
              }}
              className="px-3 py-1 bg-[#142032] border border-white/10 hover:border-white/20 text-on-surface-variant hover:text-on-surface text-xs font-mono rounded-lg transition-all flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-xs">edit</span>
              Edit Goal
            </button>
            <span className="px-3 py-1 bg-secondary/10 border border-secondary/30 text-secondary text-xs font-mono rounded-full flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              Profile Synced
            </span>
          </div>
        </div>

        {/* Goal Edit Modal */}
        {editingGoal && (
          <div className="p-4 bg-[#142032] border border-secondary/30 rounded-xl space-y-3">
            <h4 className="font-bold text-xs font-mono text-secondary uppercase tracking-wider">
              Update Target Career Goal
            </h4>
            <form onSubmit={handleUpdateGoal} className="flex gap-2">
              <input
                type="text"
                required
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                placeholder="e.g. Master Rust systems programming & build distributed databases"
                className="flex-1 bg-[#0f1c2e] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-on-surface placeholder:text-on-surface-variant/40 focus:border-[#ffb690] focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#ffb690] text-[#391400] font-bold text-xs font-mono rounded-lg hover:brightness-110"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setEditingGoal(false)}
                className="px-3 py-2 border border-white/10 rounded-lg text-xs font-mono text-on-surface-variant"
              >
                Cancel
              </button>
            </form>
          </div>
        )}

        {/* Chat History */}
        <div className="space-y-4 min-h-[400px]">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'advisor' && (
                <div className="w-8 h-8 rounded-lg bg-primary-container flex items-center justify-center text-primary shrink-0 mt-1">
                  <span className="material-symbols-outlined text-base">smart_toy</span>
                </div>
              )}

              <div
                className={`p-4 rounded-xl max-w-2xl text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-primary-container text-on-primary-container'
                    : 'bg-[#142032] border border-white/10 text-on-surface'
                }`}
              >
                <p>{msg.content}</p>

                {/* Embedded Recommendations from Advisor */}
                {msg.recommendations && msg.recommendations.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-white/10 space-y-3">
                    <span className="text-[11px] font-mono text-on-surface-variant font-semibold uppercase tracking-wider block">
                      Recommended Next Actions
                    </span>
                    {msg.recommendations.map((rec, rIdx) => (
                      <div
                        key={rIdx}
                        className="bg-[#0f1c2e] p-3 rounded-lg border border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-2"
                      >
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-xs text-on-surface">{rec.title}</span>
                            <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-mono">
                              {rec.difficulty}
                            </span>
                          </div>
                          <p className="text-xs text-on-surface-variant">{rec.reason}</p>
                        </div>
                        <button
                          onClick={() => handleStartRecommendation(rec)}
                          className="shrink-0 px-3 py-1.5 bg-[#ffb690] text-[#391400] font-mono text-xs font-bold rounded hover:brightness-110 transition-all"
                        >
                          Start &rarr;
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 items-center text-xs font-mono text-on-surface-variant">
              <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>
              AI Advisor is formulating recommendations...
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="sticky bottom-4">
          <div className="relative flex items-center bg-[#142032] border border-white/15 rounded-xl shadow-2xl p-1.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask for advice: 'What should I learn to become a Systems Architect?'"
              className="flex-1 bg-transparent px-4 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none font-mono"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-5 py-2.5 bg-[#ffb690] text-[#391400] rounded-lg font-bold text-xs hover:brightness-110 disabled:opacity-40 transition-all flex items-center gap-1.5 font-mono"
            >
              Send
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </div>
        </form>
      </div>
    </StudentShell>
  );
}
