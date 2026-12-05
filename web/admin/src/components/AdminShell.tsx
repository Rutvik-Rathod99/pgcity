'use client';

import React from 'react';
import { APP_URLS, AppShell, type ShellNavSection } from '@pgcity/shared';
import {
  BarChart3,
  Building2,
  FileCheck2,
  HeartHandshake,
  LayoutDashboard,
  MessageSquareMore,
  PlusCircle,
  Settings,
} from 'lucide-react';

export function AdminShell({ children }: { children: React.ReactNode }) {
  const sections: ShellNavSection[] = React.useMemo(
    () => [
      {
        title: 'Executive Suite',
        items: [
          { key: 'overview', label: 'Dashboard Overview', href: '/', icon: LayoutDashboard },
          { key: 'analytics', label: 'Demand & Funnel', href: '/analytics', icon: BarChart3 },
        ],
      },
      {
        title: 'Property & Lead Ops',
        items: [
          { key: 'properties', label: 'PG Inventory', href: '/properties', icon: Building2 },
          { key: 'new_pg', label: 'Add New Residence', href: '/properties/new', icon: PlusCircle },
          { key: 'leads', label: 'Enrollment Leads', href: '/leads', icon: FileCheck2 },
          { key: 'inquiries', label: 'Partner Inquiries', href: '/inquiries', icon: HeartHandshake },
        ],
      },
      {
        title: 'Trust & Moderation',
        items: [{ key: 'community', label: 'Staff Q&A & Roommates', href: '/community', icon: MessageSquareMore }],
      },
      {
        title: 'Console Theme',
        items: [{ key: 'settings', label: 'Appearance & Settings', href: '/settings', icon: Settings }],
      },
    ],
    []
  );

  return (
    <AppShell
      portalLabel="PGCity Operations Admin"
      portalBadge="ADMIN CONSOLE"
      sections={sections}
      settingsHref="/settings"
      profileHref="/settings"
      userName="Aarav Patel"
      userRoleLabel="City Ops Director"
      quickLinks={[
        { label: 'Landing', href: APP_URLS.landing, external: true },
        { label: 'WebPortal', href: APP_URLS.portal, external: true },
      ]}
    >
      <div className="space-y-6 pb-10">{children}</div>
    </AppShell>
  );
}
