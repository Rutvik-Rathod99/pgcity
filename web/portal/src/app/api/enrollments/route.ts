import { NextRequest, NextResponse } from 'next/server';
import {
  AuthError,
  createEnrollment,
  enrollmentCreateSchema,
  listEnrollments,
  requirePortalSession,
} from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const user = await requirePortalSession(request);
    const status = request.nextUrl.searchParams.get('status') ?? undefined;
    const rows = await listEnrollments({ userId: user.id, status });
    return NextResponse.json({ data: rows });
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

export async function POST(request: NextRequest) {
  try {
    const user = await requirePortalSession(request);
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
    }

    const parsed = enrollmentCreateSchema.safeParse({
      ...(body as Record<string, unknown>),
      userId: user.id,
    });
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || 'Invalid enrollment payload',
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const created = await createEnrollment({ ...parsed.data, userId: user.id });
    return NextResponse.json({ data: created }, { status: 201 });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    const msg = err instanceof Error ? err.message : 'Failed to submit enrollment';
    return NextResponse.json({ error: msg }, { status: msg.includes('exist') ? 404 : 500 });
  }
}
