import { NextRequest, NextResponse } from 'next/server';
import { AuthError, deleteRoommate, requireAdminSession } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function DELETE(request: NextRequest, context: { params: { id: string } }) {
  try {
    await requireAdminSession(request);
    const removed = await deleteRoommate(context.params.id);
    if (!removed) return NextResponse.json({ error: 'Roommate post not found' }, { status: 404 });
    return NextResponse.json({ data: { deleted: true, id: context.params.id } });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to remove roommate entry' },
      { status: 500 }
    );
  }
}
