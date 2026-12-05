import { NextRequest, NextResponse } from 'next/server';
import {
  DEFAULT_USER_ID,
  getUserProfile,
  updateUserProfile,
  userProfileUpdateSchema,
} from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const user = await getUserProfile(DEFAULT_USER_ID);
    if (!user) return NextResponse.json({ error: 'User profile not found' }, { status: 404 });
    return NextResponse.json({ data: user });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load profile' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
    }
    const parsed = userProfileUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Validation failed' },
        { status: 400 }
      );
    }
    const updated = await updateUserProfile(parsed.data.id || DEFAULT_USER_ID, parsed.data);
    if (!updated) return NextResponse.json({ error: 'User not found' }, { status: 404 });
    return NextResponse.json({ data: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to update profile' },
      { status: 500 }
    );
  }
}
