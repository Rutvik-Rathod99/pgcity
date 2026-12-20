'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  AhmedabadPGMap,
  AppButton,
  AppInput,
  AppSelect,
  EmptyState,
  ErrorState,
  LoadingState,
  MetricCard,
  PGPropertyCard,
  PageHeader,
  PaginationBar,
  SelectItem,
  formatInr,
  notify,
  type PGModel,
  type PagedResult,
} from '@pgcity/shared';
import {
  Building2,
  Compass,
  Heart,
  Map as MapIcon,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import { useCompare } from '@/context/CompareContext';

function ExplorePortalContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialType = searchParams.get('type') || 'all';

  const { isComparing, toggleCompare } = useCompare();

  const [pgs, setPgs] = React.useState<PGModel[]>([]);
  const [totalItems, setTotalItems] = React.useState(0);
  const [lowestRent, setLowestRent] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(5);
  const [likedIds, setLikedIds] = React.useState<string[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [search, setSearch] = React.useState(initialSearch);
  const [type, setType] = React.useState(initialType);
  const [locality, setLocality] = React.useState('All');
  const [maxRent, setMaxRent] = React.useState('all');
  const [onlyAvailable, setOnlyAvailable] = React.useState(false);
  const [sort, setSort] = React.useState<'recommended' | 'rentAsc' | 'rentDesc' | 'nearest'>('recommended');
  const [showMap, setShowMap] = React.useState(true);
  const [selectedMapPgId, setSelectedMapPgId] = React.useState<string | null>(null);

  const loadPGs = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams();
      if (search.trim()) qs.set('search', search.trim());
      if (type !== 'all') qs.set('type', type);
      if (locality !== 'All') qs.set('locality', locality);
      if (maxRent !== 'all') qs.set('maxRent', maxRent);
      if (onlyAvailable) qs.set('onlyAvailable', 'true');
      qs.set('sort', sort);
      qs.set('page', String(page));
      qs.set('pageSize', String(pageSize));

      const res = await fetch(`/api/pgs?${qs.toString()}`, { cache: 'no-store' });
      const json = (await res.json()) as {
        data?: PagedResult<PGModel>;
        meta?: { likedIds: string[]; lowestRent?: number };
        error?: string;
      };
      if (!res.ok || !json.data) {
        throw new Error(json.error || 'Failed to load verified PGs');
      }
      setPgs(json.data.items);
      setTotalItems(json.data.totalItems);
      setLowestRent(json.meta?.lowestRent ?? 0);
      setLikedIds(json.meta?.likedIds ?? []);
      setSelectedMapPgId((prev) => prev || json.data?.items[0]?.id || null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach PGCity PostgreSQL backend');
    } finally {
      setLoading(false);
    }
  }, [locality, maxRent, onlyAvailable, page, pageSize, search, sort, type]);

  React.useEffect(() => {
    loadPGs();
  }, [loadPGs]);

  const handleToggleLike = async (pgId: string) => {
    try {
      const res = await fetch(`/api/pgs/${pgId}/like`, { method: 'POST' });
      const json = (await res.json()) as { data?: { liked: boolean; likesCount: number }; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Unable to update save status');
      const { liked, likesCount } = json.data;
      setLikedIds((prev) => (liked ? Array.from(new Set([...prev, pgId])) : prev.filter((id) => id !== pgId)));
      setPgs((prev) => prev.map((item) => (item.id === pgId ? { ...item, likesCount } : item)));
      notify.success(liked ? 'Saved to Favorites' : 'Removed from Saved');
    } catch (err) {
      notify.error('Action Failed', err instanceof Error ? err.message : 'Try again');
    }
  };

  const resetFilters = () => {
    setSearch('');
    setType('all');
    setLocality('All');
    setMaxRent('all');
    setOnlyAvailable(false);
    setSort('recommended');
    setPage(1);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Explore Verified Ahmedabad PGs"
        subtitle="Real-time PostgreSQL discovery feed — interactive transit map, transparent deposit math & direct zero-brokerage enrollments"
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <AppButton
              size="sm"
              variant={showMap ? 'flat' : 'bordered'}
              color={showMap ? 'primary' : 'default'}
              startContent={<MapIcon className="w-4 h-4" />}
              onPress={() => setShowMap((v) => !v)}
            >
              {showMap ? 'Hide Map' : 'Show Map'}
            </AppButton>
            <Link href="/ai-assistant">
              <AppButton size="sm" color="primary" startContent={<Sparkles className="w-4 h-4" />}>
                Ask AI Advisor
              </AppButton>
            </Link>
          </div>
        }
      />

      {/* Quick KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard
          title="Matching Stays"
          value={totalItems}
          subtitle="Published & warden-verified"
          icon={Compass}
        />
        <MetricCard
          title="Starting Monthly Rent"
          value={lowestRent > 0 ? formatInr(lowestRent) : '—'}
          subtitle="Zero brokerage across all zones"
          icon={Building2}
        />
        <MetricCard
          title="My Saved Residences"
          value={likedIds.length}
          subtitle="Synced cleanly in PostgreSQL"
          icon={Heart}
        />
      </div>

      {/* Filter Bar */}
      <div className="app-glass-card rounded-[var(--app-radius-card)] p-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
          <div className="lg:col-span-2">
            <AppInput
              label="Search locality, college, or amenities"
              placeholder="CEPT, Nirma, Navrangpura, AC, Wi-Fi..."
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

          <AppSelect
            label="Max Budget"
            selectedKeys={new Set([maxRent])}
            onSelectionChange={(keys) => {
              const val = Array.from(keys)[0];
              if (val) {
                setMaxRent(String(val));
                setPage(1);
              }
            }}
          >
            <SelectItem key="all">Any Rent</SelectItem>
            <SelectItem key="8500">Up to ₹8,500</SelectItem>
            <SelectItem key="10500">Up to ₹10,500</SelectItem>
            <SelectItem key="13500">Up to ₹13,500</SelectItem>
          </AppSelect>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <AppButton
              type="button"
              variant="unstyled"
              size="unstyled"
              onClick={() => {
                setOnlyAvailable((v) => !v);
                setPage(1);
              }}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                onlyAvailable
                  ? 'theme-soft-badge'
                  : 'border-[var(--app-glass-border)] text-slate-600 dark:text-[#B4C2B8]'
              }`}
            >
              {onlyAvailable ? '✓ Available & Limited Only' : 'Show Available Only'}
            </AppButton>

            <AppSelect
              aria-label="Sort PGs"
              size="sm"
              className="w-44"
              selectedKeys={new Set([sort])}
              onSelectionChange={(keys) => {
                const val = Array.from(keys)[0] as typeof sort | undefined;
                if (val) {
                  setSort(val);
                  setPage(1);
                }
              }}
            >
              <SelectItem key="recommended">Sort: Recommended</SelectItem>
              <SelectItem key="rentAsc">Rent: Low to High</SelectItem>
              <SelectItem key="rentDesc">Rent: High to Low</SelectItem>
              <SelectItem key="nearest">Distance: Nearest</SelectItem>
            </AppSelect>
          </div>

          <AppButton size="sm" variant="ghost" startContent={<RotateCcw className="w-3.5 h-3.5" />} onPress={resetFilters}>
            Reset Filters
          </AppButton>
        </div>
      </div>

      {/* Interactive Ahmedabad Map */}
      {showMap && pgs.length > 0 && (
        <div className="space-y-2">
          <AhmedabadPGMap
            pgs={pgs}
            selectedPgId={selectedMapPgId}
            onSelectPg={(pg) => setSelectedMapPgId(pg.id)}
            heightClass="h-[340px]"
          />
          {selectedMapPgId && (
            <div className="flex justify-end">
              <Link href={`/pg/${selectedMapPgId}`}>
                <AppButton size="sm" variant="bordered">
                  Open Selected Property Details →
                </AppButton>
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Results Grid */}
      {loading && <LoadingState label="Loading live PG accommodations..." />}
      {error && <ErrorState message={error} onRetry={loadPGs} />}
      {!loading && !error && pgs.length === 0 && (
        <EmptyState
          icon={Building2}
          title="No verified stays match your filters"
          description="Try raising your monthly budget cap or choosing All Localities."
          action={
            <AppButton variant="bordered" size="sm" onPress={resetFilters}>
              Reset All Filters
            </AppButton>
          }
        />
      )}

      {!loading && !error && pgs.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {pgs.map((pg) => (
            <PGPropertyCard
              key={pg.id}
              pg={pg}
              href={`/pg/${pg.id}`}
              isLiked={likedIds.includes(pg.id)}
              isComparing={isComparing(pg.id)}
              onToggleLike={handleToggleLike}
              onToggleCompare={toggleCompare}
              ctaLabel="Open 15-Section View"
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
    </div>
  );
}

export default function PortalHomePage() {
  return (
    <Suspense fallback={<LoadingState label="Initializing WebPortal discovery..." />}>
      <ExplorePortalContent />
    </Suspense>
  );
}
