import { NextRequest, NextResponse } from 'next/server';
import {
  AuthError,
  attachSessionCookie,
  authLoginSchema,
  loginForPortal,
} from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
    }

    const parsed = authLoginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid login credentials format' },
        { status: 400 }
      );
    }

    const { user, token, expiresAt } = await loginForPortal({
      portal: 'portal',
      email: parsed.data.email,
      password: parsed.data.password,
      expectedRole: parsed.data.expectedRole,
    });

    const response = NextResponse.json({ data: { user } });
    attachSessionCookie(response, request, 'portal', token, expiresAt);
    return response;
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Sign in failed' },
      { status: 500 }
    );
  }
}
