'use client';

import React from 'react';
import { Input, InputProps, Textarea, type TextAreaProps } from '@heroui/react';

export interface AppInputProps extends Omit<InputProps, 'label'> {
  label?: string;
  isRequired?: boolean;
}

export function AppInput({
  variant = 'bordered',
  size = 'sm',
  radius = 'md',
  classNames,
  isInvalid,
  errorMessage,
  label,
  isRequired,
  className = '',
  id,
  type,
  required: _nativeRequired,
  minLength: _nativeMinLength,
  maxLength: _nativeMaxLength,
  pattern: _nativePattern,
  min: _nativeMin,
  max: _nativeMax,
  ...props
}: AppInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const cleanLabel = typeof label === 'string' ? label.replace(/\s*\*+\s*$/, '').trim() : label;
  const resolvedType = type === 'email' || type === 'url' ? 'text' : type;

  return (
    <div className={`flex flex-col gap-1.5 w-full min-w-0 ${className}`}>
      {cleanLabel && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold text-slate-700 dark:text-[#D5DFDA] leading-tight"
        >
          <span>{cleanLabel}</span>
          {isRequired && <span className="text-rose-600 dark:text-rose-400 font-bold ml-0.5">*</span>}
        </label>
      )}
      <Input
        id={inputId}
        type={resolvedType}
        aria-label={typeof cleanLabel === 'string' ? cleanLabel : 'Input field'}
        variant={variant}
        size={size}
        radius={radius}
        isInvalid={isInvalid}
        errorMessage={errorMessage}
        aria-invalid={isInvalid ? true : undefined}
        classNames={{
          base: 'w-full',
          inputWrapper:
            'app-control-surface h-11 min-h-[44px] rounded-[var(--app-radius-control)] border border-[var(--glass-border-strong)] dark:border-[var(--glass-border)] hover:border-slate-400/70 dark:hover:border-white/30 focus-within:!border-[var(--theme-solid-bg)] focus-within:ring-2 focus-within:ring-[var(--theme-ring)] transition-all duration-150',
          input:
            'text-xs sm:text-sm font-medium text-slate-900 dark:text-[#F4F7F5] placeholder:text-slate-500 dark:placeholder:text-[#8FA098]',
          errorMessage: 'text-xs text-rose-600 dark:text-rose-400 mt-1 font-medium',
          ...classNames,
        }}
        {...props}
      />
    </div>
  );
}

export interface AppTextareaProps extends Omit<TextAreaProps, 'label'> {
  label?: string;
  isRequired?: boolean;
}

export function AppTextarea({
  variant = 'bordered',
  size = 'sm',
  radius = 'md',
  classNames,
  isInvalid,
  errorMessage,
  label,
  isRequired,
  className = '',
  id,
  required: _nativeRequired,
  minLength: _nativeMinLength,
  maxLength: _nativeMaxLength,
  ...props
}: AppTextareaProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const cleanLabel = typeof label === 'string' ? label.replace(/\s*\*+\s*$/, '').trim() : label;

  return (
    <div className={`flex flex-col gap-1.5 w-full min-w-0 ${className}`}>
      {cleanLabel && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold text-slate-700 dark:text-[#D5DFDA] leading-tight"
        >
          <span>{cleanLabel}</span>
          {isRequired && <span className="text-rose-600 dark:text-rose-400 font-bold ml-0.5">*</span>}
        </label>
      )}
      <Textarea
        id={inputId}
        aria-label={typeof cleanLabel === 'string' ? cleanLabel : 'Textarea field'}
        variant={variant}
        size={size}
        radius={radius}
        isInvalid={isInvalid}
        errorMessage={errorMessage}
        classNames={{
          base: 'w-full',
          inputWrapper:
            'app-control-surface rounded-[var(--app-radius-control)] border border-[var(--glass-border-strong)] dark:border-[var(--glass-border)] hover:border-slate-400/70 dark:hover:border-white/30 focus-within:!border-[var(--theme-solid-bg)] focus-within:ring-2 focus-within:ring-[var(--theme-ring)] transition-all duration-150',
          input:
            'text-xs sm:text-sm font-medium text-slate-900 dark:text-[#F4F7F5] placeholder:text-slate-500 dark:placeholder:text-[#8FA098]',
          errorMessage: 'text-xs text-rose-600 dark:text-rose-400 mt-1 font-medium',
          ...classNames,
        }}
        {...props}
      />
    </div>
  );
}
