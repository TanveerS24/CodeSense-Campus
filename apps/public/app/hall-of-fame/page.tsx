'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@codesense/auth';
import { PublicNavbar } from '../../components/PublicNavbar';
import { PublicFooter } from '../../components/PublicFooter';
import { AuthModal } from '../../components/AuthModal';

export default function HallOfFamePage() {
  const { isAuthenticated } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#071426] text-[#d7e3fc]">
      <PublicNavbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 md:px-12 py-20 text-center space-y-8 flex flex-col items-center justify-center">
        <div className="w-16 h-16 rounded-2xl bg-[#ffb690]/20 text-[#ffb690] flex items-center justify-center border border-[#ffb690]/30 shadow-xl">
          <span className="material-symbols-outlined text-3xl">workspace_premium</span>
        </div>

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#ffb690]/15 border border-[#ffb690]/30 rounded-full text-xs font-mono text-[#ffb690]">
            <span>Student &amp; Admin Platform Feature</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-on-surface tracking-tight">
            CodeSense Hall of Fame
          </h1>
          <p className="text-sm md:text-base text-on-surface-variant max-w-2xl font-mono leading-relaxed mx-auto">
            The global rankings, streak champions, and verified systems certifications are part of the authenticated Student &amp; Admin Learning Environment.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
          {isAuthenticated ? (
            <Link
              href="/dashboard"
              className="px-6 py-3.5 bg-primary-container text-on-primary-container font-bold text-sm rounded-xl hover:bg-surface-variant transition-all shadow-lg flex items-center gap-2"
            >
              <span>Go to Your Dashboard</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          ) : (
            <>
              <button
                onClick={() => setShowAuthModal(true)}
                className="px-6 py-3.5 bg-[#ffb690] text-[#391400] font-bold text-sm rounded-xl hover:brightness-110 transition-all shadow-lg flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">login</span>
                Sign In to View Hall of Fame
              </button>
              <Link
                href="/"
                className="px-6 py-3.5 border border-white/15 text-on-surface hover:bg-white/5 font-semibold text-sm rounded-xl transition-all"
              >
                Back to Home
              </Link>
            </>
          )}
        </div>
      </main>

      <PublicFooter />

      {showAuthModal && (
        <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      )}
    </div>
  );
}

