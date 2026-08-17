import React from 'react';
import Link from 'next/link';

export function PublicFooter() {
  return (
    <footer className="bg-[#030e20] text-on-surface-variant border-t border-white/10 mt-auto">
      <div className="w-full py-12 px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto">
        <div className="flex flex-col gap-3 col-span-1 md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-2xl">terminal</span>
            <span className="font-bold text-xl text-primary">CodeSense</span>
          </div>
          <p className="text-on-surface-variant text-sm max-w-sm">
            Elevating technical education through interactive, high-performance environments. Learn, practice, and build systems from day one.
          </p>
          <p className="text-on-surface-variant/60 text-xs mt-auto pt-4">
            © 2026 CodeSense Academy. Technical Excellence.
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          <h4 className="font-bold text-on-surface text-sm mb-1">Platform</h4>
          <Link href="/courses" className="text-sm text-on-surface-variant hover:text-primary transition-colors">
            All Courses
          </Link>
          <Link href="/learning-paths" className="text-sm text-on-surface-variant hover:text-primary transition-colors">
            Learning Paths
          </Link>
          <Link href="/hall-of-fame" className="text-sm text-on-surface-variant hover:text-primary transition-colors">
            Hall of Fame
          </Link>
          <Link href="/referrals" className="text-sm text-on-surface-variant hover:text-primary transition-colors">
            Referral Program
          </Link>
        </div>

        <div className="flex flex-col gap-2.5">
          <h4 className="font-bold text-on-surface text-sm mb-1">Legal & Support</h4>
          <Link href="/terms" className="text-sm text-on-surface-variant hover:text-primary transition-colors">
            Terms of Service
          </Link>
          <Link href="/privacy" className="text-sm text-on-surface-variant hover:text-primary transition-colors">
            Privacy Policy
          </Link>
          <Link href="/contact" className="text-sm text-on-surface-variant hover:text-primary transition-colors">
            Contact Support
          </Link>
        </div>
      </div>
    </footer>
  );
}
