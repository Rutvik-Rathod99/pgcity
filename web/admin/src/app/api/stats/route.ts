import { NextResponse } from 'next/server';
import { getAdminStats } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return NextResponse.json({ data: await getAdminStats() });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to compute admin KPIs' },
      { status: 500 }
    );
  }
}
