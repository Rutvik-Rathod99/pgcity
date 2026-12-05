'use client';

import React from 'react';
import { PageHeader, ProfileAppearanceTab } from '@pgcity/shared';

export default function PortalSettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Appearance & Preferences"
        subtitle="SchoolzOk Liquid Glass Studio — Light/Dark/System theme, 4 surfaces, 10–80% transparency, 13 palettes, 10 fonts, typography scale, density & corner radius"
      />
      <ProfileAppearanceTab />
    </div>
  );
}
