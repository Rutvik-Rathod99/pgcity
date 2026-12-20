import { NextRequest, NextResponse } from 'next/server';
import {
  AuthError,
  addCommunityAnswer,
  communityAnswerSchema,
  communityQuestionSchema,
  createCommunityQuestion,
  listCommunityQAPaged,
  requirePortalSession,
  upvoteCommunityQuestion,
} from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const sp = request.nextUrl.searchParams;
    const paged = await listCommunityQAPaged({
      pgId: sp.get('pgId') ?? undefined,
      search: sp.get('search') ?? undefined,
      page: sp.get('page') ? Number(sp.get('page')) : 1,
      pageSize: sp.get('pageSize') ? Number(sp.get('pageSize')) : 5,
    });
    return NextResponse.json({ data: paged });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load community Q&A' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await requirePortalSession(request);
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
    }

    const action = (body as { action?: string }).action || 'question';

    if (action === 'upvote') {
      const qId = String((body as { questionId?: string }).questionId || '');
      if (!qId) return NextResponse.json({ error: 'questionId is required' }, { status: 400 });
      const updated = await upvoteCommunityQuestion(qId);
      if (!updated) return NextResponse.json({ error: 'Question not found' }, { status: 404 });
      return NextResponse.json({ data: updated });
    }

    if (action === 'answer') {
      const parsed = communityAnswerSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message || 'Validation failed' },
          { status: 400 }
        );
      }
      const updated = await addCommunityAnswer(parsed.data.questionId, {
        text: parsed.data.text,
        responder: parsed.data.responder || user.fullName,
        isStaff: user.role === 'pg_owner' ? true : parsed.data.isStaff,
      });
      if (!updated) return NextResponse.json({ error: 'Question not found' }, { status: 404 });
      return NextResponse.json({ data: updated }, { status: 201 });
    }

    const parsed = communityQuestionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Validation failed' },
        { status: 400 }
      );
    }
    const created = await createCommunityQuestion({
      ...parsed.data,
      asker: parsed.data.asker || user.fullName,
    });
    return NextResponse.json({ data: created }, { status: 201 });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Community action failed' },
      { status: 500 }
    );
  }
}
