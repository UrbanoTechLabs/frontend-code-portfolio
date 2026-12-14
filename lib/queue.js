// The adapter must resolve only after confirming a save. In production, pair
// each stable ID with server-side idempotency for uncertain network outcomes.
export function createQueue(items, saveItem) {
  if (new Set(items.map(item => item.id)).size !== items.length) {
    throw new Error('Each queue item needs a unique ID.');
  }
  const records = items.map(item => ({ ...item, status: 'pending', error: '' }));
  let running = false;
  const snapshot = () => records.map(item => ({ ...item }));
  return {
    snapshot,
    get running() { return running; },
    async run(onChange = () => {}) {
      if (running) return { status: 'busy' };
      running = true;
      try {
        for (const record of records) {
          if (record.status === 'saved') continue;
          record.status = 'saving';
          record.error = '';
          onChange(snapshot());
          try {
            await saveItem({ id: record.id, name: record.name });
            record.status = 'saved';
          } catch {
            record.status = 'failed';
            record.error = 'Save not confirmed. Retry this item.';
          }
          onChange(snapshot());
        }
        return { status: records.some(item => item.status === 'failed') ? 'partial' : 'saved' };
      } finally {
        running = false;
      }
    }
  };
}
