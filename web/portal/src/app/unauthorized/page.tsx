import { FallbackPage } from '@pgcity/shared';

export default function UnauthorizedPage() {
  return <FallbackPage code="401" surfaceBadge="PORTAL" />;
}
