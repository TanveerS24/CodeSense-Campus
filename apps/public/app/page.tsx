'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, useUserData } from '@codesense/auth';
import { PublicNavbar } from '../components/PublicNavbar';
import { PublicFooter } from '../components/PublicFooter';
import { AuthModal } from '../components/AuthModal';

interface CourseItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  language?: string;
  estimated_duration_hours?: number;
  total_lessons?: number;
  total_modules?: number;
  is_free: boolean;
  price: number;
  currency?: string;
  tags?: string[];
  icon?: string;
}

const FALLBACK_COURSES: CourseItem[] = [
  {
    id: 'c1111111-1111-1111-1111-111111111111',
    slug: 'advanced-rust-systems',
    title: 'Advanced Rust Concepts & Systems Architecture',
    description: 'Master memory safety, lifetimes, custom smart pointers, and high-performance concurrent async programming in Rust.',
    category: 'systems',
    difficulty: 'ADVANCED',
    language: 'Rust',
    estimated_duration_hours: 32,
    total_lessons: 48,
    total_modules: 12,
    is_free: false,
    price: 1999,
    tags: ['Rust', 'Systems', 'Concurrency', 'Tokio'],
    icon: 'terminal',
  },
  {
    id: 'c2222222-2222-2222-2222-222222222222',
    slug: 'advanced-data-structures',
    title: 'Advanced Data Structures & Algorithmic Patterns',
    description: 'Deep dive into red-black trees, segment trees, graphs, network flow, and cache-friendly data structures in C++ & Python.',
    category: 'data',
    difficulty: 'INTERMEDIATE',
    language: 'C++',
    estimated_duration_hours: 24,
    total_lessons: 36,
    total_modules: 8,
    is_free: true,
    price: 0,
    tags: ['Algorithms', 'Data Structures', 'C++', 'Python'],
    icon: 'data_object',
  },
  {
    id: 'c3333333-3333-3333-3333-333333333333',
    slug: 'introduction-to-aws-cloud',
    title: 'Introduction to AWS & Cloud Infrastructure',
    description: 'Architect, deploy, and scale resilient cloud architectures with VPC, ECS, Lambda, and Infrastructure-as-Code with Terraform.',
    category: 'cloud',
    difficulty: 'BEGINNER',
    language: 'Cloud / HCL',
    estimated_duration_hours: 18,
    total_lessons: 24,
    total_modules: 6,
    is_free: false,
    price: 1499,
    tags: ['AWS', 'DevOps', 'Terraform', 'ECS'],
    icon: 'cloud',
  },
  {
    id: 'c4444444-4444-4444-4444-444444444444',
    slug: 'web-application-security',
    title: 'Web Application Security & Offensive Defense',
    description: 'Identify and mitigate vulnerabilities in modern web architectures: OWASP Top 10, JWT attacks, and secure auth systems.',
    category: 'security',
    difficulty: 'ADVANCED',
    language: 'Security',
    estimated_duration_hours: 20,
    total_lessons: 30,
    total_modules: 7,
    is_free: false,
    price: 2499,
    tags: ['Security', 'OWASP', 'Penetration Testing'],
    icon: 'security',
  },
];

