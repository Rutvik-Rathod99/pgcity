import type { Metadata } from 'next';
import { AppProviders, APPEARANCE_INIT_SCRIPT } from '@pgcity/shared';
import { AdminShell } from '@/components/AdminShell';
import './globals.css';

export const metadata: Metadata = {
  title: 'PGCity Admin Portal | Inventory, Leads & Analytics Console',
  description:
    'Manage verified Ahmedabad PG accommodations, student enrollment approvals, partner onboarding inquiries, and analytics with SchoolzOk Liquid Glass UI.',
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: APPEARANCE_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased app-shell-canvas">
        <AppProviders>
          <AdminShell>{children}</AdminShell>
        </AppProviders>
      </body>
    </html>
  );
}
