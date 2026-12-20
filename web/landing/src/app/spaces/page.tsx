'use client';

import React, { Suspense } from 'react';
import { LandingNavbar } from '@/components/LandingNavbar';
import { LandingFooter } from '@/components/LandingFooter';
import {
  APP_URLS,
  AppButton,
  AppInput,
  AppSelect,
  EmptyState,
  ErrorState,
  LoadingState,
  PGPropertyCard,
  PageHeader,
  PaginationBar,
  SelectItem,
  type PGModel,
  type PagedResult,
} from '@pgcity/shared';
import { Building2, RotateCcw, Search } from 'lucide-react';

function SpacesCatalogContent() {
  const [pgs, setPgs] = React.useState<PGModel[]>([]);
  const [totalItems, setTotalItems] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(5);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [search, setSearch] = React.useState('');
  const [type, setType] = React.useState('all');
  const [locality, setLocality] = React.useState('All');
  const [sort, setSort] = React.useState<'recommended' | 'rentAsc' | 'rentDesc' | 'nearest'>('recommended');

  const fetchPgs = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      if (type !== 'all') params.set('type', type);
      if (locality !== 'All') params.set('locality', locality);
      params.set('sort', sort);
      params.set('page', String(page));
      params.set('pageSize', String(pageSize));

      const res = await fetch(`/api/pgs?${params.toString()}`, { cache: 'no-store' });
      const json = (await res.json()) as { data?: PagedResult<PGModel>; error?: string };
      if (!res.ok || !json.data) {
        throw new Error(json.error || 'Failed to fetch verified PGs');
      }
      setPgs(json.data.items);
      setTotalItems(json.data.totalItems);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch catalog');
    } finally {
      setLoading(false);
    }
  }, [locality, page, pageSize, search, sort, type]);

  React.useEffect(() => {
    fetchPgs();
  }, [fetchPgs]);

  const resetFilters = () => {
    setSearch('');
    setType('all');
    setLocality('All');
    setSort('recommended');
    setPage(1);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <PageHeader
        title="Verified Ahmedabad PG Directory"
        subtitle="Real-time PostgreSQL catalog synced with Student WebPortal & Admin Console"
        actions={
          <a href={APP_URLS.portal}>
            <AppButton color="primary" size="sm">
              Open Interactive Map & Compare in WebPortal
            </AppButton>
          </a>
        }
      />

      <div className="app-glass-card rounded-[var(--app-radius-card)] p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
        <div className="lg:col-span-2">
          <AppInput
            label="Search PGs or Colleges"
            placeholder="Name, Navrangpura, CEPT, AC..."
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
          selectedKeys={new Set([type])}
          onSelectionChange={(keys) => {
            const val = Array.from(keys)[0];
            if (val) {
              setType(String(val));
              setPage(1);
            }
          }}
        >
          <SelectItem key="all">All Categories</SelectItem>
          <SelectItem key="girls">Girls PG</SelectItem>
          <SelectItem key="boys">Boys PG</SelectItem>
          <SelectItem key="coLiving">Co-Living</SelectItem>
        </AppSelect>
        <AppSelect
          label="Locality"
          selectedKeys={new Set([locality])}
          onSelectionChange={(keys) => {
            const val = Array.from(keys)[0];
            if (val) {
              setLocality(String(val));
              setPage(1);
            }
          }}
        >
          {['All', 'Navrangpura', 'SG Highway', 'Chharodi', 'Prahlad Nagar', 'Bodakdev'].map((loc) => (
            <SelectItem key={loc}>{loc}</SelectItem>
          ))}
        </AppSelect>
        <div className="flex gap-2">
          <AppSelect
            label="Sort"
            selectedKeys={new Set([sort])}
            onSelectionChange={(keys) => {
              const val = Array.from(keys)[0] as typeof sort | undefined;
              if (val) {
                setSort(val);
                setPage(1);
              }
            }}
          >
            <SelectItem key="recommended">Recommended</SelectItem>
            <SelectItem key="rentAsc">Rent: Low to High</SelectItem>
            <SelectItem key="rentDesc">Rent: High to Low</SelectItem>
            <SelectItem key="nearest">Nearest to Hub</SelectItem>
          </AppSelect>
          <AppButton isIconOnly variant="bordered" onPress={resetFilters} title="Reset filters">
            <RotateCcw className="w-4 h-4" />
          </AppButton>
        </div>
      </div>

      {loading && <LoadingState label="Filtering verified properties..." />}
      {error && <ErrorState message={error} onRetry={fetchPgs} />}
      {!loading && !error && pgs.length === 0 && (
        <EmptyState
          icon={Building2}
          title="No verified PGs match those filters"
          description="Try broadening your locality or clearing search filters."
          action={
            <AppButton variant="bordered" size="sm" onPress={resetFilters}>
              Clear All Filters
            </AppButton>
          }
        />
      )}

      {!loading && !error && pgs.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pgs.map((pg) => (
            <PGPropertyCard
              key={pg.id}
              pg={pg}
              href={`${APP_URLS.portal}/pg/${pg.id}`}
              external
              ctaLabel="Open in WebPortal"
            />
          ))}
        </div>
      )}

      {!loading && !error && (
        <PaginationBar
          page={page}
          pageSize={pageSize}
          totalItems={totalItems}
          itemLabel="residences"
          onPageChange={setPage}
          onPageSizeChange={(nextSize) => {
            setPageSize(nextSize);
            setPage(1);
          }}
        />
      )}
    </main>
  );
}

export default function LandingSpacesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <LandingNavbar />
      <div className="flex-1">
        <Suspense fallback={<LoadingState label="Loading verified directory..." />}>
          <SpacesCatalogContent />
        </Suspense>
      </div>
      <LandingFooter />
    </div>
  );
}
