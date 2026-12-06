'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';

interface SidebarContextType {
  collapsed: boolean;
  mobileOpen: boolean;
  toggleSidebar: () => void;
  toggleMobileSidebar: () => void;
  closeMobileSidebar: () => void;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export function SidebarProvider({
  children,
  initialCollapsed = true,
}: {
  children: React.ReactNode;
  initialCollapsed?: boolean;
}) {
  const [collapsed, setCollapsed] = useState(initialCollapsed);
  const [mobileOpen, setMobileOpen] = useState(false);

  React.useEffect(() => {
    try {
      const stored = localStorage.getItem('pgcity_sidebar_collapsed');
      if (stored !== null) {
        const next = stored === 'true';
        setCollapsed(next);
        document.cookie = `pgcity_sidebar_collapsed=${next}; path=/; max-age=31536000; samesite=lax`;
      } else if (initialCollapsed) {
        localStorage.setItem('pgcity_sidebar_collapsed', 'true');
        document.cookie = 'pgcity_sidebar_collapsed=true; path=/; max-age=31536000; samesite=lax';
      }
    } catch {
      // ignore storage failure
    }
  }, [initialCollapsed]);

  const toggleSidebar = useCallback(() => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('pgcity_sidebar_collapsed', String(next));
        document.cookie = `pgcity_sidebar_collapsed=${next}; path=/; max-age=31536000; samesite=lax`;
      } catch {
        // ignore cookie failure
      }
      return next;
    });
  }, []);

  const toggleMobileSidebar = useCallback(() => setMobileOpen((prev) => !prev), []);
  const closeMobileSidebar = useCallback(() => setMobileOpen(false), []);

  return (
    <SidebarContext.Provider
      value={{ collapsed, mobileOpen, toggleSidebar, toggleMobileSidebar, closeMobileSidebar }}
    >
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar(): SidebarContextType {
  const ctx = useContext(SidebarContext);
  if (!ctx) throw new Error('useSidebar must be used inside SidebarProvider');
  return ctx;
}
