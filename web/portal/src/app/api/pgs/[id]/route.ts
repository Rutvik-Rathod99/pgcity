import { NextRequest, NextResponse } from 'next/server';
import {
  getLikedPGIds,
  getPGById,
  getUnlockedPGIds,
  incrementPGView,
} from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(
  request: NextRequest,
  context: { params: { id: string } }
) {
  try {
    const { id } = context.params;
    const trackView = request.nextUrl.searchParams.get('trackView') === '1';
    const pg = trackView ? await incrementPGView(id) : await getPGById(id);

    if (!pg) {
      return NextResponse.json({ error: 'PG property not found' }, { status: 404 });
    }

    const [likedIds, unlockedIds] = await Promise.all([getLikedPGIds(), getUnlockedPGIds()]);

    return NextResponse.json({
      data: {
        ...pg,
        isLiked: likedIds.includes(pg.id),
        isContactUnlocked: unlockedIds.includes(pg.id),
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load property details' },
      { status: 500 }
    );
  }
}
