import { NextRequest, NextResponse } from 'next/server';
import {
  DEFAULT_USER_ID,
  createEnrollment,
  enrollmentCreateSchema,
  listEnrollments,
} from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const status = request.nextUrl.searchParams.get('status') ?? undefined;
    const rows = await listEnrollments({ userId: DEFAULT_USER_ID, status });
    return NextResponse.json({ data: rows });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load enrollments' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
    }

    const parsed = enrollmentCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || 'Invalid enrollment payload',
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const created = await createEnrollment(parsed.data);
    return NextResponse.json({ data: created }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to submit enrollment';
    return NextResponse.json({ error: msg }, { status: msg.includes('exist') ? 404 : 500 });
  }
}
