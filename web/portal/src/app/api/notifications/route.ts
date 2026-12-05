import { NextRequest, NextResponse } from 'next/server';
import { DEFAULT_USER_ID, listNotifications, markNotificationsRead } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return NextResponse.json({ data: await listNotifications(DEFAULT_USER_ID) });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load notifications' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => ({}))) as { notificationId?: string };
    await markNotificationsRead(DEFAULT_USER_ID, body.notificationId);
    return NextResponse.json({ data: await listNotifications(DEFAULT_USER_ID) });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to update notifications' },
      { status: 500 }
    );
  }
}
