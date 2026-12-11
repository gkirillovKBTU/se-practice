import { blend, ease, follow, smooth, unit, shotFlightMs, shotImpactMs } from './animation.js';
import { keepAfloat, keepInChannel } from './coast.js';

export function routePosition(points, y) {
  const next = points.findIndex(point => point.y > y);
  if (next === 0) return { x: points[0].x, angle: Math.PI };
  if (next < 0) return { x: points.at(-1).x, angle: Math.PI };

  const a = points[next-1];
  const b = points[next];
  const spacing = b.y-a.y;
  const pause = Math.min(28, spacing*.12);
  const length = spacing-2*pause;
  const fraction = unit((y-a.y-pause)/length);
  const slope = (b.x-a.x)*30*fraction**2*(1-fraction)**2/length;
  return { x: blend(a.x, b.x, ease(fraction)), angle: Math.PI-Math.atan(slope) };
}

const maneuvers = {
  interests: { gap: -135, lane: 0, entry: 115 },
  hobbies: { gap: 4, lane: -105, entry: -86 },
  achievement: { gap: 144, lane: 24, entry: 105 },
  project: { gap: -9, lane: 110, entry: 105 }
};

const fireAfter = {
  education: 500, interests: 660, hobbies: 750, achievement: 840, project: 700, plans: 960
};

export function pursuitFrame(fleet, {
  ids, route, leadX, leadY, width, height, mobile, now, elapsed,
  reef, station, island, plots = [], scrollY = 0
}) {
  for (const id of ids) {
    if (!fleet.has(id)) fleet.set(id, { joined: now });
    fleet.get(id).departed = undefined;
  }

  const ships = [];
  const projectiles = [];
  let moving = false;
  for (const [id, ship] of fleet) {
    if (!ids.includes(id)) ship.departed ??= now;
    const time = now-ship.joined;
    const departure = ship.departed === undefined ? 0 : unit((now-ship.departed)/850);
    if (departure === 1) {
      fleet.delete(id);
      continue;
    }

    const arrival = unit(time/(id === 'achievement' ? 1900 : 1200));
    const compact = mobile ? .57 : 1;
    const scale = mobile ? .31 : .62;
    let target;
    let wreck = 0;
    if (id === 'education') {
      const turn = ease(unit(time/1640));
      const startingLane = width*(mobile ? .15 : .56);
      target = {
        x: blend(startingLane, reef.x, turn),
        y: reef.y-104*compact*(1-turn),
        angle: Math.PI+.75*Math.sin(Math.PI*turn)
      };
      wreck = unit((time-1640)/1400);
    } else if (id === 'plans') {
      const drift = ease(arrival);
      target = {
        x: station.x + 34*compact*(1-drift),
        y: station.y - 20*(1-drift),
        angle: Math.PI + .58*drift
      };
    } else {
      const maneuver = maneuvers[id];
      const y = leadY + maneuver.gap*compact - 55*(1-arrival) - 23*departure;
      const course = routePosition(route, y);
      const center = mobile ? blend(course.x, width*.30, .65) : course.x;
      const entry = maneuver.entry*compact*(1-ease(arrival));
      const exit = Math.sign(maneuver.entry)*70*compact*smooth(departure);
      const offshore = id === 'achievement' && island ? ease(unit((y-island.top+300)/210)) : 0;
      target = {
        x: blend(center + maneuver.lane*compact + entry + exit, Math.max(22, width*.071), offshore),
        y,
        angle: blend(course.angle + entry*.003 + exit*.003, Math.PI, offshore) +
          .85*Math.sin(Math.PI*offshore)
      };
    }

    target.x = Math.max(22, Math.min(width-22, target.x));
    target = keepInChannel(target, plots, scale, 35);
    const course = keepAfloat(target, island, scale, mobile ? 78 : 130);
    if (course !== target) {
      const turn = unit((target.x-course.x)/70);
      target = keepAfloat({ ...course, angle: blend(course.angle, Math.PI+.14, turn) }, island, scale);
    }
    const previous = ship.pose ?? target;
    const settling = Math.abs(previous.x-target.x) > .2 || Math.abs(previous.y-target.y) > .2 ||
      Math.abs(previous.angle-target.angle) > .003;
    ship.pose = settling ? {
      x: follow(previous.x, target.x, elapsed, 145),
      y: follow(previous.y, target.y, elapsed, 145),
      angle: follow(previous.angle, target.angle, elapsed, 185)
    } : target;
    ship.pose = keepInChannel(ship.pose, plots, scale);
    const afloat = keepAfloat(ship.pose, island, scale);
    if (afloat !== ship.pose) {
      ship.pose = keepAfloat({ ...afloat, angle: Math.PI+.08 }, island, scale);
    }
    ships.push({
      id,
      ...ship.pose,
      wreck,
      opacity: smooth(unit(time/660))*(1-smooth(departure))*.92,
      scale
    });
    const inRange = ship.pose.y >= -36 && ship.pose.y <= height+36;
    if (!ship.shot && ship.departed === undefined && wreck === 0 && inRange && time >= fireAfter[id]) {
      const side = Math.sign(leadX-ship.pose.x);
      ship.shot = { x: ship.pose.x+side*9, documentY: ship.pose.y+scrollY, time: now };
    }
    const shotElapsed = ship.shot ? now-ship.shot.time : Infinity;
    const firing = shotElapsed < shotFlightMs + shotImpactMs;
    if (firing) {
      projectiles.push({
        start: { x: ship.shot.x, y: ship.shot.documentY-scrollY },
        end: { x: leadX, y: leadY },
        elapsed: shotElapsed,
        hostile: true,
        source: id
      });
    }
    moving ||= settling || arrival < 1 || firing || (wreck > 0 && wreck < 1) ||
      (id === 'education' && time < 3040) || ship.departed !== undefined;
  }

  return { ships, projectiles, moving };
}
