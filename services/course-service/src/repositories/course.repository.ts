/**
 * CodeSense Academy — Course Repository
 * Manages courses, modules, lessons, and curriculum data.
 */
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type { Course, Module, Lesson, PaginationParams } from '@codesense/types';

const INITIAL_COURSES: Course[] = [
  {
    id: 'c1111111-1111-1111-1111-111111111111',
    slug: 'advanced-rust-systems',
    title: 'Advanced Rust Concepts & Systems Architecture',
    description: 'Master memory safety, the borrow checker, concurrent systems programming, lifetimes, smart pointers, and interior mutability with real-world low-latency systems.',
    short_description: 'Master memory safety, lifetimes, and high-performance concurrent systems programming in Rust.',
    thumbnail_url: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&auto=format&fit=crop&q=60',
    instructor_id: 'inst-001',
    category: 'systems',
    tags: ['Rust', 'Systems', 'Concurrency', 'Memory Safety'],
    difficulty: 'ADVANCED',
    language: 'Rust',
    status: 'PUBLISHED',
    is_free: false,
    price: 1999,
    currency: 'INR',
    estimated_duration_hours: 32,
    total_lessons: 48,
    total_modules: 12,
    prerequisites: ['Basic Rust Syntax', 'Data Structures Basics'],
    learning_outcomes: [
      'Master the Rust Borrow Checker and Lifetimes',
      'Implement custom Smart Pointers & Lock-Free Data Structures',
      'Build asynchronous, actor-based network services with Tokio',
      'Profile and optimize memory layouts with zero-cost abstractions'
    ],
    created_at: '2026-01-10T00:00:00Z',
    updated_at: '2026-01-10T00:00:00Z',
    published_at: '2026-01-15T00:00:00Z',
  },
  {
    id: 'c2222222-2222-2222-2222-222222222222',
    slug: 'advanced-data-structures',
    title: 'Advanced Data Structures & Algorithmic Patterns',
    description: 'Dive deep into red-black trees, segment trees, graphs, network flow, dynamic programming state optimizations, and cache-friendly data structures in C++ and Python.',
    short_description: 'Dive deep into trees, graphs, network flow, and complex algorithmic patterns.',
    thumbnail_url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60',
    instructor_id: 'inst-002',
    category: 'data',
    tags: ['Algorithms', 'Data Structures', 'C++', 'Python'],
    difficulty: 'INTERMEDIATE',
    language: 'C++',
    status: 'PUBLISHED',
    is_free: true,
    price: 0,
    currency: 'INR',
    estimated_duration_hours: 24,
    total_lessons: 36,
    total_modules: 8,
    prerequisites: ['Basic programming in C++ or Python'],
    learning_outcomes: [
      'Implement self-balancing binary search trees and Fenwick trees',
      'Solve NP-hard problems using approximation algorithms',
      'Master graph theory: Dijkstra, Tarjan SCC, Maximum Flow',
    ],
    created_at: '2026-01-12T00:00:00Z',
    updated_at: '2026-01-12T00:00:00Z',
    published_at: '2026-01-18T00:00:00Z',
  },
  {
    id: 'c3333333-3333-3333-3333-333333333333',
    slug: 'introduction-to-aws-cloud',
    title: 'Introduction to AWS & Cloud Infrastructure',
    description: 'Learn the core services needed to architect, deploy, and scale resilient cloud applications on AWS: VPC, EC2, ECS, Lambda, S3, and CloudFront with Terraform.',
    short_description: 'Learn the core services needed to deploy scalable cloud applications on AWS.',
    thumbnail_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=60',
    instructor_id: 'inst-003',
    category: 'cloud',
    tags: ['AWS', 'DevOps', 'Cloud', 'Terraform'],
    difficulty: 'BEGINNER',
    language: 'Cloud / HCL',
    status: 'PUBLISHED',
    is_free: false,
    price: 1499,
    currency: 'INR',
    estimated_duration_hours: 18,
    total_lessons: 24,
    total_modules: 6,
    prerequisites: ['Basic command line familiarity'],
    learning_outcomes: [
      'Design secure Multi-AZ VPC architectures',
      'Deploy containerized workloads with Amazon ECS & Fargate',
      'Manage Infrastructure as Code with Terraform and CI/CD'
    ],
    created_at: '2026-01-20T00:00:00Z',
    updated_at: '2026-01-20T00:00:00Z',
    published_at: '2026-01-25T00:00:00Z',
  },
  {
    id: 'c4444444-4444-4444-4444-444444444444',
    slug: 'web-application-security',
    title: 'Web Application Security & Offensive Defense',
    description: 'Identify, exploit, and mitigate common vulnerabilities in modern web applications. Deep dive into OWASP Top 10, JWT security, OAuth pitfalls, CSRF, and SSRF.',
    short_description: 'Identify and mitigate common security vulnerabilities in modern web applications.',
    thumbnail_url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=60',
    instructor_id: 'inst-004',
    category: 'security',
    tags: ['Security', 'AppSec', 'JavaScript', 'OWASP'],
    difficulty: 'ADVANCED',
    language: 'JavaScript / Python',
    status: 'PUBLISHED',
    is_free: false,
    price: 2499,
    currency: 'INR',
    estimated_duration_hours: 28,
    total_lessons: 32,
    total_modules: 7,
    prerequisites: ['Full Stack Web Development familiarity'],
    learning_outcomes: [
      'Perform thorough vulnerability assessments on web backends',
      'Harden authentication and session flows against tampering',
      'Implement robust Content Security Policies and rate limiters'
    ],
    created_at: '2026-02-01T00:00:00Z',
    updated_at: '2026-02-01T00:00:00Z',
    published_at: '2026-02-05T00:00:00Z',
  }
];

