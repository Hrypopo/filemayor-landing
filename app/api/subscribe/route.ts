import { NextRequest, NextResponse } from 'next/server';

// The beta form promises one reopening notice. Only add a contact here.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const headers = { 'Cache-Control': 'no-store' };
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Invalid email' }, { status: 400, headers });
  }
  const apiKey = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_AUDIENCE_ID;
  if (!apiKey || !audienceId) {
    return NextResponse.json({ error: 'Signup unavailable' }, { status: 503, headers });
  }

  try {
    const res = await fetch(
      'https://api.resend.com/audiences/' + encodeURIComponent(audienceId) + '/contacts',
      {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + apiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, unsubscribed: false }),
      },
    );
    if (res.ok) return NextResponse.json({ ok: true }, { headers });
  } catch {
    // Never log request bodies or subscriber details.
  }
  return NextResponse.json({ error: 'Subscription failed' }, { status: 502, headers });
}
