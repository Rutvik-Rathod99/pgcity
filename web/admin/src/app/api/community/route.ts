import { NextRequest, NextResponse } from 'next/server';
import {
  addCommunityAnswer,
  communityAnswerSchema,
  listCommunityQA,
  listRoommates,
} from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const [qa, roommates] = await Promise.all([listCommunityQA(), listRoommates()]);
    return NextResponse.json({
      data: { qa, roommates },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load moderation feeds' },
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
    const parsed = communityAnswerSchema.safeParse({
      ...(body as Record<string, unknown>),
      isStaff: true,
    });
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Validation failed' },
        { status: 400 }
      );
    }

    const updated = await addCommunityAnswer(parsed.data.questionId, {
      text: parsed.data.text,
      responder: parsed.data.responder || 'PGCity Staff Desk',
      isStaff: true,
    });
    if (!updated) return NextResponse.json({ error: 'Question not found' }, { status: 404 });
    return NextResponse.json({ data: updated }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to post official answer' },
      { status: 500 }
    );
  }
}
