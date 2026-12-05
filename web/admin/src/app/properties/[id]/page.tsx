'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { ErrorState, LoadingState, PageHeader, type PGModel } from '@pgcity/shared';
import { PropertyEditorForm } from '@/components/PropertyEditorForm';

export default function EditPropertyPage() {
  const params = useParams<{ id: string }>();
  const [pg, setPg] = React.useState<PGModel | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const loadPG = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/pgs/${params.id}`, { cache: 'no-store' });
      const json = (await res.json()) as { data?: PGModel; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Property not found');
      setPg(json.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch PG record');
    } finally {
      setLoading(false);
    }
  }, [params.id]);

  React.useEffect(() => {
    loadPG();
  }, [loadPG]);

  if (loading) return <LoadingState label="Loading property configuration..." />;
  if (error || !pg) return <ErrorState message={error || 'PG not found'} onRetry={loadPG} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Edit ${pg.name}`}
        subtitle={`Updating live PostgreSQL record (${pg.id}) — changes reflect immediately on WebPortal`}
      />
      <PropertyEditorForm mode="edit" initialData={pg} />
    </div>
  );
}
