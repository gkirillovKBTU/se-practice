import { test } from 'vitest';
import assert from 'node:assert/strict';
import { canBook, parseTime } from './booking.js';

const request = { start: 660, end: 720, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] };

test('AC1 rejects reversed intervals, out-of-day times and starts at now', () => {
  for (const patch of [{ end: 650 }, { end: 1440 }, { start: -1 }, { start: 540 }]) {
    assert.equal(canBook({ ...request, ...patch }), false);
  }
});

test('AC2 accepts 120 minutes and rejects 121', () => {
  assert.equal(canBook({ ...request, end: 780 }), true);
  assert.equal(canBook({ ...request, end: 781 }), false);
});

test('AC3 rejects a blocked room', () => {
  assert.equal(canBook({ ...request, blocked: true }), false);
});

test('AC4 rejects overlaps and accepts adjacent intervals', () => {
  assert.equal(canBook({ ...request, start: 630 }), false);
  assert.equal(canBook(request), true);
  assert.equal(canBook({ ...request, start: 570, end: 600 }), true);
});

test('Time parsing rejects invalid clock values', () => {
  assert.equal(parseTime('09:00'), 540);
  assert.ok(Number.isNaN(parseTime('09:60')));
  assert.ok(Number.isNaN(parseTime('24:00')));
});

test('test_R1_rejects_malformed_schedule_context', () => {
  assert.equal(canBook({ ...request, now: NaN }), false);
  assert.equal(canBook({ ...request, bookings: [{ start: 660 }] }), false);
  assert.equal(canBook({ ...request, bookings: undefined }), false);
});
