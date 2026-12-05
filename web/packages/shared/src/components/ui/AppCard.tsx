'use client';

import React from 'react';
import { Card, CardBody, type CardProps } from '@heroui/react';
import { twMerge } from 'tailwind-merge';

export interface AppCardProps extends CardProps {
  tone?: 'default' | 'elevated' | 'subtle' | 'accent';
}

const TONE_CLASSES: Record<NonNullable<AppCardProps['tone']>, string> = {
  default: 'app-card',
  elevated: 'app-card app-glass-elevated',
  subtle: 'app-glass-well border rounded-[var(--app-radius-card)]',
  accent: 'app-card border-[var(--theme-soft-border)] bg-[var(--theme-soft-bg)]',
};

export function AppCard({
  tone = 'default',
  shadow = 'none',
  className = '',
  children,
  ...props
}: AppCardProps) {
  return (
    <Card shadow={shadow} className={twMerge(TONE_CLASSES[tone], className)} {...props}>
      {children}
    </Card>
  );
}

export { CardBody as AppCardBody };