const LEARNING_PATHS = [
  {
    id: 'rust-systems-architect',
    title: 'Systems Programming & Rust Architecture',
    badge: 'FLAGSHIP PATH',
    duration: '14 Weeks',
    level: 'Intermediate to Advanced',
    description: 'Master low-level systems engineering from memory ownership and zero-cost abstractions to lock-free concurrency and high-throughput network daemons.',
    skills: ['Rust', 'Memory Safety', 'Async Tokio', 'eBPF', 'Linux Internals'],
    capstone: 'Distributed Key-Value Store with Raft Consensus',
    icon: 'terminal',
  },
  {
    id: 'distributed-microservices-cloud',
    title: 'Cloud-Native Distributed Microservices',
    badge: 'HIGH DEMAND',
    duration: '12 Weeks',
    level: 'Intermediate',
    description: 'Design resilient, horizontally scalable microservice architectures with Go, gRPC, event-driven streaming with Kafka, and Kubernetes.',
    skills: ['Go', 'gRPC', 'Apache Kafka', 'PostgreSQL', 'Docker', 'Kubernetes'],
    capstone: 'High-Throughput Financial Order Processing Engine',
    icon: 'dns',
  },
  {
    id: 'fullstack-performance',
    title: 'High-Performance Web Platforms',
    badge: 'POPULAR',
    duration: '10 Weeks',
    level: 'All Levels',
    description: 'Build sub-10ms web architectures utilizing Next.js 14 Server Components, Edge Runtimes, WebAssembly (WASM), and optimized database caching.',
    skills: ['TypeScript', 'Next.js', 'WebAssembly', 'Redis', 'TailwindCSS'],
    capstone: 'Real-Time Collaborative Code Canvas & Terminal',
    icon: 'speed',
  },
  {
    id: 'systems-security',
    title: 'Systems Security & Offensive Defense',
    badge: 'SPECIALIZATION',
    duration: '12 Weeks',
    level: 'Advanced',
    description: 'Master practical binary exploitation, network protocol analysis, secure enclave programming, and kernel-level vulnerability defense.',
    skills: ['Memory Exploits', 'GDB / Ghidra', 'Kernel Hooks', 'Cryptography'],
    capstone: 'Zero-Trust Network Perimeter & Packet Inspection Daemon',
    icon: 'shield',
  },
];

