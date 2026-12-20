'use client';

import React from 'react';
import Link from 'next/link';
import {
  AppButton,
  EmptyState,
  ErrorState,
  LoadingState,
  PGPropertyCard,
  PageHeader,
  PaginationBar,
  notify,
  type PGModel,
  type PagedResult,
} from '@pgcity/shared';
import { Bookmark, Heart } from 'lucide-react';
import { useCompare } from '@/context/CompareContext';

export default function SavedPGsPage() {
  const { isComparing, toggleCompare } = useCompare();
  const [pgs, setPgs] = React.useState<PGModel[]>([]);
  const [totalItems, setTotalItems] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(5);
  const [likedIds, setLikedIds] = React.useState<string[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const loadSaved = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams({
        likedOnly: 'true',
        page: String(page),
        pageSize: String(pageSize),
      });
      const res = await fetch(`/api/pgs?${qs.toString()}`, { cache: 'no-store' });
      const json = (await res.json()) as {
        data?: PagedResult<PGModel>;
        meta?: { likedIds: string[] };
        error?: string;
      };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to load saved residences');
      const likes = json.meta?.likedIds ?? [];
      setLikedIds(likes);
      setPgs(json.data.items);
      setTotalItems(json.data.totalItems);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch saved PGs');
    } finally {
      setLoading(false);
    }
  }, [page, pageSize]);

  React.useEffect(() => {
    loadSaved();
  }, [loadSaved]);

  const handleToggleLike = async (pgId: string) => {
    try {
      const res = await fetch(`/api/pgs/${pgId}/like`, { method: 'POST' });
      const json = (await res.json()) as { data?: { liked: boolean }; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed');
      if (!json.data.liked) {
        notify.info('Removed from Saved Stays');
        loadSaved();
      }
    } catch (err) {
      notify.error('Action Failed', err instanceof Error ? err.message : 'Try again');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Saved Residences"
        subtitle="Shortlisted PGs stored in PGCity PostgreSQL so you can share or compare later"
        actions={
          <Link href="/">
            <AppButton size="sm" variant="bordered">
              Discover More PGs
            </AppButton>
          </Link>
        }
      />

      {loading && <LoadingState label="Loading your shortlisted residences..." />}
      {error && <ErrorState message={error} onRetry={loadSaved} />}
      {!loading && !error && pgs.length === 0 && (
        <EmptyState
          icon={Heart}
          title="No Saved PGs Yet"
          description="Tap the heart icon on any PG card in Explore to shortlist stays for comparison."
          action={
            <Link href="/">
              <AppButton color="primary" size="sm" startContent={<Bookmark className="w-4 h-4" />}>
                Browse Verified Stays
              </AppButton>
            </Link>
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
            />
          ))}
        </div>
      )}

      {!loading && !error && (
        <PaginationBar
          page={page}
          pageSize={pageSize}
          totalItems={totalItems}
          itemLabel="saved residences"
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
