'use client';

import React from 'react';
import { PageHeader } from '@pgcity/shared';
import { PropertyEditorForm } from '@/components/PropertyEditorForm';

export default function NewPropertyPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Onboard New Verified PG Property"
        subtitle="Creates a live PostgreSQL residence record immediately available across LandingWebSite and WebPortal"
      />
      <PropertyEditorForm mode="create" />
    </div>
  );
}
