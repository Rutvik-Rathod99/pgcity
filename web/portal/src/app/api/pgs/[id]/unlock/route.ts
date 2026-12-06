import { NextRequest, NextResponse } from 'next/server';
import { AuthError, requirePortalSession, unlockPGContact } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest, context: { params: { id: string } }) {
  try {
    const user = await requirePortalSession(request);
    const result = await unlockPGContact(context.params.id, user.id);
    return NextResponse.json({ data: result });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    const message = err instanceof Error ? err.message : 'Failed to unlock warden contact';
    return NextResponse.json(
      { error: message },
      { status: message.includes('not found') ? 404 : 500 }
    );
  }
}
