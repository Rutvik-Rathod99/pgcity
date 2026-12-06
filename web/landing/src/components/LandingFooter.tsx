'use client';

import React from 'react';
import Link from 'next/link';
import { APP_URLS, BrandLogo } from '@pgcity/shared';
import { ArrowUpRight, MapPin, ShieldCheck } from 'lucide-react';

export function LandingFooter() {
  return (
    <footer className="mt-16 border-t border-[var(--app-glass-border)] app-glass-panel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2 space-y-3">
          <BrandLogo size="md" subtitle="Transparent Verified Stays Across Ahmedabad" href="/" />
          <p className="text-xs sm:text-sm text-slate-600 dark:text-[#B4C2B8] max-w-md leading-relaxed">
            Physically verified PG & co-living accommodation across Ahmedabad with zero brokerage,
            transparent monthly cost breakdowns, and real-time PostgreSQL availability.
          </p>
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <ShieldCheck className="w-4 h-4" />
            DPDP Compliant Tenant Verification & Direct Owner Connections
          </div>
        </div>

        <div className="space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#96A69B]">
            PGCity Web Ecosystem
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="text-slate-700 dark:text-[#D5DDD8] hover:text-[var(--theme-text)]">
                Landing Showcase (:4000)
              </Link>
            </li>
            <li>
              <a
                href={`${APP_URLS.portal}/login`}
                className="inline-flex items-center gap-1 text-slate-700 dark:text-[#D5DDD8] hover:text-[var(--theme-text)]"
              >
                WebPortal Sign In / Sign Up (:4001)
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </li>
            <li>
              <a
                href={`${APP_URLS.admin}/login`}
                className="inline-flex items-center gap-1 text-slate-700 dark:text-[#D5DDD8] hover:text-[var(--theme-text)]"
              >
                Admin Console Login (:4002)
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </li>
            <li>
              <Link
                href="/spaces"
                className="text-slate-700 dark:text-[#D5DDD8] hover:text-[var(--theme-text)]"
              >
                Verified Spaces Directory
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#96A69B]">
            Key Ahmedabad Hubs
          </h4>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-[#B4C2B8]">
            <li className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[var(--theme-text)]" />
              Navrangpura • CEPT & Gujarat Univ
            </li>
            <li className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[var(--theme-text)]" />
              Chharodi • Nirma SG Highway
            </li>
            <li className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[var(--theme-text)]" />
              Prahlad Nagar • Corporate Hubs
            </li>
            <li className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[var(--theme-text)]" />
              Bodakdev • Sindhu Bhavan Rd
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