const INITIAL_MODULES: Record<string, Module[]> = {
  'c1111111-1111-1111-1111-111111111111': [
    {
      id: 'm1',
      course_id: 'c1111111-1111-1111-1111-111111111111',
      title: 'Module 1: Foundations of Memory Safety',
      description: 'Stack vs Heap, RAII, and the philosophy behind Rust memory semantics.',
      order: 1,
      total_lessons: 4,
      estimated_duration_minutes: 120,
      created_at: '2026-01-10T00:00:00Z',
      updated_at: '2026-01-10T00:00:00Z',
    },
    {
      id: 'm2',
      course_id: 'c1111111-1111-1111-1111-111111111111',
      title: 'Module 2: Ownership, Moves, and Copies',
      description: 'Understanding affine type systems and copy vs clone semantics.',
      order: 2,
      total_lessons: 4,
      estimated_duration_minutes: 150,
      created_at: '2026-01-10T00:00:00Z',
      updated_at: '2026-01-10T00:00:00Z',
    },
    {
      id: 'm3',
      course_id: 'c1111111-1111-1111-1111-111111111111',
      title: 'Module 3: References and the Borrow Checker',
      description: 'Aliasing XOR Mutability rules, non-lexical lifetimes, and reborrowing.',
      order: 3,
      total_lessons: 4,
      estimated_duration_minutes: 180,
      created_at: '2026-01-10T00:00:00Z',
      updated_at: '2026-01-10T00:00:00Z',
    },
    {
      id: 'm4',
      course_id: 'c1111111-1111-1111-1111-111111111111',
      title: 'Module 4: Memory Safety & Ownership (Deep Dive)',
      description: 'Lifetimes, smart pointers (Box, Rc, Arc), and interior mutability (RefCell, Mutex).',
      order: 4,
      total_lessons: 4,
      estimated_duration_minutes: 200,
      created_at: '2026-01-10T00:00:00Z',
      updated_at: '2026-01-10T00:00:00Z',
    }
  ]
};

const INITIAL_LESSONS: Record<string, Lesson[]> = {
  'm4': [
    {
      id: 'l4-1',
      module_id: 'm4',
      course_id: 'c1111111-1111-1111-1111-111111111111',
      title: 'Understanding Lifetime Annotations',
      description: 'How the compiler verifies cross-scope references without runtime overhead.',
      type: 'TEXT',
      content: `# Understanding Lifetime Annotations in Rust\n\nLifetimes in Rust ensure that references are valid for as long as we need them to be. Every reference in Rust has a *lifetime*, which is the scope for which that reference is valid.\n\n\`\`\`rust\nfn longest<'a>(x: &'a str, y: &'a str) -> &'a str {\n    if x.len() > y.len() {\n        x\n    } else {\n        y\n    }\n}\n\`\`\`\n\nNotice that the return reference is bounded by the shorter of the two parameters.`,
      video_url: null,
      order: 1,
      estimated_duration_minutes: 25,
      is_preview: true,
      resources: [],
      created_at: '2026-01-10T00:00:00Z',
      updated_at: '2026-01-10T00:00:00Z',
    },
    {
      id: 'l4-2',
      module_id: 'm4',
      course_id: 'c1111111-1111-1111-1111-111111111111',
      title: 'Smart Pointers: Box<T> and Rc<T>',
      description: 'Heap allocation and reference-counted shared ownership.',
      type: 'CHALLENGE',
      content: `# Building a Recursive Tree with Box<T>\n\nSolve the challenge in the workspace editor to construct a recursive binary tree using Box smart pointers.`,
      video_url: null,
      order: 2,
      estimated_duration_minutes: 30,
      is_preview: false,
      resources: [],
      created_at: '2026-01-10T00:00:00Z',
      updated_at: '2026-01-10T00:00:00Z',
    }
  ]
};

export class CourseRepository {
  public client: SupabaseClient;

  constructor() {
    const url = process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || 'placeholder-service-key';
    this.client = createClient(url, key, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  }

  async listCourses(params?: PaginationParams & { category?: string; difficulty?: string; search?: string }): Promise<Course[]> {
    let list = [...INITIAL_COURSES];

    if (params?.category) {
      list = list.filter(c => c.category.toLowerCase() === params.category!.toLowerCase());
    }
    if (params?.difficulty) {
      list = list.filter(c => c.difficulty.toLowerCase() === params.difficulty!.toLowerCase());
    }
    if (params?.search) {
      const q = params.search.toLowerCase();
      list = list.filter(c => c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q) || c.tags.some(t => t.toLowerCase().includes(q)));
    }

    return list;
  }

  async getCourseById(id: string): Promise<Course | null> {
    return INITIAL_COURSES.find(c => c.id === id) || null;
  }

  async getCourseBySlug(slug: string): Promise<Course | null> {
    return INITIAL_COURSES.find(c => c.slug === slug) || null;
  }

  async getModulesByCourseId(courseId: string): Promise<Module[]> {
    return INITIAL_MODULES[courseId] || [];
  }

  async getLessonsByModuleId(moduleId: string): Promise<Lesson[]> {
    return INITIAL_LESSONS[moduleId] || [];
  }

  async getLessonById(lessonId: string): Promise<Lesson | null> {
    for (const lessons of Object.values(INITIAL_LESSONS)) {
      const found = lessons.find(l => l.id === lessonId);
      if (found) return found;
    }
    return null;
  }
}
