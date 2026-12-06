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
    console.error('PGCity Portal error:', error);
  }, [error]);

  return <FallbackPage code="500" surfaceBadge="PORTAL" onRetry={reset} detail={error?.message || undefined} />;
}
