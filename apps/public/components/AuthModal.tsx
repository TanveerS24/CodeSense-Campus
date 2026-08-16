'use client';

import React, { useState } from 'react';
import { useAuth } from '@codesense/auth';

export function AuthModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { signInWithEmail, signUpWithEmail, signInWithGoogle, signInWithGitHub } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (isSignUp) {
      const res = await signUpWithEmail(email, password, fullName);
      if (res.error) {
        setError(res.error.message);
      } else {
        onClose();
        window.location.href = 'http://localhost:3001/dashboard';
      }
    } else {
      const res = await signInWithEmail(email, password);
      if (res.error) {
        setError(res.error.message);
      } else {
        onClose();
        window.location.href = 'http://localhost:3001/dashboard';
      }
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md mx-4 bg-[#142032] border border-white/10 rounded-xl shadow-2xl p-8 z-10">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-2xl">terminal</span>
            <h3 className="font-bold text-lg text-on-surface">
              {isSignUp ? 'Create your Account' : 'Welcome to CodeSense'}
            </h3>
          </div>
          <button onClick={onClose} className="text-on-surface-variant hover:text-on-surface">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded bg-error/10 border border-error/30 text-error text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isSignUp && (
            <div>
              <label className="block text-xs font-mono text-on-surface-variant mb-1">Full Name</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-[#0f1c2e] border border-white/10 rounded-lg px-3.5 py-2 text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:border-[#ffb690] focus:outline-none"
                placeholder="Tanveer Singh"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-mono text-on-surface-variant mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#0f1c2e] border border-white/10 rounded-lg px-3.5 py-2 text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:border-[#ffb690] focus:outline-none"
              placeholder="developer@example.com"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-on-surface-variant mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#0f1c2e] border border-white/10 rounded-lg px-3.5 py-2 text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:border-[#ffb690] focus:outline-none"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 bg-[#ffb690] text-[#391400] font-bold text-sm py-2.5 rounded-lg hover:brightness-110 transition-all flex justify-center items-center gap-2 disabled:opacity-50"
          >
            {loading && <span className="material-symbols-outlined text-sm animate-spin">progress_activity</span>}
            {isSignUp ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
          <span className="relative bg-[#142032] px-3 text-xs text-on-surface-variant font-mono">OR CONTINUE WITH</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => signInWithGoogle()}
            className="flex items-center justify-center gap-2 py-2 px-3 bg-[#1e2a3d] hover:bg-[#293549] border border-white/10 rounded-lg text-xs text-on-surface font-medium transition-all"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"/>
              <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"/>
              <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15.2s.7 5.5 1.9 7.9l3.7-2.9z"/>
              <path fill="#34A853" d="M12 23.5c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.3L1.9 16.4C3.7 20.1 7.5 23.5 12 23.5z"/>
            </svg>
            Google
          </button>

          <button
            onClick={() => signInWithGitHub()}
            className="flex items-center justify-center gap-2 py-2 px-3 bg-[#1e2a3d] hover:bg-[#293549] border border-white/10 rounded-lg text-xs text-on-surface font-medium transition-all"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            GitHub
          </button>
        </div>

        <p className="text-center text-xs text-on-surface-variant mt-6">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-[#ffb690] hover:underline font-semibold"
          >
            {isSignUp ? 'Sign In' : 'Sign Up'}
          </button>
        </p>
      </div>
    </div>
  );
}
