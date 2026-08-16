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
  redirectTo = '/auth/signin',
  requiredRoles,
  fallback,
}: AuthGuardProps) {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return fallback ? <>{fallback}</> : null;
  }

  if (!isAuthenticated) {
    // In Next.js App Router, use redirect() or router.push()
    // This component provides the guard logic; the app handles navigation
    if (typeof window !== 'undefined') {
      const returnUrl = encodeURIComponent(window.location.pathname + window.location.search);
      window.location.href = `${redirectTo}?returnUrl=${returnUrl}`;
    }
    return null;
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
