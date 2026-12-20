'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CalendarDays, ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface AppDatePickerProps {
  label?: string;
  value?: string; // YYYY-MM-DD
  onValueChange?: (val: string) => void;
  onChange?: (val: string) => void;
  placeholder?: string;
  isRequired?: boolean;
  isInvalid?: boolean;
  errorMessage?: string;
  isDisabled?: boolean;
  className?: string;
  id?: string;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function parseIsoDate(value?: string): Date | null {
  if (!value) return null;
  const parts = value.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return null;
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  return Number.isNaN(d.getTime()) ? null : d;
}

function toIsoDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Accessible Liquid Glass date picker replacing native HTML5 date inputs. */
export function AppDatePicker({
  label,
  value,
  onValueChange,
  onChange,
  placeholder = 'Select date...',
  isRequired,
  isInvalid,
  errorMessage,
  isDisabled = false,
  className = '',
  id,
}: AppDatePickerProps) {
  const generatedId = React.useId();
  const pickerId = id ?? generatedId;
  const cleanLabel = typeof label === 'string' ? label.replace(/\s*\*+\s*$/, '').trim() : label;
  const parsed = useMemo(() => parseIsoDate(value), [value]);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [viewMonth, setViewMonth] = useState(() => {
    const base = parsed ?? new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 280 });

  useEffect(() => {
    if (!open) return;
    const sync = () => {
      if (!triggerRef.current) return;
      const rect = triggerRef.current.getBoundingClientRect();
      const menuH = 290;
      const flip = window.innerHeight - rect.bottom < menuH && rect.top > menuH;
      setCoords({
        top: flip ? Math.max(8, rect.top - menuH - 6) : Math.min(window.innerHeight - menuH - 8, rect.bottom + 6),
        left: Math.min(rect.left, window.innerWidth - 296),
        width: Math.max(rect.width, 280),
      });
    };
    sync();
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!triggerRef.current?.contains(target) && !menuRef.current?.contains(target)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('resize', sync);
    window.addEventListener('scroll', sync, true);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('resize', sync);
      window.removeEventListener('scroll', sync, true);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const emitChange = (next: string) => {
    onValueChange?.(next);
    onChange?.(next);
  };

  const year = viewMonth.getFullYear();
  const monthIdx = viewMonth.getMonth();
  const firstDay = new Date(year, monthIdx, 1).getDay();
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
  const cells = [
    ...Array<number | null>(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const formatted = parsed
    ? parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : null;

  return (
    <div className={`flex flex-col gap-1.5 w-full min-w-0 ${className}`}>
      {cleanLabel && (
        <label
          htmlFor={pickerId}
          className="block text-xs font-semibold text-slate-700 dark:text-[#D5DFDA] leading-tight"
        >
          <span>{cleanLabel}</span>
          {isRequired && <span className="text-rose-600 dark:text-rose-400 font-bold ml-0.5">*</span>}
        </label>
      )}
      <div className="relative flex items-center">
        <button
          ref={triggerRef}
          id={pickerId}
          type="button"
          disabled={isDisabled}
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-invalid={isInvalid ? true : undefined}
          onClick={() => {
            if (isDisabled) return;
            if (!open) {
              const base = parsed ?? new Date();
              setViewMonth(new Date(base.getFullYear(), base.getMonth(), 1));
            }
            setOpen((p) => !p);
          }}
          className={`app-control-surface w-full h-11 min-h-[44px] px-3 flex items-center justify-between gap-2 rounded-[var(--app-radius-control)] border text-xs sm:text-sm font-medium text-left transition-all outline-none cursor-pointer ${
            isInvalid
              ? 'border-rose-500/80 ring-2 ring-rose-500/20'
              : 'border-[var(--glass-border-strong)] dark:border-[var(--glass-border)] hover:border-slate-400/70 dark:hover:border-white/30 focus-visible:!border-[var(--theme-solid-bg)] focus-visible:ring-2 focus-visible:ring-[var(--theme-ring)]'
          } ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <span className={`inline-flex items-center gap-2 truncate ${formatted ? 'text-slate-900 dark:text-[#F4F7F5]' : 'text-slate-500 dark:text-[#8FA098]'}`}>
            <CalendarDays className="w-4 h-4 shrink-0 text-slate-400" aria-hidden="true" />
            <span className="truncate">{formatted ?? placeholder}</span>
          </span>
        </button>
        {parsed && !isDisabled && (
          <button
            type="button"
            aria-label="Clear selected date"
            onClick={() => emitChange('')}
            className="absolute right-2.5 p-1 rounded text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
      {errorMessage && (
        <p role="alert" className="text-xs text-rose-600 dark:text-rose-400 font-medium">
          {errorMessage}
        </p>
      )}

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={menuRef}
            role="dialog"
            aria-label="Select date"
            style={{ top: coords.top, left: coords.left, width: coords.width }}
            className="fixed z-50 app-popover-surface rounded-[var(--app-radius-card)] p-3.5 shadow-2xl border border-[var(--glass-border-strong)] dark:border-[var(--glass-border)] space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <button
                type="button"
                aria-label="Previous month"
                onClick={() => setViewMonth(new Date(year, monthIdx - 1, 1))}
                className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-bold text-slate-900 dark:text-white">
                {viewMonth.toLocaleString('en-US', { month: 'long', year: 'numeric' })}
              </span>
              <button
                type="button"
                aria-label="Next month"
                onClick={() => setViewMonth(new Date(year, monthIdx + 1, 1))}
                className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-slate-500 dark:text-slate-400">
              {WEEKDAYS.map((w) => (
                <div key={w} className="py-1">{w}</div>
              ))}
              {cells.map((day, idx) => {
                if (!day) return <div key={`empty-${idx}`} />;
                const selected =
                  parsed &&
                  parsed.getFullYear() === year &&
                  parsed.getMonth() === monthIdx &&
                  parsed.getDate() === day;
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => {
                      emitChange(toIsoDate(new Date(year, monthIdx, day)));
                      setOpen(false);
                    }}
                    className={`h-7 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[var(--theme-solid-bg)] text-[var(--theme-solid-text)] shadow-xs'
                        : 'text-slate-800 dark:text-slate-200 hover:bg-black/5 dark:hover:bg-white/10'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
