export function selectionState(items) {
  if (items.length === 0) return 'empty';
  const count = items.filter(item => item.checked).length;
  return count === 0 ? 'none' : count === items.length ? 'all' : 'mixed';
}

export function toggleAll(items) {
  const checked = selectionState(items) !== 'all';
  return items.map(item => ({ ...item, checked }));
}

// Only commit the proposed snapshot after the adapter confirms the whole save.
// A failed save leaves the previous saved selection intact; there is no auto-retry.
export function createChecklist(initial, persist) {
  let saved = initial.map(item => ({ ...item }));
  let saving = false;
  const snapshot = () => saved.map(item => ({ ...item }));
  return {
    snapshot,
    get saving() { return saving; },
    async save(proposed) {
      if (saving) return { status: 'busy' };
      if (proposed.length !== saved.length || proposed.some((item, index) =>
        item.id !== saved[index].id || typeof item.checked !== 'boolean')) {
        throw new Error('Selection does not match this checklist.');
      }
      saving = true;
      const next = proposed.map(item => ({ ...item }));
      try {
        await persist(next.map(item => ({ ...item })));
        saved = next;
        return { status: 'saved', items: snapshot() };
      } finally {
        saving = false;
      }
    }
  };
}
