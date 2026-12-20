'use client';

import React from 'react';
import Link from 'next/link';
import {
  AppButton,
  AppCard,
  AppStatusChip,
  EmptyState,
  PageHeader,
  formatInr,
  getAvailabilityMeta,
  getPgTypeLabel,
} from '@pgcity/shared';
import { GitCompareArrows, Trash2 } from 'lucide-react';
import { useCompare } from '@/context/CompareContext';

export default function ComparePage() {
  const { compareItems, removeCompare, clearCompare } = useCompare();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Side-by-Side PG Comparison Matrix"
        subtitle="Evaluate monthly tariffs, security deposits, tiffin rules, and proximity before booking visits"
        actions={
          compareItems.length > 0 ? (
            <AppButton
              size="sm"
              variant="bordered"
              startContent={<Trash2 className="w-4 h-4" />}
              onPress={clearCompare}
            >
              Clear Matrix
            </AppButton>
          ) : (
            <Link href="/">
              <AppButton size="sm" color="primary">
                Add PGs to Compare
              </AppButton>
            </Link>
          )
        }
      />

      {compareItems.length === 0 ? (
        <EmptyState
          icon={GitCompareArrows}
          title="Your Comparison Matrix Is Empty"
          description="Click the compare button on up to 3 PG cards in Explore or Saved to see an objective side-by-side table."
          action={
            <Link href="/">
              <AppButton color="primary" size="sm">
                Explore PGs
              </AppButton>
            </Link>
          }
        />
      ) : (
        <AppCard className="overflow-x-auto">
          <table className="w-max min-w-full text-left border-collapse text-sm [&_th]:whitespace-nowrap [&_td]:whitespace-nowrap">
            <thead>
              <tr className="border-b border-[var(--app-glass-border)]">
                <th className="p-4 text-xs uppercase tracking-wider text-slate-500 dark:text-[#96A69B] w-44">
                  Criterion
                </th>
                {compareItems.map((pg) => (
                  <th key={pg.id} className="p-4 min-w-[210px] align-top">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/pg/${pg.id}`}
                          className="font-bold text-slate-900 dark:text-[#F4F7F5] hover:text-[var(--theme-text)]"
                        >
                          {pg.name}
                        </Link>
                        <p className="text-xs text-slate-500 dark:text-[#96A69B]">{pg.locality}</p>
                      </div>
                      <AppButton
                        type="button"
                        variant="unstyled"
                        size="unstyled"
                        onClick={() => removeCompare(pg.id)}
                        className="text-xs text-rose-500 hover:underline"
                      >
                        Remove
                      </AppButton>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--app-glass-border)]">
              {[
                { label: 'Monthly Rent', render: (pg: (typeof compareItems)[number]) => formatInr(pg.monthlyRent) },
                { label: 'Security Deposit', render: (pg: (typeof compareItems)[number]) => formatInr(pg.securityDeposit) },
                {
                  label: 'Move-In Total (Mo 1)',
                  render: (pg: (typeof compareItems)[number]) => formatInr(pg.monthlyRent + pg.securityDeposit),
                },
                { label: 'Category', render: (pg: (typeof compareItems)[number]) => getPgTypeLabel(pg.type) },
                { label: 'Sharing Plans', render: (pg: (typeof compareItems)[number]) => pg.sharingType },
                { label: 'Minimum Stay', render: (pg: (typeof compareItems)[number]) => pg.minimumStay },
                { label: 'Food & Tiffin', render: (pg: (typeof compareItems)[number]) => pg.foodOption },
                { label: 'Electricity', render: (pg: (typeof compareItems)[number]) => pg.electricityOption },
                {
                  label: 'Hub Distance',
                  render: (pg: (typeof compareItems)[number]) => `${pg.distanceKm.toFixed(1)} km`,
                },
                {
                  label: 'Availability',
                  render: (pg: (typeof compareItems)[number]) => {
                    const meta = getAvailabilityMeta(pg.availability);
                    return <AppStatusChip label={meta.label} color={meta.color} size="sm" />;
                  },
                },
                {
                  label: 'Amenities',
                  render: (pg: (typeof compareItems)[number]) => pg.amenities.join(', '),
                },
              ].map((row) => (
                <tr key={row.label} className="hover:bg-[var(--app-surface-subtle)]">
                  <td className="p-4 font-semibold text-xs text-slate-600 dark:text-[#B4C2B8]">
                    {row.label}
                  </td>
                  {compareItems.map((pg) => (
                    <td key={pg.id + row.label} className="p-4 text-slate-800 dark:text-[#F4F7F5]">
                      {row.render(pg)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="p-4 font-semibold text-xs text-slate-600 dark:text-[#B4C2B8]">Action</td>
                {compareItems.map((pg) => (
                  <td key={pg.id + '_cta'} className="p-4">
                    <Link href={`/pg/${pg.id}`}>
                      <AppButton color="primary" size="sm">
                        Open & Enroll
                      </AppButton>
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </AppCard>
      )}
    </div>
  );
}
