import { NextRequest, NextResponse } from 'next/server';
import { listEnrollments } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const status = request.nextUrl.searchParams.get('status') ?? undefined;
    return NextResponse.json({ data: await listEnrollments({ status }) });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load enrollments' },
      { status: 500 }
    );
  }
}
