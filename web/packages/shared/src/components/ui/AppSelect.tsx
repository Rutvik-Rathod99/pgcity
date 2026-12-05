'use client';

import React from 'react';
import { Select, SelectProps, SelectItem } from '@heroui/react';

export { SelectItem };

export interface AppSelectProps extends Omit<SelectProps, 'children' | 'label'> {
  items?: Array<{ key: string; label: string }>;
  children?: React.ReactNode;
  label?: string;
  isRequired?: boolean;
}

export function AppSelect({
  variant = 'bordered',
  size = 'sm',
  radius = 'md',
  classNames,
  items,
  children,
  label,
  placeholder,
  selectedKeys,
  isRequired,
  isInvalid,
  errorMessage,
  className = '',
  id,
  popoverProps,
  'aria-label': ariaLabel,
  ...props
}: AppSelectProps & { radius?: 'none' | 'sm' | 'md' | 'lg' | 'full' }) {
  const generatedId = React.useId();
  const selectId = id ?? generatedId;
  const cleanLabel = typeof label === 'string' ? label.replace(/\s*\*+\s*$/, '').trim() : label;
  const resolvedPlaceholder = placeholder?.trim() || (typeof cleanLabel === 'string' ? `Select ${cleanLabel}` : 'Select an option');
  const normalizedSelectedKeys =
    selectedKeys === 'all'
      ? 'all'
      : selectedKeys !== undefined
        ? Array.from(selectedKeys).filter((k) => k !== '' && k !== undefined && k !== null)
        : undefined;

  return (
    <div className={`flex flex-col gap-1.5 w-full min-w-0 ${className}`}>
      {cleanLabel && (
        <label
          htmlFor={selectId}
          className="block text-xs font-semibold text-slate-700 dark:text-[#D5DFDA] leading-tight"
        >
          <span>{cleanLabel}</span>
          {isRequired && <span className="text-rose-600 dark:text-rose-400 font-bold ml-0.5">*</span>}
        </label>
      )}
      <Select
        id={selectId}
        aria-label={ariaLabel ?? (typeof cleanLabel === 'string' ? cleanLabel : 'Select option')}
        placeholder={resolvedPlaceholder}
        {...(normalizedSelectedKeys !== undefined ? { selectedKeys: normalizedSelectedKeys } : {})}
        variant={variant}
        size={size}
        radius={radius}
        isInvalid={isInvalid}
        errorMessage={errorMessage}
        popoverProps={{ disableAnimation: true, ...popoverProps }}
        classNames={{
          base: 'w-full min-w-0',
          trigger:
            'app-control-surface h-11 min-h-[44px] px-3 rounded-[var(--app-radius-control)] border border-[var(--glass-border-strong)] dark:border-[var(--glass-border)] hover:border-slate-400/70 dark:hover:border-white/30 focus:!border-[var(--theme-solid-bg)] data-[open=true]:!border-[var(--theme-solid-bg)] focus:ring-2 focus:ring-[var(--theme-ring)] transition-all duration-150',
          innerWrapper: 'min-w-0 overflow-hidden',
          value:
            'truncate text-xs sm:text-sm font-medium text-slate-500 dark:text-[#8FA098] group-data-[has-value=true]:text-slate-900 dark:group-data-[has-value=true]:text-[#F4F7F5]',
          popoverContent:
            'app-popover-surface rounded-[var(--app-radius-card)] min-w-[220px] max-w-[calc(100vw-2rem)] p-1',
          errorMessage: 'text-xs text-rose-600 dark:text-rose-400 mt-1 font-medium',
          ...classNames,
        }}
        {...props}
      >
        {items
          ? items.map((item) => (
              <SelectItem key={item.key} textValue={item.label}>
                {item.label}
              </SelectItem>
            ))
          : (children as React.ReactElement)}
      </Select>
    </div>
  );
}
