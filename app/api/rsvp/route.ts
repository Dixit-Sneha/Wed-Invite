import { NextRequest, NextResponse } from 'next/server';

// This is a minimal placeholder. Wire this up to email (e.g. Resend),
// a spreadsheet (Google Sheets API), or a database of your choice.
export async function POST(req: NextRequest) {
  const data = await req.json();
  console.log('New RSVP received:', data);
  return NextResponse.json({ ok: true });
}
