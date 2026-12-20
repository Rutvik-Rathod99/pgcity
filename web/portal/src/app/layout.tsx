import type { Metadata, Viewport } from 'next';
import { cookies } from 'next/headers';
import { AppProviders, APPEARANCE_INIT_SCRIPT } from '@pgcity/shared';
import { CompareProvider } from '@/context/CompareContext';
import { PortalShell } from '@/components/PortalShell';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'PGCity WebPortal | Student & Resident Application',
  description:
    'Discover verified PGs on an interactive map, calculate true move-in rent, unlock warden contacts, enroll digitally, find roommates, and customize SchoolzOk Liquid Glass appearance.',
};

export default function PortalRootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = cookies();
  const initialSidebarCollapsed = cookieStore.get('pgcity_sidebar_collapsed')?.value !== 'false';

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: APPEARANCE_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased app-shell-canvas">
        <AppProviders initialSidebarCollapsed={initialSidebarCollapsed}>
          <CompareProvider>
            <PortalShell>{children}</PortalShell>
          </CompareProvider>
        </AppProviders>
      </body>
    </html>
  );
}
