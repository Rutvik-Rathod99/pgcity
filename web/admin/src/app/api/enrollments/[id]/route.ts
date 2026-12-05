import { NextRequest, NextResponse } from 'next/server';
import { enrollmentStatusPatchSchema, updateEnrollmentStatus } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function PATCH(request: NextRequest, context: { params: { id: string } }) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
    }
    const parsed = enrollmentStatusPatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid status update' },
        { status: 400 }
      );
    }

    const updated = await updateEnrollmentStatus(
      context.params.id,
      parsed.data.status,
      parsed.data.adminNote
    );
    if (!updated) return NextResponse.json({ error: 'Enrollment not found' }, { status: 404 });
    return NextResponse.json({ data: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to update enrollment' },
      { status: 500 }
    );
  }
}
