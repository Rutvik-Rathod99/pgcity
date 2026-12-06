import { FallbackPage } from '@pgcity/shared';

export default function Forbidden403Page() {
  return <FallbackPage code="403" surfaceBadge="SHOWCASE" secondaryHref="/spaces" secondaryLabel="Verified Spaces" />;
}
