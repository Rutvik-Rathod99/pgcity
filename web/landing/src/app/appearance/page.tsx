'use client';

import React from 'react';
import { LandingNavbar } from '@/components/LandingNavbar';
import { LandingFooter } from '@/components/LandingFooter';
import { PageHeader, ProfileAppearanceTab } from '@pgcity/shared';

export default function LandingAppearancePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <LandingNavbar />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <PageHeader
          title="Appearance Studio"
          subtitle="Identical SchoolzOk Liquid Glass UI customization — theme mode, surface backdrop, transparency, 13 palettes, 10 fonts, scale & density"
        />
        <ProfileAppearanceTab />
      </main>
      <LandingFooter />
    </div>
  );
}
