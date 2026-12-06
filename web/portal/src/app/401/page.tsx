import { FallbackPage } from '@pgcity/shared';

export default function Unauthorized401Page() {
  return <FallbackPage code="401" surfaceBadge="PORTAL" />;
}
