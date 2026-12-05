import { NextRequest, NextResponse } from 'next/server';
import { deletePG, getPGById, pgUpdateSchema, updatePG } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(_: Request, context: { params: { id: string } }) {
  try {
    const pg = await getPGById(context.params.id);
    if (!pg) return NextResponse.json({ error: 'Property not found' }, { status: 404 });
    return NextResponse.json({ data: pg });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to fetch PG' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest, context: { params: { id: string } }) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
    }
    const parsed = pgUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || 'Validation failed',
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }
    const updated = await updatePG(context.params.id, parsed.data);
    if (!updated) return NextResponse.json({ error: 'Property not found' }, { status: 404 });
    return NextResponse.json({ data: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to update PG' },
      { status: 500 }
    );
  }
}

export async function DELETE(_: Request, context: { params: { id: string } }) {
  try {
    const deleted = await deletePG(context.params.id);
    if (!deleted) return NextResponse.json({ error: 'Property not found' }, { status: 404 });
    return NextResponse.json({ data: { deleted: true, id: context.params.id } });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to delete PG' },
      { status: 500 }
    );
  }
}
