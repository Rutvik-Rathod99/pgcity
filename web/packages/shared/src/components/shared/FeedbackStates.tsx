'use client';

import React from 'react';
import { AlertTriangle, Inbox, RefreshCw } from 'lucide-react';
import { Spinner } from '@heroui/react';
import { AppButton } from '../ui/AppButton';

export function LoadingState({
  message,
  label,
}: {
  message?: string;
  label?: string;
}) {
  const display = message || label || 'Loading live data...';
  return (
    <div
      role="status"
      aria-live="polite"
      className="app-card p-10 flex flex-col items-center justify-center gap-3 text-center"
    >
      <Spinner size="md" color="primary" />
      <p className="text-xs font-medium text-slate-600 dark:text-[#A1B0A9]">{display}</p>
    </div>
  );
}

export function ErrorState({
  title = 'Unable to load records',
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="app-card p-8 flex flex-col items-center justify-center gap-3 text-center border-rose-500/30"
    >
      <div className="w-11 h-11 rounded-full bg-rose-500/12 border border-rose-500/30 text-rose-600 dark:text-rose-300 flex items-center justify-center">
        <AlertTriangle className="w-5 h-5" />
      </div>
      <div className="space-y-1 max-w-md">
        <h3 className="text-sm font-bold text-slate-900 dark:text-[#F4F7F5]">{title}</h3>
        <p className="text-xs text-slate-600 dark:text-[#A1B0A9]">{message}</p>
      </div>
      {onRetry && (
        <AppButton
          size="sm"
          variant="bordered"
          color="primary"
          startContent={<RefreshCw className="w-3.5 h-3.5" />}
          onPress={onRetry}
        >
          Retry
        </AppButton>
      )}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
  icon: Icon = Inbox,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
  icon?: React.ElementType;
}) {
  return (
    <div className="app-card p-10 flex flex-col items-center justify-center gap-3 text-center">
      <div className="w-12 h-12 rounded-full bg-[var(--theme-soft-bg)] border border-[var(--theme-soft-border)] text-[var(--theme-text)] flex items-center justify-center">
        <Icon className="w-6 h-6" strokeWidth={1.75} />
      </div>
      <div className="space-y-1 max-w-md">
        <h3 className="text-sm font-bold text-slate-900 dark:text-[#F4F7F5]">{title}</h3>
        <p className="text-xs text-slate-600 dark:text-[#A1B0A9] leading-relaxed">{description}</p>
      </div>
      {action}
    </div>
  );
}
