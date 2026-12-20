'use client';

import React from 'react';
import { Button, ButtonProps } from '@heroui/react';
import { twMerge } from 'tailwind-merge';

type ButtonVariantKey = 'solid' | 'flat' | 'bordered' | 'light' | 'faded' | 'shadow' | 'ghost' | 'unstyled';
type ButtonColorKey = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
type ButtonSizeKey = 'sm' | 'md' | 'lg' | 'unstyled';

export interface AppButtonProps extends Omit<ButtonProps, 'variant' | 'size'> {
  variant?: ButtonVariantKey;
  size?: ButtonSizeKey;
}

interface VariantTokenStyle {
  bg: string;
  text: string;
  border?: string;
}

const SOLID_COLOR_STYLES: Record<ButtonColorKey, VariantTokenStyle> = {
  primary: {
    bg: 'bg-[var(--theme-solid-bg)] hover:bg-[var(--theme-solid-hover)] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_14px_-4px_rgba(var(--theme-primary-rgb),0.40)]',
    text: 'text-[var(--theme-solid-text)]',
  },
  danger: {
    bg: 'bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_14px_-4px_rgba(225,29,72,0.35)]',
    text: 'text-white dark:text-rose-950',
  },
  success: {
    bg: 'bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:hover:bg-emerald-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_14px_-4px_rgba(5,150,105,0.35)]',
    text: 'text-white dark:text-emerald-950',
  },
  warning: {
    bg: 'bg-amber-500 hover:bg-amber-600 dark:bg-amber-400 dark:hover:bg-amber-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_4px_14px_-4px_rgba(217,119,6,0.32)]',
    text: 'text-slate-950 dark:text-slate-950',
  },
  secondary: {
    bg: 'bg-teal-700 hover:bg-teal-800 dark:bg-teal-400 dark:hover:bg-teal-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]',
    text: 'text-white dark:text-teal-950',
  },
  default: {
    bg: 'bg-slate-200/90 hover:bg-slate-300/90 dark:bg-white/15 dark:hover:bg-white/22 shadow-2xs',
    text: 'text-slate-900 dark:text-[#F4F7F5]',
  },
};

const FLAT_COLOR_STYLES: Record<ButtonColorKey, VariantTokenStyle> = {
  primary: {
    bg: 'bg-[var(--theme-soft-bg)] hover:bg-[var(--theme-soft-hover)]',
    border: 'border border-[var(--theme-soft-border)]',
    text: 'text-[var(--theme-text)]',
  },
  danger: {
    bg: 'bg-rose-500/10 hover:bg-rose-500/18 dark:bg-rose-500/16 dark:hover:bg-rose-500/24',
    border: 'border border-rose-500/25 dark:border-rose-400/30',
    text: 'text-rose-800 dark:text-rose-200',
  },
  success: {
    bg: 'bg-emerald-500/12 hover:bg-emerald-500/20 dark:bg-emerald-500/16 dark:hover:bg-emerald-500/24',
    border: 'border border-emerald-600/25 dark:border-emerald-400/30',
    text: 'text-emerald-800 dark:text-emerald-200',
  },
  warning: {
    bg: 'bg-amber-500/14 hover:bg-amber-500/22 dark:bg-amber-500/18 dark:hover:bg-amber-500/26',
    border: 'border border-amber-600/28 dark:border-amber-400/32',
    text: 'text-amber-900 dark:text-amber-200',
  },
  secondary: {
    bg: 'bg-teal-500/12 hover:bg-teal-500/20 dark:bg-teal-500/16 dark:hover:bg-teal-500/24',
    border: 'border border-teal-600/25 dark:border-teal-400/30',
    text: 'text-teal-900 dark:text-teal-200',
  },
  default: {
    bg: 'app-glass-control',
    border: 'border border-[var(--glass-border-strong)] dark:border-[var(--glass-border)]',
    text: 'text-slate-700 dark:text-[#E2EAE6]',
  },
};

const LIGHT_COLOR_STYLES: Record<ButtonColorKey, VariantTokenStyle> = {
  primary: { bg: 'bg-transparent hover:bg-[var(--theme-soft-bg)]', text: 'text-[var(--theme-text)]' },
  danger: { bg: 'bg-transparent hover:bg-rose-500/12 dark:hover:bg-rose-500/18', text: 'text-rose-700 dark:text-rose-300' },
  success: { bg: 'bg-transparent hover:bg-emerald-500/12 dark:hover:bg-emerald-500/18', text: 'text-emerald-800 dark:text-emerald-300' },
  warning: { bg: 'bg-transparent hover:bg-amber-500/12 dark:hover:bg-amber-500/18', text: 'text-amber-800 dark:text-amber-300' },
  secondary: { bg: 'bg-transparent hover:bg-teal-500/12 dark:hover:bg-teal-500/18', text: 'text-teal-800 dark:text-teal-300' },
  default: { bg: 'bg-transparent hover:bg-black/[0.045] dark:hover:bg-white/[0.08]', text: 'text-slate-700 dark:text-[#E2EAE6]' },
};

