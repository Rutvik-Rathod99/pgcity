'use client';

import React from 'react';
import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from '@heroui/react';
import { ArrowUpRight, CheckCircle2, Languages, ShieldCheck } from 'lucide-react';
import { APP_URLS } from '../../lib/urls';
import { useLanguage } from '../../context/LanguageContext';
import { BrandLogo } from './BrandLogo';
import { ThemeToggle } from './ThemeToggle';

interface AuthHighlightCard {
  label: string;
  value: string;
}

interface AuthScreenShellProps {
  portal: 'portal' | 'admin';
  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;
  highlights: AuthHighlightCard[];
  footerNote: string;
  badgeText: string;
  children: React.ReactNode;
}

export function AuthScreenShell({
  portal,
  heroEyebrow,
  heroTitle,
  heroDescription,
  highlights,
  footerNote,
  badgeText,
  children,
}: AuthScreenShellProps) {
  const { language, setLanguage, t } = useLanguage();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const langLabel =
    mounted && language === 'hi'
      ? 'हिंदी'
      : mounted && language === 'gu'
        ? 'ગુજરાતી'
        : 'English';

  const alternatePortalUrl = portal === 'admin' ? `${APP_URLS.portal}/login` : `${APP_URLS.admin}/login`;
  const alternatePortalLabel = portal === 'admin' ? 'Student WebPortal' : 'Admin Console';

  return (
    <div className="min-h-dvh grid grid-cols-1 lg:grid-cols-12 app-shell-canvas text-[var(--foreground)] transition-colors duration-200 relative overflow-x-hidden">
      {/* Decorative liquid ambient glow */}
      <div
        className="pointer-events-none fixed -top-32 -left-24 w-96 h-96 rounded-full opacity-20 blur-3xl z-0"
        style={{ background: 'var(--theme-gradient)' }}
      />

      {/* Left Editorial SchoolzOk Liquid Glass Panel */}
      <aside className="hidden lg:flex lg:col-span-5 app-glass-surface text-slate-900 dark:text-[#F8FAFC] p-10 xl:p-12 flex-col justify-between relative overflow-hidden border-r border-[var(--glass-border-strong)] dark:border-[var(--glass-border)] z-10">
        <div className="space-y-6 relative z-10">
          <div className="flex items-center justify-between gap-2">
            <BrandLogo size="lg" badge={badgeText} href={APP_URLS.landing} subtitle={t('brandSubtitle')} />
          </div>

          <div className="pt-4 space-y-4">
            <div className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-3 py-1 rounded-full theme-soft-badge border text-[11px] font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              {heroEyebrow}
            </div>

            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-[#F8FAFC]">
              {heroTitle}
            </h2>

            <p className="text-sm text-slate-700 dark:text-slate-200/85 leading-relaxed max-w-md">
              {heroDescription}
            </p>
          </div>
        </div>

        <div className="space-y-4 relative z-10">
          <div className="grid grid-cols-2 gap-3 text-xs">
            {highlights.map((card) => (
              <div
                key={card.label}
                className="app-glass-control border border-[var(--glass-border-strong)] dark:border-[var(--glass-border)] rounded-[var(--app-radius-control)] p-3.5 space-y-1"
              >
                <span className="text-slate-600 dark:text-slate-300 block">{card.label}</span>
                <span className="font-semibold block leading-snug" style={{ color: 'var(--theme-text)' }}>
                  {card.value}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--glass-hairline)] text-[11px] text-slate-600 dark:text-slate-300/80">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              {footerNote}
            </span>
            <a
              href={APP_URLS.landing}
              className="inline-flex items-center gap-1 font-semibold hover:underline"
              style={{ color: 'var(--theme-text)' }}
            >
              Landing Showcase
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </aside>

      {/* Right Auth Form Column */}
      <div className="col-span-1 lg:col-span-7 flex flex-col min-w-0 relative z-10">
        {/* Top SchoolzOk Appearance + Language Bar */}
        <header className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-8 pt-4 pb-2">
          <div className="flex items-center gap-2 lg:hidden">
            <BrandLogo size="sm" badge={badgeText} href={APP_URLS.landing} />
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 ml-auto flex-wrap justify-end">
            <ThemeToggle compact />

            <Dropdown placement="bottom-end" disableAnimation>
              <DropdownTrigger>
                <Button
                  size="sm"
                  variant="bordered"
                  aria-label={t('language')}
                  className="app-glass-control text-slate-800 dark:text-[#E2EAE6] font-medium h-8 px-2.5 rounded-full border border-[var(--glass-border-strong)] dark:border-[var(--glass-border)] min-w-0 gap-1"
                >
                  <Languages className="w-3.5 h-3.5 text-[var(--theme-text)]" />
                  <span className="text-xs">{langLabel}</span>
                </Button>
              </DropdownTrigger>
              <DropdownMenu
                aria-label={t('language')}
                selectedKeys={mounted && language ? [language] : ['en']}
                selectionMode="single"
                onAction={(key) => setLanguage(String(key) as 'en' | 'hi' | 'gu')}
              >
                <DropdownItem key="en">English (Global)</DropdownItem>
                <DropdownItem key="hi">हिंदी (Hindi)</DropdownItem>
                <DropdownItem key="gu">ગુજરાતી (Gujarati)</DropdownItem>
              </DropdownMenu>
            </Dropdown>

            <a
              href={alternatePortalUrl}
              className="app-glass-control hidden sm:inline-flex items-center gap-1 whitespace-nowrap shrink-0 h-8 px-3 rounded-full border border-[var(--glass-border-strong)] dark:border-[var(--glass-border)] text-xs font-semibold text-slate-700 dark:text-[#D5DDD8]"
            >
              {alternatePortalLabel}
              <ArrowUpRight className="w-3 h-3 text-[var(--theme-text)]" />
            </a>
          </div>
        </header>

        <div className="flex-1 flex flex-col justify-center px-4 sm:px-8 md:px-12 py-6 sm:py-10">
          {children}
        </div>
      </div>
    </div>
  );
}
