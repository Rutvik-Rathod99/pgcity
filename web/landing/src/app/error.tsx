'use client';

import { useEffect } from 'react';
import { FallbackPage } from '@pgcity/shared';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('PGCity Landing error:', error);
  }, [error]);

  return (
    <FallbackPage
      code="500"
      surfaceBadge="SHOWCASE"
      secondaryHref="/spaces"
      secondaryLabel="Verified Spaces"
      onRetry={reset}
      detail={error?.message || undefined}
    />
  );
}
