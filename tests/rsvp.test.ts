import test from 'node:test';
import assert from 'node:assert/strict';
import { validateRsvpPayload } from '../lib/rsvp';
import { seededUnit } from '../lib/particles';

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

test('validateRsvpPayload rejects invalid transport, guest count, and missing name', () => {
  assert.equal(validateRsvpPayload(null).ok, false);
  assert.equal(
    validateRsvpPayload({
      name: 'A',
      transport: 'Flight',
      attending: 'attending',
      guests: 1,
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
