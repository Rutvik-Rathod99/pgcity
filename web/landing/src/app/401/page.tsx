import { FallbackPage } from '@pgcity/shared';

export default function Unauthorized401Page() {
  return <FallbackPage code="401" surfaceBadge="SHOWCASE" primaryHref="/" primaryLabel="Back to Home" secondaryHref="/spaces" secondaryLabel="Verified Spaces" />;
}
