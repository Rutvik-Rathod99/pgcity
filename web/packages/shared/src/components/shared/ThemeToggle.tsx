'use client';

import React from 'react';
import { Laptop, Moon, Sun } from 'lucide-react';
import { useAppearance } from '../../context/AppearanceContext';
import { useLanguage } from '../../context/LanguageContext';
import type { ThemeMode } from '../../lib/appearance';

const THEME_OPTIONS: Array<{
  id: ThemeMode;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'light', icon: Sun },
  { id: 'dark', icon: Moon },
  { id: 'system', icon: Laptop },
];

export function ThemeToggle({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  const { theme, setTheme, mounted } = useAppearance();
  const { t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t('theme')}
      className={`app-glass-control inline-flex items-center p-0.5 rounded-full border border-[var(--glass-border-strong)] dark:border-[var(--glass-border)] transition-all shrink-0 ${className}`}
    >
      {THEME_OPTIONS.map((opt) => {
        const Icon = opt.icon;
        const active = mounted ? theme === opt.id : opt.id === 'system';
        const label =
          opt.id === 'light' ? t('lightMode') : opt.id === 'dark' ? t('darkMode') : t('systemMode');

        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => setTheme(opt.id)}
            title={label}
            aria-label={label}
            aria-pressed={active}
            className={`inline-flex items-center justify-center gap-1.5 rounded-full transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-solid-bg)] ${
              compact ? 'w-7 h-7' : 'h-7 px-2.5 text-xs font-medium'
            } ${
              active
                ? 'app-glass-pill-active text-slate-900 dark:text-[#F4F7F5] font-semibold'
                : 'text-slate-600 dark:text-[#A1B0A9] hover:text-slate-900 dark:hover:text-[#F4F7F5] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
            }`}
          >
            <Icon className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-[var(--theme-text)]' : ''}`} />
            {!compact && (
              <span className="hidden xl:inline">
                {opt.id === 'light' ? 'Light' : opt.id === 'dark' ? 'Dark' : 'Auto'}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
