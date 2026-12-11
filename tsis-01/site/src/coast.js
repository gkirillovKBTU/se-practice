const start = [.27, .19];
const curves = [
  [.32,.06,.41,.04,.51,.055], [.65,.075,.76,.005,.88,.10],
  [.99,.21,.96,.35,.94,.46], [.91,.59,.99,.69,.88,.84],
  [.80,.96,.64,.98,.49,.95], [.34,.93,.25,.99,.17,.86],
  [.095,.76,.11,.66,.14,.56], [.15,.48,.19,.46,.25,.41],
  [.30,.36,.25,.28,.27,.19]
];

export function traceCoast(ctx) {
  ctx.beginPath();
  ctx.moveTo(...start);
  for (const curve of curves) ctx.bezierCurveTo(...curve);
  ctx.closePath();
}

const subdivisions = 36;
const coast = [start];
for (const [ax, ay, bx, by, x, y] of curves) {
  const [px, py] = coast.at(-1);
  for (let i = 1; i <= subdivisions; i++) {
    const t = i/subdivisions;
    const u = 1-t;
    coast.push([
      u**3*px + 3*u*u*t*ax + 3*u*t*t*bx + t**3*x,
      u**3*py + 3*u*u*t*ay + 3*u*t*t*by + t**3*y
    ]);
  }
}

const resolution = 512;
const banks = Array.from({ length: resolution + 1 }, (_, row) => {
  const y = row/resolution;
  let west = Infinity;
  for (let i = 1; i < coast.length; i++) {
    const [ax, ay] = coast[i-1];
    const [bx, by] = coast[i];
    if (y >= Math.min(ay, by) && y <= Math.max(ay, by) && ay !== by) {
      west = Math.min(west, ax+(bx-ax)*(y-ay)/(by-ay));
    }
  }
  return west;
});

export function westernBank(island, center, reach) {
  const first = Math.max(0, Math.floor((center-reach-island.top)/island.height*resolution));
  const last = Math.min(resolution, Math.ceil((center+reach-island.top)/island.height*resolution));
  let west = Infinity;
  for (let i = first; i <= last; i++) west = Math.min(west, banks[i]);
  return island.left + island.width*west;
}

function hullBounds(angle, scale) {
  // Include the bowsprit, raised sails and shadow in the rotated bounds.
  const lean = Math.abs(Math.sin(angle));
  const forward = Math.abs(Math.cos(angle));
  return {
    beam: scale*(37*forward + 109*lean),
    length: scale*(109*forward + 37*lean)
  };
}

export function keepAfloat(pose, island, scale, lookAhead = 0) {
  if (!island || !island.height || !island.width) return pose;
  const { beam, length } = hullBounds(pose.angle, scale);
  const bank = westernBank(island, pose.y+lookAhead*.5, length+lookAhead*.5);
  const x = Math.min(pose.x, bank - beam - island.width*.012 - 4);
  return x < pose.x ? { ...pose, x } : pose;
}

export function keepInChannel(pose, plots, scale, lookAhead = 0) {
  function limit(angle) {
    const { beam, length } = hullBounds(angle, scale);
    let left = -Infinity;
    let right = Infinity;
    for (const plot of plots) {
      if (pose.y+length+lookAhead < plot.top || pose.y-length > plot.bottom) continue;
      if (plot.side === 'left') left = Math.max(left, plot.right+beam+4);
      else right = Math.min(right, plot.left-beam-4);
    }
    if (left > right) return (left+right)*.5;
    return Math.max(left, Math.min(right, pose.x));
  }
  const x = limit(pose.angle);
  if (Math.abs(x-pose.x) < .25) return pose;
  // Straighten the hull as it reaches the narrower gap between two islands.
  const turn = Math.min(1, Math.abs(x-pose.x)/46);
  const angle = pose.angle+(Math.PI-pose.angle)*turn;
  return { ...pose, x: limit(angle), angle };
}
