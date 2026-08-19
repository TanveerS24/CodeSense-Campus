'use client';

import React, { useState } from 'react';
import { useUserData } from '@codesense/auth';
import { StudentShell } from '../../components/StudentShell';

export default function ProjectWorkspacePage() {
  const { submitProject } = useUserData();
  const [repoUrl, setRepoUrl] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!repoUrl) return;
    submitProject('kv-store-project', 250);
    setSubmitted(true);
  };

  return (
    <StudentShell>
      <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-6">
        {/* Header matching Stitch "Project Workspace" */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded bg-tertiary/10 text-tertiary text-xs font-mono font-semibold">
                CAPSTONE PROJECT
              </span>
              <span className="text-xs font-mono text-on-surface-variant">• 15-20 HOURS</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-on-surface">
              High-Throughput Lock-Free Distributed Key-Value Store
            </h2>
            <p className="text-xs font-mono text-on-surface-variant mt-1">
              Course: Advanced Rust Concepts &amp; Systems Architecture
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3 py-1.5 rounded-lg bg-[#142032] border border-white/10 text-xs font-mono text-secondary flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">workspace_premium</span>
              Certificate Eligible
            </span>
          </div>
        </div>

        {/* Workspace Body */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Project Details & Requirements (Spans 2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#142032] border border-white/10 rounded-xl p-6 space-y-4">
              <h3 className="text-lg font-bold text-on-surface">Project Overview</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Architect and implement an in-memory, append-only LSM-tree (Log-Structured Merge-tree) storage engine in Rust capable of serving 100,000+ operations/second with sub-millisecond p99 latency over TCP.
              </p>

              <h4 className="text-sm font-bold text-on-surface pt-2">System Requirements</h4>
              <ul className="space-y-2 text-xs font-mono text-on-surface-variant">
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                  <span><strong>Lock-Free MemTable:</strong> SkipList or Crossbeam lock-free concurrent skiplist.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                  <span><strong>Write-Ahead Log (WAL):</strong> Append-only crash-resilient persistence with CRC32 checksums.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                  <span><strong>Compaction Engine:</strong> Background SSTable leveled compaction without blocking reads.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                  <span><strong>Tokio Async Server:</strong> Custom binary protocol parser using bytes and tokio codec.</span>
                </li>
              </ul>
            </div>

            {/* Submission Form */}
            <div className="bg-[#142032] border border-white/10 rounded-xl p-6 space-y-4">
              <h3 className="text-lg font-bold text-on-surface">Submit Your Solution</h3>
              
              {submitted ? (
                <div className="p-4 rounded-xl bg-secondary/10 border border-secondary/30 text-secondary text-xs font-mono space-y-2">
                  <div className="flex items-center gap-2 font-bold text-sm">
                    <span className="material-symbols-outlined text-base">task_alt</span>
                    Project Submitted Successfully
                  </div>
                  <p className="text-on-surface-variant">
                    Automated benchmarks and instructor evaluation in progress. Results will appear here within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-on-surface-variant mb-1">
                      GitHub Repository URL *
                    </label>
                    <input
                      type="url"
                      required
                      value={repoUrl}
                      onChange={(e) => setRepoUrl(e.target.value)}
                      placeholder="https://github.com/username/rust-kv-store"
                      className="w-full bg-[#0f1c2e] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs font-mono text-on-surface placeholder:text-on-surface-variant/40 focus:border-[#ffb690] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-on-surface-variant mb-1">
                      Live Demo / Benchmark Dashboard URL (Optional)
                    </label>
                    <input
                      type="url"
                      value={demoUrl}
                      onChange={(e) => setDemoUrl(e.target.value)}
                      placeholder="https://grafana.yourdomain.com"
                      className="w-full bg-[#0f1c2e] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs font-mono text-on-surface placeholder:text-on-surface-variant/40 focus:border-[#ffb690] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#ffb690] text-[#391400] font-bold text-xs rounded-lg hover:brightness-110 transition-all flex items-center justify-center gap-2"
                  >
                    Submit Capstone for Review
                    <span className="material-symbols-outlined text-sm">send</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Sidebar: Evaluation Rubric & Starter Resources */}
          <div className="space-y-6">
            <div className="bg-[#142032] border border-white/10 rounded-xl p-5 space-y-3">
              <h4 className="font-bold text-sm text-on-surface">Starter Template</h4>
              <p className="text-xs text-on-surface-variant">
                Clone the starter scaffold containing CI benchmark harnesses and criterion.rs configurations.
              </p>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-full py-2 bg-[#1e2a3d] hover:bg-[#293549] border border-white/10 rounded-lg text-xs font-mono text-on-surface font-semibold flex items-center justify-center gap-2 transition-colors block text-center"
              >
                <span className="material-symbols-outlined text-sm">fork_right</span>
                Fork Starter Template
              </a>
            </div>

            <div className="bg-[#142032] border border-white/10 rounded-xl p-5 space-y-3">
              <h4 className="font-bold text-sm text-on-surface">Evaluation Rubric</h4>
              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Throughput &gt; 100k ops/s</span>
                  <span className="text-primary font-bold">30 pts</span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Zero Data-Loss WAL Recovery</span>
                  <span className="text-primary font-bold">30 pts</span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Zero-Cost Concurrency &amp; Safety</span>
                  <span className="text-primary font-bold">25 pts</span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Code Cleanliness &amp; Docs</span>
                  <span className="text-primary font-bold">15 pts</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StudentShell>
  );
}
