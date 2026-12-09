import { NextRequest, NextResponse } from 'next/server';
import { validateRsvpPayload } from '@/lib/rsvp';

export async function POST(req: NextRequest) {
  try {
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
