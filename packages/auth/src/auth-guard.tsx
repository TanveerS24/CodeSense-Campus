/**
 * CodeSense Academy — Auth Guard Component
 *
 * Protects routes that require authentication.
 * Redirects unauthenticated users to the sign-in page.
 */
'use client';

import React from 'react';
import { useAuth } from './auth-provider';

interface AuthGuardProps {
  children: React.ReactNode;
  /** URL to redirect to when not authenticated */
  redirectTo?: string;
  /** Optional required roles */
  requiredRoles?: string[];
  /** Component to show while loading */
  fallback?: React.ReactNode;
}

export function AuthGuard({
  children,
  redirectTo = '/',
  requiredRoles,
  fallback,
}: AuthGuardProps) {
  const { isAuthenticated, isLoading, user } = useAuth();
  const [countdown, setCountdown] = React.useState(3);

  React.useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            if (typeof window !== 'undefined') {
              window.location.href = redirectTo;
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isAuthenticated, isLoading, redirectTo]);

  if (isLoading) {
    return fallback ? <>{fallback}</> : (
      <div className="min-h-screen bg-[#071426] flex flex-col items-center justify-center space-y-4 text-[#d7e3fc]">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs font-mono text-on-surface-variant">Verifying access...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#071426] flex flex-col items-center justify-center p-6 text-[#d7e3fc] space-y-6">
        <div className="w-full max-w-lg bg-[#142032] border border-white/10 rounded-2xl p-8 shadow-2xl space-y-6 text-center flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-[#ffb690]/15 border border-[#ffb690]/30 flex items-center justify-center text-[#ffb690] shadow-lg animate-bounce">
            <span className="material-symbols-outlined text-3xl">lock</span>
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-error/15 border border-error/30 rounded-full text-[11px] font-mono text-error font-bold uppercase">
              Authentication Required
            </div>
            <h2 className="text-2xl font-bold font-mono tracking-tight text-on-surface">
              You need to log in to view this page
            </h2>
            <p className="text-xs text-on-surface-variant max-w-md mx-auto">
              This protected resource requires an active developer account.
            </p>
          </div>

          <div className="w-full bg-[#071426] p-4 rounded-xl border border-white/5 space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center text-on-surface-variant">
              <span>Automatic Redirect</span>
              <span className="text-[#ffb690] font-bold">
                Redirecting in <span className="text-primary font-black underline">{countdown}s</span>...
              </span>
            </div>
            <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-primary to-[#ffb690] h-1.5 transition-all duration-1000 ease-linear rounded-full"
                style={{ width: `${(countdown / 3) * 100}%` }}
              ></div>
            </div>
          </div>

          <button
            onClick={() => { window.location.href = redirectTo; }}
            className="w-full px-5 py-3 bg-[#ffb690] text-[#391400] font-bold text-xs font-mono rounded-xl hover:brightness-110 shadow-lg"
          >
            Log In Now &rarr;
          </button>
        </div>
      </div>
    );
  }

  // Check role if required (roles come from user metadata or backend)
  if (requiredRoles && requiredRoles.length > 0) {
    const userRole = user?.user_metadata?.role as string | undefined;
    if (!userRole || !requiredRoles.includes(userRole)) {
      return (
        <div style={{ padding: '48px', textAlign: 'center' }}>
          <h2>Access Denied</h2>
          <p>You do not have permission to access this page.</p>
        </div>
      );
    }
  }

  return <>{children}</>;
}
