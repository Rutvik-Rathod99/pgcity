import { NextRequest, NextResponse } from 'next/server';
import { listPGsPaged } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const sp = request.nextUrl.searchParams;
    const maxRentRaw = sp.get('maxRent');
    const minRentRaw = sp.get('minRent');
    const sortParam = sp.get('sort');

    const paged = await listPGsPaged({
      search: sp.get('search') ?? undefined,
      type: sp.get('type') ?? undefined,
      locality: sp.get('locality') ?? undefined,
      maxRent: maxRentRaw ? Number(maxRentRaw) : undefined,
      minRent: minRentRaw ? Number(minRentRaw) : undefined,
      onlyAvailable: sp.get('onlyAvailable') === 'true',
      page: sp.get('page') ? Number(sp.get('page')) : 1,
      pageSize: sp.get('pageSize') ? Number(sp.get('pageSize')) : 5,
      sort:
        sortParam === 'rentAsc' ||
        sortParam === 'rentDesc' ||
        sortParam === 'nearest' ||
        sortParam === 'mostViewed'
          ? sortParam
          : 'recommended',
    });

    return NextResponse.json({ data: paged });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load verified PGs' },
      { status: 500 }
    );
  }
}
