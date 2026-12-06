'use client';

import React from 'react';
import { HeroUIProvider } from '@heroui/react';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { LanguageProvider, useLanguage } from '../../context/LanguageContext';
import { AppearanceProvider } from '../../context/AppearanceContext';
import { SidebarProvider } from '../../context/SidebarContext';
import { AppToaster } from '../shared/AppToaster';

function LocalizedHeroUIProvider({ children }: { children: React.ReactNode }) {
  const { locale } = useLanguage();
  return <HeroUIProvider locale={locale}>{children}</HeroUIProvider>;
}

export function AppProviders({
  children,
  initialSidebarCollapsed = true,
  lockAppearanceDefaults = false,
}: {
  children: React.ReactNode;
  initialSidebarCollapsed?: boolean;
  lockAppearanceDefaults?: boolean;
}) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <LanguageProvider>
        <LocalizedHeroUIProvider>
          <AppearanceProvider lockAppearanceDefaults={lockAppearanceDefaults}>
            <SidebarProvider initialCollapsed={initialSidebarCollapsed}>
              {children}
              <AppToaster />
            </SidebarProvider>
          </AppearanceProvider>
        </LocalizedHeroUIProvider>
      </LanguageProvider>
    </NextThemesProvider>
  );
}
