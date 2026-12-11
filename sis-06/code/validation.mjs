export function readCount(raw, minimum) {
  if (typeof raw !== 'string') return null;

  const input = raw.trim();
  if (!/^[+-]?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)$/.test(input)) return null;

  const count = Number(input);
  return Number.isInteger(count) && count >= minimum && count <= 10000 ? count : null;
}
