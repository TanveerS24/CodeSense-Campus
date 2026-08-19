/**
 * CodeSense Academy — Auth Provider (React Context)
 *
 * Provides authentication state to the component tree.
 * Listens for Supabase auth state changes and updates context.
 */
'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { User, Session, AuthError } from '@supabase/supabase-js';
import { getSupabaseBrowserClient } from './supabase-client';

export interface AuthState {
  user: User | null;
  session: Session | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export interface SignUpMetadata {
  fullName: string;
  role?: string;
  city?: string;
  state?: string;
  country?: string;
  goal?: string;
}

export interface AuthActions {
  signInWithEmail: (email: string, password: string) => Promise<{ error: AuthError | null }>;
  signUpWithEmail: (
    email: string,
    password: string,
    metadataOrName: string | SignUpMetadata,
  ) => Promise<{ error: AuthError | null; user?: User | null }>;
  signInWithGoogle: () => Promise<{ error: AuthError | null }>;
  signInWithGitHub: () => Promise<{ error: AuthError | null }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: AuthError | null }>;
  updateUserMetadata: (metadata: Partial<SignUpMetadata>) => Promise<{ error: AuthError | null; user: User | null }>;
}

export interface UserProfileInfo {
  fullName: string;
  firstName: string;
  role: string;
  goal: string;
  city: string;
  state: string;
  country: string;
  location: string;
  email: string;
  initials: string;
  createdAt: string;
}

export function resolveUserProfile(user: User | null): UserProfileInfo {
  if (!user) {
    return {
      fullName: 'Engineer',
      firstName: 'Engineer',
      role: 'STUDENT',
      goal: '',
      city: '',
      state: '',
      country: '',
      location: '',
      email: '',
      initials: 'CS',
      createdAt: '',
    };
  }

  const meta = user.user_metadata || {};
  const email = user.email || '';
  const fullName =
    meta.full_name ||
    meta.fullName ||
    meta.name ||
    meta.preferred_username ||
    (email ? email.split('@')[0] : 'Engineer');

  const firstName = fullName.split(' ')[0] || 'Engineer';
  const role = meta.profession_role || meta.role || 'STUDENT';
  const goal = meta.goal || '';
  const city = meta.city || '';
  const state = meta.state || '';
  const country = meta.country || '';
  const location = [city, state, country].filter(Boolean).join(', ');
  
  const initials =
    fullName
      .split(' ')
      .map((n: string) => n[0])
      .filter(Boolean)
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'CS';

  return {
    fullName,
    firstName,
    role,
    goal,
    city,
    state,
    country,
    location,
    email,
    initials,
    createdAt: user.created_at || '',
  };
}

export type AuthContextType = AuthState & AuthActions;

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const supabase = getSupabaseBrowserClient();

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session: s } }) => {
      setSession(s);
      setUser(s?.user ?? null);
      setIsLoading(false);
    });

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, s) => {
        setSession(s);
        setUser(s?.user ?? null);
        setIsLoading(false);
      },
    );

    return () => subscription.unsubscribe();
  }, [supabase]);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error };
  }, [supabase]);

  const signUpWithEmail = useCallback(
    async (email: string, password: string, metadataOrName: string | SignUpMetadata) => {
      const meta = typeof metadataOrName === 'string' ? { fullName: metadataOrName } : metadataOrName;

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: meta.fullName,
            role: meta.role || 'STUDENT',
            profession_role: meta.role || 'STUDENT',
            city: meta.city || '',
            state: meta.state || '',
            country: meta.country || '',
            goal: meta.goal || '',
          },
        },
      });

      if (error) {
        return { error, user: null };
      }

      // Supabase anti-enumeration protection returns an empty identities array when user already exists
      if (data.user && data.user.identities && data.user.identities.length === 0) {
        return {
          error: {
            name: 'AuthApiError',
            message: 'An account with this email already exists. Please sign in.',
            status: 400,
          } as AuthError,
          user: null,
        };
      }

      return { error: null, user: data.user };
    },
    [supabase],
  );

  const signInWithGoogle = useCallback(async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    return { error };
  }, [supabase]);

  const signInWithGitHub = useCallback(async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    return { error };
  }, [supabase]);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
  }, [supabase]);

  const resetPassword = useCallback(async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`,
    });
    return { error };
  }, [supabase]);

  const updateUserMetadata = useCallback(
    async (metadata: Partial<SignUpMetadata>) => {
      const dataToUpdate: Record<string, any> = {};
      if (metadata.fullName !== undefined) dataToUpdate.full_name = metadata.fullName;
      if (metadata.role !== undefined) {
        dataToUpdate.role = metadata.role;
        dataToUpdate.profession_role = metadata.role;
      }
      if (metadata.goal !== undefined) dataToUpdate.goal = metadata.goal;
      if (metadata.city !== undefined) dataToUpdate.city = metadata.city;
      if (metadata.state !== undefined) dataToUpdate.state = metadata.state;
      if (metadata.country !== undefined) dataToUpdate.country = metadata.country;

      const { data, error } = await supabase.auth.updateUser({
        data: dataToUpdate,
      });

      if (data?.user) {
        setUser(data.user);
      }

      return { error, user: data?.user ?? null };
    },
    [supabase],
  );

  const value: AuthContextType = {
    user,
    session,
    isLoading,
    isAuthenticated: !!session,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    signInWithGitHub,
    signOut,
    resetPassword,
    updateUserMetadata,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
