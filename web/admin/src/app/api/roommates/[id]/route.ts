import { NextResponse } from 'next/server';
import { deleteRoommate } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function DELETE(_: Request, context: { params: { id: string } }) {
  try {
    const removed = await deleteRoommate(context.params.id);
    if (!removed) return NextResponse.json({ error: 'Roommate post not found' }, { status: 404 });
    return NextResponse.json({ data: { deleted: true, id: context.params.id } });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to remove roommate entry' },
      { status: 500 }
    );
  }
}
