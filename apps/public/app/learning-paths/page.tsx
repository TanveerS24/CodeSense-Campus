'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PublicNavbar } from '../../components/PublicNavbar';
import { PublicFooter } from '../../components/PublicFooter';
import { AuthModal } from '../../components/AuthModal';

interface LearningPath {
  id: string;
  title: string;
  badge: string;
  duration: string;
  level: string;
  description: string;
  skills: string[];
  milestones: Array<{
    title: string;
    description: string;
    projects: string[];
  }>;
  featuredCourse: string;
  enrolledStudents: number;
}

const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'rust-systems-architect',
    title: 'Systems Programming & Rust Architecture',
    badge: 'FLAGSHIP PATH',
    duration: '14 Weeks',
    level: 'Intermediate to Advanced',
    description:
      'Master low-level systems engineering from memory ownership and zero-cost abstractions to lock-free concurrency, eBPF telemetry, and high-throughput network daemons.',
    skills: ['Rust', 'Memory Safety', 'Async Tokio', 'eBPF', 'Systems Architecture', 'Linux Internals'],
    milestones: [
      {
        title: 'Phase 1: Memory Safety & Borrow Checker Mastery',
        description: 'Deep dive into stack vs heap, lifetimes, interior mutability with RefCell, and Rc/Arc pointer patterns.',
        projects: ['Custom Memory Allocator', 'Zero-Copy Buffer Parser'],
      },
      {
        title: 'Phase 2: High-Performance Async & Concurrency',
        description: 'Build non-blocking, multi-threaded event-driven networking services with Tokio and channels.',
        projects: ['Multi-Threaded HTTP/2 Proxy', 'Lock-Free Ring Buffer Queue'],
      },
      {
        title: 'Phase 3: Production Systems Architecture',
        description: 'Deploy distributed storage engines, write custom Linux eBPF kernel hooks, and benchmark microsecond latency.',
        projects: ['Distributed Key-Value Store (Raft)', 'Kernel Network Packet Filter'],
      },
    ],
    featuredCourse: 'Advanced Rust Systems Architecture',
    enrolledStudents: 1420,
  },
  {
    id: 'distributed-microservices-cloud',
    title: 'Cloud-Native Distributed Microservices',
    badge: 'POPULAR',
    duration: '12 Weeks',
    level: 'Intermediate',
    description:
      'Architect robust, fault-tolerant microservice platforms using Docker, Kubernetes, event-driven message brokers, gRPC, and cloud infrastructure.',
    skills: ['TypeScript', 'gRPC', 'Kafka', 'Docker', 'Kubernetes', 'PostgreSQL', 'Redis'],
    milestones: [
      {
        title: 'Phase 1: Event-Driven Domain Microservices',
        description: 'Design decoupled service boundaries, CQRS patterns, idempotency, and transactional outboxes.',
        projects: ['Distributed Auth & Session Gateway', 'Event-Driven Order Processing Pipeline'],
      },
      {
        title: 'Phase 2: High-Availability & Data Consistency',
        description: 'Master distributed transactions (Saga pattern), Redis caching layers, and database sharding.',
        projects: ['Real-Time Telemetry Broker', 'Distributed Rate Limiter'],
      },
      {
        title: 'Phase 3: Container Orchestration & CI/CD',
        description: 'Production zero-downtime Kubernetes deployments, service meshes, and observability with Prometheus.',
        projects: ['Production K8s Helm Deployment', 'Automated Multi-Region Canary Pipeline'],
      },
    ],
    featuredCourse: 'Distributed Microservices with TypeScript & gRPC',
    enrolledStudents: 2150,
  },
  {
    id: 'fullstack-high-performance',
    title: 'High-Performance Web Platforms',
    badge: 'COMPREHENSIVE',
    duration: '10 Weeks',
    level: 'Beginner to Advanced',
    description:
      'Build ultra-responsive web applications using Next.js, WebAssembly, edge runtimes, real-time WebSockets, and state-of-the-art design systems.',
    skills: ['Next.js', 'React', 'WebSockets', 'WebAssembly', 'Tailwind CSS', 'PostgreSQL'],
    milestones: [
      {
        title: 'Phase 1: Modern Component Architecture & Design Systems',
        description: 'Create accessible, high-performance UI token systems and responsive server-rendered layouts.',
        projects: ['Interactive Real-Time Code IDE UI', 'Design System Component Library'],
      },
      {
        title: 'Phase 2: Real-Time Data Streaming & Edge Functions',
        description: 'Integrate bi-directional WebSocket channels, edge caching, and optimistic state updates.',
        projects: ['Collaborative Code Pairing Terminal', 'Live Financial Trading Dashboard'],
      },
      {
        title: 'Phase 3: Production Optimization & Security',
        description: 'Harden web apps against XSS/CSRF, optimize Core Web Vitals to 99+, and compile WASM compute modules.',
        projects: ['In-Browser WASM Markdown Compiler', 'Full SaaS Micro-Platform'],
      },
    ],
    featuredCourse: 'Next.js 15 & Real-Time Full-Stack Architecture',
    enrolledStudents: 3480,
  },
];

