'use client';

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AppButton } from './AppButton';
import { AppSelect, SelectItem } from './AppSelect';
import { PAGE_SIZE_OPTIONS } from '../../types/pgcity';

export interface PaginationBarProps {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages?: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  itemLabel?: string;
  pageSizeOptions?: readonly number[];
  isLoading?: boolean;
  className?: string;
}

export function PaginationBar({
  page,
  pageSize,
  totalItems,
  totalPages: propTotalPages,
  onPageChange,
  onPageSizeChange,
  itemLabel = 'records',
  pageSizeOptions = PAGE_SIZE_OPTIONS,
  isLoading = false,
  className = '',
}: PaginationBarProps) {
  const safePageSize = Math.max(1, pageSize);
  const totalPages = Math.max(1, propTotalPages ?? Math.ceil(totalItems / safePageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const canPrev = currentPage > 1;
  const canNext = currentPage < totalPages;

  const startIndex = totalItems === 0 ? 0 : (currentPage - 1) * safePageSize + 1;
  const endIndex = Math.min(currentPage * safePageSize, totalItems);

  const visiblePages = React.useMemo(() => {
    const pages: Array<number | 'ellipsis'> = [];
    if (totalPages <= 7) {
      for (let p = 1; p <= totalPages; p += 1) pages.push(p);
      return pages;
    }
    pages.push(1);
    const left = Math.max(2, currentPage - 1);
    const right = Math.min(totalPages - 1, currentPage + 1);
    if (left > 2) pages.push('ellipsis');
    for (let p = left; p <= right; p += 1) pages.push(p);
    if (right < totalPages - 1) pages.push('ellipsis');
    pages.push(totalPages);
    return pages;
  }, [currentPage, totalPages]);

  const effectiveOptions = React.useMemo(() => {
    const set = new Set<number>([...pageSizeOptions, safePageSize]);
    return Array.from(set).sort((a, b) => a - b);
  }, [safePageSize, pageSizeOptions]);

  return (
    <div
      className={`app-glass-card rounded-[var(--app-radius-card)] p-3 sm:px-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs ${className}`}
      role="navigation"
      aria-label={`Pagination for ${itemLabel}`}
    >
      <div className="flex flex-wrap items-center gap-3 text-slate-600 dark:text-[#A1B0A9]">
        <span className="tabular-nums">
          {totalItems === 0 ? (
            <>0 {itemLabel}</>
          ) : (
            <>
              Showing <strong className="text-slate-900 dark:text-[#F4F7F5]">{startIndex}</strong>&ndash;
              <strong className="text-slate-900 dark:text-[#F4F7F5]">{endIndex}</strong> of{' '}
              <strong className="text-slate-900 dark:text-[#F4F7F5]">{totalItems}</strong> {itemLabel}
            </>
          )}
        </span>

        <div className="flex items-center gap-1.5">
          <span>Rows:</span>
          <AppSelect
            aria-label={`Rows per page for ${itemLabel}`}
            size="sm"
            className="w-24"
            classNames={{ trigger: 'min-h-8 h-8 px-2.5' }}
            selectedKeys={new Set([String(safePageSize)])}
            onSelectionChange={(keys) => {
              const raw = Array.from(keys)[0];
              const nextSize = Number(raw);
              if (Number.isFinite(nextSize) && nextSize > 0) {
                onPageSizeChange(nextSize);
              }
            }}
          >
            {effectiveOptions.map((opt) => (
              <SelectItem key={String(opt)} textValue={String(opt)}>
                {opt}
              </SelectItem>
            ))}
          </AppSelect>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <AppButton
          variant="bordered"
          size="sm"
          isDisabled={!canPrev || isLoading}
          onPress={() => onPageChange(currentPage - 1)}
          aria-label="Previous page"
          className="h-8 min-h-8 px-2.5"
          startContent={<ChevronLeft className="w-3.5 h-3.5" />}
        >
          Prev
        </AppButton>

        <div className="flex items-center gap-1">
          {visiblePages.map((p, idx) =>
            p === 'ellipsis' ? (
              <span key={`e-${idx}`} className="px-1.5 text-slate-400">
                &hellip;
              </span>
            ) : (
              <AppButton
                key={p}
                variant={p === currentPage ? 'solid' : 'bordered'}
                color={p === currentPage ? 'primary' : 'default'}
                size="sm"
                isDisabled={isLoading}
                onPress={() => onPageChange(p)}
                aria-label={`Page ${p}`}
                aria-current={p === currentPage ? 'page' : undefined}
                className="h-8 min-h-8 min-w-8 px-2.5"
              >
                {p}
              </AppButton>
            )
          )}
        </div>

        <AppButton
          variant="bordered"
          size="sm"
          isDisabled={!canNext || isLoading}
          onPress={() => onPageChange(currentPage + 1)}
          aria-label="Next page"
          className="h-8 min-h-8 px-2.5"
          endContent={<ChevronRight className="w-3.5 h-3.5" />}
        >
          Next
        </AppButton>
      </div>
    </div>
  );
}
