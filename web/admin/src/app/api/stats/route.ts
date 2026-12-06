import { NextRequest, NextResponse } from 'next/server';
import { AuthError, getAdminStats, requireAdminSession } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    await requireAdminSession(request);
    return NextResponse.json({ data: await getAdminStats() });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to compute admin KPIs' },
      { status: 500 }
    );
  }
}
