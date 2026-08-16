/**
 * CodeSense Academy — Feedback & Overlay Components
 *
 * ProgressBar, ProgressRing, StatusBadge, Skeleton, EmptyState, ErrorState, Toast, Modal.
 */
import React from 'react';
import { cn } from '@codesense/utils';

// ── Progress Bar ────────────────────────────────────────────
/** Stitch: 4px height, solid bg-secondary, no gradients */
export interface ProgressBarProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md';
  className?: string;
  showLabel?: boolean;
}

export function ProgressBar({ value, max = 100, size = 'sm', className, showLabel }: ProgressBarProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  return (
    <div className={className}>
      {showLabel && (
        <div className="flex justify-between items-center font-label-sm text-label-sm mb-xs">
          <span className="text-on-surface">{Math.round(percentage)}% Complete</span>
        </div>
      )}
      <div className={cn('w-full bg-surface-container-highest rounded-full', size === 'sm' ? 'h-1' : 'h-2')}>
        <div
          className="bg-secondary rounded-full transition-all duration-500"
          style={{ width: `${percentage}%`, height: '100%' }}
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
}

// ── Status Badge ────────────────────────────────────────────
export interface StatusBadgeProps {
  status: string;
  className?: string;
}

const statusStyles: Record<string, string> = {
  ACTIVE: 'bg-secondary/10 text-secondary',
  COMPLETED: 'bg-secondary/10 text-secondary',
  PASSED: 'bg-secondary/10 text-secondary',
  IN_PROGRESS: 'bg-primary-container text-on-primary-container',
  PENDING: 'bg-tertiary/10 text-tertiary',
  FAILED: 'bg-error/10 text-error',
  REVOKED: 'bg-error/10 text-error',
  EXPIRED: 'bg-surface-container-highest text-on-surface-variant',
  DRAFT: 'bg-surface-container-highest text-on-surface-variant',
  PUBLISHED: 'bg-secondary/10 text-secondary',
  ARCHIVED: 'bg-surface-container-highest text-on-surface-variant',
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'px-sm py-xs rounded font-label-sm text-label-sm inline-flex items-center',
        statusStyles[status] ?? 'bg-surface-container-high text-on-surface-variant',
        className,
      )}
    >
      {status.replace(/_/g, ' ')}
    </span>
  );
}

// ── Skeleton ────────────────────────────────────────────────
export interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
}

export function Skeleton({ className, variant = 'text' }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse bg-surface-container-highest',
        variant === 'text' && 'h-4 rounded',
        variant === 'circular' && 'rounded-full',
        variant === 'rectangular' && 'rounded-xl',
        className,
      )}
    />
  );
}

// ── Empty State ─────────────────────────────────────────────
export interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon = 'inbox', title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-xl text-center">
      <span className="material-symbols-outlined text-on-surface-variant text-6xl mb-md opacity-40">
        {icon}
      </span>
      <h3 className="font-headline-md text-headline-md text-on-surface mb-xs">{title}</h3>
      {description && (
        <p className="font-body-md text-body-md text-on-surface-variant max-w-md">{description}</p>
      )}
      {action && <div className="mt-lg">{action}</div>}
    </div>
  );
}

// ── Error State ─────────────────────────────────────────────
export interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = 'Something went wrong',
  message = 'An unexpected error occurred. Please try again.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-xl text-center">
      <span className="material-symbols-outlined text-error text-6xl mb-md">error_outline</span>
      <h3 className="font-headline-md text-headline-md text-on-surface mb-xs">{title}</h3>
      <p className="font-body-md text-body-md text-on-surface-variant max-w-md">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-lg px-lg py-sm bg-tertiary text-on-tertiary rounded-lg font-label-sm text-label-sm hover:brightness-110 transition-all"
        >
          Try Again
        </button>
      )}
    </div>
  );
}

// ── Avatar ──────────────────────────────────────────────────
export interface AvatarProps {
  src?: string | null;
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const avatarSizes: Record<string, string> = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-lg',
};

export function Avatar({ src, name, size = 'md', className }: AvatarProps) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={cn('rounded-full object-cover', avatarSizes[size], className)}
      />
    );
  }

  return (
    <div
      className={cn(
        'rounded-full bg-primary flex items-center justify-center text-on-primary font-bold',
        avatarSizes[size],
        className,
      )}
      aria-label={name}
    >
      {initials}
    </div>
  );
}

// ── Modal ───────────────────────────────────────────────────
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

const modalSizes: Record<string, string> = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
};

export function Modal({ isOpen, onClose, title, children, size = 'md' }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      {/* Panel */}
      <div
        className={cn(
          'relative w-full mx-md bg-surface-container-high border border-white/10 rounded-xl shadow-elevated p-lg',
          modalSizes[size],
        )}
      >
        {title && (
          <div className="flex justify-between items-center mb-lg">
            <h2 className="font-headline-md text-headline-md text-on-surface">{title}</h2>
            <button
              onClick={onClose}
              className="text-on-surface-variant hover:text-on-surface transition-colors"
              aria-label="Close"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

// ── Tabs ────────────────────────────────────────────────────
export interface TabItem {
  id: string;
  label: string;
  icon?: string;
}

export interface TabsProps {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
}

export function Tabs({ items, activeId, onChange }: TabsProps) {
  return (
    <div className="flex gap-base border-b border-white/10" role="tablist">
      {items.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={tab.id === activeId}
          onClick={() => onChange(tab.id)}
          className={cn(
            'flex items-center gap-xs px-md py-sm font-body-md text-body-md transition-colors border-b-2 -mb-px',
            tab.id === activeId
              ? 'border-primary text-primary font-medium'
              : 'border-transparent text-on-surface-variant hover:text-on-surface',
          )}
        >
          {tab.icon && <span className="material-symbols-outlined text-lg">{tab.icon}</span>}
          {tab.label}
        </button>
      ))}
    </div>
  );
}

// ── Toast ───────────────────────────────────────────────────
export interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info' | 'warning';
  isVisible: boolean;
  onDismiss?: () => void;
}

const toastStyles: Record<string, string> = {
  success: 'bg-secondary/20 border-secondary text-secondary',
  error: 'bg-error/20 border-error text-error',
  info: 'bg-primary/20 border-primary text-primary',
  warning: 'bg-tertiary/20 border-tertiary text-tertiary',
};

const toastIcons: Record<string, string> = {
  success: 'check_circle',
  error: 'error',
  info: 'info',
  warning: 'warning',
};

export function Toast({ message, type = 'info', isVisible, onDismiss }: ToastProps) {
  if (!isVisible) return null;

  return (
    <div
      className={cn(
        'fixed bottom-8 right-8 z-[200] flex items-center gap-sm px-lg py-sm rounded-lg border shadow-soft-tech',
        'animate-in slide-in-from-right',
        toastStyles[type],
      )}
      role="alert"
    >
      <span className="material-symbols-outlined">{toastIcons[type]}</span>
      <span className="font-body-md text-body-md">{message}</span>
      {onDismiss && (
        <button onClick={onDismiss} className="ml-sm opacity-60 hover:opacity-100">
          <span className="material-symbols-outlined text-sm">close</span>
        </button>
      )}
    </div>
  );
}
