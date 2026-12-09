export type RsvpPayload = {
  name: string;
  transport: string;
  attending: 'attending' | 'declining';
  guests: number;
  message?: string;
};

const ALLOWED_TRANSPORTS = new Set(['Own Vehicle', 'Bus', 'Train', 'Flight']);

export function validateRsvpPayload(input: unknown): {
  ok: true;
  data: RsvpPayload;
} | {
  ok: false;
  error: string;
} {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, error: 'Invalid request payload.' };
  }

  const record = input as Record<string, unknown>;
  // Honeypot anti-spam check: bots often fill hidden website fields
  if (typeof record.website === 'string' && record.website.trim().length > 0) {
    return { ok: false, error: 'Submission rejected.' };
  }

  const name = typeof record.name === 'string' ? record.name.trim() : '';
  const transport = typeof record.transport === 'string' ? record.transport.trim() : '';
  const attending = record.attending;
  const rawGuests = record.guests;
  const guests = typeof rawGuests === 'number' ? rawGuests : Number(rawGuests);
  const message = typeof record.message === 'string' ? record.message.trim() : '';

  if (name.length < 2 || name.length > 120) {
    return { ok: false, error: 'Please enter a valid full name (2-120 characters).' };
  }
  if (!ALLOWED_TRANSPORTS.has(transport)) {
    return { ok: false, error: 'Please select a valid mode of transport.' };
  }
  if (attending !== 'attending' && attending !== 'declining') {
    return { ok: false, error: 'Please indicate whether you will be attending.' };
  }
  if (!Number.isInteger(guests) || guests < 1 || guests > 10) {
    return { ok: false, error: 'Guest count must be an integer between 1 and 10.' };
  }
  if (message.length > 1000) {
    return { ok: false, error: 'Message must be 1000 characters or fewer.' };
  }

  return {
    ok: true,
    data: {
      name,
      transport,
      attending,
      guests,
      message: message || undefined,
    },
  };
}
