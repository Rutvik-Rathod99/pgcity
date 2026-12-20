import { NextRequest, NextResponse } from 'next/server';
import {
  AuthError,
  listNotificationsPaged,
  markNotificationsRead,
  requirePortalSession,
} from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const user = await requirePortalSession(request);
    const sp = request.nextUrl.searchParams;
    const paged = await listNotificationsPaged(user.id, {
      page: sp.get('page') ? Number(sp.get('page')) : 1,
      pageSize: sp.get('pageSize') ? Number(sp.get('pageSize')) : 5,
    });
    return NextResponse.json({
      data: {
        items: paged.items,
        totalItems: paged.totalItems,
        page: paged.page,
        pageSize: paged.pageSize,
        totalPages: paged.totalPages,
      },
      meta: { unreadCount: paged.unreadCount },
    });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load notifications' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const user = await requirePortalSession(request);
    const body = (await request.json().catch(() => ({}))) as {
      notificationId?: string;
      page?: number;
      pageSize?: number;
    };
    await markNotificationsRead(user.id, body.notificationId);
    const paged = await listNotificationsPaged(user.id, {
      page: body.page ?? 1,
      pageSize: body.pageSize ?? 5,
    });
    return NextResponse.json({
      data: {
        items: paged.items,
        totalItems: paged.totalItems,
        page: paged.page,
        pageSize: paged.pageSize,
        totalPages: paged.totalPages,
      },
      meta: { unreadCount: paged.unreadCount },
    });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to update notifications' },
      { status: 500 }
    );
  }
}
