'use client';

import React, { Suspense, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams, useRouter } from 'next/navigation';
import { useAuth, useUserData } from '@codesense/auth';

const STUDENT_NAV_ITEMS = [
  { label: 'Home', icon: 'home', href: '/dashboard' },
  { label: 'Courses', icon: 'menu_book', href: '/courses' },
  { label: 'Learning Path', icon: 'route', href: '/advisor' },
  { label: 'Practice', icon: 'code', href: '/practice' },
  { label: 'Projects', icon: 'terminal', href: '/projects' },
  { label: 'Achievements', icon: 'emoji_events', href: '/achievements' },
  { label: 'Hall of Fame', icon: 'workspace_premium', href: '/hall-of-fame' },
];

const ADMIN_NAV_ITEMS = [
  { label: 'Platform Overview', icon: 'dashboard', href: '/admin?tab=overview', tab: 'overview' },
  { label: 'User & Role RBAC', icon: 'group', href: '/admin?tab=users', tab: 'users' },
  { label: 'Hall of Fame & Ranks', icon: 'workspace_premium', href: '/admin?tab=hall-of-fame', tab: 'hall-of-fame' },
  { label: 'Microservice Fleet', icon: 'dns', href: '/admin?tab=services', tab: 'services' },
  { label: 'Audit Trail Logs', icon: 'history', href: '/admin?tab=audit', tab: 'audit' },
];

function NavigationContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const currentTab = searchParams ? searchParams.get('tab') : null;
  const { isAuthenticated, isLoading, signOut } = useAuth();
  const { profile } = useUserData();
  const [countdown, setCountdown] = React.useState(3);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            router.replace('/');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#071426] flex flex-col items-center justify-center space-y-4 text-[#d7e3fc]">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs font-mono text-on-surface-variant">Verifying authenticated session...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#071426] flex flex-col items-center justify-center p-6 text-[#d7e3fc] space-y-6 relative overflow-hidden">
        <div className="absolute inset-0 code-pattern opacity-20 pointer-events-none"></div>

        <div className="w-full max-w-lg bg-[#142032] border border-white/10 rounded-2xl p-8 shadow-2xl space-y-6 relative z-10 text-center flex flex-col items-center">
          {/* Warning Icon Badge */}
          <div className="w-16 h-16 rounded-2xl bg-[#ffb690]/15 border border-[#ffb690]/30 flex items-center justify-center text-[#ffb690] shadow-lg animate-bounce">
            <span className="material-symbols-outlined text-3xl">lock</span>
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-error/15 border border-error/30 rounded-full text-[11px] font-mono text-error font-bold tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-error animate-ping"></span>
              Authentication Required
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-mono tracking-tight text-on-surface">
              You need to log in to view this page
            </h2>
            <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed max-w-md mx-auto">
              This protected workspace contains live cloud IDE environments, test runners, and personalized progress.
            </p>
          </div>

          {/* Countdown Display */}
          <div className="w-full bg-[#071426] p-4 rounded-xl border border-white/5 space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center text-on-surface-variant">
              <span>Automatic Redirect</span>
              <span className="text-[#ffb690] font-bold text-sm">
                Redirecting in <span className="text-base text-primary font-black underline">{countdown}s</span>...
              </span>
            </div>

            {/* Countdown visual progress */}
            <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-primary via-secondary to-[#ffb690] h-1.5 transition-all duration-1000 ease-linear rounded-full"
                style={{ width: `${(countdown / 3) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full pt-2">
            <button
              onClick={() => router.replace('/')}
              className="flex-1 px-5 py-3 bg-[#ffb690] text-[#391400] font-bold text-xs font-mono rounded-xl hover:brightness-110 shadow-lg flex items-center justify-center gap-2 transition-all"
            >
              <span className="material-symbols-outlined text-base">login</span>
              Log In Now
            </button>
            <button
              onClick={() => router.replace('/')}
              className="px-5 py-3 bg-surface-variant border border-white/10 text-on-surface hover:bg-white/10 font-mono text-xs font-semibold rounded-xl transition-all"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const userName = profile.fullName;
  const role = profile.role;
  const initials = profile.initials;
  const isAdmin = role === 'SUPER_ADMIN' || role === 'ADMIN';

  const navItems = isAdmin ? ADMIN_NAV_ITEMS : STUDENT_NAV_ITEMS;

  return (
    <div className="min-h-screen flex bg-[#071426] text-[#d7e3fc]">
      {/* Navigation Drawer (Desktop - Fixed 280px matching Stitch) */}
      <nav className="hidden lg:flex flex-col p-4 bg-[#142032] fixed left-0 top-0 h-full w-[280px] border-r border-white/10 shadow-sm z-40">
        <div className="mb-8 px-3 flex items-center justify-between">
          <Link href={isAdmin ? '/admin' : '/dashboard'} className="flex items-center gap-2 group">
            <span className="material-symbols-outlined text-primary text-2xl group-hover:scale-110 transition-transform">
              {isAdmin ? 'admin_panel_settings' : 'terminal'}
            </span>
            <div>
              <h1 className="font-bold text-xl text-primary tracking-tight">CodeSense</h1>
              {isAdmin && (
                <span className="text-[10px] font-mono text-on-surface-variant/70 tracking-widest block uppercase">
                  Control Center
                </span>
              )}
            </div>
          </Link>
          {isAdmin && (
            <span className="px-2 py-0.5 rounded bg-error/15 text-error border border-error/30 text-[10px] font-mono font-bold tracking-wider">
              {role}
            </span>
          )}
        </div>

        <div className="flex-1 overflow-y-auto space-y-6">
          <div>
            <span className="px-4 text-[10px] font-mono text-on-surface-variant/70 uppercase tracking-widest font-semibold block mb-2">
              {isAdmin ? 'Administration' : 'Student Navigation'}
            </span>
            <ul className="flex flex-col gap-1.5">
              {navItems.map((item: any) => {
                const isActive = isAdmin
                  ? pathname === '/admin' && (currentTab === item.tab || (!currentTab && item.tab === 'overview'))
                  : pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                        isActive
                          ? isAdmin
                            ? 'bg-error/20 text-error border border-error/30 font-semibold'
                            : 'bg-primary-container text-on-primary-container font-semibold'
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
          </div>
        </div>

        {/* User Card at bottom */}
        <div className="mt-auto px-1 space-y-2">
          <div className="flex items-center gap-3 p-3 rounded-lg border border-white/10 bg-[#1e2a3d]">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
              isAdmin ? 'bg-error text-white' : 'bg-primary text-[#1f314d]'
            }`}>
              {initials}
            </div>
            <div className="overflow-hidden flex-1">
              <p className="font-mono text-xs text-on-surface font-semibold truncate">{userName}</p>
              <p className={`font-mono text-[11px] truncate font-medium ${
                isAdmin ? 'text-error' : 'text-on-surface-variant/80'
              }`}>
                {role}
              </p>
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
        {/* Top App Bar */}
        <header className="hidden lg:flex justify-between items-center w-full px-8 h-16 bg-[#071426]/80 backdrop-blur-md sticky top-0 z-30 border-b border-white/10">
          <div className="flex items-center gap-3">
            {isAdmin ? (
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-error/15 text-error border border-error/30">
                  ADMIN ENVIRONMENT
                </span>
                <span className="text-xs font-mono text-on-surface-variant">
                  • 15 Core Services Synced
                </span>
              </div>
            ) : (
              <span className="text-xs font-mono text-on-surface-variant">
                CodeSense Student Learning Portal
              </span>
            )}
          </div>

          <div className="flex items-center gap-4">
            <button className="text-on-surface-variant hover:text-primary transition-colors relative p-1.5 rounded-lg hover:bg-white/5">
              <span className="material-symbols-outlined text-[20px]">notifications</span>
              <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
            </button>
            <a
              href="http://localhost:3000"
              className="text-xs font-mono text-on-surface-variant hover:text-primary transition-colors"
            >
              Public Site &rarr;
            </a>
          </div>
        </header>

        {/* Mobile Top App Bar */}
        <header className="lg:hidden flex justify-between items-center w-full px-4 h-16 bg-[#071426] border-b border-white/10 sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-xl">
              {isAdmin ? 'admin_panel_settings' : 'terminal'}
            </span>
            <h1 className="font-bold text-lg text-primary">CodeSense {isAdmin && 'Admin'}</h1>
          </div>
          <button className="text-on-surface-variant hover:text-primary">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </header>

        {/* Page Content */}
        <div className="flex-1">
          {children}
        </div>
      </main>

      {/* Bottom Nav (Mobile - Fixed bottom) */}
      <nav className="lg:hidden flex justify-around items-center px-4 py-2 bg-[#142032] fixed bottom-0 w-full z-50 border-t border-white/10 shadow-lg">
        {navItems.slice(0, 4).map((item: any) => {
          const isActive = isAdmin
            ? pathname === '/admin' && (currentTab === item.tab || (!currentTab && item.tab === 'overview'))
            : pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center text-[11px] font-mono py-1 px-2.5 rounded-full transition-all ${
                isActive
                  ? isAdmin
                    ? 'bg-error/20 text-error font-bold'
                    : 'bg-primary-container text-on-primary-container font-bold'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <span
                className="material-symbols-outlined text-lg"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              <span className="truncate max-w-[70px]">{item.label.split(' ')[0]}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export function StudentShell({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#071426]" />}>
      <NavigationContent>{children}</NavigationContent>
    </Suspense>
  );
}