const BORDERED_COLOR_STYLES: Record<ButtonColorKey, VariantTokenStyle> = {
  primary: { bg: 'app-glass-control hover:bg-[var(--theme-soft-bg)]', border: 'border border-[var(--theme-soft-border)]', text: 'text-[var(--theme-text)]' },
  danger: { bg: 'app-glass-control hover:bg-rose-500/12 dark:hover:bg-rose-500/18', border: 'border border-rose-500/35 dark:border-rose-400/35', text: 'text-rose-700 dark:text-rose-300' },
  success: { bg: 'app-glass-control hover:bg-emerald-500/12 dark:hover:bg-emerald-500/18', border: 'border border-emerald-600/35 dark:border-emerald-400/35', text: 'text-emerald-800 dark:text-emerald-300' },
  warning: { bg: 'app-glass-control hover:bg-amber-500/12 dark:hover:bg-amber-500/18', border: 'border border-amber-600/35 dark:border-amber-400/35', text: 'text-amber-900 dark:text-amber-300' },
  secondary: { bg: 'app-glass-control hover:bg-teal-500/12 dark:hover:bg-teal-500/18', border: 'border border-teal-600/35 dark:border-teal-400/35', text: 'text-teal-800 dark:text-teal-300' },
  default: { bg: 'app-glass-control', border: 'border border-[var(--glass-border-strong)] dark:border-[var(--glass-border)]', text: 'text-slate-800 dark:text-[#F4F7F5]' },
};

function getVariantStyle(variant: ButtonVariantKey, color: ButtonColorKey): VariantTokenStyle {
  if (variant === 'unstyled') return { bg: 'bg-transparent hover:bg-transparent', text: '' };
  if (variant === 'flat') return FLAT_COLOR_STYLES[color];
  if (variant === 'light') return LIGHT_COLOR_STYLES[color];
  if (variant === 'bordered' || variant === 'ghost' || variant === 'faded') {
    return BORDERED_COLOR_STYLES[color];
  }
  return SOLID_COLOR_STYLES[color];
}

export const AppButton = React.forwardRef<HTMLButtonElement, AppButtonProps>(
  function AppButton(
    { size = 'sm', radius, className = '', color, variant, isIconOnly, isLoading, isDisabled, type = 'button', ...props },
    ref
  ) {
    const resolvedRadius = radius ?? (isIconOnly ? 'full' : 'lg');
    const effectiveVariant: ButtonVariantKey = variant ?? 'solid';
    const isUnstyled = effectiveVariant === 'unstyled' || size === 'unstyled';
    const effectiveColor: ButtonColorKey =
      (color as ButtonColorKey) ??
      (effectiveVariant === 'solid' || effectiveVariant === 'shadow' ? 'primary' : 'default');
    const resolvedDisabled = isDisabled ?? (props as { disabled?: boolean }).disabled;

    const colorPattern =
      '(?:white|black|transparent|current|inherit|slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|navy|ivory|saffron|primary|secondary|success|warning|danger|default|foreground)';
    const tokenStyle = getVariantStyle(effectiveVariant, effectiveColor);
    const hasCustomBg = new RegExp(`(?:^|\\s)(?:dark:|hover:)?bg-${colorPattern}`).test(className);
    const hasCustomText = new RegExp(`(?:^|\\s)(?:dark:|hover:)?text-${colorPattern}`).test(className);
    const hasCustomBorder = new RegExp(`(?:^|\\s)(?:dark:|hover:)?border-${colorPattern}`).test(className);

    const sizeClasses = isUnstyled
      ? ['min-w-0 h-auto min-h-0 p-0 overflow-visible']
      : isIconOnly
        ? [
            size === 'sm' && 'h-9 w-9 min-w-9 px-0 text-xs',
            size === 'md' && 'h-10 w-10 min-w-10 px-0 text-sm',
            size === 'lg' && 'h-11 w-11 min-w-11 px-0 text-base',
          ]
        : [
            size === 'sm' && 'min-h-9 h-auto py-1.5 px-3.5 text-xs',
            size === 'md' && 'min-h-10 h-auto py-2 px-4 text-sm',
            size === 'lg' && 'min-h-11 h-auto py-2.5 px-5 text-base',
          ];

    const defaultClasses = isUnstyled
      ? twMerge(
          'min-w-0 h-auto min-h-0 p-0 bg-transparent hover:bg-transparent data-[hover=true]:bg-transparent shadow-none font-normal transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-solid-bg)]',
          className
        )
      : twMerge(
          [
            'font-semibold max-w-full transition-[transform,background-color,border-color,box-shadow] duration-150 active:scale-[0.98]',
            !isIconOnly && 'whitespace-nowrap shrink-0 text-center leading-snug',
            resolvedRadius !== 'full' && 'rounded-[var(--app-radius-control)]',
            isIconOnly && resolvedRadius === 'full' && 'rounded-full',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-solid-bg)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent',
            'disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed',
            isIconOnly && '[&>svg]:shrink-0',
            ...sizeClasses,
            !hasCustomBg && tokenStyle.bg,
            !hasCustomBorder && tokenStyle.border,
            !hasCustomText && tokenStyle.text,
          ]
            .filter(Boolean)
            .join(' '),
          className
        );

    const heroVariant = effectiveVariant === 'unstyled' ? 'light' : effectiveVariant;
    const heroSize = size === 'unstyled' ? 'sm' : size;

    return (
      <Button
        ref={ref}
        type={type}
        disableRipple={isUnstyled}
        size={heroSize}
        radius={resolvedRadius}
        color={color}
        variant={heroVariant}
        isIconOnly={isIconOnly}
        isLoading={isLoading}
        isDisabled={resolvedDisabled}
        aria-busy={isLoading ? true : undefined}
        className={defaultClasses}
        {...props}
      />
    );
  }
);

AppButton.displayName = 'AppButton';
