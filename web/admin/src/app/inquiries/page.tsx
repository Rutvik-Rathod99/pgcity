'use client';

import React from 'react';
import {
  AppCard,
  AppSelect,
  AppStatusChip,
  EmptyState,
  ErrorState,
  LoadingState,
  PageHeader,
  PaginationBar,
  SelectItem,
  getInquiryStatusMeta,
  getPgTypeLabel,
  notify,
  type PagedResult,
  type PartnerInquiryModel,
  type PartnerInquiryStatus,
} from '@pgcity/shared';
import { HeartHandshake, Mail, Phone } from 'lucide-react';

export default function AdminPartnerInquiriesPage() {
  const [inquiries, setInquiries] = React.useState<PartnerInquiryModel[]>([]);
  const [totalItems, setTotalItems] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(5);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const loadInquiries = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams({
        page: String(page),
        pageSize: String(pageSize),
      });
      const res = await fetch(`/api/partner-inquiries?${qs.toString()}`, { cache: 'no-store' });
      const json = (await res.json()) as { data?: PagedResult<PartnerInquiryModel>; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to load inquiries');
      setInquiries(json.data.items);
      setTotalItems(json.data.totalItems);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch owner inquiries');
    } finally {
      setLoading(false);
    }
  }, [page, pageSize]);

  React.useEffect(() => {
    loadInquiries();
  }, [loadInquiries]);

  const handleStatusChange = async (id: string, status: PartnerInquiryStatus) => {
    try {
      const res = await fetch(`/api/partner-inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const json = (await res.json()) as { data?: PartnerInquiryModel; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to update status');
      setInquiries((prev) => prev.map((inq) => (inq.id === id ? json.data! : inq)));
      notify.success('Inquiry Updated', `Marked as ${status}.`);
    } catch (err) {
      notify.error('Update Failed', err instanceof Error ? err.message : 'Try again');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Partner & PG Owner Inquiries"
        subtitle="Real-time owner onboarding requests submitted directly from LandingWebSite (:4000)"
      />

      {loading && <LoadingState label="Loading partner pipeline..." />}
      {error && <ErrorState message={error} onRetry={loadInquiries} />}
      {!loading && !error && inquiries.length === 0 && (
        <EmptyState
          icon={HeartHandshake}
          title="No Partner Inquiries Yet"
          description="Submit the List Your PG form on LandingWebSite (:4000) to see owner leads sync immediately."
        />
      )}

      {!loading && !error && inquiries.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {inquiries.map((inq) => {
            const meta = getInquiryStatusMeta(inq.status);
            return (
              <AppCard key={inq.id} className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-[#F4F7F5]">
                      {inq.propertyName}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-[#96A69B]">
                      Owner: <strong>{inq.ownerName}</strong> • {inq.locality}, {inq.city}
                    </p>
                  </div>
                  <AppStatusChip label={meta.label} color={meta.color} size="sm" />
                </div>

                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-0.5 rounded-full theme-soft-badge border font-semibold">
                    {getPgTypeLabel(inq.pgType)}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--app-surface-subtle)] border border-[var(--app-glass-border)] font-semibold">
                    {inq.bedsCount} Total Beds
                  </span>
                </div>

                {inq.notes && (
                  <p className="text-xs text-slate-600 dark:text-[#B4C2B8] leading-relaxed">
                    {inq.notes}
                  </p>
                )}

                <div className="pt-2 border-t border-[var(--app-glass-border)] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-col gap-1 text-xs">
                    <span className="inline-flex items-center gap-1 font-medium text-[var(--theme-text)]">
                      <Phone className="w-3.5 h-3.5" /> {inq.phone}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-[#96A69B]">
                      <Mail className="w-3.5 h-3.5" /> {inq.email}
                    </span>
                  </div>

                  <AppSelect
                    aria-label="Update inquiry workflow"
                    size="sm"
                    className="w-40"
                    selectedKeys={new Set([inq.status])}
                    onSelectionChange={(keys) => {
                      const v = Array.from(keys)[0] as PartnerInquiryStatus | undefined;
                      if (v && v !== inq.status) handleStatusChange(inq.id, v);
                    }}
                  >
                    <SelectItem key="new">New Lead</SelectItem>
                    <SelectItem key="contacted">Contacted</SelectItem>
                    <SelectItem key="onboarded">Onboarded</SelectItem>
                    <SelectItem key="archived">Archived</SelectItem>
                  </AppSelect>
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
          itemLabel="inquiries"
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
