import { FallbackPage } from '@pgcity/shared';

export default function ServerError500Page() {
  return <FallbackPage code="500" surfaceBadge="SHOWCASE" secondaryHref="/spaces" secondaryLabel="Verified Spaces" />;
}
