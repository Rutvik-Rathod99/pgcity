import { NextRequest, NextResponse } from 'next/server';
import {
  AuthError,
  requirePortalSession,
  sosAlertSchema,
  triggerSosAlert,
} from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const user = await requirePortalSession(request);
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const parsed = sosAlertSchema.safeParse({
      ...body,
      userId: user.id,
    });
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Validation failed' },
        { status: 400 }
      );
    }

    const res = await triggerSosAlert(user.id, parsed.data.locationLabel);
    return NextResponse.json({ data: res }, { status: 201 });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to dispatch SOS ping' },
      { status: 500 }
    );
  }
}
