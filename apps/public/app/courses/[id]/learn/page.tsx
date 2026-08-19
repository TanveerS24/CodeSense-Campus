'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useUserData } from '@codesense/auth';

export default function LessonViewerPage({ params }: { params: { id: string } }) {
  const { activeCourse, enrollInCourse, completeLesson } = useUserData();
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (params.id) {
      enrollInCourse(params.id);
    }
  }, [params.id, enrollInCourse]);

  const courseTitle = activeCourse?.courseTitle || 'Advanced Rust Concepts & Systems Architecture';
  const progressPct = activeCourse?.progressPercent || (completed ? 25 : 0);

  const handleToggleComplete = () => {
    const nextState = !completed;
    setCompleted(nextState);
    if (nextState) {
      completeLesson(params.id, 'lesson-4-1', 100);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#071426] text-[#d7e3fc]">
      {/* Top Learning Navigation Bar */}
      <header className="h-16 bg-[#142032] border-b border-white/10 px-6 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 text-xs font-mono text-on-surface-variant hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            Back to Dashboard
          </Link>
          <div className="h-4 w-px bg-white/10"></div>
          <div>
            <h1 className="text-sm font-bold text-on-surface truncate max-w-md">
              {courseTitle}
            </h1>
            <p className="text-[11px] font-mono text-on-surface-variant">Lesson 4.1: Lifetime Annotations &amp; Ownership</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-3">
            <span className="text-xs font-mono text-on-surface-variant">
              Progress: {progressPct}%
            </span>
            <div className="w-32 bg-[#293549] rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-secondary h-1.5 rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              ></div>
            </div>
          </div>

          <button
            onClick={handleToggleComplete}
            className={`px-4 py-2 rounded-lg font-mono text-xs font-semibold flex items-center gap-2 transition-all ${
              completed
                ? 'bg-secondary/20 text-secondary border border-secondary/40'
                : 'bg-[#ffb690] text-[#391400] hover:brightness-110 shadow-md'
            }`}
          >
            <span className="material-symbols-outlined text-sm">
              {completed ? 'check_circle' : 'task_alt'}
            </span>
            {completed ? 'Completed (+100 XP)' : 'Mark as Complete'}
          </button>
        </div>
      </header>

      {/* Main Split-Pane Reader & IDE Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Left: Reader Content */}
        <div className="lg:col-span-6 p-8 overflow-y-auto border-r border-white/10 max-h-[calc(100vh-64px)]">
          <div className="max-w-[700px] mx-auto space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono text-on-surface-variant mb-2">
              <span className="px-2 py-0.5 rounded bg-primary-container text-on-primary-container font-semibold">MODULE 4</span>
              <span>•</span>
              <span>25 MIN READ</span>
            </div>

            <h2 className="text-3xl font-bold text-on-surface tracking-tight">
              Understanding Lifetime Annotations
            </h2>

            <p className="text-base text-on-surface leading-relaxed">
              In Rust, every reference has a <em>lifetime</em>, which represents the precise scope for which that reference is valid. Most of the time, lifetimes are implicit and inferred through lifetime elision rules. However, when multiple references enter a function and a reference is returned, you must annotate lifetimes explicitly.
            </p>

            <div className="bg-[#0f1c2e] border-l-4 border-primary p-4 rounded-r-lg">
              <h4 className="text-xs font-mono font-bold text-primary mb-1 uppercase tracking-wider">Key Rule</h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Lifetime annotations do not change how long any of the references live. Rather, they inform the borrow checker how different lifetimes relate to one another.
              </p>
            </div>

            <h3 className="text-xl font-bold text-on-surface pt-4">
              Function Signature with Lifetimes
            </h3>

            <p className="text-sm text-on-surface-variant leading-relaxed">
              Examine the classic <code className="px-1.5 py-0.5 bg-[#142032] rounded text-xs font-mono text-tertiary">longest</code> function below. The generic lifetime <code className="text-primary font-mono">&apos;a</code> indicates that the returned reference will live at least as long as the smallest lifetime of the input parameters.
            </p>

            <div className="bg-[#030e20] border border-white/10 rounded-xl p-4 font-mono text-xs text-on-surface">
              <pre><code><span className="text-[#ffb690]">fn</span> <span className="text-[#4ae176]">longest</span>&lt;<span className="text-[#ffb690]">&apos;a</span>&gt;(x: &amp;<span className="text-[#ffb690]">&apos;a</span> <span className="text-[#b5c7ea]">str</span>, y: &amp;<span className="text-[#ffb690]">&apos;a</span> <span className="text-[#b5c7ea]">str</span>) -&gt; &amp;<span className="text-[#ffb690]">&apos;a</span> <span className="text-[#b5c7ea]">str</span> &#123;
    <span className="text-[#ffb690]">if</span> x.len() &gt; y.len() &#123;
        x
    &#125; <span className="text-[#ffb690]">else</span> &#123;
        y
    &#125;
&#125;</code></pre>
            </div>

            <div className="pt-8 border-t border-white/10 flex justify-between items-center">
              <Link
                href="/dashboard"
                className="px-4 py-2 border border-white/10 rounded-lg text-xs font-mono text-on-surface-variant hover:bg-white/5"
              >
                &larr; Back to Dashboard
              </Link>
              <Link
                href="/practice"
                className="px-5 py-2.5 bg-[#ffb690] text-[#391400] font-bold text-xs rounded-lg hover:brightness-110 transition-all flex items-center gap-1.5 font-mono shadow-md"
              >
                Go to Coding Challenge &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Interactive Cloud Sandbox */}
        <div className="lg:col-span-6 bg-[#030e20] flex flex-col max-h-[calc(100vh-64px)] overflow-hidden">
          <div className="h-12 bg-[#0b1f3a] border-b border-white/10 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-sm">code</span>
              <span className="font-mono text-xs text-on-surface font-semibold">sandbox.rs</span>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 bg-secondary text-[#003915] font-mono text-xs font-bold rounded hover:brightness-110 transition-all flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">play_arrow</span>
                Run Code
              </button>
            </div>
          </div>

          <div className="flex-1 p-4 font-mono text-xs text-on-surface overflow-y-auto leading-relaxed bg-[#030e20]">
            <pre><code><span className="text-on-surface-variant/60">// Test lifetime parameters in practice</span>
<span className="text-[#ffb690]">fn</span> <span className="text-[#4ae176]">main</span>() &#123;
    <span className="text-[#ffb690]">let</span> string1 = String::from(<span className="text-[#4ae176]">&quot;long string is long&quot;</span>);
    <span className="text-[#ffb690]">let</span> result;
    &#123;
        <span className="text-[#ffb690]">let</span> string2 = String::from(<span className="text-[#4ae176]">&quot;xyz&quot;</span>);
        result = longest(string1.as_str(), string2.as_str());
        println!(<span className="text-[#4ae176]">&quot;The longest string is: &#123;&#125;&quot;</span>, result);
    &#125;
&#125;

<span className="text-[#ffb690]">fn</span> <span className="text-[#4ae176]">longest</span>&lt;<span className="text-[#ffb690]">&apos;a</span>&gt;(x: &amp;<span className="text-[#ffb690]">&apos;a</span> <span className="text-[#b5c7ea]">str</span>, y: &amp;<span className="text-[#ffb690]">&apos;a</span> <span className="text-[#b5c7ea]">str</span>) -&gt; &amp;<span className="text-[#ffb690]">&apos;a</span> <span className="text-[#b5c7ea]">str</span> &#123;
    <span className="text-[#ffb690]">if</span> x.len() &gt; y.len() &#123;
        x
    &#125; <span className="text-[#ffb690]">else</span> &#123;
        y
    &#125;
&#125;</code></pre>
          </div>

          <div className="h-44 bg-[#071426] border-t border-white/10 p-4 font-mono text-xs flex flex-col">
            <div className="flex items-center justify-between text-on-surface-variant text-[11px] mb-2">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-xs text-secondary">terminal</span>
                OUTPUT CONSOLE
              </span>
              <span className="text-secondary">Finished in 0.12s</span>
            </div>
            <div className="flex-1 bg-[#030e20] p-2 rounded text-secondary/90 overflow-y-auto">
              $ rustc sandbox.rs &amp;&amp; ./sandbox<br />
              The longest string is: long string is long
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
