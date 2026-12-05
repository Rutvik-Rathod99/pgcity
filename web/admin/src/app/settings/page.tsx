'use client';

import React from 'react';
import { PageHeader, ProfileAppearanceTab } from '@pgcity/shared';

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Console Appearance & Language Studio"
        subtitle="Identical SchoolzOk Liquid Glass customization synced across every Admin panel, table & Recharts dashboard"
      />
      <ProfileAppearanceTab />
    </div>
  );
}
