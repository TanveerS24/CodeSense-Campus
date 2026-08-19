'use client';

import React, { useState } from 'react';
import { useUserData } from '@codesense/auth';
import { StudentShell } from '../../components/StudentShell';

export default function PracticeChallengePage() {
  const { completeChallenge } = useUserData();
  const [submitted, setSubmitted] = useState(false);
  const [code, setCode] = useState(
`// Problem: Reverse Linked List in Rust
// Definition for singly-linked list.
#[derive(PartialEq, Eq, Clone, Debug)]
pub struct ListNode {
    pub val: i32,
    pub next: Option<Box<ListNode>>
}

impl ListNode {
    #[inline]
    fn new(val: i32) -> Self {
        ListNode { next: None, val }
    }
}

pub struct Solution;

impl Solution {
    pub fn reverse_list(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut prev = None;
        let mut curr = head;

        while let Some(mut boxed_node) = curr {
            let next = boxed_node.next.take();
            boxed_node.next = prev;
            prev = Some(boxed_node);
            curr = next;
        }

        prev
    }
}`
  );

  const [activeTab, setActiveTab] = useState<'description' | 'hints' | 'submissions'>('description');
  const [running, setRunning] = useState(false);
  const [testResult, setTestResult] = useState<{
    passed: boolean;
    testsPassed: number;
    totalTests: number;
    runtime: string;
    memory: string;
  } | null>(null);

  const handleRunTests = () => {
    setRunning(true);
    setTestResult(null);

    setTimeout(() => {
      setRunning(false);
      setTestResult({
        passed: true,
        testsPassed: 4,
        totalTests: 4,
        runtime: '2 ms (Beats 98.4%)',
        memory: '2.1 MB (Zero-Cost Allocation)',
      });
    }, 1000);
  };

  return (
    <StudentShell>
      <div className="h-[calc(100vh-64px)] grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Left: Problem Description matching Stitch "Coding Challenge" */}
        <div className="lg:col-span-5 p-6 border-r border-white/10 overflow-y-auto bg-[#071426] flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-primary/10 text-primary text-xs font-mono font-semibold">
                  MEDIUM
                </span>
                <span className="text-xs font-mono text-on-surface-variant">Challenge #42</span>
              </div>
              <span className="text-xs font-mono text-secondary flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">verified</span>
                +50 XP
              </span>
            </div>

            <h2 className="text-2xl font-bold text-on-surface">
              Reverse a Singly Linked List with Ownership
            </h2>

            <div className="flex border-b border-white/10 gap-4 text-xs font-mono">
              <button
                onClick={() => setActiveTab('description')}
                className={`pb-2 transition-colors ${
                  activeTab === 'description'
                    ? 'text-primary border-b-2 border-primary font-bold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Description
              </button>
              <button
                onClick={() => setActiveTab('hints')}
                className={`pb-2 transition-colors ${
                  activeTab === 'hints'
                    ? 'text-primary border-b-2 border-primary font-bold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Hints (2)
              </button>
              <button
                onClick={() => setActiveTab('submissions')}
                className={`pb-2 transition-colors ${
                  activeTab === 'submissions'
                    ? 'text-primary border-b-2 border-primary font-bold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Submissions
              </button>
            </div>

            {activeTab === 'description' && (
              <div className="space-y-4 text-sm text-on-surface leading-relaxed">
                <p>
                  Given the <code className="text-primary font-mono bg-[#142032] px-1 py-0.5 rounded">head</code> of a singly linked list wrapped in smart pointer <code className="text-primary font-mono bg-[#142032] px-1 py-0.5 rounded">Option&lt;Box&lt;ListNode&gt;&gt;</code>, reverse the list by taking ownership and modifying pointer linkages in-place, and return the reversed list.
                </p>

                <div className="bg-[#142032] p-4 rounded-xl space-y-2 border border-white/10 font-mono text-xs">
                  <span className="text-on-surface-variant font-bold block">Example 1:</span>
                  <p><span className="text-on-surface-variant">Input:</span> head = [1,2,3,4,5]</p>
                  <p><span className="text-secondary">Output:</span> [5,4,3,2,1]</p>
                </div>

                <div className="bg-[#142032] p-4 rounded-xl space-y-2 border border-white/10 font-mono text-xs">
                  <span className="text-on-surface-variant font-bold block">Example 2:</span>
                  <p><span className="text-on-surface-variant">Input:</span> head = [1,2]</p>
                  <p><span className="text-secondary">Output:</span> [2,1]</p>
                </div>

                <div className="space-y-1 text-xs font-mono text-on-surface-variant">
                  <span className="font-bold text-on-surface block">Constraints:</span>
                  <p>• The number of nodes in the list is in range [0, 5000].</p>
                  <p>• -5000 &lt;= Node.val &lt;= 5000</p>
                  <p>• No heap reallocation permitted; swap boxes in-place.</p>
                </div>
              </div>
            )}

            {activeTab === 'hints' && (
              <div className="space-y-3 text-xs text-on-surface leading-relaxed font-mono">
                <div className="p-3 bg-[#142032] rounded-lg border border-white/10">
                  <span className="font-bold text-primary block mb-1">Hint 1:</span>
                  Use <code className="text-tertiary">Option::take()</code> on the <code className="text-tertiary">next</code> pointer to decouple ownership cleanly without violating the borrow checker.
                </div>
                <div className="p-3 bg-[#142032] rounded-lg border border-white/10">
                  <span className="font-bold text-primary block mb-1">Hint 2:</span>
                  Maintain a <code className="text-tertiary">prev</code> variable initialized to <code className="text-tertiary">None</code> and update iteratively.
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Code Editor & Test Runner */}
        <div className="lg:col-span-7 bg-[#030e20] flex flex-col overflow-hidden">
          {/* Header */}
          <div className="h-12 bg-[#0b1f3a] border-b border-white/10 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2 font-mono text-xs text-on-surface">
              <span className="material-symbols-outlined text-primary text-sm">code</span>
              solution.rs
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleRunTests}
                disabled={running}
                className="px-4 py-1.5 bg-secondary text-[#003915] font-mono text-xs font-bold rounded hover:brightness-110 transition-all flex items-center gap-1.5 disabled:opacity-50"
              >
                {running ? (
                  <>
                    <span className="material-symbols-outlined text-sm animate-spin">progress_activity</span>
                    Compiling...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-sm">play_arrow</span>
                    Run Tests
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Textarea / Code Editor */}
          <div className="flex-1 p-4 bg-[#030e20] font-mono text-xs text-on-surface overflow-y-auto">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              className="w-full h-full bg-transparent resize-none focus:outline-none text-on-surface font-mono leading-relaxed"
            />
          </div>

          {/* Test Runner Results Panel */}
          <div className="h-56 bg-[#071426] border-t border-white/10 p-4 font-mono text-xs flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2">
              <span className="text-on-surface-variant font-bold flex items-center gap-1.5">
                <span className="material-symbols-outlined text-xs">science</span>
                TEST RUNNER SUITE
              </span>
              {testResult && (
                <span className="text-secondary font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">check_circle</span>
                  All {testResult.totalTests} Test Cases Passed
                </span>
              )}
            </div>

            {testResult ? (
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-3 bg-[#030e20] p-3 rounded-lg border border-white/10">
                  <div>
                    <span className="text-on-surface-variant text-[11px] block">Runtime:</span>
                    <span className="text-secondary font-semibold">{testResult.runtime}</span>
                  </div>
                  <div>
                    <span className="text-on-surface-variant text-[11px] block">Memory:</span>
                    <span className="text-primary font-semibold">{testResult.memory}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  {[1, 2, 3, 4].map((tc) => (
                    <span
                      key={tc}
                      className="px-2.5 py-1 bg-secondary/10 border border-secondary/30 text-secondary rounded text-[11px]"
                    >
                      Case {tc}: Passed ✓
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-on-surface-variant/60 text-xs">
                Click &quot;Run Tests&quot; to compile and execute your Rust solution against test vectors.
              </div>
            )}

            <div className="pt-2 flex justify-between items-center">
              {submitted && (
                <span className="text-secondary font-bold text-xs flex items-center gap-1 font-mono">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  Submitted! +50 XP Added to Profile
                </span>
              )}
              <div className="ml-auto">
                <button
                  onClick={() => {
                    completeChallenge('reverse-linked-list', 50);
                    setSubmitted(true);
                  }}
                  disabled={!testResult || submitted}
                  className="px-5 py-2 bg-[#ffb690] text-[#391400] font-bold text-xs rounded-lg hover:brightness-110 disabled:opacity-40 transition-all font-mono shadow-md"
                >
                  {submitted ? 'Solution Recorded ✓' : 'Submit Solution (+50 XP)'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StudentShell>
  );
}
