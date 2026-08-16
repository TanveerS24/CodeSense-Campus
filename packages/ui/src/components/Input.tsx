/**
 * CodeSense Academy — Input Component
 *
 * Stitch: Dark background, 1px border, 2px orange focus border, JetBrains Mono placeholder.
 */
import React, { forwardRef } from 'react';
import { cn } from '@codesense/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, icon, className, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="flex flex-col gap-xs">
        {label && (
          <label
            htmlFor={inputId}
            className="font-label-sm text-label-sm text-on-surface-variant"
          >
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <span className="absolute left-md top-1/2 -translate-y-1/2 text-on-surface-variant">
              {icon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              'w-full bg-surface-container-low border border-white/10 rounded-lg',
              'px-md py-sm text-body-md font-body-md text-on-surface',
              'placeholder:text-on-surface-variant/50 placeholder:font-code-md placeholder:text-code-md',
              'focus:outline-none focus:border-tertiary focus:border-2',
              'transition-colors duration-200',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              icon && 'pl-xl',
              error && 'border-error focus:border-error',
              className,
            )}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : undefined}
            {...props}
          />
        </div>
        {error && (
          <span id={`${inputId}-error`} className="text-error text-label-sm font-label-sm" role="alert">
            {error}
          </span>
        )}
        {hint && !error && (
          <span className="text-on-surface-variant/70 text-label-sm font-label-sm">
            {hint}
          </span>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';
