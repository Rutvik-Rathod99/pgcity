import { NextRequest, NextResponse } from 'next/server';
import {
  AuthError,
  partnerInquiryPatchSchema,
  requireAdminSession,
  updatePartnerInquiryStatus,
} from '@pgcity/shared/server';

export const dynamic = 'force-dynamic';

export async function PATCH(request: NextRequest, context: { params: { id: string } }) {
  try {
    await requireAdminSession(request, ['super_admin', 'ops_admin', 'admin']);
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
    }
    const parsed = partnerInquiryPatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid inquiry status' },
        { status: 400 }
      );
    }

    const updated = await updatePartnerInquiryStatus(context.params.id, parsed.data.status);
    if (!updated) return NextResponse.json({ error: 'Partner inquiry not found' }, { status: 404 });
    return NextResponse.json({ data: updated });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to update inquiry' },
      { status: 500 }
    );
  }
}
