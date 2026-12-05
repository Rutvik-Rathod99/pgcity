import { NextResponse } from 'next/server';
import { listPartnerInquiries } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return NextResponse.json({ data: await listPartnerInquiries() });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load partner inquiries' },
      { status: 500 }
    );
  }
}