export default function HomePage() {
  const { isAuthenticated, isLoading } = useAuth();
  const { profile } = useUserData();
  const router = useRouter();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [courses, setCourses] = useState<CourseItem[]>(FALLBACK_COURSES);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Automatically redirect authenticated users to their portal
  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      const isAdmin = profile.role === 'SUPER_ADMIN' || profile.role === 'ADMIN';
      if (isAdmin) {
        router.replace('/admin');
      } else {
        router.replace('/dashboard');
      }
    }
  }, [isAuthenticated, isLoading, profile.role, router]);

  useEffect(() => {
    async function fetchCoursesFromDb() {
      try {
        const res = await fetch('http://localhost:4000/api/v1/courses', {
          headers: { 'Accept': 'application/json' },
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.success && Array.isArray(data.data) && data.data.length > 0) {
            setCourses(data.data);
          }
        }
      } catch (err) {
        // Fallback initialized
      }
    }
    fetchCoursesFromDb();
  }, []);

  const handleProtectedAction = (destination?: string) => {
    if (isAuthenticated) {
      if (destination) {
        router.push(destination);
      } else {
        router.push('/dashboard');
      }
    } else {
      setShowAuthModal(true);
    }
  };

  // If loading auth state or user is already authenticated, do not show the public marketing site
  if (isLoading || isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#071426] flex flex-col items-center justify-center space-y-4 text-[#d7e3fc]">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs font-mono text-on-surface-variant">Redirecting to your workspace...</p>
      </div>
    );
  }

  const filteredCourses = courses.filter((c) => {
    const matchesCategory = selectedCategory === 'all' || c.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.tags && c.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <PublicNavbar />

      <main className="flex-grow">
        {/* 1. HERO SECTION */}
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
                <button
                  onClick={() => handleProtectedAction('/courses')}
                  className="bg-[#ffb690] text-[#391400] font-bold text-sm px-6 py-3.5 rounded-lg hover:brightness-110 transition-all flex items-center gap-2 shadow-lg shadow-tertiary/10"
                >
                  Start Learning Free
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
                <a
                  href="#courses-section"
                  className="border border-white/15 text-on-surface hover:bg-[#1e2a3d] font-semibold text-sm px-6 py-3.5 rounded-lg transition-all flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-sm text-primary">menu_book</span>
                  View Curriculum
                </a>
              </div>

              {!isAuthenticated && (
                <div className="flex items-center gap-2 pt-1 text-xs font-mono text-on-surface-variant/80">
                  <span className="material-symbols-outlined text-sm text-[#ffb690]">lock</span>
                  Sign in or create a free account to access curriculum &amp; practice labs
                </div>
              )}
            </div>

            {/* Simulated Live Cloud IDE */}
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

        {/* 2. WHY CODESENSE VALUE PROPS */}
        <section className="py-20 px-4 md:px-12 bg-[#030e20] border-b border-white/10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-bold text-on-surface mb-3 tracking-tight">
                Why CodeSense Academy
              </h2>
              <p className="text-base text-on-surface-variant max-w-2xl mx-auto">
                An environment engineered for flow state and technical mastery, avoiding the fluff of passive video courses.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#142032] border border-white/10 rounded-xl p-6 hover:bg-[#1e2a3d] hover:border-white/20 transition-all group">
                <div className="w-12 h-12 bg-[#0b1f3a] rounded-lg flex items-center justify-center mb-4 border border-white/5 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-primary text-2xl">terminal</span>
                </div>
                <h3 className="text-lg font-bold text-on-surface mb-2">In-Browser IDE</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Zero setup required. Write, compile, and test code in a high-performance cloud sandbox directly in your browser.
                </p>
              </div>

              <div className="bg-[#142032] border border-white/10 rounded-xl p-6 hover:bg-[#1e2a3d] hover:border-white/20 transition-all group">
                <div className="w-12 h-12 bg-[#0b1f3a] rounded-lg flex items-center justify-center mb-4 border border-white/5 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-secondary text-2xl">analytics</span>
                </div>
                <h3 className="text-lg font-bold text-on-surface mb-2">Real-Time Test Runners</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Instant compilation and automated unit test runners evaluate edge cases and benchmark memory consumption.
                </p>
              </div>

              <div className="bg-[#142032] border border-white/10 rounded-xl p-6 hover:bg-[#1e2a3d] hover:border-white/20 transition-all group">
                <div className="w-12 h-12 bg-[#0b1f3a] rounded-lg flex items-center justify-center mb-4 border border-white/5 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-[#ffb690] text-2xl">route</span>
                </div>
                <h3 className="text-lg font-bold text-on-surface mb-2">Structured Career Paths</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Curated curriculums taking you from foundational syntax to advanced distributed systems and cloud infrastructure.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. COURSES SECTION (LIVE FROM DB) */}
        <section id="courses-section" className="py-24 px-4 md:px-12 max-w-7xl mx-auto border-b border-white/10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/15 border border-primary/30 rounded-full text-xs font-mono text-primary mb-2">
                <span className="material-symbols-outlined text-sm">database</span>
                Live Database Catalog
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-on-surface tracking-tight">
                Explore Available Courses
              </h2>
              <p className="text-sm text-on-surface-variant max-w-2xl mt-1">
                Browse production-grade engineering courses. Click any course to enroll or view interactive lessons.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <input
                type="text"
                placeholder="Search courses, tags, topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#142032] border border-white/10 rounded-lg px-3.5 py-2 pl-9 text-xs font-mono text-on-surface focus:outline-none focus:border-primary placeholder:text-on-surface-variant/50"
              />
              <span className="material-symbols-outlined absolute left-2.5 top-2.5 text-on-surface-variant text-base">search</span>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {[
              { id: 'all', label: 'All Courses' },
              { id: 'systems', label: 'Systems & Concurrency' },
              { id: 'data', label: 'Data Structures & Algorithms' },
              { id: 'cloud', label: 'Cloud & DevOps' },
              { id: 'security', label: 'Application Security' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-primary text-[#1f314d] font-bold shadow-sm'
                    : 'bg-[#142032] border border-white/10 text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Course Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCourses.map((c) => {
              const diffColors = {
                BEGINNER: 'bg-secondary/15 text-secondary border-secondary/30',
                INTERMEDIATE: 'bg-primary/15 text-primary border-primary/30',
                ADVANCED: 'bg-[#ffb690]/15 text-[#ffb690] border-[#ffb690]/30',
              }[c.difficulty];

              return (
                <div
                  key={c.id}
                  className="bg-[#142032] border border-white/10 rounded-2xl p-5 flex flex-col justify-between hover:border-white/25 transition-all shadow-md group"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div className="w-10 h-10 rounded-xl bg-[#0b1f3a] flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                        <span className="material-symbols-outlined text-xl">
                          {c.icon || (c.category === 'systems' ? 'terminal' : c.category === 'data' ? 'data_object' : c.category === 'cloud' ? 'cloud' : 'security')}
                        </span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${diffColors}`}>
                        {c.difficulty}
                      </span>
                    </div>

                    <h3 className="font-bold text-base text-on-surface group-hover:text-primary transition-colors leading-snug">
                      {c.title}
                    </h3>

                    <p className="text-xs text-on-surface-variant line-clamp-3 leading-relaxed">
                      {c.description}
                    </p>

                    <div className="pt-2 flex items-center gap-3 text-[11px] font-mono text-on-surface-variant/80 border-t border-white/5">
                      {c.estimated_duration_hours && (
                        <span>⏱ {c.estimated_duration_hours}h</span>
                      )}
                      {c.total_lessons && (
                        <span>• 📚 {c.total_lessons} Lessons</span>
                      )}
                      {c.language && (
                        <span>• ⚙️ {c.language}</span>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
                    <div className="font-mono">
                      {c.is_free ? (
                        <span className="font-bold text-sm text-secondary">Free</span>
                      ) : (
                        <span className="font-bold text-sm text-on-surface">₹{c.price.toLocaleString()}</span>
                      )}
                    </div>

                    <button
                      onClick={() => handleProtectedAction(`/courses/${c.id}`)}
                      className="px-3.5 py-1.5 bg-[#ffb690] text-[#391400] font-bold text-xs font-mono rounded-lg hover:brightness-110 transition-all flex items-center gap-1 shadow-sm"
                    >
                      <span>Enroll</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. LEARNING PATHS SECTION */}
        <section id="paths-section" className="py-24 px-4 md:px-12 max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/15 border border-secondary/30 rounded-full text-xs font-mono text-secondary">
              <span className="material-symbols-outlined text-sm">route</span>
              Structured Engineering Roadmaps
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-on-surface tracking-tight">
              Curated Learning Paths
            </h2>
            <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
              Step-by-step career tracks taking you from fundamental mechanics to production-ready systems architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LEARNING_PATHS.map((path) => (
              <div
                key={path.id}
                className="bg-[#142032] border border-white/10 rounded-2xl p-6 space-y-5 flex flex-col justify-between hover:border-white/20 transition-all shadow-xl relative overflow-hidden group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 bg-primary-container text-on-primary-container text-[10px] font-mono font-bold rounded uppercase tracking-wider">
                      {path.badge}
                    </span>
                    <div className="flex items-center gap-3 text-xs font-mono text-on-surface-variant">
                      <span>⏱ {path.duration}</span>
                      <span>•</span>
                      <span>{path.level}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                      <span className="material-symbols-outlined text-xl">{path.icon}</span>
                    </div>
                    <h3 className="text-xl font-bold text-on-surface leading-tight">
                      {path.title}
                    </h3>
                  </div>

                  <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                    {path.description}
                  </p>

                  <div className="space-y-2 pt-2">
                    <span className="text-[10px] font-mono uppercase text-on-surface-variant font-bold tracking-wider block">
                      Target Competencies:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {path.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded bg-[#071426] border border-white/10 text-xs font-mono text-on-surface"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 bg-[#071426] rounded-xl border border-white/5 space-y-1 font-mono text-xs">
                    <div className="text-secondary font-bold flex items-center gap-1.5 text-[11px]">
                      <span className="material-symbols-outlined text-sm">military_tech</span>
                      Capstone Project:
                    </div>
                    <div className="text-on-surface">{path.capstone}</div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div className="text-xs font-mono text-on-surface-variant">
                    Authentication Required to Enroll
                  </div>
                  <button
                    onClick={() => handleProtectedAction('/advisor')}
                    className="px-4 py-2 bg-[#ffb690] text-[#391400] text-xs font-mono font-bold rounded-lg hover:brightness-110 transition-all flex items-center gap-1.5 shadow-md"
                  >
                    <span>Start Learning Path</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <PublicFooter />

      {showAuthModal && (
        <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      )}
    </>
  );
}


