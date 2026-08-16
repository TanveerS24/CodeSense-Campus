'use client';

import React, { useState } from 'react';
import { PublicNavbar } from '../../components/PublicNavbar';
import { PublicFooter } from '../../components/PublicFooter';
import { AuthModal } from '../../components/AuthModal';
import { useAuth } from '@codesense/auth';

const ALL_COURSES = [
  {
    id: 'c1111111-1111-1111-1111-111111111111',
    slug: 'advanced-rust-systems',
    title: 'Advanced Rust Concepts & Systems Architecture',
    description: 'Master memory safety, lifetimes, and high-performance concurrent systems programming in Rust.',
    category: 'systems',
    difficulty: 'ADVANCED',
    tags: ['Rust', 'Systems', 'Concurrency'],
    icon: 'terminal',
    is_free: false,
    price: 1999,
  },
  {
    id: 'c2222222-2222-2222-2222-222222222222',
    slug: 'advanced-data-structures',
    title: 'Advanced Data Structures & Algorithmic Patterns',
    description: 'Dive deep into trees, graphs, network flow, and complex algorithmic patterns.',
    category: 'data',
    difficulty: 'INTERMEDIATE',
    tags: ['C++', 'Python', 'Algorithms'],
    icon: 'data_object',
    is_free: true,
    price: 0,
  },
  {
    id: 'c3333333-3333-3333-3333-333333333333',
    slug: 'introduction-to-aws-cloud',
    title: 'Introduction to AWS & Cloud Infrastructure',
    description: 'Learn the core services needed to deploy scalable cloud applications on AWS.',
    category: 'cloud',
    difficulty: 'BEGINNER',
    tags: ['AWS', 'DevOps', 'Terraform'],
    icon: 'cloud',
    is_free: false,
    price: 1499,
  },
  {
    id: 'c4444444-4444-4444-4444-444444444444',
    slug: 'web-application-security',
    title: 'Web Application Security & Offensive Defense',
    description: 'Identify and mitigate common security vulnerabilities in modern web applications.',
    category: 'security',
    difficulty: 'ADVANCED',
    tags: ['Security', 'JavaScript', 'OWASP'],
    icon: 'security',
    is_free: false,
    price: 2499,
  }
];

export default function CoursesPage() {
  const { isAuthenticated } = useAuth();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [showAuthModal, setShowAuthModal] = useState(false);

  const filteredCourses = ALL_COURSES.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.description.toLowerCase().includes(search.toLowerCase()) ||
      course.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || course.difficulty === selectedDifficulty;

    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const handleEnrollClick = (course: typeof ALL_COURSES[0]) => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
    } else {
      window.location.href = `http://localhost:3001/courses/${course.id}/learn`;
    }
  };

  return (
    <>
      <PublicNavbar />

      <main className="flex-grow py-12 px-4 md:px-12 max-w-7xl mx-auto w-full">
        {/* Header matching Stitch "All Courses" screen */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold text-on-surface mb-2 tracking-tight">
            Explore Courses &amp; Curriculums
          </h1>
          <p className="text-sm text-on-surface-variant max-w-2xl">
            Hands-on courses designed by senior engineers. Learn systems programming, cloud architecture, and security through real code execution.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="bg-[#142032] border border-white/10 rounded-xl p-4 mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
          {/* Search */}
          <div className="relative w-full md:w-80">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">
              search
            </span>
            <input
              type="text"
              placeholder="Search courses, tags..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#0f1c2e] border border-white/10 rounded-lg pl-9 pr-4 py-2 text-xs font-mono text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-[#ffb690]"
            />
          </div>

          {/* Categories & Difficulty */}
          <div className="flex items-center gap-3 flex-wrap w-full md:w-auto">
            <div className="flex items-center gap-1">
              {['all', 'systems', 'data', 'cloud', 'security'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all capitalize ${
                    selectedCategory === cat
                      ? 'bg-primary-container text-on-primary-container font-semibold border border-primary/20'
                      : 'text-on-surface-variant hover:bg-[#1e2a3d]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="h-4 w-px bg-white/10 hidden md:block"></div>

            <div className="flex items-center gap-1">
              {['all', 'BEGINNER', 'INTERMEDIATE', 'ADVANCED'].map((diff) => (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`px-2 py-1 rounded text-[11px] font-mono transition-all ${
                    selectedDifficulty === diff
                      ? 'bg-tertiary/20 text-[#ffb690] font-semibold border border-tertiary/30'
                      : 'text-on-surface-variant hover:bg-[#1e2a3d]'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-[#142032] border border-white/10 rounded-xl p-5 hover:border-white/20 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="material-symbols-outlined text-primary text-3xl group-hover:scale-110 transition-transform">
                    {course.icon}
                  </span>
                  <span className={`font-mono text-[11px] px-2 py-0.5 rounded font-semibold ${
                    course.difficulty === 'ADVANCED' ? 'bg-tertiary/10 text-tertiary' :
                    course.difficulty === 'INTERMEDIATE' ? 'bg-primary/10 text-primary' :
                    'bg-secondary/10 text-secondary'
                  }`}>
                    {course.difficulty}
                  </span>
                </div>

                <h3 className="font-bold text-base text-on-surface mb-2 group-hover:text-primary transition-colors">
                  {course.title}
                </h3>
                <p className="text-xs text-on-surface-variant mb-4 leading-relaxed">
                  {course.description}
                </p>

                <div className="flex gap-1.5 flex-wrap mb-4">
                  {course.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-[#0f1c2e] rounded text-[11px] font-mono text-on-surface-variant border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="block text-[10px] font-mono text-on-surface-variant/70 uppercase">Price</span>
                  <span className="font-bold text-base text-on-surface">
                    {course.is_free ? <span className="text-secondary">Free</span> : `₹${course.price}`}
                  </span>
                </div>

                <button
                  onClick={() => handleEnrollClick(course)}
                  className="bg-[#ffb690] text-[#391400] font-bold text-xs px-4 py-2 rounded-lg hover:brightness-110 transition-all flex items-center gap-1.5"
                >
                  {course.is_free ? 'Start Learning' : 'Enroll Now'}
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <PublicFooter />

      {showAuthModal && (
        <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      )}
    </>
  );
}
