import { NextRequest, NextResponse } from 'next/server';
import { AuthError, listEnrollments, requireAdminSession } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    await requireAdminSession(request);
    const status = request.nextUrl.searchParams.get('status') ?? undefined;
    return NextResponse.json({ data: await listEnrollments({ status }) });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load enrollments' },
      { status: 500 }
    );
  }
}
