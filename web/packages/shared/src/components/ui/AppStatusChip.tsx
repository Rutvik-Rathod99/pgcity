'use client';

import React from 'react';
import { Chip, ChipProps } from '@heroui/react';

type SemanticColor = 'success' | 'danger' | 'warning' | 'primary' | 'secondary' | 'default';

export interface AppStatusChipProps extends Omit<ChipProps, 'color'> {
  status?: string;
  label?: string;
  color?: SemanticColor | 'neutral';
  icon?: React.ReactNode;
}

const CHIP_COLOR_STYLES: Record<SemanticColor, string> = {
  success:
    'bg-emerald-500/12 text-emerald-900 border border-emerald-600/25 dark:bg-emerald-500/16 dark:text-emerald-200 dark:border-emerald-400/30',
  danger:
    'bg-rose-500/12 text-rose-900 border border-rose-600/25 dark:bg-rose-500/16 dark:text-rose-200 dark:border-rose-400/30',
  warning:
    'bg-amber-500/14 text-amber-950 border border-amber-600/28 dark:bg-amber-500/18 dark:text-amber-200 dark:border-amber-400/32',
  primary:
    'bg-sky-500/12 text-sky-900 border border-sky-600/25 dark:bg-sky-500/16 dark:text-sky-200 dark:border-sky-400/30',
  secondary:
    'bg-teal-500/12 text-teal-900 border border-teal-600/25 dark:bg-teal-500/16 dark:text-teal-200 dark:border-teal-400/30',
  default:
    'bg-slate-500/10 text-slate-800 border border-slate-400/25 dark:bg-white/10 dark:text-[#E2EAE6] dark:border-white/15',
};

export function AppStatusChip({
  status,
  label,
  color: explicitColor,
  icon,
  startContent,
  size = 'sm',
  variant = 'flat',
  classNames,
  ...props
}: AppStatusChipProps) {
  const norm = (status || label || '').replace(/[\s-]/g, '_').toUpperCase();
  let color: SemanticColor =
    explicitColor === 'neutral' ? 'default' : explicitColor ?? 'default';

  if (!explicitColor) {
    if (
      [
        'ACTIVE',
        'PAID',
        'PUBLISHED',
        'COMPLETED',
        'APPROVED',
        'VERIFIED',
        'ACCEPTED',
        'AVAILABLE',
        'ONBOARDED',
      ].includes(norm)
    ) {
      color = 'success';
    } else if (
      ['REJECTED', 'DECLINED', 'FAILED', 'CANCELLED', 'SUSPENDED', 'FULL', 'ARCHIVED'].includes(norm)
    ) {
      color = 'danger';
    } else if (
      [
        'PENDING',
        'PENDINGVERIFICATION',
        'PENDING_VERIFICATION',
        'UNDERREVIEW',
        'UNDER_REVIEW',
        'LIMITED',
        'LIMITED_BEDS',
        'CONTACTED',
      ].includes(norm)
    ) {
      color = 'warning';
    } else if (['SUBMITTED', 'NEW', 'DRAFT', 'CO_LIVING', 'GIRLS', 'BOYS'].includes(norm)) {
      color = 'primary';
    }
  }

  return (
    <Chip
      size={size}
      variant={variant}
      color={color}
      startContent={icon ?? startContent}
      classNames={{
        base: `font-semibold tracking-wide uppercase text-[10px] px-2.5 h-5 shrink-0 whitespace-nowrap rounded-full ${CHIP_COLOR_STYLES[color]}`,
        ...classNames,
      }}
      {...props}
    >
      {label || status}
    </Chip>
  );
}
