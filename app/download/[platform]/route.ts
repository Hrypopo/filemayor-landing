import { NextRequest, NextResponse } from 'next/server';

// Downloads are paused during the public beta while known safety bugs are
// fixed (see /known-issues). Every platform link lands on the beta page.
export const dynamic = 'force-dynamic';

export function GET(req: NextRequest) {
  const r = NextResponse.redirect(new URL('/download', req.url), 302);
  r.headers.set('Cache-Control', 'no-store, max-age=0, must-revalidate');
  return r;
}
