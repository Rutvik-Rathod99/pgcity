import { NextRequest, NextResponse } from 'next/server';
import { AuthError, listPartnerInquiriesPaged, requireAdminSession } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    await requireAdminSession(request);
    const sp = request.nextUrl.searchParams;
    const paged = await listPartnerInquiriesPaged({
      status: sp.get('status') ?? undefined,
      search: sp.get('search') ?? undefined,
      page: sp.get('page') ? Number(sp.get('page')) : 1,
      pageSize: sp.get('pageSize') ? Number(sp.get('pageSize')) : 5,
    });
    return NextResponse.json({ data: paged });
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
