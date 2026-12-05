import { NextRequest, NextResponse } from 'next/server';
import { DEFAULT_USER_ID, sosAlertSchema, triggerSosAlert } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const parsed = sosAlertSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Validation failed' },
        { status: 400 }
      );
    }

    const res = await triggerSosAlert(
      parsed.data.userId || DEFAULT_USER_ID,
      parsed.data.locationLabel
    );
    return NextResponse.json({ data: res }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to dispatch SOS ping' },
      { status: 500 }
    );
  }
}
