'use client';

import React from 'react';
import Link from 'next/link';
import {
  APP_URLS,
  AppButton,
  AppCard,
  AppInput,
  AppSelect,
  AppStatusChip,
  ConfirmDialog,
  ErrorState,
  LoadingState,
  PageHeader,
  PaginationBar,
  SelectItem,
  formatInr,
  getAvailabilityMeta,
  getPgTypeLabel,
  getVerificationMeta,
  notify,
  type PGModel,
  type PagedResult,
} from '@pgcity/shared';
import { ExternalLink, Pencil, PlusCircle, Search, Trash2 } from 'lucide-react';

export default function AdminPropertiesPage() {
  const [pgs, setPgs] = React.useState<PGModel[]>([]);
  const [totalItems, setTotalItems] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(5);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [search, setSearch] = React.useState('');
  const [typeFilter, setTypeFilter] = React.useState('all');
  const [deleteTarget, setDeleteTarget] = React.useState<PGModel | null>(null);
  const [deleting, setDeleting] = React.useState(false);

  const loadPGs = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams();
      if (search.trim()) qs.set('search', search.trim());
      if (typeFilter !== 'all') qs.set('type', typeFilter);
      qs.set('page', String(page));
      qs.set('pageSize', String(pageSize));

      const res = await fetch(`/api/pgs?${qs.toString()}`, { cache: 'no-store' });
      const json = (await res.json()) as { data?: PagedResult<PGModel>; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to load PG inventory');
      setPgs(json.data.items);
      setTotalItems(json.data.totalItems);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect to inventory database');
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, search, typeFilter]);

  React.useEffect(() => {
    loadPGs();
  }, [loadPGs]);

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/pgs/${deleteTarget.id}`, { method: 'DELETE' });
      const json = (await res.json()) as { data?: { deleted: boolean }; error?: string };
      if (!res.ok) throw new Error(json.error || 'Delete failed');
      notify.success('Property Deleted', `${deleteTarget.name} removed from PostgreSQL.`);
      setDeleteTarget(null);
      loadPGs();
    } catch (err) {
      notify.error('Delete Failed', err instanceof Error ? err.message : 'Unable to remove PG');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="PG Property Inventory & Publication Manager"
        subtitle="Full PostgreSQL CRUD across all residences visible in LandingWebSite and WebPortal"
        actions={
          <Link href="/properties/new">
            <AppButton color="primary" size="sm" startContent={<PlusCircle className="w-4 h-4" />}>
              Add New PG
            </AppButton>
          </Link>
        }
      />

      <div className="app-glass-card rounded-[var(--app-radius-card)] p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2">
          <AppInput
            label="Filter Inventory"
            placeholder="Search PG name, locality, or address..."
            value={search}
            onValueChange={(v) => {
              setSearch(v);
              setPage(1);
            }}
            startContent={<Search className="w-4 h-4 text-slate-400" />}
          />
        </div>
        <AppSelect
          label="Category"
          selectedKeys={new Set([typeFilter])}
          onSelectionChange={(keys) => {
            const v = Array.from(keys)[0];
            if (v) {
              setTypeFilter(String(v));
              setPage(1);
            }
          }}
        >
          <SelectItem key="all">All Categories</SelectItem>
          <SelectItem key="girls">Girls PG</SelectItem>
          <SelectItem key="boys">Boys PG</SelectItem>
          <SelectItem key="coLiving">Co-Living</SelectItem>
        </AppSelect>
      </div>

      {loading && <LoadingState label="Fetching property inventory..." />}
      {error && <ErrorState message={error} onRetry={loadPGs} />}

      {!loading && !error && (
        <AppCard className="overflow-x-auto">
          <table className="w-max min-w-full text-left text-sm [&_th]:whitespace-nowrap [&_td]:whitespace-nowrap">
            <thead>
              <tr className="border-b border-[var(--app-glass-border)] text-xs text-slate-500 dark:text-[#96A69B]">
                <th className="p-4">Residence</th>
                <th className="p-4">Locality & Type</th>
                <th className="p-4">Rent / Deposit</th>
                <th className="p-4">Availability</th>
                <th className="p-4">Status</th>
                <th className="p-4">Engagement</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--app-glass-border)]">
              {pgs.map((pg) => {
                const availMeta = getAvailabilityMeta(pg.availability);
                const statusMeta = getVerificationMeta(pg.verificationStatus);
                return (
                  <tr key={pg.id} className="hover:bg-[var(--app-surface-subtle)]">
                    <td className="p-4">
                      <p className="font-bold text-slate-900 dark:text-[#F4F7F5]">{pg.name}</p>
                      <p className="text-xs font-mono text-slate-500 dark:text-[#96A69B]">{pg.id}</p>
                    </td>
                    <td className="p-4 text-xs">
                      <p className="font-semibold">{pg.locality}</p>
                      <p className="text-slate-500 dark:text-[#96A69B]">{getPgTypeLabel(pg.type)}</p>
                    </td>
                    <td className="p-4 text-xs">
                      <p className="font-bold text-[var(--theme-text)]">{formatInr(pg.monthlyRent)}/mo</p>
                      <p className="text-slate-500 dark:text-[#96A69B]">Dep: {formatInr(pg.securityDeposit)}</p>
                    </td>
                    <td className="p-4">
                      <AppStatusChip label={availMeta.label} color={availMeta.color} size="sm" />
                    </td>
                    <td className="p-4">
                      <AppStatusChip label={statusMeta.label} color={statusMeta.color} size="sm" />
                    </td>
                    <td className="p-4 text-xs text-slate-600 dark:text-[#B4C2B8]">
                      {pg.viewsCount} views • {pg.contactUnlocksCount} unlocks • {pg.enrollmentsCount} leads
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <a
                          href={`${APP_URLS.portal}/pg/${pg.id}`}
                          target="_blank"
                          rel="noreferrer"
                          title="Inspect live in WebPortal"
                        >
                          <AppButton isIconOnly size="sm" variant="bordered">
                            <ExternalLink className="w-3.5 h-3.5" />
                          </AppButton>
                        </a>
                        <Link href={`/properties/${pg.id}`}>
                          <AppButton size="sm" variant="flat" color="primary" startContent={<Pencil className="w-3.5 h-3.5" />}>
                            Edit
                          </AppButton>
                        </Link>
                        <AppButton
                          isIconOnly
                          size="sm"
                          variant="flat"
                          color="danger"
                          onPress={() => setDeleteTarget(pg)}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </AppButton>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </AppCard>
      )}

      {!loading && !error && (
        <PaginationBar
          page={page}
          pageSize={pageSize}
          totalItems={totalItems}
          itemLabel="properties"
          onPageChange={setPage}
          onPageSizeChange={(nextSize) => {
            setPageSize(nextSize);
            setPage(1);
          }}
        />
      )}

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title={`Delete ${deleteTarget?.name || 'Property'}?`}
        description="This permanently removes the PG record and cascades related likes/unlocks from PostgreSQL. This cannot be undone."
        confirmLabel="Delete Residence"
        isLoading={deleting}
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
