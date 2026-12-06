import React from 'react';
import { Card, CardBody, Chip } from '@heroui/react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  badge?: string;
  trend?: {
    positive: boolean;
    text: string;
  };
}

export function MetricCard({
  title,
  value,
  subtitle,
  icon: Icon,
  badge,
  trend,
}: MetricCardProps) {
  return (
    <Card shadow="none" className="app-card hover:-translate-y-0.5 transition-all duration-200">
      <CardBody className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0 flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-[#A1B0A9] leading-snug break-words">
              {title}
            </p>
            <div className="text-xl sm:text-2xl xl:text-[26px] font-bold tracking-tight text-slate-900 dark:text-[#F4F7F5] tabular-nums whitespace-nowrap">
              {value}
            </div>
            {subtitle && (
              <p className="text-xs text-slate-600 dark:text-[#A1B0A9] font-medium leading-snug break-words">
                {subtitle}
              </p>
            )}
            {trend && (
              <div
                className={`text-[11px] font-semibold flex items-center gap-1 pt-0.5 ${
                  trend.positive
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-rose-700 dark:text-rose-300'
                }`}
              >
                <span>{trend.positive ? '↑' : '↓'}</span>
                <span>{trend.text}</span>
              </div>
            )}
          </div>
          <div className="w-10 h-10 rounded-full bg-[var(--theme-soft-bg)] border border-[var(--theme-soft-border)] flex items-center justify-center text-[var(--theme-text)] shrink-0">
            <Icon className="w-5 h-5" strokeWidth={1.75} />
          </div>
        </div>
        {badge && (
          <div className="mt-3 pt-3 border-t border-[var(--glass-hairline)]">
            <Chip
              size="sm"
              variant="flat"
              className="text-[10px] h-5 font-semibold rounded-full bg-[var(--theme-soft-bg)] text-[var(--theme-text)] border border-[var(--theme-soft-border)]"
            >
              {badge}
            </Chip>
          </div>
        )}
      </CardBody>
    </Card>
  );
}
