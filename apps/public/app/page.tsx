import React from 'react';
import Link from 'next/link';
import { PublicNavbar } from '../components/PublicNavbar';
import { PublicFooter } from '../components/PublicFooter';

export default function HomePage() {
  return (
    <>
      <PublicNavbar />

      <main className="flex-grow">
        {/* Hero Section matching Stitch "CodeSense Learning - Home" */}
        <section className="relative pt-20 pb-28 px-4 md:px-12 overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 code-pattern opacity-40 pointer-events-none"></div>
          
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 bg-[#1e2a3d] border border-white/10 rounded-full px-3.5 py-1.5 w-fit">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                <span className="font-mono text-xs text-on-surface-variant">New AI Learning Advisor Available</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-on-surface tracking-tight leading-tight">
                Learn. Practice.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#b5c7ea] via-[#4ae176] to-[#ffb690]">
                  Build. Prove.
                </span>
              </h1>

              <p className="text-lg text-on-surface-variant max-w-xl leading-relaxed">
                Master modern software engineering with interactive cloud environments, real-world systems projects, and personalized AI guidance. Elevate your technical career today.
              </p>

              <div className="flex flex-wrap gap-4 mt-2">
                <Link
                  href="/courses"
                  className="bg-[#ffb690] text-[#391400] font-bold text-sm px-6 py-3.5 rounded-lg hover:brightness-110 transition-all flex items-center gap-2 shadow-lg shadow-tertiary/10"
                >
                  Start Learning Free
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
                <Link
                  href="/courses"
                  className="border border-white/15 text-on-surface hover:bg-[#1e2a3d] font-semibold text-sm px-6 py-3.5 rounded-lg transition-all"
                >
                  View Curriculum
                </Link>
              </div>
            </div>

            {/* Simulated Live Cloud IDE from Stitch Home Screen */}
            <div className="glass-panel rounded-xl p-5 shadow-2xl border border-white/15 relative">
              <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#ffb4ab]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#ffb690]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#4ae176]"></div>
                  <span className="font-mono text-xs text-on-surface-variant ml-2 font-medium">main.rs — CodeSense Cloud IDE</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-secondary/10 text-secondary text-[11px] font-mono">Running v1.78</span>
              </div>

              <pre className="font-mono text-xs md:text-sm text-on-surface overflow-x-auto leading-relaxed p-2 bg-[#030e20]/60 rounded"><code><span className="text-[#ffb690]">fn</span> <span className="text-[#4ae176]">main</span>() &#123;
    <span className="text-on-surface-variant/70">// Initialize zero-cost systems learning sequence</span>
    <span className="text-[#ffb690]">let</span> engineer = Engineer::init(<span className="text-[#4ae176]">&quot;You&quot;</span>);
    
    <span className="text-[#ffb690]">match</span> engineer.master_systems_architecture() &#123;
        Ok(skills) =&gt; println!(<span className="text-[#4ae176]">&quot;Mastered: &#123;:?&#125;&quot;</span>, skills),
        Err(e) =&gt; AI_Advisor::guide_live(e),
    &#125;
&#125;</code></pre>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-on-surface-variant">
                <span className="flex items-center gap-1.5 text-secondary">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  Compilation: 0 errors (0.04s)
                </span>
                <span>Target: x86_64-unknown-linux-gnu</span>
              </div>
            </div>
          </div>
        </section>

        {/* Why CodeSense Section matching Stitch */}
        <section className="py-24 px-4 md:px-12 bg-[#030e20] border-b border-white/10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-on-surface mb-3 tracking-tight">
                Why CodeSense Academy
              </h2>
              <p className="text-base text-on-surface-variant max-w-2xl mx-auto">
                An environment engineered for flow state and technical mastery, avoiding the fluff of passive video courses.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Feature 1 */}
              <div className="bg-[#142032] border border-white/10 rounded-xl p-6 hover:bg-[#1e2a3d] hover:border-white/20 transition-all group">
                <div className="w-12 h-12 bg-[#0b1f3a] rounded-lg flex items-center justify-center mb-4 border border-white/5 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-primary text-2xl">terminal</span>
                </div>
                <h3 className="text-lg font-bold text-on-surface mb-2">In-Browser IDE</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Zero setup required. Write, compile, and test code in a high-performance cloud sandbox directly in your browser.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-[#142032] border border-white/10 rounded-xl p-6 hover:bg-[#1e2a3d] hover:border-white/20 transition-all group">
                <div className="w-12 h-12 bg-[#0b1f3a] rounded-lg flex items-center justify-center mb-4 border border-white/5 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-secondary text-2xl">analytics</span>
                </div>
                <h3 className="text-lg font-bold text-on-surface mb-2">Real-Time Feedback</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Instant compilation and unit test runners ensure you know exactly where you stand on every challenge and project.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-[#142032] border border-white/10 rounded-xl p-6 hover:bg-[#1e2a3d] hover:border-white/20 transition-all group">
                <div className="w-12 h-12 bg-[#0b1f3a] rounded-lg flex items-center justify-center mb-4 border border-white/5 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-[#ffb690] text-2xl">route</span>
                </div>
                <h3 className="text-lg font-bold text-on-surface mb-2">Structured Paths</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Curated curriculums that take you from foundational syntax to advanced distributed systems and cloud infrastructure.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Curriculum Preview */}
        <section className="py-20 px-4 md:px-12 max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h3 className="text-2xl font-bold text-on-surface mb-1">Featured Curriculum</h3>
              <p className="text-sm text-on-surface-variant">Engineered for production readiness</p>
            </div>
            <Link
              href="/courses"
              className="text-xs font-mono text-primary hover:underline flex items-center gap-1"
            >
              Browse All Courses
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-[#142032] border border-white/10 rounded-xl p-5 hover:border-white/25 transition-all flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="material-symbols-outlined text-primary text-2xl">terminal</span>
                  <span className="px-2 py-0.5 rounded bg-tertiary/10 text-tertiary text-[11px] font-mono">ADVANCED</span>
                </div>
                <h4 className="font-bold text-base text-on-surface mb-2">Advanced Rust Systems Architecture</h4>
                <p className="text-xs text-on-surface-variant mb-4 line-clamp-2">
                  Master lifetimes, the borrow checker, smart pointers, and high-performance concurrent async programming.
                </p>
              </div>
              <div className="pt-3 border-t border-white/10 flex justify-between items-center">
                <span className="font-bold text-sm text-on-surface">₹1,999</span>
                <Link href="/courses" className="text-xs font-semibold text-primary hover:underline">View Course &rarr;</Link>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#142032] border border-white/10 rounded-xl p-5 hover:border-white/25 transition-all flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="material-symbols-outlined text-secondary text-2xl">data_object</span>
                  <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-[11px] font-mono">INTERMEDIATE</span>
                </div>
                <h4 className="font-bold text-base text-on-surface mb-2">Advanced Data Structures & Algorithms</h4>
                <p className="text-xs text-on-surface-variant mb-4 line-clamp-2">
                  Deep dive into red-black trees, segment trees, graphs, network flow, and cache-friendly data structures.
                </p>
              </div>
              <div className="pt-3 border-t border-white/10 flex justify-between items-center">
                <span className="font-bold text-sm text-secondary">Free</span>
                <Link href="/courses" className="text-xs font-semibold text-primary hover:underline">View Course &rarr;</Link>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#142032] border border-white/10 rounded-xl p-5 hover:border-white/25 transition-all flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="material-symbols-outlined text-[#ffb690] text-2xl">cloud</span>
                  <span className="px-2 py-0.5 rounded bg-secondary/10 text-secondary text-[11px] font-mono">BEGINNER</span>
                </div>
                <h4 className="font-bold text-base text-on-surface mb-2">Introduction to AWS & Cloud Infrastructure</h4>
                <p className="text-xs text-on-surface-variant mb-4 line-clamp-2">
                  Architect and deploy scalable multi-tier architectures with VPC, ECS, Lambda, and Terraform.
                </p>
              </div>
              <div className="pt-3 border-t border-white/10 flex justify-between items-center">
                <span className="font-bold text-sm text-on-surface">₹1,499</span>
                <Link href="/courses" className="text-xs font-semibold text-primary hover:underline">View Course &rarr;</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </>
  );
}
