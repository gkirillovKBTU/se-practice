export function parseTime(value) {
  if (typeof value !== 'string' || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) return NaN;
  return Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
}

export function availabilityReason({ start, end, now, blocked, bookings }) {
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end >= 1440 || start >= end) return 'invalid_time';
  if (!Number.isInteger(now) || now < 0 || now >= 1440 || !Array.isArray(bookings) ||
      !Array.from(bookings).every(booking => Number.isInteger(booking?.start) &&
        Number.isInteger(booking?.end) && booking.start >= 0 &&
        booking.end <= 1440 && booking.start < booking.end)) return 'invalid_context';
  if (start <= now) return 'past_time';
  if (end - start > 120) return 'too_long';
  if (blocked) return 'room_blocked';
  return bookings.some(booking => start < booking.end && booking.start < end) ? 'overlap' : 'available';
}

export function canBook(request) {
  return availabilityReason(request) === 'available';
}
