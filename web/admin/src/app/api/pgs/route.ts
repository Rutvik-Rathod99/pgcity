import { NextRequest, NextResponse } from 'next/server';
import { createPG, listPGs, pgCreateSchema } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const sp = request.nextUrl.searchParams;
    const pgs = await listPGs({
      search: sp.get('search') ?? undefined,
      type: sp.get('type') ?? undefined,
      locality: sp.get('locality') ?? undefined,
      includeAllStatuses: true,
    });
    return NextResponse.json({ data: pgs });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to list properties' },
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
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to create PG' },
      { status: 500 }
    );
  }
}
