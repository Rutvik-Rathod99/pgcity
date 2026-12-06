import { NextRequest, NextResponse } from 'next/server';
import { AuthError, listRentReceipts, requirePortalSession } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const user = await requirePortalSession(request);
    return NextResponse.json({ data: await listRentReceipts(user.id) });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load rent receipts' },
      { status: 500 }
    );
  }
}
