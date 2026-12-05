import { NextResponse } from 'next/server';
import { getAdminStats } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const stats = await getAdminStats();
    return NextResponse.json({ data: stats });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load PGCity metrics' },
      { status: 500 }
    );
  }
}
