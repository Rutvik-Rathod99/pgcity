import { FallbackPage } from '@pgcity/shared';

export default function NotFound() {
  return <FallbackPage code="404" surfaceBadge="SHOWCASE" secondaryHref="/spaces" secondaryLabel="Verified Spaces" />;
}
