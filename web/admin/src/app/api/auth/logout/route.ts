import { NextRequest, NextResponse } from 'next/server';
import { clearSessionCookie, deleteUserSessionFromCookie } from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    await deleteUserSessionFromCookie(request, 'admin');
  } catch {
    // always clear cookie cleanly
  }
  const response = NextResponse.json({ data: { signedOut: true } });
  clearSessionCookie(response, request, 'admin');
  return response;
}
