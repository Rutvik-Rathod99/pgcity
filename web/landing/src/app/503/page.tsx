import { FallbackPage } from '@pgcity/shared';

export default function Unavailable503Page() {
  return <FallbackPage code="503" surfaceBadge="SHOWCASE" secondaryHref="/spaces" secondaryLabel="Verified Spaces" />;
}
