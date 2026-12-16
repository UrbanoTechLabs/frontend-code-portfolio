import test from 'node:test';
import assert from 'node:assert/strict';
import { findAssignmentConflicts } from '../lib/assignment-conflicts.js';
const booking = (id, start, end, resources = ['person-a']) => ({ id, start, end, resources });

test('overlap reports people and equipment, preserving input records', () => {
  const proposed = booking('new', 20, 40, ['person-a', 'truck-a']);
  const existing = [booking('b', 10, 30), booking('a', 25, 35, ['truck-a', 'other'])];
  const before = structuredClone({ proposed, existing });
  assert.deepEqual(findAssignmentConflicts(proposed, existing), [
    { bookingId: 'a', resourceIds: ['truck-a'] },
    { bookingId: 'b', resourceIds: ['person-a'] }
  ]);
  assert.deepEqual({ proposed, existing }, before);
});
test('adjacent jobs, different dates and different resources do not conflict', () => {
  assert.deepEqual(findAssignmentConflicts(booking('new', 20, 40), [
    booking('before', 0, 20), booking('after', 40, 60),
    booking('next-day', 86400000, 86400040), booking('other', 25, 35, ['person-b'])
  ]), []);
});
test('edits exclude themselves but still detect other bookings', () => {
  assert.deepEqual(findAssignmentConflicts(booking('edit', 20, 40), [
    booking('edit', 20, 40), booking('other', 30, 50)
  ]), [{ bookingId: 'other', resourceIds: ['person-a'] }]);
});
test('containment, identical ranges and overnight intervals conflict', () => {
  for (const [start, end] of [[0, 60], [20, 40], [25, 30]]) {
    assert.equal(findAssignmentConflicts(booking('new', 20, 40), [booking('x', start, end)]).length, 1);
  }
  const midnight = Date.UTC(2026, 0, 2);
  assert.equal(findAssignmentConflicts(booking('new', midnight - 1000, midnight + 1000),
    [booking('overnight', midnight, midnight + 2000)]).length, 1);
});
test('empty resources and empty schedule are valid', () => {
  assert.deepEqual(findAssignmentConflicts(booking('new', 20, 40, []), [booking('x', 20, 40)]), []);
  assert.deepEqual(findAssignmentConflicts(booking('new', 20, 40), []), []);
});
test('invalid intervals fail before returning partial results', () => {
  for (const bad of [booking('new', 20, 20), booking('new', 40, 20),
    booking('new', NaN, 40), booking('new', 20, Infinity), booking('new', 1.5, 40)]) {
    assert.throws(() => findAssignmentConflicts(bad, []), RangeError);
  }
});
test('invalid IDs, duplicate resource IDs and duplicate booking IDs are rejected', () => {
  for (const bad of [null, booking('', 20, 40), booking('new', 20, 40, ['a', 'a']),
    booking('new', 20, 40, ['']), booking('new', 20, 40, 'a')]) {
    assert.throws(() => findAssignmentConflicts(bad, []), TypeError);
  }
  assert.throws(() => findAssignmentConflicts(booking('new', 20, 40), [
    booking('x', 0, 10), booking('x', 10, 20)
  ]), TypeError);
  assert.throws(() => findAssignmentConflicts(booking('new', 20, 40), null), TypeError);
});
