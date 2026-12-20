import { NextRequest, NextResponse } from 'next/server';
import {
  getLikedPGIds,
  getSessionUser,
  getUnlockedPGIds,
  listPGsPaged,
} from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const sessionUser = await getSessionUser(request, 'portal');
    const sp = request.nextUrl.searchParams;
    const maxRentRaw = sp.get('maxRent');
    const minRentRaw = sp.get('minRent');
    const sortParam = sp.get('sort');
    const likedOnly = sp.get('likedOnly') === 'true';
    const page = sp.get('page') ? Number(sp.get('page')) : 1;
    const pageSize = sp.get('pageSize') ? Number(sp.get('pageSize')) : 5;

    if (likedOnly && !sessionUser) {
      return NextResponse.json({
        data: { items: [], totalItems: 0, page: 1, pageSize, totalPages: 1 },
        meta: { likedIds: [], unlockedIds: [], lowestRent: 0 },
      });
    }

    const [paged, likedIds, unlockedIds] = await Promise.all([
      listPGsPaged({
        search: sp.get('search') ?? undefined,
        type: sp.get('type') ?? undefined,
        locality: sp.get('locality') ?? undefined,
        maxRent: maxRentRaw ? Number(maxRentRaw) : undefined,
        minRent: minRentRaw ? Number(minRentRaw) : undefined,
        onlyAvailable: sp.get('onlyAvailable') === 'true',
        likedByUserId: likedOnly && sessionUser ? sessionUser.id : undefined,
        page,
        pageSize,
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
      data: {
        items: paged.items,
        totalItems: paged.totalItems,
        page: paged.page,
        pageSize: paged.pageSize,
        totalPages: paged.totalPages,
      },
      meta: {
        likedIds,
        unlockedIds,
        lowestRent: paged.lowestRent,
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to list properties' },
      { status: 500 }
    );
  }
}
