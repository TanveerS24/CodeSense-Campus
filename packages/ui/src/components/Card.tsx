/**
 * CodeSense Academy — Card Component
 *
 * Stitch: Subtle border (1px white/10), no background change unless hovered, 16px padding.
 */
import React from 'react';
import { cn } from '@codesense/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'glass' | 'interactive';
  padding?: 'sm' | 'md' | 'lg';
}

const variantClasses: Record<string, string> = {
  default: 'bg-surface-container border border-white/10',
  elevated: 'bg-surface-container-low border border-white/10 shadow-soft-tech',
  glass: 'glass-panel',
  interactive:
    'bg-surface-container border border-white/10 hover:border-white/20 hover:bg-surface-variant transition-all cursor-pointer group',
};

const paddingClasses: Record<string, string> = {
  sm: 'p-sm',
  md: 'p-md',
  lg: 'p-lg',
};

export function Card({
  variant = 'default',
  padding = 'lg',
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl',
        variantClasses[variant],
        paddingClasses[padding],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
