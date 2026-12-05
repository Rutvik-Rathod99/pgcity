'use client';

import React from 'react';
import { Toaster } from 'sonner';
import { useAppearance } from '../../context/AppearanceContext';

export function AppToaster() {
  const { resolvedTheme } = useAppearance();

  return (
    <Toaster
      position="top-right"
      theme={resolvedTheme}
      richColors
      closeButton
      toastOptions={{
        className: 'app-glass-toast',
        style: {
          borderRadius: '14px',
          padding: '14px 18px',
          maxWidth: 'min(420px, calc(100vw - 24px))',
          wordBreak: 'break-word',
        },
      }}
    />
  );
}
