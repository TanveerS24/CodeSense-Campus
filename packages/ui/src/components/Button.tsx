/**
 * CodeSense Academy — Button Component
 *
 * Matches Stitch design: Primary (orange CTA), Secondary (ghost), Danger.
 */
import React from 'react';
import { cn } from '@codesense/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

const variantClasses: Record<string, string> = {
  primary:
    'bg-tertiary text-on-tertiary hover:brightness-110 active:brightness-95',
  secondary:
    'bg-primary-container text-on-primary-container hover:bg-surface-variant',
  ghost:
    'border border-white/10 text-on-surface hover:bg-surface-variant',
  danger:
    'bg-error-container text-on-error-container hover:brightness-110',
  success:
    'bg-secondary text-on-secondary hover:brightness-110',
};

const sizeClasses: Record<string, string> = {
  sm: 'px-sm py-xs text-label-sm font-label-sm',
  md: 'px-lg py-sm text-label-sm font-label-sm',
  lg: 'px-xl py-md text-body-md font-body-md font-medium',
};

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  icon,
  iconPosition = 'right',
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-xs rounded-lg transition-all duration-200 font-medium',
        'focus-ring disabled:opacity-50 disabled:pointer-events-none',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <span className="animate-spin material-symbols-outlined text-[16px]">progress_activity</span>
      )}
      {!isLoading && icon && iconPosition === 'left' && icon}
      {children}
      {!isLoading && icon && iconPosition === 'right' && icon}
    </button>
  );
}
