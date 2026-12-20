'use client';

import React from 'react';
import Link from 'next/link';
import {
  AppButton,
  AppCard,
  AppStatusChip,
  EmptyState,
  ErrorState,
  LoadingState,
  PageHeader,
  PaginationBar,
  formatInr,
  getEnrollmentStatusMeta,
  getPgTypeLabel,
  type EnrollmentModel,
  type PagedResult,
} from '@pgcity/shared';
import { Calendar, FileCheck2, MapPin, MessageSquare } from 'lucide-react';

export default function MyEnrollmentsPage() {
  const [items, setItems] = React.useState<EnrollmentModel[]>([]);
  const [totalItems, setTotalItems] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(5);
  const [filter, setFilter] = React.useState<string>('all');
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const loadEnrollments = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams();
      if (filter !== 'all') qs.set('status', filter);
      qs.set('page', String(page));
      qs.set('pageSize', String(pageSize));
      const res = await fetch(`/api/enrollments?${qs.toString()}`, { cache: 'no-store' });
      const json = (await res.json()) as { data?: PagedResult<EnrollmentModel>; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to load enrollments');
      setItems(json.data.items);
      setTotalItems(json.data.totalItems);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch enrollments');
    } finally {
      setLoading(false);
    }
  }, [filter, page, pageSize]);

  React.useEffect(() => {
    loadEnrollments();
  }, [loadEnrollments]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Zero-Brokerage Enrollments"
        subtitle="Track live property visit approvals and seat reservations updated by PGCity Admin Console"
        actions={
          <Link href="/">
            <AppButton color="primary" size="sm">
              Browse More Residences
            </AppButton>
          </Link>
        }
      />

      <div className="flex items-center gap-2 max-w-full overflow-x-auto flex-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {[
          { key: 'all', label: 'All Applications' },
          { key: 'submitted', label: 'Submitted' },
          { key: 'underReview', label: 'Under Review' },
          { key: 'accepted', label: 'Accepted' },
          { key: 'rejected', label: 'Declined' },
        ].map((tab) => (
          <AppButton
            key={tab.key}
            type="button"
            variant="unstyled"
            size="unstyled"
            onClick={() => {
              setFilter(tab.key);
              setPage(1);
            }}
            className={`whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              filter === tab.key
                ? 'theme-soft-badge'
                : 'border-[var(--app-glass-border)] text-slate-600 dark:text-[#B4C2B8]'
            }`}
          >
            {tab.label}
          </AppButton>
        ))}
      </div>

      {loading && <LoadingState label="Loading your PostgreSQL enrollment ledger..." />}
      {error && <ErrorState message={error} onRetry={loadEnrollments} />}
      {!loading && !error && items.length === 0 && (
        <EmptyState
          icon={FileCheck2}
          title="No Enrollments Found"
          description="Open any verified PG detail page to book a physical visit or request zero-brokerage bed reservation."
          action={
            <Link href="/">
              <AppButton color="primary" size="sm">
                Explore PGs
              </AppButton>
            </Link>
          }
        />
      )}

      {!loading && !error && items.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {items.map((enr) => {
            const meta = getEnrollmentStatusMeta(enr.status);
            return (
              <AppCard key={enr.id} className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      href={`/pg/${enr.pgId}`}
                      className="text-base font-bold text-slate-900 dark:text-[#F4F7F5] hover:text-[var(--theme-text)]"
                    >
                      {enr.pgName}
                    </Link>
                    <p className="text-xs text-slate-500 dark:text-[#96A69B] mt-0.5">
                      Ref: <code className="font-mono">{enr.id}</code> • {getPgTypeLabel(enr.pgType)} •{' '}
                      {formatInr(enr.pgRent)}/mo
                    </p>
                  </div>
                  <AppStatusChip label={meta.label} color={meta.color} size="sm" />
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-[var(--app-radius-control)] bg-[var(--app-surface-subtle)]">
                    <span className="text-slate-500 dark:text-[#96A69B]">Sharing Requested</span>
                    <p className="font-semibold text-slate-800 dark:text-white mt-0.5">{enr.sharingType}</p>
                  </div>
                  <div className="p-2.5 rounded-[var(--app-radius-control)] bg-[var(--app-surface-subtle)]">
                    <span className="text-slate-500 dark:text-[#96A69B]">Move-in Target</span>
                    <p className="font-semibold text-slate-800 dark:text-white mt-0.5 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[var(--theme-text)]" />
                      {enr.moveInDate}
                    </p>
                  </div>
                </div>

                {enr.adminNote && (
                  <div className="p-3 rounded-[var(--app-radius-control)] theme-soft-badge border text-xs space-y-1">
                    <p className="font-bold flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5" />
                      Admin & Warden Update
                    </p>
                    <p>{enr.adminNote}</p>
                  </div>
                )}

                <div className="flex items-center justify-between pt-2 border-t border-[var(--app-glass-border)] text-xs">
                  <span className="text-slate-500 dark:text-[#96A69B] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    Submitted {new Date(enr.submittedAt).toLocaleDateString('en-IN')}
                  </span>
                  <div className="flex gap-2">
                    <Link href={`/chat?pgId=${enr.pgId}`}>
                      <AppButton size="sm" variant="bordered">
                        Chat Warden
                      </AppButton>
                    </Link>
                    <Link href={`/pg/${enr.pgId}`}>
                      <AppButton size="sm" variant="flat" color="primary">
                        View PG
                      </AppButton>
                    </Link>
                  </div>
                </div>
              </AppCard>
            );
          })}
        </div>
      )}

      {!loading && !error && (
        <PaginationBar
          page={page}
          pageSize={pageSize}
          totalItems={totalItems}
          itemLabel="enrollments"
          onPageChange={setPage}
          onPageSizeChange={(nextSize) => {
            setPageSize(nextSize);
            setPage(1);
          }}
        />
      )}
    </div>
  );
}
