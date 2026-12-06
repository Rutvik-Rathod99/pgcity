'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertTriangle,
  ArrowLeft,
  Compass,
  Home,
  Lock,
  RefreshCw,
  ServerCrash,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { ThemeToggle } from './ThemeToggle';
import { AppButton } from '../ui/AppButton';

export type FallbackCode = '401' | '403' | '404' | '500' | '503';

interface FallbackSpec {
  code: FallbackCode;
  badge: string;
  title: string;
  description: string;
  tone: 'theme' | 'amber' | 'rose';
  icon: React.ComponentType<{ className?: string; strokeWidth?: number | string }>;
  defaultPrimaryHref: string;
  defaultPrimaryLabel: string;
  defaultSecondaryHref: string;
  defaultSecondaryLabel: string;
}

const SPECS: Record<FallbackCode, FallbackSpec> = {
  '401': {
    code: '401',
    badge: 'Authentication Required',
    title: 'Please sign in to continue',
    description:
      'Your session is missing or has expired. Sign in with your PGCity account to continue.',
    tone: 'amber',
    icon: Lock,
    defaultPrimaryHref: '/login',
    defaultPrimaryLabel: 'Sign In',
    defaultSecondaryHref: '/',
    defaultSecondaryLabel: 'Back to Home',
  },
  '403': {
    code: '403',
    badge: 'Access Forbidden',
    title: 'You do not have access to this page',
    description:
      'This area is restricted to authorized roles or administrators. Switch accounts or return home.',
    tone: 'rose',
    icon: ShieldAlert,
    defaultPrimaryHref: '/',
    defaultPrimaryLabel: 'Back to Home',
    defaultSecondaryHref: '/login',
    defaultSecondaryLabel: 'Switch Account',
  },
  '404': {
    code: '404',
    badge: 'Page Not Found',
    title: 'This PGCity page could not be found',
    description:
      'The link may be broken, moved, or mistyped. Return to the main view using the actions below.',
    tone: 'theme',
    icon: Compass,
    defaultPrimaryHref: '/',
    defaultPrimaryLabel: 'Back to Home',
    defaultSecondaryHref: '/login',
    defaultSecondaryLabel: 'Sign In',
  },
  '500': {
    code: '500',
    badge: 'Unexpected Error',
    title: 'Something went wrong while loading this page',
    description:
      'An unexpected error occurred while rendering this route. Retry loading or return home.',
    tone: 'rose',
    icon: ServerCrash,
    defaultPrimaryHref: '/',
    defaultPrimaryLabel: 'Back to Home',
    defaultSecondaryHref: '/login',
    defaultSecondaryLabel: 'Sign In',
  },
  '503': {
    code: '503',
    badge: 'Service Unavailable',
    title: 'PGCity is temporarily unavailable',
    description:
      'Scheduled maintenance or temporary database unavailability is preventing this request right now. Please try again soon.',
    tone: 'amber',
    icon: Wrench,
    defaultPrimaryHref: '/',
    defaultPrimaryLabel: 'Back to Home',
    defaultSecondaryHref: '/login',
    defaultSecondaryLabel: 'Sign In',
  },
};

export function FallbackPage({
  code,
  surfaceBadge = 'PGCITY',
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  showSecondary = true,
  onRetry,
  detail,
}: {
  code: FallbackCode;
  surfaceBadge?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  showSecondary?: boolean;
  onRetry?: () => void;
  detail?: string;
}) {
  const router = useRouter();
  const spec = SPECS[code];
  const Icon = spec.icon;

  const badgeTone =
    spec.tone === 'rose'
      ? 'border-rose-500/35 bg-rose-500/12 text-rose-700 dark:text-rose-300'
      : spec.tone === 'amber'
        ? 'border-amber-500/35 bg-amber-500/14 text-amber-800 dark:text-amber-300'
        : 'theme-soft-badge border';

  const iconTone =
    spec.tone === 'rose'
      ? 'bg-rose-500/14 border-rose-500/30 text-rose-600 dark:text-rose-300'
      : spec.tone === 'amber'
        ? 'bg-amber-500/14 border-amber-500/30 text-amber-600 dark:text-amber-300'
        : 'bg-[var(--theme-soft-bg)] border-[var(--theme-soft-border)] text-[var(--theme-text)]';

  const resolvedPrimaryHref = primaryHref ?? spec.defaultPrimaryHref;
  const resolvedPrimaryLabel = primaryLabel ?? spec.defaultPrimaryLabel;
  const resolvedSecondaryHref = secondaryHref ?? spec.defaultSecondaryHref;
  const resolvedSecondaryLabel = secondaryLabel ?? spec.defaultSecondaryLabel;

  return (
    <div className="min-h-dvh app-shell-canvas text-[var(--foreground)] flex flex-col justify-between p-4 sm:p-8">
      <header className="max-w-5xl w-full mx-auto flex items-center justify-between gap-3">
        <BrandLogo size="sm" badge={surfaceBadge} href="/" />
        <ThemeToggle compact />
      </header>

      <main className="max-w-xl w-full mx-auto my-auto py-8">
        <section className="app-card app-glass-elevated p-6 sm:p-10 text-center space-y-6">
          <div className="flex flex-col items-center gap-3">
            <div className={`w-16 h-16 rounded-2xl border flex items-center justify-center ${iconTone}`}>
              <Icon className="w-8 h-8" strokeWidth={1.75} />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${badgeTone}`}>
                HTTP {spec.code}
              </span>
              <span className="px-3 py-1 rounded-full text-[11px] font-semibold app-glass-control text-slate-600 dark:text-slate-300">
                {spec.badge}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
              {spec.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-[#A1B0A9] max-w-md mx-auto leading-relaxed">
              {spec.description}
            </p>
            {detail && (
              <p className="text-xs font-mono text-rose-700 dark:text-rose-300 bg-rose-500/10 border border-rose-500/25 rounded-[var(--app-radius-control)] px-3 py-2 break-words">
                {detail}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            {onRetry && (
              <AppButton size="md" color="primary" startContent={<RefreshCw className="w-4 h-4" />} onPress={onRetry}>
                Try Again
              </AppButton>
            )}
            <Link href={resolvedPrimaryHref} className="no-underline">
              <AppButton
                size="md"
                color={onRetry ? 'default' : 'primary'}
                variant={onRetry ? 'bordered' : 'solid'}
                startContent={<Home className="w-4 h-4" />}
              >
                {resolvedPrimaryLabel}
              </AppButton>
            </Link>
            {showSecondary && (
              <Link href={resolvedSecondaryHref} className="no-underline">
                <AppButton size="md" variant="bordered">
                  {resolvedSecondaryLabel}
                </AppButton>
              </Link>
            )}
            <AppButton size="md" variant="light" startContent={<ArrowLeft className="w-4 h-4" />} onPress={() => router.back()}>
              Go Back
            </AppButton>
          </div>
        </section>
      </main>

      <footer className="text-center text-[11px] text-slate-500 dark:text-[#8FA098] flex items-center justify-center gap-1.5">
        <AlertTriangle className="w-3.5 h-3.5 text-[var(--theme-text)]" />
        <span>PGCity Co-Living &amp; Operations Platform</span>
      </footer>
    </div>
  );
}
