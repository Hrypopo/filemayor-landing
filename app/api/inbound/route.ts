import { NextRequest, NextResponse } from 'next/server';
import { forwardReceivedEmail, verifyWebhook } from '@/lib/inbound-forward';

// Resend "email.received" webhook → forward to FORWARD_TO.
// Configure in Resend: Webhooks → Add endpoint → https://www.filemayor.com/api/inbound,
// event "email.received"; copy its signing secret into RESEND_WEBHOOK_SECRET.

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  const payload = await req.text();
  let event: { type?: string; data?: { email_id?: string } };
  try {
    event = verifyWebhook(payload, req.headers) as typeof event;
  } catch {
    return NextResponse.json({ error: 'invalid signature' }, { status: 401 });
  }

  if (event.type !== 'email.received' || !event.data?.email_id) {
    return NextResponse.json({ ignored: event.type ?? 'unknown' });
  }

  const result = await forwardReceivedEmail(event.data.email_id);
  if (!result.ok) {
    console.error('[inbound] forward failed', result);
    // Non-2xx makes Resend retry; the idempotency key prevents duplicates.
    return NextResponse.json(result, { status: 502 });
  }
  return NextResponse.json(result);
}
