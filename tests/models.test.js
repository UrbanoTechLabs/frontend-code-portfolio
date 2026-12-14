import test from 'node:test';
import assert from 'node:assert/strict';
import { createChecklist, selectionState, toggleAll } from '../lib/checklist.js';
import { validateEnquiry } from '../lib/validation.js';
import { createQueue } from '../lib/queue.js';
const items = () => [{ id: 'a', checked: true }, { id: 'b', checked: false }];

test('mixed selection checks all, then unchecks all, without mutating inputs', () => {
  const original = items();
  assert.equal(selectionState(original), 'mixed');
  const all = toggleAll(original);
  assert.equal(selectionState(all), 'all');
  assert.equal(selectionState(toggleAll(all)), 'none');
  assert.equal(selectionState(original), 'mixed');
  assert.equal(selectionState([]), 'empty');
});
test('a failed atomic save preserves saved state and can be retried', async () => {
  let fail = true;
  const model = createChecklist(items(), async () => { if (fail) throw Error('offline'); });
  await assert.rejects(model.save(toggleAll(items())));
  assert.deepEqual(model.snapshot(), items());
  assert.equal(model.saving, false);
  fail = false;
  await model.save(toggleAll(items()));
  assert.equal(selectionState(model.snapshot()), 'all');
});
test('repeat save taps do not issue another persistence operation', async () => {
  let release; let calls = 0;
  const model = createChecklist(items(), () => { calls++; return new Promise(resolve => { release = resolve; }); });
  const pending = model.save(toggleAll(items()));
  assert.equal((await model.save(items())).status, 'busy');
  assert.equal(calls, 1);
  release(); await pending;
});
test('mutating proposed selection while saving cannot alter the committed snapshot', async () => {
  let release;
  const model = createChecklist(items(), () => new Promise(resolve => { release = resolve; }));
  const proposed = toggleAll(items());
  const pending = model.save(proposed);
  proposed[0].checked = false;
  release(); await pending;
  assert.equal(selectionState(model.snapshot()), 'all');
});
test('mismatched checklist IDs and invalid values are rejected before saving', async () => {
  let calls = 0;
  const model = createChecklist(items(), async () => { calls++; });
  await assert.rejects(model.save([{ id: 'other', checked: true }]));
  await assert.rejects(model.save([{ id: 'a', checked: 'yes' }, { id: 'b', checked: false }]));
  assert.equal(calls, 0);
});
test('required enquiry fields, whitespace, email and boundaries are validated', () => {
  assert.equal(Object.keys(validateEnquiry({}).errors).length, 3);
  assert.equal(validateEnquiry({ name: ' ', email: 'a@', brief: 'short' }).valid, false);
  const valid = validateEnquiry({ name: ' Alex ', email: ' alex@example.test ', brief: 'Fix the menu spacing.' });
  assert.equal(valid.valid, true);
  assert.equal(valid.values.name, 'Alex');
  assert.equal(validateEnquiry({ ...valid.values, name: 'x'.repeat(81) }).valid, false);
  assert.equal(validateEnquiry({ ...valid.values, brief: 'x'.repeat(601) }).valid, false);
});
test('queue is sequential, retains partial success and skips confirmed saves on retry', async () => {
  const calls = []; let active = 0; let peak = 0; let fail = true;
  const queue = createQueue([{ id: 'a', name: 'one' }, { id: 'b', name: 'two' }, { id: 'c', name: 'three' }], async item => {
    active++; peak = Math.max(peak, active); calls.push(item.id);
    await Promise.resolve(); active--;
    if (item.id === 'b' && fail) throw Error('failed');
  });
  assert.equal((await queue.run()).status, 'partial');
  assert.deepEqual(queue.snapshot().map(item => item.status), ['saved', 'failed', 'saved']);
  fail = false;
  assert.equal((await queue.run()).status, 'saved');
  assert.deepEqual(calls, ['a', 'b', 'c', 'b']);
  assert.equal(peak, 1);
});
test('queue repeated taps are locked; empty and duplicate queues are handled', async () => {
  let release;
  const queue = createQueue([{ id: 'a', name: 'one' }], () => new Promise(resolve => { release = resolve; }));
  const pending = queue.run();
  assert.equal((await queue.run()).status, 'busy');
  release(); await pending;
  assert.equal(queue.running, false);
  assert.equal((await createQueue([], async () => {}).run()).status, 'saved');
  assert.throws(() => createQueue([{ id: 'a' }, { id: 'a' }], async () => {}));
});
