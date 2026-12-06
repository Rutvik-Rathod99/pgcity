import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const user = await getSessionUser(request, 'admin');
    if (!user) {
      return NextResponse.json({ error: 'Admin authentication required' }, { status: 401 });
    }
    return NextResponse.json({ data: { user } });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to inspect admin session' },
      { status: 500 }
    );
  }
}
