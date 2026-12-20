'use client';

import React from 'react';
import {
  AppButton,
  AppCard,
  AppModal,
  AppSelect,
  AppStatusChip,
  AppTextarea,
  EmptyState,
  ErrorState,
  LoadingState,
  PageHeader,
  PaginationBar,
  SelectItem,
  formatInr,
  getEnrollmentStatusMeta,
  notify,
  type EnrollmentModel,
  type EnrollmentStatus,
  type PagedResult,
} from '@pgcity/shared';
import { FileCheck2, Phone, Sliders } from 'lucide-react';

export default function AdminLeadsPage() {
  const [leads, setLeads] = React.useState<EnrollmentModel[]>([]);
  const [totalItems, setTotalItems] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(5);
  const [statusFilter, setStatusFilter] = React.useState('all');
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [activeLead, setActiveLead] = React.useState<EnrollmentModel | null>(null);
  const [nextStatus, setNextStatus] = React.useState<EnrollmentStatus>('accepted');
  const [adminNote, setAdminNote] = React.useState('');
  const [updating, setUpdating] = React.useState(false);

  const loadLeads = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams();
      if (statusFilter !== 'all') qs.set('status', statusFilter);
      qs.set('page', String(page));
      qs.set('pageSize', String(pageSize));
      const res = await fetch(`/api/enrollments?${qs.toString()}`, { cache: 'no-store' });
      const json = (await res.json()) as { data?: PagedResult<EnrollmentModel>; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to load enrollments');
      setLeads(json.data.items);
      setTotalItems(json.data.totalItems);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch lead pipeline');
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, statusFilter]);

  React.useEffect(() => {
    loadLeads();
  }, [loadLeads]);

  const openReviewModal = (lead: EnrollmentModel) => {
    setActiveLead(lead);
    setNextStatus(lead.status === 'submitted' ? 'accepted' : lead.status);
    setAdminNote(lead.adminNote || '');
  };

  const handleSaveDecision = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeLead) return;
    setUpdating(true);
    try {
      const res = await fetch(`/api/enrollments/${activeLead.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus, adminNote }),
      });
      const json = (await res.json()) as { data?: EnrollmentModel; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to update enrollment');
      setLeads((prev) => prev.map((item) => (item.id === activeLead.id ? json.data! : item)));
      notify.success(
        'Lead Status Updated',
        `Resident notification pushed to WebPortal for ${json.data.applicantName}.`
      );
      setActiveLead(null);
    } catch (err) {
      notify.error('Update Failed', err instanceof Error ? err.message : 'Try again');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Enrollment Lead Verification Queue"
        subtitle="Approve visits, assign beds, and push real-time PostgreSQL notifications back to student WebPortal"
      />

      <div className="flex items-center gap-2 max-w-full overflow-x-auto flex-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {[
          { key: 'all', label: 'All Leads' },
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
              setStatusFilter(tab.key);
              setPage(1);
            }}
            className={`whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              statusFilter === tab.key
                ? 'theme-soft-badge'
                : 'border-[var(--app-glass-border)] text-slate-600 dark:text-[#B4C2B8]'
            }`}
          >
            {tab.label}
          </AppButton>
        ))}
      </div>

      {loading && <LoadingState label="Loading incoming student leads..." />}
      {error && <ErrorState message={error} onRetry={loadLeads} />}
      {!loading && !error && leads.length === 0 && (
        <EmptyState
          icon={FileCheck2}
          title="No Enrollment Leads in This Filter"
          description="New submissions from Student WebPortal (:4001) appear here immediately."
        />
      )}

      {!loading && !error && leads.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {leads.map((lead) => {
            const meta = getEnrollmentStatusMeta(lead.status);
            return (
              <AppCard key={lead.id} className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-[#F4F7F5]">
                      {lead.applicantName}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-[#96A69B]">
                      {lead.occupation} • {lead.applicantEmail}
                    </p>
                  </div>
                  <AppStatusChip label={meta.label} color={meta.color} size="sm" />
                </div>

                <div className="p-3 rounded-[var(--app-radius-control)] bg-[var(--app-surface-subtle)] border border-[var(--app-glass-border)] text-xs space-y-1">
                  <div className="flex justify-between font-semibold">
                    <span>{lead.pgName}</span>
                    <span className="text-[var(--theme-text)]">{formatInr(lead.pgRent)}/mo</span>
                  </div>
                  <p className="text-slate-600 dark:text-[#B4C2B8]">
                    Sharing: {lead.sharingType} • Move-In: {lead.moveInDate}
                  </p>
                </div>

                {lead.message && (
                  <p className="text-xs text-slate-600 dark:text-[#B4C2B8] italic">
                    &ldquo;{lead.message}&rdquo;
                  </p>
                )}

                {lead.adminNote && (
                  <p className="text-xs px-3 py-2 rounded-[var(--app-radius-control)] theme-soft-badge border">
                    <strong>Note:</strong> {lead.adminNote}
                  </p>
                )}

                <div className="pt-2 border-t border-[var(--app-glass-border)] flex items-center justify-between text-xs">
                  <a
                    href={`tel:${lead.applicantPhone}`}
                    className="inline-flex items-center gap-1 font-semibold text-[var(--theme-text)] hover:underline"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    {lead.applicantPhone}
                  </a>
                  <AppButton
                    size="sm"
                    color="primary"
                    startContent={<Sliders className="w-3.5 h-3.5" />}
                    onPress={() => openReviewModal(lead)}
                  >
                    Update Decision
                  </AppButton>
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
          itemLabel="leads"
          onPageChange={setPage}
          onPageSizeChange={(nextSize) => {
            setPageSize(nextSize);
            setPage(1);
          }}
        />
      )}

      <AppModal
        isOpen={Boolean(activeLead)}
        onClose={() => setActiveLead(null)}
        title={`Review Application — ${activeLead?.applicantName || ''}`}
        size="lg"
      >
        <form noValidate onSubmit={handleSaveDecision} className="space-y-4">
          <AppSelect
            label="Decision Status"
            selectedKeys={new Set([nextStatus])}
            onSelectionChange={(keys) => {
              const v = Array.from(keys)[0] as EnrollmentStatus | undefined;
              if (v) setNextStatus(v);
            }}
          >
            <SelectItem key="submitted">Submitted</SelectItem>
            <SelectItem key="underReview">Under Review</SelectItem>
            <SelectItem key="accepted">Accepted (Confirm Bed & Visit)</SelectItem>
            <SelectItem key="rejected">Declined</SelectItem>
            <SelectItem key="cancelled">Cancelled</SelectItem>
          </AppSelect>

          <AppTextarea
            label="Message Sent to Resident Notifications"
            placeholder="e.g. Room 204 AC slot approved! Bring Aadhaar copy for biometric setup."
            value={adminNote}
            onValueChange={setAdminNote}
            minRows={3}
          />

          <div className="flex justify-end gap-2">
            <AppButton variant="bordered" onPress={() => setActiveLead(null)}>
              Cancel
            </AppButton>
            <AppButton type="submit" color="primary" isLoading={updating}>
              Save & Notify Student
            </AppButton>
          </div>
        </form>
      </AppModal>
    </div>
  );
}
