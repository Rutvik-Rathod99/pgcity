import { NextRequest, NextResponse } from 'next/server';
import {
  AuthError,
  listNotifications,
  markNotificationsRead,
  requirePortalSession,
} from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const user = await requirePortalSession(request);
    return NextResponse.json({ data: await listNotifications(user.id) });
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
    const body = (await request.json().catch(() => ({}))) as { notificationId?: string };
    await markNotificationsRead(user.id, body.notificationId);
    return NextResponse.json({ data: await listNotifications(user.id) });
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
