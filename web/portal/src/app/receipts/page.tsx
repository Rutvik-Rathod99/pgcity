'use client';

import React from 'react';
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
  type PagedResult,
  type RentReceiptModel,
} from '@pgcity/shared';
import { Printer, ReceiptIndianRupee } from 'lucide-react';

export default function RentReceiptsPage() {
  const [receipts, setReceipts] = React.useState<RentReceiptModel[]>([]);
  const [totalItems, setTotalItems] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(5);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const loadReceipts = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams({
        page: String(page),
        pageSize: String(pageSize),
      });
      const res = await fetch(`/api/receipts?${qs.toString()}`, { cache: 'no-store' });
      const json = (await res.json()) as { data?: PagedResult<RentReceiptModel>; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to load receipts');
      setReceipts(json.data.items);
      setTotalItems(json.data.totalItems);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch rent invoices');
    } finally {
      setLoading(false);
    }
  }, [page, pageSize]);

  React.useEffect(() => {
    loadReceipts();
  }, [loadReceipts]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Digital Rent & Utility Receipts"
        subtitle="Verified GST/UPI rent ledger for parent reimbursement and HRA tax proofs"
        actions={
          <AppButton
            variant="bordered"
            size="sm"
            startContent={<Printer className="w-4 h-4" />}
            onPress={() => window.print()}
          >
            Print / Save PDF
          </AppButton>
        }
      />

      {loading && <LoadingState label="Loading paid invoices from PostgreSQL..." />}
      {error && <ErrorState message={error} onRetry={loadReceipts} />}
      {!loading && !error && receipts.length === 0 && (
        <EmptyState
          icon={ReceiptIndianRupee}
          title="No Rent Receipts Yet"
          description="Monthly tenancy invoices appear automatically once an enrollment is active."
        />
      )}

      {!loading && !error && receipts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {receipts.map((rec) => {
            const total = rec.amount + rec.electricityCharges + rec.maintenanceCharges;
            return (
              <AppCard key={rec.invoiceId} className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-mono font-bold text-[var(--theme-text)]">
                      {rec.invoiceId}
                    </p>
                    <h3 className="text-base font-bold text-slate-900 dark:text-[#F4F7F5]">
                      {rec.monthYear} — {rec.pgName}
                    </h3>
                  </div>
                  <AppStatusChip
                    label={rec.status.toUpperCase()}
                    color={rec.status === 'paid' ? 'success' : 'warning'}
                    size="sm"
                  />
                </div>

                <div className="space-y-1.5 text-xs text-slate-600 dark:text-[#B4C2B8]">
                  <div className="flex justify-between">
                    <span>Base Monthly Rent</span>
                    <span className="font-semibold text-slate-800 dark:text-white">{formatInr(rec.amount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sub-Meter Electricity</span>
                    <span className="font-semibold text-slate-800 dark:text-white">
                      {formatInr(rec.electricityCharges)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Maintenance & Laundry</span>
                    <span className="font-semibold text-slate-800 dark:text-white">
                      {formatInr(rec.maintenanceCharges)}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-[var(--app-glass-border)] flex justify-between text-sm font-extrabold text-slate-900 dark:text-white">
                    <span>Total Settled</span>
                    <span style={{ color: 'var(--theme-text)' }}>{formatInr(total)}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[var(--app-glass-border)] flex items-center justify-between text-[11px] text-slate-500 dark:text-[#96A69B]">
                  <span>Ref: {rec.transactionReference}</span>
                  <span>Paid: {new Date(rec.paidDate).toLocaleDateString('en-IN')}</span>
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
          itemLabel="receipts"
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
