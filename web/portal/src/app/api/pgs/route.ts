import { NextRequest, NextResponse } from 'next/server';
import {
  getLikedPGIds,
  getSessionUser,
  getUnlockedPGIds,
  listPGs,
} from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const sessionUser = await getSessionUser(request, 'portal');
    const sp = request.nextUrl.searchParams;
    const maxRentRaw = sp.get('maxRent');
    const minRentRaw = sp.get('minRent');
    const sortParam = sp.get('sort');

    const [pgs, likedIds, unlockedIds] = await Promise.all([
      listPGs({
        search: sp.get('search') ?? undefined,
        type: sp.get('type') ?? undefined,
        locality: sp.get('locality') ?? undefined,
        maxRent: maxRentRaw ? Number(maxRentRaw) : undefined,
        minRent: minRentRaw ? Number(minRentRaw) : undefined,
        onlyAvailable: sp.get('onlyAvailable') === 'true',
        sort:
          sortParam === 'rentAsc' ||
          sortParam === 'rentDesc' ||
          sortParam === 'nearest' ||
          sortParam === 'mostViewed'
            ? sortParam
            : 'recommended',
      }),
      sessionUser ? getLikedPGIds(sessionUser.id) : Promise.resolve([]),
      sessionUser ? getUnlockedPGIds(sessionUser.id) : Promise.resolve([]),
    ]);

    return NextResponse.json({
      data: pgs,
      meta: {
        likedIds,
        unlockedIds,
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to list properties' },
      { status: 500 }
    );
  }
}
