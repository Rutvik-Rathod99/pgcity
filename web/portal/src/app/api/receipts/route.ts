import { NextResponse } from 'next/server';
import { DEFAULT_USER_ID, listRentReceipts } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return NextResponse.json({ data: await listRentReceipts(DEFAULT_USER_ID) });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load rent receipts' },
      { status: 500 }
    );
  }
}
