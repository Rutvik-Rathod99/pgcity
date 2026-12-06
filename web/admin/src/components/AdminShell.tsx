'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  APP_URLS,
  AppShell,
  LoadingState,
  getRoleLabel,
  notify,
  type ShellNavSection,
  type UserModel,
} from '@pgcity/shared';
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
const KNOWN_ADMIN_PREFIXES = ['/analytics', '/community', '/inquiries', '/leads', '/login', '/properties', '/settings', '/signup'];

function isBypassShellRoute(pathname: string): boolean {
  const clean = (pathname?.replace(/\/+$/, '') || '') || '/';
  if (FALLBACK_ROUTES.has(clean)) return true;
  if (clean === '/') return false;
  return !KNOWN_ADMIN_PREFIXES.some((p) => clean === p || clean.startsWith(`${p}/`));
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isAuthRoute = PUBLIC_AUTH_ROUTES.some((r) => pathname === r || pathname.startsWith(`${r}/`));
  const isBypassRoute = isAuthRoute || isBypassShellRoute(pathname);

  const [adminUser, setAdminUser] = React.useState<UserModel | null>(null);
  const [authChecked, setAuthChecked] = React.useState(false);

  React.useEffect(() => {
    if (isBypassRoute) {
      setAuthChecked(true);
      return;
    }

    let cancelled = false;
    async function verifyAdminSession() {
      try {
        const res = await fetch('/api/auth/me', { cache: 'no-store' });
        if (!res.ok) {
          if (!cancelled) {
            setAdminUser(null);
            setAuthChecked(true);
            router.replace(`/login?next=${encodeURIComponent(pathname || '/')}`);
          }
          return;
        }
        const json = (await res.json()) as { data?: { user?: UserModel } };
        if (!cancelled) {
          if (json.data?.user) {
            setAdminUser(json.data.user);
            setAuthChecked(true);
          } else {
            setAuthChecked(true);
            router.replace('/login');
          }
        }
      } catch {
        if (!cancelled) {
          setAuthChecked(true);
          router.replace('/login');
        }
      }
    }

    verifyAdminSession();
    return () => {
      cancelled = true;
    };
  }, [isBypassRoute, pathname, router]);

  const handleLogout = React.useCallback(async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      setAdminUser(null);
      notify.info('Signed Out', 'Admin Console session terminated.');
      router.replace('/login');
      router.refresh();
    }
  }, [router]);

  const canManageOps = adminUser?.role !== 'warden_admin';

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
          ...(canManageOps
            ? [
                { key: 'new_pg', label: 'Add New Residence', href: '/properties/new', icon: PlusCircle },
                { key: 'leads', label: 'Enrollment Leads', href: '/leads', icon: FileCheck2 },
                { key: 'inquiries', label: 'Partner Inquiries', href: '/inquiries', icon: HeartHandshake },
              ]
            : []),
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
    [canManageOps]
  );

  if (isBypassRoute) {
    return <>{children}</>;
  }

  if (!authChecked || !adminUser) {
    return (
      <div className="min-h-dvh flex items-center justify-center app-shell-canvas px-4">
        <div className="app-card p-8 max-w-sm w-full">
          <LoadingState label="Verifying Admin Console RBAC session..." />
        </div>
      </div>
    );
  }

  return (
    <AppShell
      portalLabel="PGCity Operations Admin"
      portalBadge="ADMIN CONSOLE"
      sections={sections}
      settingsHref="/settings"
      profileHref="/settings"
      userName={adminUser.fullName}
      userEmail={adminUser.email}
      userRoleLabel={getRoleLabel(adminUser.role)}
      onLogout={handleLogout}
      quickLinks={[
        { label: 'Landing', href: APP_URLS.landing, external: true },
        { label: 'WebPortal', href: `${APP_URLS.portal}/login`, external: true },
      ]}
    >
      <div className="space-y-6 pb-10">{children}</div>
    </AppShell>
  );
}
