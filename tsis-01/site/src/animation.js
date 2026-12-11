export const shotFlightMs = 430;
export const shotImpactMs = 390;
export const sinkingMs = 2650;

export const unit = value => Math.max(0, Math.min(1, value));
export const smooth = value => value * value * (3 - 2 * value);
export const ease = value => value * value * value * (value * (value * 6 - 15) + 10);
export const blend = (from, to, fraction) => from + (to - from) * fraction;

export function follow(from, to, elapsed, response = 95) {
  return blend(from, to, 1 - Math.exp(-elapsed / response));
}

export function shotPose(start, end, elapsed) {
  const fraction = unit(elapsed / shotFlightMs);
  return {
    x: blend(start.x, end.x, fraction),
    y: blend(start.y, end.y, fraction) - Math.sin(Math.PI * fraction) * 19
  };
}
