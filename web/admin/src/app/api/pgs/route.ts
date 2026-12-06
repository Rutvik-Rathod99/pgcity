import { NextRequest, NextResponse } from 'next/server';
import {
  AuthError,
  createPG,
  listPGs,
  pgCreateSchema,
  requireAdminSession,
} from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    await requireAdminSession(request);
    const sp = request.nextUrl.searchParams;
    const pgs = await listPGs({
      search: sp.get('search') ?? undefined,
      type: sp.get('type') ?? undefined,
      locality: sp.get('locality') ?? undefined,
      includeAllStatuses: true,
    });
    return NextResponse.json({ data: pgs });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to list properties' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdminSession(request, ['super_admin', 'ops_admin', 'admin']);
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
    }
    const parsed = pgCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || 'PG validation failed',
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }
    const created = await createPG(parsed.data);
    return NextResponse.json({ data: created }, { status: 201 });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to create PG' },
      { status: 500 }
    );
  }
}
