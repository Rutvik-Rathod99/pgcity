import type { Metadata, Viewport } from 'next';
import { cookies } from 'next/headers';
import { AppProviders, APPEARANCE_INIT_SCRIPT } from '@pgcity/shared';
import { AdminShell } from '@/components/AdminShell';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'PGCity Admin Portal | Inventory, Leads & Analytics Console',
  description:
    'Manage verified Ahmedabad PG accommodations, student enrollment approvals, partner onboarding inquiries, and analytics with SchoolzOk Liquid Glass UI.',
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = cookies();
  const initialSidebarCollapsed = cookieStore.get('pgcity_sidebar_collapsed')?.value !== 'false';

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: APPEARANCE_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased app-shell-canvas">
        <AppProviders initialSidebarCollapsed={initialSidebarCollapsed}>
          <AdminShell>{children}</AdminShell>
        </AppProviders>
      </body>
    </html>
  );
}
