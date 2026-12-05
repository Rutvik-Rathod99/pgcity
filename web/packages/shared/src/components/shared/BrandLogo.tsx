'use client';

import React from 'react';
import Link from 'next/link';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  subtitle?: string;
  badge?: string;
  href?: string;
}

export function BrandLogo({ size = 'md', subtitle, badge, href = '/' }: BrandLogoProps) {
  const iconBox = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const pinSize = size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4';
  const titleText = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-2xl' : 'text-lg';

  const content = (
    <div className="flex items-center gap-2.5 min-w-0">
      <div
        className={`${iconBox} rounded-[var(--app-radius-control)] shrink-0 flex items-center justify-center shadow-sm`}
        style={{
          background: 'var(--theme-gradient)',
          boxShadow: '0 6px 16px -4px rgba(var(--theme-primary-rgb), 0.42)',
        }}
      >
        <div
          className={`${pinSize} bg-white -rotate-45 rounded-tl-full rounded-tr-full rounded-br-full flex items-center justify-center`}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: 'var(--theme-solid-bg)' }}
          />
        </div>
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-1.5">
          <span className={`${titleText} font-extrabold tracking-tight text-slate-900 dark:text-[#F4F7F5] leading-none`}>
            PG<span style={{ color: 'var(--theme-text)' }}>City</span>
          </span>
          {badge && (
            <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full border theme-soft-badge whitespace-nowrap">
              {badge}
            </span>
          )}
        </div>
        {subtitle && (
          <p className="text-[11px] font-medium text-slate-500 dark:text-[#A1B0A9] truncate mt-0.5">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );

  return href ? <Link href={href}>{content}</Link> : content;
}
