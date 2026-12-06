import { NextRequest, NextResponse } from 'next/server';
import {
  getLikedPGIds,
  getPGById,
  getSessionUser,
  getUnlockedPGIds,
  incrementPGView,
} from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(
  request: NextRequest,
  context: { params: { id: string } }
) {
  try {
    const sessionUser = await getSessionUser(request, 'portal');
    const { id } = context.params;
    const trackView = request.nextUrl.searchParams.get('trackView') === '1';
    const pg = trackView ? await incrementPGView(id) : await getPGById(id);

    if (!pg) {
      return NextResponse.json({ error: 'PG property not found' }, { status: 404 });
    }

    const [likedIds, unlockedIds] = sessionUser
      ? await Promise.all([getLikedPGIds(sessionUser.id), getUnlockedPGIds(sessionUser.id)])
      : [[], []];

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
