import type { Metadata, Viewport } from 'next';
import { AppProviders, LANDING_APPEARANCE_INIT_SCRIPT } from '@pgcity/shared';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'PGCity | Verified PGs & Co-Living in Ahmedabad',
  description:
    'Discover transparent, physically verified PG accommodations, zero-brokerage enrollments, and smart student co-living in Ahmedabad.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANDING_APPEARANCE_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased app-shell-canvas">
        <AppProviders lockAppearanceDefaults>{children}</AppProviders>
      </body>
    </html>
  );
}
