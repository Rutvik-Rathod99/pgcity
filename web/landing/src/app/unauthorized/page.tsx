import { FallbackPage } from '@pgcity/shared';

export default function UnauthorizedPage() {
  return <FallbackPage code="401" surfaceBadge="SHOWCASE" primaryHref="/" primaryLabel="Back to Home" secondaryHref="/spaces" secondaryLabel="Verified Spaces" />;
}
