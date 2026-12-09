import { NextRequest, NextResponse } from 'next/server';
import { SlidingWindowLimiter } from '@/lib/rateLimit';
import { validateRsvpPayload } from '@/lib/rsvp';

const rsvpLimiter = new SlidingWindowLimiter(10, 60_000);

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  return req.headers.get('x-real-ip') || 'unknown';
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    if (!rsvpLimiter.allow(ip)) {
      return NextResponse.json(
        { ok: false, error: 'Too many RSVP submissions. Please wait a minute and try again.' },
        { status: 429, headers: { 'Retry-After': '60' } }
      );
    }

    const raw = await req.json();
    const parsed = validateRsvpPayload(raw);
    if (!parsed.ok) {
      return NextResponse.json({ ok: false, error: parsed.error }, { status: 400 });
    }

    // Stateless acknowledgement endpoint; connect an email or DB adapter here for persistence.
    return NextResponse.json({ ok: true, rsvp: parsed.data }, { status: 201 });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ ok: false, error: 'Malformed JSON body.' }, { status: 400 });
    }
    console.error('RSVP handler error:', error);
    return NextResponse.json({ ok: false, error: 'Internal server error.' }, { status: 500 });
  }
}
