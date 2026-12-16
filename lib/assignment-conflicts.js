// Standalone public example. Intervals are UTC epoch milliseconds; the UI owns
// time-zone conversion. Endpoints are half-open [start, end), so adjacent jobs fit.
function validate(booking) {
  if (!booking || typeof booking.id !== 'string' || !booking.id.trim()) {
    throw new TypeError('A booking needs a non-empty ID.');
  }
  if (!Number.isSafeInteger(booking.start) || !Number.isSafeInteger(booking.end) ||
      booking.end <= booking.start) {
    throw new RangeError('Start and end must be valid instants, with end after start.');
  }
  if (!Array.isArray(booking.resources) || booking.resources.some(id =>
    typeof id !== 'string' || !id.trim()) ||
    new Set(booking.resources).size !== booking.resources.length) {
    throw new TypeError('Resources must be unique non-empty IDs.');
  }
}

export function findAssignmentConflicts(proposed, existing) {
  validate(proposed);
  if (!Array.isArray(existing)) throw new TypeError('Existing bookings must be an array.');
  const ids = new Set();
  for (const booking of existing) {
    validate(booking);
    if (ids.has(booking.id)) throw new TypeError('Existing booking IDs must be unique.');
    ids.add(booking.id);
  }
  const resources = new Set(proposed.resources);
  return existing
    .filter(booking => booking.id !== proposed.id &&
      proposed.start < booking.end && booking.start < proposed.end)
    .map(booking => ({
      bookingId: booking.id,
      resourceIds: booking.resources.filter(id => resources.has(id))
    }))
    .filter(conflict => conflict.resourceIds.length > 0)
    .sort((a, b) => a.bookingId < b.bookingId ? -1 : a.bookingId > b.bookingId ? 1 : 0);
}
