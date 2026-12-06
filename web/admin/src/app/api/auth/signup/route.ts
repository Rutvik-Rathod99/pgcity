import { NextRequest, NextResponse } from 'next/server';
import {
  AuthError,
  adminSignupSchema,
  attachSessionCookie,
  registerAdminUser,
} from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
    }

    const parsed = adminSignupSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || 'Admin registration validation failed',
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { user, token, expiresAt } = await registerAdminUser(parsed.data);
    const response = NextResponse.json({ data: { user } }, { status: 201 });
    attachSessionCookie(response, request, 'admin', token, expiresAt);
    return response;
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Admin signup failed' },
      { status: 500 }
    );
  }
}
