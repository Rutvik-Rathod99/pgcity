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
    console.error('PGCity Admin error:', error);
  }, [error]);

  return <FallbackPage code="500" surfaceBadge="ADMIN" onRetry={reset} detail={error?.message || undefined} />;
}
