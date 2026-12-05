'use client';

import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: string[] | React.ReactNode;
  actions?: React.ReactNode;
}

export function PageHeader({ title, subtitle, breadcrumbs, actions }: PageHeaderProps) {
  const { t } = useLanguage();
  const isCustomBreadcrumbs = breadcrumbs !== undefined && !Array.isArray(breadcrumbs);
  const resolvedBreadcrumbs = Array.isArray(breadcrumbs)
    ? breadcrumbs
    : [t('brandName'), t('crumbOperations')];

  return (
    <div className="w-full [container-type:inline-size]">
      <div className="app-page-header">
        <div className="space-y-1.5 min-w-0 flex-1">
          {isCustomBreadcrumbs ? (
            breadcrumbs
          ) : (
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-[#8FA098] uppercase tracking-wider">
              {resolvedBreadcrumbs.map((crumb, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && <span className="text-slate-400 dark:text-white/25">/</span>}
                  <span className={idx === resolvedBreadcrumbs.length - 1 ? 'text-[var(--theme-text)] font-bold' : ''}>
                    {crumb}
                  </span>
                </React.Fragment>
              ))}
            </div>
          )}
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F4F7F5] break-words">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs sm:text-sm text-slate-600 dark:text-[#A1B0A9] max-w-2xl font-normal leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
        {actions && <div className="app-page-header-actions">{actions}</div>}
      </div>
    </div>
  );
}
