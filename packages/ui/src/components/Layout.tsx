/**
 * CodeSense Academy — Layout Components
 */
'use client';

import React from 'react';
import { cn } from '@codesense/utils';

// ── Sidebar (Desktop) ───────────────────────────────────────
export interface SidebarItem {
  label: string;
  icon: string;
  href: string;
  isActive?: boolean;
}

export interface SidebarProps {
  items: SidebarItem[];
  userInitials?: string;
  userName?: string;
  userRole?: string;
  onNavigate?: (href: string) => void;
}

export function Sidebar({ items, userInitials, userName, userRole, onNavigate }: SidebarProps) {
  return (
    <nav className="hidden lg:flex flex-col p-md bg-surface-container fixed left-0 top-0 h-full w-sidebar border-r border-white/10 z-40 transition-all duration-200">
      {/* Logo */}
      <div className="mb-xl px-sm">
        <h1 className="font-headline-md text-headline-md text-primary font-bold tracking-tight flex items-center gap-sm">
          <span className="material-symbols-outlined text-primary">terminal</span>
          CodeSense
        </h1>
      </div>

      {/* Nav Items */}
      <ul className="flex flex-col gap-base">
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate(item.href);
                }
              }}
              className={cn(
                'flex items-center gap-sm px-md py-sm rounded-lg font-body-md text-body-md transition-all duration-200',
                item.isActive
                  ? 'bg-primary-container text-on-primary-container font-medium'
                  : 'text-on-surface-variant hover:bg-surface-variant',
              )}
            >
              <span
                className="material-symbols-outlined"
                style={item.isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      {/* User Profile */}
      {userName && (
        <div className="mt-auto px-sm">
          <div className="flex items-center gap-sm p-sm rounded-lg border border-white/10 bg-surface-container-high">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold text-sm">
              {userInitials}
            </div>
            <div>
              <p className="font-label-sm text-label-sm text-on-surface font-medium">{userName}</p>
              {userRole && (
                <p className="font-label-sm text-label-sm text-on-surface-variant opacity-80">{userRole}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

// ── Bottom Nav (Mobile) ─────────────────────────────────────
export interface BottomNavProps {
  items: SidebarItem[];
  onNavigate?: (href: string) => void;
}

export function BottomNav({ items, onNavigate }: BottomNavProps) {
  return (
    <nav className="lg:hidden flex justify-around items-center px-margin-mobile py-base bg-surface-container fixed bottom-0 w-full z-50 border-t border-white/10">
      {items.slice(0, 5).map((item) => (
        <a
          key={item.href}
          href={item.href}
          onClick={(e) => {
            if (onNavigate) {
              e.preventDefault();
              onNavigate(item.href);
            }
          }}
          className={cn(
            'flex flex-col items-center justify-center font-label-sm text-label-sm transition-colors',
            item.isActive
              ? 'bg-primary-container text-on-primary-container rounded-full px-4 py-1'
              : 'text-on-surface-variant hover:text-primary',
          )}
        >
          <span
            className="material-symbols-outlined"
            style={item.isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
          >
            {item.icon}
          </span>
          <span>{item.label}</span>
        </a>
      ))}
    </nav>
  );
}

// ── Top Bar ─────────────────────────────────────────────────
export interface TopBarProps {
  variant?: 'public' | 'app';
  navItems?: Array<{ label: string; href: string; isActive?: boolean }>;
  showNotifications?: boolean;
  unreadCount?: number;
  onSignIn?: () => void;
  onNotificationsClick?: () => void;
  isAuthenticated?: boolean;
}

export function TopBar({
  variant = 'public',
  navItems = [],
  showNotifications = false,
  unreadCount = 0,
  onSignIn,
  onNotificationsClick,
  isAuthenticated = false,
}: TopBarProps) {
  if (variant === 'app') {
    return (
      <header className="hidden lg:flex justify-end items-center w-full px-margin-desktop h-topbar bg-surface/80 backdrop-blur-md sticky top-0 z-30 border-b border-white/10">
        {showNotifications && (
          <button
            className="text-on-surface-variant hover:text-primary transition-colors relative"
            onClick={onNotificationsClick}
            aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ''}`}
          >
            <span className="material-symbols-outlined">notifications</span>
            {unreadCount > 0 && (
              <span className="absolute top-0 right-0 w-2 h-2 bg-error rounded-full" />
            )}
          </button>
        )}
      </header>
    );
  }

  return (
    <header className="bg-surface sticky top-0 z-50 border-b border-white/10">
      <div className="hidden md:flex justify-between items-center w-full px-margin-desktop max-w-content mx-auto h-topbar">
        <div className="flex items-center gap-sm">
          <span className="material-symbols-outlined text-primary">terminal</span>
          <span className="font-headline-md text-headline-md font-bold text-primary">CodeSense</span>
        </div>

        <nav className="flex gap-lg">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                'pb-1 transition-colors',
                item.isActive
                  ? 'text-primary font-bold border-b-2 border-primary'
                  : 'text-on-surface-variant hover:text-primary',
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-sm">
          {showNotifications && (
            <button
              className="text-on-surface-variant hover:text-primary transition-colors"
              onClick={onNotificationsClick}
              aria-label="Notifications"
            >
              <span className="material-symbols-outlined">notifications</span>
            </button>
          )}
          {!isAuthenticated && (
            <button
              className="bg-tertiary text-on-tertiary font-label-sm text-label-sm px-md py-base rounded-lg hover:brightness-110 transition-all"
              onClick={onSignIn}
            >
              Sign In
            </button>
          )}
        </div>
      </div>

      <div className="md:hidden flex justify-between items-center w-full px-margin-mobile h-topbar">
        <div className="flex items-center gap-sm">
          <span className="material-symbols-outlined text-primary">terminal</span>
          <span className="font-headline-md text-headline-md font-bold text-primary">CodeSense</span>
        </div>
        <button
          className="text-on-surface-variant hover:text-primary transition-colors"
          onClick={onNotificationsClick}
          aria-label="Notifications"
        >
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </div>
    </header>
  );
}

// ── App Shell ───────────────────────────────────────────────
export interface AppShellProps {
  children: React.ReactNode;
  sidebar?: React.ReactNode;
  topbar?: React.ReactNode;
  bottomNav?: React.ReactNode;
}

export function AppShell({ children, sidebar, topbar, bottomNav }: AppShellProps) {
  return (
    <div className="min-h-screen flex">
      {sidebar}
      <div className={cn('flex-1 flex flex-col', sidebar ? 'lg:ml-sidebar' : '')}>
        {topbar}
        <main className={cn('flex-1', bottomNav ? 'pb-24 lg:pb-0' : '')}>
          {children}
        </main>
      </div>
      {bottomNav}
    </div>
  );
}
