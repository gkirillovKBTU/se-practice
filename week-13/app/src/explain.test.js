import { test } from 'vitest';
import assert from 'node:assert/strict';
import { availabilityReason, canBook, parseTime } from './booking.js';
import { explainAvailability, mockAdapter } from './explain.js';

function decide(start = '11:00', end = '12:00', blocked = false) {
  const request = {
    start: parseTime(start),
    end: parseTime(end),
    now: 540,
    blocked,
    bookings: [{ start: 600, end: 660 }]
  };
  return { roomLabel: 'Study Room A', start, end, isAvailable: canBook(request), reasonCode: availabilityReason(request) };
}

test('E1 F1/F2: adjacent slots are available', async () => {
  const input = decide();
  assert.equal(input.reasonCode, 'available');
  assert.equal(input.isAvailable, true);
  const result = await explainAvailability(input, mockAdapter);
  assert.equal(result.source, 'generated');
  assert.match(result.explanation, /room is available/);
});

test('E2 F1/F2: overlap explains unavailability', async () => {
  const input = decide('10:30', '11:30');
  assert.equal(input.reasonCode, 'overlap');
  assert.equal(input.isAvailable, false);
  const result = await explainAvailability(input, mockAdapter);
  assert.equal(result.source, 'generated');
  assert.match(result.explanation, /unavailable.*overlap/);
});

test('E3 F2: blocked room gets its own reason', async () => {
  const input = decide('11:00', '12:00', true);
  assert.equal(input.reasonCode, 'room_blocked');
  assert.match((await explainAvailability(input)).explanation, /unavailable.*blocked/);
});

test('E4 F2: reversed window reports invalid time', async () => {
  const input = decide('12:30', '12:00');
  assert.equal(input.reasonCode, 'invalid_time');
  assert.match((await explainAvailability(input)).explanation, /invalid/);
});

test('E5 F2: past start gets its own reason', async () => {
  const input = decide('08:00', '08:30');
  assert.equal(input.reasonCode, 'past_time');
  assert.match((await explainAvailability(input)).explanation, /after the current time/);
});

test('E6 F3: blank room is rejected before calling the adapter', async () => {
  let called = false;
  await assert.rejects(explainAvailability({ ...decide(), roomLabel: '  ' }, () => { called = true; }), TypeError);
  assert.equal(called, false);
});

test('E7 F3: a 500-character room label is rejected', async () => {
  await assert.rejects(explainAvailability({ ...decide(), roomLabel: 'x'.repeat(500) }), TypeError);
});

test('E8 F4: a pending adapter falls back after its deadline', async () => {
  const before = performance.now();
  const result = await explainAvailability(decide(), () => new Promise(() => {}), 15);
  assert.equal(result.source, 'fallback');
  assert.match(result.explanation, /room is available/);
  assert.ok(performance.now() - before < 1000);
});

test('E9 F4: a throwing adapter yields the reason fallback', async () => {
  const result = await explainAvailability(decide('10:30', '11:30'), () => { throw new Error('simulated'); });
  assert.equal(result.source, 'fallback');
  assert.match(result.explanation, /unavailable.*overlap/);
});

test('V1 F2: adapter mutation cannot change the verified decision', async () => {
  const input = decide();
  const result = await explainAvailability(input, data => {
    data.isAvailable = false;
    data.reasonCode = 'room_blocked';
    return mockAdapter(data);
  });
  assert.equal(result.source, 'fallback');
  assert.match(result.explanation, /room is available/);
  assert.equal(input.isAvailable, true);
});

test('V2 F2: only the validated output string is displayed', async () => {
  const input = decide();
  const valid = (await mockAdapter(input)).explanation;
  let reads = 0;
  const result = await explainAvailability(input, () => ({
    get explanation() {
      return ++reads === 1 ? valid : 'The room is unavailable at 23:00.';
    }
  }));
  assert.equal(result.explanation, valid);
  assert.equal(reads, 1);
});

test('C3: 121 minutes is too_long and explains the 120-minute limit', async () => {
  const input = decide('11:30', '13:31');
  assert.equal(input.reasonCode, 'too_long');
  const message = 'You entered 121 minutes. Bookings are limited to 120 minutes. Choose 120 minutes or less.';
  const generated = await explainAvailability(input);
  assert.equal(generated.source, 'generated');
  assert.equal(generated.explanation, `The room is unavailable for 11:30–13:31. ${message}`);

  const fallback = await explainAvailability(input, () => { throw new Error('simulated'); });
  assert.deepEqual(fallback, { source: 'fallback', explanation: message });
});
