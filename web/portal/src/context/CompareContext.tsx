'use client';

import React from 'react';
import { notify, type PGModel } from '@pgcity/shared';

interface CompareContextValue {
  compareItems: PGModel[];
  isComparing: (pgId: string) => boolean;
  toggleCompare: (pg: PGModel) => void;
  removeCompare: (pgId: string) => void;
  clearCompare: () => void;
}

const CompareContext = React.createContext<CompareContextValue | null>(null);
const STORAGE_KEY = 'pgcity_compare_items_v1';

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [compareItems, setCompareItems] = React.useState<PGModel[]>([]);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PGModel[];
        if (Array.isArray(parsed)) setCompareItems(parsed.slice(0, 3));
      }
    } catch {
      // ignore storage issues
    }
  }, []);

  React.useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(compareItems));
    } catch {
      // ignore
    }
  }, [compareItems]);

  const isComparing = React.useCallback(
    (pgId: string) => compareItems.some((p) => p.id === pgId),
    [compareItems]
  );

  const toggleCompare = React.useCallback((pg: PGModel) => {
    setCompareItems((prev) => {
      if (prev.some((p) => p.id === pg.id)) {
        return prev.filter((p) => p.id !== pg.id);
      }
      if (prev.length >= 3) {
        notify.warning('Compare Limit Reached', 'Compare up to 3 PGs side by side.');
        return prev;
      }
      notify.info('Added to Compare', `${pg.name} queued in comparison dock.`);
      return [...prev, pg];
    });
  }, []);

  const removeCompare = React.useCallback((pgId: string) => {
    setCompareItems((prev) => prev.filter((p) => p.id !== pgId));
  }, []);

  const clearCompare = React.useCallback(() => {
    setCompareItems([]);
  }, []);

  return (
    <CompareContext.Provider
      value={{ compareItems, isComparing, toggleCompare, removeCompare, clearCompare }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare(): CompareContextValue {
  const ctx = React.useContext(CompareContext);
  if (!ctx) throw new Error('useCompare must be used inside CompareProvider');
  return ctx;
}
