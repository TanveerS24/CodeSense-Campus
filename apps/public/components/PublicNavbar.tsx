'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@codesense/auth';
import { AuthModal } from './AuthModal';

export function PublicNavbar() {
  const pathname = usePathname();
  const { isAuthenticated, user, signOut } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  const userName = user?.user_metadata?.full_name || user?.email || 'Student';

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Courses', href: '/courses' },
    { label: 'Learning Paths', href: '/learning-paths' },
    { label: 'Hall of Fame', href: '/hall-of-fame' },
  ];

  return (
    <>
      <header className="bg-surface sticky top-0 z-50 border-b border-white/10">
        <div className="flex justify-between items-center w-full px-4 md:px-12 max-w-7xl mx-auto h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <span className="material-symbols-outlined text-primary text-2xl group-hover:scale-110 transition-transform">terminal</span>
            <span className="font-bold text-xl text-primary tracking-tight">CodeSense</span>
          </Link>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium pb-1 transition-colors ${
                    isActive
                      ? 'text-primary font-semibold border-b-2 border-primary'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Action */}
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline text-xs font-mono text-on-surface-variant">
                  {userName}
                </span>
                <Link
                  href="/dashboard"
                  className="px-4 py-2 bg-primary-container text-on-primary-container rounded-lg text-xs font-semibold hover:bg-surface-variant transition-all"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => signOut()}
                  className="text-xs text-on-surface-variant hover:text-error transition-colors"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="bg-[#ffb690] text-[#391400] font-semibold text-xs px-5 py-2.5 rounded-lg hover:brightness-110 transition-all shadow-sm"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </header>

      {showAuthModal && (
        <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      )}
    </>
  );
}
