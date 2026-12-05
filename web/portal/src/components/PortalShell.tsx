'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  APP_URLS,
  AppButton,
  AppShell,
  type NotificationModel,
  type ShellNavSection,
  type UserModel,
} from '@pgcity/shared';
import {
  Bell,
  BookmarkCheck,
  Bot,
  Compass,
  FileCheck2,
  GitCompareArrows,
  HelpCircle,
  MessageSquare,
  ReceiptIndianRupee,
  Settings,
  ShieldAlert,
  User,
  Users,
  Utensils,
  X,
} from 'lucide-react';
import { useCompare } from '@/context/CompareContext';

export function PortalShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { compareItems, clearCompare } = useCompare();
  const [userName, setUserName] = React.useState('Yuvraj Mehta');
  const [unreadCount, setUnreadCount] = React.useState(0);

  React.useEffect(() => {
    let cancelled = false;
    async function loadMeta() {
      try {
        const [uRes, nRes] = await Promise.all([
          fetch('/api/profile', { cache: 'no-store' }),
          fetch('/api/notifications', { cache: 'no-store' }),
        ]);
        const uJson = (await uRes.json()) as { data?: UserModel };
        const nJson = (await nRes.json()) as { data?: NotificationModel[] };
        if (!cancelled) {
          if (uJson.data?.fullName) setUserName(uJson.data.fullName);
          if (Array.isArray(nJson.data)) {
            setUnreadCount(nJson.data.filter((n) => !n.isRead).length);
          }
        }
      } catch {
        // non-fatal shell header badge poll
      }
    }
    loadMeta();
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  const sections: ShellNavSection[] = React.useMemo(
    () => [
      {
        title: 'Discover & Decide',
        items: [
          { key: 'explore', label: 'Explore PGs', href: '/', icon: Compass },
          { key: 'saved', label: 'Saved Stays', href: '/saved', icon: BookmarkCheck },
          {
            key: 'compare',
            label: 'Compare Spaces',
            href: '/compare',
            icon: GitCompareArrows,
            badge: compareItems.length > 0 ? String(compareItems.length) : undefined,
          },
          { key: 'ai', label: 'AI PG Advisor', href: '/ai-assistant', icon: Bot },
        ],
      },
      {
        title: 'Campus & Living',
        items: [
          { key: 'roommates', label: 'Roommate Finder', href: '/roommates', icon: Users },
          { key: 'tiffin', label: 'Tiffin & Mess', href: '/tiffin', icon: Utensils },
          { key: 'community', label: 'Community Q&A', href: '/community', icon: HelpCircle },
          { key: 'safety', label: 'Safety & SOS', href: '/safety', icon: ShieldAlert },
        ],
      },
      {
        title: 'My Residency',
        items: [
          { key: 'enrollments', label: 'My Enrollments', href: '/enrollments', icon: FileCheck2 },
          { key: 'chat', label: 'Warden Chat', href: '/chat', icon: MessageSquare },
          { key: 'receipts', label: 'Rent Receipts', href: '/receipts', icon: ReceiptIndianRupee },
          {
            key: 'notifications',
            label: 'Notifications',
            href: '/notifications',
            icon: Bell,
            badge: unreadCount > 0 ? String(unreadCount) : undefined,
          },
        ],
      },
      {
        title: 'Account & Theme',
        items: [
          { key: 'profile', label: 'My Profile', href: '/profile', icon: User },
          { key: 'settings', label: 'Appearance & Settings', href: '/settings', icon: Settings },
        ],
      },
    ],
    [compareItems.length, unreadCount]
  );

  return (
    <AppShell
      portalLabel="Student & Resident WebPortal"
      portalBadge="PORTAL"
      sections={sections}
      settingsHref="/settings"
      profileHref="/profile"
      userName={userName}
      userRoleLabel="Verified Resident"
      quickLinks={[
        { label: 'Landing', href: APP_URLS.landing, external: true },
        { label: 'Admin', href: APP_URLS.admin, external: true },
      ]}
    >
      <div className="space-y-6 pb-12">
        {children}

        {compareItems.length > 0 && pathname !== '/compare' && (
          <div className="sticky bottom-3 z-30 app-glass-elevated rounded-[var(--app-radius-card)] p-3 border border-[var(--app-glass-border)] shadow-xl flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--theme-text)]">
                <GitCompareArrows className="w-4 h-4" />
                Compare Queue ({compareItems.length}/3):
              </span>
              {compareItems.map((pg) => (
                <span
                  key={pg.id}
                  className="text-xs px-2.5 py-1 rounded-full bg-[var(--app-surface-subtle)] border border-[var(--app-glass-border)] font-medium"
                >
                  {pg.name}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <AppButton size="sm" variant="bordered" onPress={clearCompare} startContent={<X className="w-3.5 h-3.5" />}>
                Clear
              </AppButton>
              <Link href="/compare">
                <AppButton size="sm" color="primary">
                  Open Matrix
                </AppButton>
              </Link>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
