import { NextRequest, NextResponse } from 'next/server';
import { createHash, timingSafeEqual } from 'node:crypto';
import { forwardReceivedEmail, listReceivedIds } from '@/lib/inbound-forward';

// One-off: forward everything already in the Resend inbox.
//   curl -X POST -H "x-admin-key: $ADMIN_KEY" "https://www.filemayor.com/api/admin/forward-backlog?dry=1"
// Drop ?dry=1 to send. Safe to re-run: each email has an idempotency key
// (Resend honours it for 24 hours).

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export const maxDuration = 300;

function keyMatches(provided: string | null, expected: string | undefined): boolean {
  if (!provided || !expected) return false;
  const a = createHash('sha256').update(provided).digest();
  const b = createHash('sha256').update(expected).digest();
  return timingSafeEqual(a, b);
}

export async function POST(req: NextRequest) {
  if (!keyMatches(req.headers.get('x-admin-key'), process.env.ADMIN_KEY)) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }
  const dry = req.nextUrl.searchParams.get('dry') === '1';
  const ids = await listReceivedIds();
  if (dry) return NextResponse.json({ dry: true, count: ids.length });

  const results = [];
  for (const id of ids) {
    results.push(await forwardReceivedEmail(id));
    await new Promise((r) => setTimeout(r, 600)); // stay under Resend's rate limit
  }
  const failed = results.filter((r) => !r.ok);
  return NextResponse.json({ count: ids.length, forwarded: ids.length - failed.length, failed });
}
