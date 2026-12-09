import test from 'node:test';
import assert from 'node:assert/strict';
import { validateRsvpPayload } from '../lib/rsvp';
import { seededUnit } from '../lib/particles';
import { generateWeddingIcs } from '../lib/calendar';
import { SlidingWindowLimiter } from '../lib/rateLimit';

test('validateRsvpPayload accepts valid RSVP submission', () => {
  const result = validateRsvpPayload({
    name: '  Aarav Sharma ',
    transport: 'Flight',
    attending: 'attending',
    guests: 2,
    message: 'Looking forward to the celebrations!',
  });

  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.data.name, 'Aarav Sharma');
    assert.equal(result.data.guests, 2);
  }
});

test('validateRsvpPayload rejects invalid inputs and bot honeypot submissions', () => {
  assert.equal(validateRsvpPayload(null).ok, false);
  assert.equal(
    validateRsvpPayload({
      name: 'Bot Guest',
      transport: 'Flight',
      attending: 'attending',
      guests: 1,
      website: 'https://spam.example.com',
    }).ok,
    false
  );
  assert.equal(
    validateRsvpPayload({
      name: 'Guest Name',
      transport: 'Helicopter',
      attending: 'attending',
      guests: 1,
    }).ok,
    false
  );
  assert.equal(
    validateRsvpPayload({
      name: 'Guest Name',
      transport: 'Train',
      attending: 'attending',
      guests: 99,
    }).ok,
    false
  );
});

test('seededUnit is deterministic and bounded in [0, 1)', () => {
  for (let i = 0; i < 50; i += 1) {
    const val = seededUnit(i);
    assert.ok(val >= 0 && val < 1);
    assert.equal(val, seededUnit(i));
  }
});

test('generateWeddingIcs emits valid RFC 5545 calendar output', () => {
  const ics = generateWeddingIcs({
    title: 'Tarun & Shreya | 21 November 2026',
    description: 'Wedding celebration in Jaipur, Rajasthan',
    location: 'Mulberry Farms, Jaipur',
    startISO: '2026-11-21T10:00:00+05:30',
  });
  assert.ok(ics.includes('BEGIN:VCALENDAR'));
  assert.ok(ics.includes('BEGIN:VEVENT'));
  assert.ok(ics.includes('SUMMARY:Tarun & Shreya | 21 November 2026'));
  assert.ok(ics.includes('LOCATION:Mulberry Farms\\, Jaipur'));
  assert.ok(ics.includes('END:VCALENDAR'));
});

test('SlidingWindowLimiter enforces per-key request limits', () => {
  const limiter = new SlidingWindowLimiter(2, 1000);
  assert.equal(limiter.allow('1.2.3.4', 100), true);
  assert.equal(limiter.allow('1.2.3.4', 200), true);
  assert.equal(limiter.allow('1.2.3.4', 300), false);
  assert.equal(limiter.allow('1.2.3.4', 1200), true);
});
