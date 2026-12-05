import { NextResponse } from 'next/server';
import { togglePGLike } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function POST(_: Request, context: { params: { id: string } }) {
  try {
    const result = await togglePGLike(context.params.id);
    return NextResponse.json({ data: result });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to update favorite';
    return NextResponse.json(
      { error: message },
      { status: message.includes('not found') ? 404 : 500 }
    );
  }
}
