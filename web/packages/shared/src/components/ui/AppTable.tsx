'use client';

import React from 'react';
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  TableProps,
} from '@heroui/react';

export { TableHeader, TableColumn, TableBody, TableRow, TableCell };

export interface AppTableProps extends TableProps {
  ariaLabel?: string;
}

export function AppTable({
  classNames,
  shadow = 'none',
  ariaLabel,
  'aria-label': nativeAriaLabel,
  ...props
}: AppTableProps) {
  return (
    <Table
      aria-label={ariaLabel || nativeAriaLabel || 'Application Data Grid'}
      shadow={shadow}
      classNames={{
        base: 'w-full min-w-0 max-w-full',
        wrapper:
          'app-table-wrapper p-0 w-full max-w-full overflow-x-auto border border-[var(--glass-border)] rounded-[var(--app-radius-card)]',
        table: 'min-w-full w-full',
        th: 'app-table-th font-semibold text-[11px] uppercase tracking-wider py-3 px-4 border-b border-[var(--glass-hairline)] whitespace-nowrap',
        td: 'app-table-td py-3 px-4 text-xs font-medium text-slate-800 dark:text-[#DCE5E0] border-b border-[var(--glass-hairline)] whitespace-nowrap',
        ...classNames,
      }}
      {...props}
    />
  );
}
