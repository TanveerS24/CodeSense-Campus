'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@codesense/auth';

const NAV_ITEMS = [
  { label: 'Home', icon: 'home', href: '/dashboard' },
  { label: 'Courses', icon: 'menu_book', href: '/courses' },
  { label: 'Learning Path', icon: 'route', href: '/advisor' },
  { label: 'Practice', icon: 'code', href: '/practice' },
  { label: 'Projects', icon: 'terminal', href: '/projects' },
  { label: 'Achievements', icon: 'emoji_events', href: '/achievements' },
];

export function StudentShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, signOut } = useAuth();

  const userName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Engineer';
  const role = user?.user_metadata?.profession_role || user?.user_metadata?.role || 'DEVELOPER';
  const initials = userName.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase() || 'CS';

  return (
    <div className="min-h-screen flex bg-[#071426] text-[#d7e3fc]">
      {/* Navigation Drawer (Desktop - Fixed 280px) */}
      <nav className="hidden lg:flex flex-col p-4 bg-[#142032] fixed left-0 top-0 h-full w-[280px] border-r border-white/10 shadow-sm z-40">
        <div className="mb-8 px-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="material-symbols-outlined text-primary text-2xl group-hover:scale-110 transition-transform">terminal</span>
            <h1 className="font-bold text-xl text-primary tracking-tight">CodeSense</h1>
          </Link>
        </div>

        <ul className="flex flex-col gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-container text-on-primary-container font-semibold'
                      : 'text-on-surface-variant hover:bg-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                  >
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* User Card at bottom */}
        <div className="mt-auto px-1 space-y-2">
          <div className="flex items-center gap-3 p-3 rounded-lg border border-white/10 bg-[#1e2a3d]">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-[#1f314d] font-bold text-xs">
              {initials}
            </div>
            <div className="overflow-hidden flex-1">
              <p className="font-mono text-xs text-on-surface font-semibold truncate">{userName}</p>
              <p className="font-mono text-[11px] text-on-surface-variant/80 truncate">{role}</p>
            </div>
          </div>
          <button
            onClick={() => signOut()}
            className="w-full py-2 px-3 text-xs font-mono text-on-surface-variant hover:text-error hover:bg-error/10 rounded-lg transition-all flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">logout</span>
            Sign Out
          </button>
        </div>
      </nav>

      {/* Main Content Canvas */}
      <main className="flex-1 lg:ml-[280px] pb-24 lg:pb-0 flex flex-col min-h-screen">
        {/* Top App Bar (Desktop Minimal Context) */}
        <header className="hidden lg:flex justify-between items-center w-full px-8 h-16 bg-[#071426]/80 backdrop-blur-md sticky top-0 z-30 border-b border-white/10">
          <div className="flex items-center gap-2 text-xs font-mono text-on-surface-variant">
            <Link href="/" className="hover:text-primary transition-colors">CodeSense</Link>
            <span>/</span>
            <span className="text-on-surface capitalize">{pathname.replace('/', '') || 'Dashboard'}</span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-xs font-mono text-on-surface-variant hover:text-primary transition-colors"
            >
              Public Site &rarr;
            </Link>
          </div>
        </header>

        {/* Mobile Top App Bar */}
        <header className="lg:hidden flex justify-between items-center w-full px-4 h-16 bg-[#071426] border-b border-white/10 sticky top-0 z-30">
          <Link href="/" className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-xl">terminal</span>
            <h1 className="font-bold text-lg text-primary">CodeSense</h1>
          </Link>
          <Link href="/" className="text-xs font-mono text-on-surface-variant">
            Home &rarr;
          </Link>
        </header>

        {/* Page Content */}
        <div className="flex-1">
          {children}
        </div>
      </main>

      {/* Bottom Nav (Mobile - Fixed bottom) */}
      <nav className="lg:hidden flex justify-around items-center px-4 py-2 bg-[#142032] fixed bottom-0 w-full z-50 border-t border-white/10 shadow-lg">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center text-[11px] font-mono py-1 px-2.5 rounded-full transition-all ${
                isActive
                  ? 'bg-primary-container text-on-primary-container font-bold'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <span
                className="material-symbols-outlined text-lg"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