export default function LearningPathsPage() {
  const [selectedPath, setSelectedPath] = useState<string>(LEARNING_PATHS[0].id);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const activePath = LEARNING_PATHS.find((p) => p.id === selectedPath) || LEARNING_PATHS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#071426] text-[#d7e3fc]">
      <PublicNavbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 md:px-12 py-12 space-y-12">
        {/* Header */}
        <section className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/25 rounded-full text-xs font-mono text-primary">
            <span className="material-symbols-outlined text-sm">route</span>
            Structured Career Pathways
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-on-surface tracking-tight">
            Curated Learning Paths for Top-Tier Engineers
          </h1>
          <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
            Eliminate tutorial hell. Follow guided, multi-phase curriculum pathways designed with production projects, hands-on terminal challenges, and AI-assisted skill verification.
          </p>
        </section>

        {/* Path Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {LEARNING_PATHS.map((path) => {
            const isSelected = path.id === selectedPath;
            return (
              <button
                key={path.id}
                onClick={() => setSelectedPath(path.id)}
                className={`p-6 rounded-2xl border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#142032] border-[#ffb690] shadow-xl ring-1 ring-[#ffb690]/40'
                    : 'bg-[#0f1c2e] border-white/10 hover:border-white/20 hover:bg-[#142032]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-primary-container text-on-primary-container">
                      {path.badge}
                    </span>
                    <span className="text-xs font-mono text-on-surface-variant">
                      {path.duration}
                    </span>
                  </div>
                  <h3 className="font-bold text-base md:text-lg text-on-surface mb-2">
                    {path.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant line-clamp-2 mb-4 leading-relaxed">
                    {path.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5 text-xs font-mono">
                  <span className="text-on-surface-variant/80">{path.level}</span>
                  <span className={`font-semibold ${isSelected ? 'text-[#ffb690]' : 'text-on-surface-variant'}`}>
                    {isSelected ? 'Viewing Path →' : 'Select'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Path Detailed Overview */}
        <section className="bg-[#142032] border border-white/10 rounded-2xl p-6 md:p-10 space-y-8 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-8">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-secondary/10 border border-secondary/30 text-secondary text-xs font-mono rounded-full font-bold">
                  {activePath.badge}
                </span>
                <span className="text-xs font-mono text-on-surface-variant">
                  ⏱ {activePath.duration} • 👥 {activePath.enrolledStudents.toLocaleString()} Enrolled
                </span>
              </div>
              <h2 className="text-2xl md:text-4xl font-bold text-on-surface">
                {activePath.title}
              </h2>
              <p className="text-sm text-on-surface-variant max-w-3xl leading-relaxed">
                {activePath.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <button
                onClick={() => setShowAuthModal(true)}
                className="w-full sm:w-auto px-6 py-3 bg-[#ffb690] text-[#391400] font-bold text-sm rounded-xl hover:brightness-110 transition-all shadow-lg font-mono flex items-center justify-center gap-2"
              >
                Enroll in Learning Path
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Core Competencies */}
          <div>
            <h4 className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-3">
              Core Technologies & Skills You Will Master
            </h4>
            <div className="flex flex-wrap gap-2">
              {activePath.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 bg-[#0f1c2e] border border-white/10 rounded-lg text-xs font-mono text-on-surface"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Curriculum Phases */}
          <div className="space-y-6">
            <h4 className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
              Step-by-Step Curriculum Roadmap
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {activePath.milestones.map((milestone, idx) => (
                <div
                  key={idx}
                  className="bg-[#0f1c2e] border border-white/10 rounded-xl p-5 space-y-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 text-primary font-mono font-bold flex items-center justify-center text-sm mb-3">
                      {idx + 1}
                    </div>
                    <h5 className="font-bold text-sm text-on-surface mb-2 leading-snug">
                      {milestone.title}
                    </h5>
                    <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
                      {milestone.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/5 space-y-2">
                    <span className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider block font-semibold">
                      Milestone Projects:
                    </span>
                    {milestone.projects.map((proj, pIdx) => (
                      <div
                        key={pIdx}
                        className="flex items-center gap-2 text-xs font-mono text-on-surface bg-[#142032] px-2.5 py-1.5 rounded border border-white/5"
                      >
                        <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                        <span className="truncate">{proj}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />

      {showAuthModal && (
        <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      )}
    </div>
  );
}
