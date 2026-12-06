import { NextRequest, NextResponse } from 'next/server';
import { AuthError, listPartnerInquiries, requireAdminSession } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    await requireAdminSession(request);
    return NextResponse.json({ data: await listPartnerInquiries() });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load partner inquiries' },
      { status: 500 }
    );
  }
}
