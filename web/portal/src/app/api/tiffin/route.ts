import { NextRequest, NextResponse } from 'next/server';
import { getTiffinRsvps, setTiffinRsvp, tiffinRsvpSchema } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return NextResponse.json({ data: await getTiffinRsvps() });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load tiffin RSVPs' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
    }
    const parsed = tiffinRsvpSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Validation failed' },
        { status: 400 }
      );
    }
    const updated = await setTiffinRsvp(parsed.data.day, parsed.data.meal, parsed.data.attending);
    return NextResponse.json({ data: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to save meal RSVP' },
      { status: 500 }
    );
  }
}
