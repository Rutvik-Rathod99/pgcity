'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  APP_URLS,
  AppButton,
  AppShell,
  LoadingState,
  getRoleLabel,
  notify,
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

const PUBLIC_AUTH_ROUTES = ['/login', '/signup'];
const FALLBACK_ROUTES = new Set([
  '/401',
  '/403',
  '/404',
  '/500',
  '/503',
  '/forbidden',
  '/server-error',
  '/unauthorized',
  '/unavailable',
]);
const KNOWN_PORTAL_PREFIXES = [
  '/ai-assistant',
  '/chat',
  '/community',
  '/compare',
  '/enrollments',
  '/login',
  '/notifications',
  '/pg',
  '/profile',
  '/receipts',
  '/roommates',
  '/safety',
  '/saved',
  '/settings',
  '/signup',
  '/tiffin',
];

function isBypassShellRoute(pathname: string): boolean {
  const clean = (pathname?.replace(/\/+$/, '') || '') || '/';
  if (FALLBACK_ROUTES.has(clean)) return true;
  if (clean === '/') return false;
  return !KNOWN_PORTAL_PREFIXES.some((p) => clean === p || clean.startsWith(`${p}/`));
}

export function PortalShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isAuthRoute = PUBLIC_AUTH_ROUTES.some((r) => pathname === r || pathname.startsWith(`${r}/`));
  const isBypassRoute = isAuthRoute || isBypassShellRoute(pathname);
  const { compareItems, clearCompare } = useCompare();

  const [sessionUser, setSessionUser] = React.useState<UserModel | null>(null);
  const [authChecked, setAuthChecked] = React.useState(false);
  const [unreadCount, setUnreadCount] = React.useState(0);

  React.useEffect(() => {
    if (isBypassRoute) {
      setAuthChecked(true);
      return;
    }

    let cancelled = false;
    async function verifyAndLoadMeta() {
      try {
        const meRes = await fetch('/api/auth/me', { cache: 'no-store' });
        if (!meRes.ok) {
          if (!cancelled) {
            setSessionUser(null);
            setAuthChecked(true);
            router.replace(`/login?next=${encodeURIComponent(pathname || '/')}`);
          }
          return;
        }
        const meJson = (await meRes.json()) as { data?: { user?: UserModel } };
        const user = meJson.data?.user ?? null;
        if (!user) {
          if (!cancelled) {
            setAuthChecked(true);
            router.replace('/login');
          }
          return;
        }

        if (!cancelled) {
          setSessionUser(user);
          setAuthChecked(true);
        }

        const nRes = await fetch('/api/notifications?page=1&pageSize=1', { cache: 'no-store' });
        if (nRes.ok) {
          const nJson = (await nRes.json()) as { meta?: { unreadCount?: number } };
          if (!cancelled && typeof nJson.meta?.unreadCount === 'number') {
            setUnreadCount(nJson.meta.unreadCount);
          }
        }
      } catch {
        if (!cancelled) {
          setAuthChecked(true);
          router.replace('/login');
        }
      }
    }

    verifyAndLoadMeta();
    return () => {
      cancelled = true;
    };
  }, [isBypassRoute, pathname, router]);

  const handleLogout = React.useCallback(async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      setSessionUser(null);
      notify.info('Signed Out', 'Your WebPortal session was closed.');
      router.replace('/login');
      router.refresh();
    }
  }, [router]);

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

  if (isBypassRoute) {
    return <>{children}</>;
  }

  if (!authChecked || !sessionUser) {
    return (
      <div className="min-h-dvh flex items-center justify-center app-shell-canvas px-4">
        <div className="app-card p-8 max-w-sm w-full">
          <LoadingState label="Verifying WebPortal role session..." />
        </div>
      </div>
    );
  }

  return (
    <AppShell
      portalLabel="Student & Resident WebPortal"
      portalBadge="PORTAL"
      sections={sections}
      settingsHref="/settings"
      profileHref="/profile"
      userName={sessionUser.fullName}
      userEmail={sessionUser.email}
      userRoleLabel={getRoleLabel(sessionUser.role)}
      onLogout={handleLogout}
      quickLinks={[
        { label: 'Landing', href: APP_URLS.landing, external: true },
        { label: 'Admin', href: `${APP_URLS.admin}/login`, external: true },
      ]}
    >
      <div className="space-y-6 pb-12">
        {children}

        {compareItems.length > 0 && pathname !== '/compare' && (
          <div className="sticky bottom-3 z-30 app-popover-surface rounded-[var(--app-radius-card)] p-3 border border-[var(--app-glass-border)] shadow-xl flex flex-wrap items-center justify-between gap-3">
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
