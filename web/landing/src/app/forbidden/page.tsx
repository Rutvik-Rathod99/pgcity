import { FallbackPage } from '@pgcity/shared';

export default function ForbiddenPage() {
  return <FallbackPage code="403" surfaceBadge="SHOWCASE" secondaryHref="/spaces" secondaryLabel="Verified Spaces" />;
}
