import { NextRequest, NextResponse } from 'next/server';
import { chatMessageSchema, listChatMessages, sendChatMessage } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const pgId = request.nextUrl.searchParams.get('pgId') ?? undefined;
    return NextResponse.json({ data: await listChatMessages(pgId) });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load chat threads' },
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
    const parsed = chatMessageSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Validation failed' },
        { status: 400 }
      );
    }
    const res = await sendChatMessage(parsed.data.pgId, parsed.data.text);
    return NextResponse.json({ data: res }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to send chat message';
    return NextResponse.json({ error: msg }, { status: msg.includes('not found') ? 404 : 500 });
  }
}
