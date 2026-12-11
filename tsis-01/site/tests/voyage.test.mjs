import { oceanScenery } from '../src/ocean-scenery.js';
import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile, readdir, stat } from 'node:fs/promises';
import { composeUrl, stopForEnemy, stops, voyageStatus } from '../src/voyage.js';
import { locales } from '../src/locales.js';
import { makeScene } from '../src/scene.js';
import { mountPortfolio } from '../src/portfolio.js';
import { pursuitFrame, routePosition } from '../src/pursuit.js';
import { keepInChannel, westernBank } from '../src/coast.js';
import { follow, shotFlightMs, shotPose } from '../src/animation.js';

test('a fresh voyage has no enemies', () => {
  assert.deepEqual(voyageStatus(new Set(), 0, false), { enemies: [], threats: [], ending: 'sailing' });
});

test('passing unopened stops spawns their enemies in route order', () => {
  assert.deepEqual(voyageStatus(new Set(['interests']), 3, false).enemies, ['education', 'hobbies']);
});

test('the combined achievements and projects island controls both ship encounters', () => {
  const reviewed = new Set(stops.filter(id => id !== 'achievement'));
  assert.deepEqual(voyageStatus(reviewed, stops.length, true).threats, ['achievement', 'project']);
  assert.equal(stopForEnemy('project'), 'achievement');
  reviewed.add('achievement');
  assert.equal(voyageStatus(reviewed, stops.length, true).ending, 'docked');
});

test('reviewing a previously skipped stop clears its enemy', () => {
  const reviewed = new Set();
  assert.deepEqual(voyageStatus(reviewed, 1, false).enemies, ['education']);
  reviewed.add('education');
  assert.deepEqual(voyageStatus(reviewed, 1, false).enemies, []);
});

test('the harbor outcome resolves to lost when there are missed stops', () => {
  assert.equal(voyageStatus(new Set(['education']), stops.length, true).ending, 'lost');
});

test('completing all five stops resolves to docked', () => {
  assert.deepEqual(voyageStatus(new Set(stops), stops.length, true), { enemies: [], threats: [], ending: 'docked' });
});

test('every stop ID is unique and has nonempty title, summary and details in all languages', () => {
  assert.equal(new Set(stops).size, stops.length);
  for (const locale of Object.values(locales)) {
    assert.deepEqual(Object.keys(locale.sections), stops);
    for (const copy of Object.values(locale.sections)) {
      assert.equal(copy.length, 3);
      assert.ok(copy.every(text => typeof text === 'string' && text.trim()));
    }
  }
});

test('three locales expose the same keys, including metadata and form validation', () => {
  assert.deepEqual(Object.keys(locales), ['en', 'ru', 'kk']);
  for (const locale of Object.values(locales)) {
    assert.deepEqual(Object.keys(locale), Object.keys(locales.en));
    for (const [key, copy] of Object.entries(locale)) {
      if (key !== 'sections' && key !== 'projects') assert.ok(typeof copy === 'string' && copy.trim());
    }
  }
});

test('each locale has the same three projects with a title and description', () => {
  const projects = ['brain-atlas', 'django-app', 'tribe-v2'];
  for (const locale of Object.values(locales)) {
    assert.deepEqual(Object.keys(locale.projects), projects);
    for (const entry of Object.values(locale.projects)) {
      assert.equal(entry.length, 2);
      assert.ok(entry.every(text => typeof text === 'string' && text.trim()));
    }
  }
});

test('Gmail compose includes the recipient, reply email, and Unicode body intact', () => {
  const url = new URL(composeUrl('demo.inbox@gmail.com', 'reader@example.com', 'Сәлем & hello?', 'Порт'));
  assert.equal(url.origin, 'https://mail.google.com');
  assert.equal(url.searchParams.get('view'), 'cm');
  assert.equal(url.searchParams.get('to'), 'demo.inbox@gmail.com');
  assert.equal(url.searchParams.get('su'), 'Порт');
  assert.equal(url.searchParams.get('body'), 'Сәлем & hello?\n\nreader@example.com');
});

test('an empty inbox or a non-Gmail inbox produces no navigation', () => {
  assert.equal(composeUrl('', '', '', ''), '');
  assert.equal(composeUrl('recipient@example.org', '', '', ''), '');
});

test('missing Canvas support returns a safe null renderer', () => {
  assert.equal(makeScene({ getContext: () => null }), null);
});

test('the browser entry uses UTF-8 and serves relative assets', async () => {
  const html = await readFile('dist/index.html', 'utf8');
  assert.match(html, /charset="UTF-8"/);
  for (const [, path] of html.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)) {
    assert.ok((await stat('dist/' + path.slice(2))).isFile());
  }
});

test('the deployable directory stays below the size limit and excludes development dependencies', async () => {
  const paths = await readdir('dist', { recursive: true, withFileTypes: true });
  assert.ok(paths.every(path => !['node_modules', '.env', '.git'].includes(path.name)));
  const sizes = await Promise.all(paths.filter(path => path.isFile())
    .map(async path => (await stat(path.parentPath + '/' + path.name)).size));
  assert.ok(sizes.reduce((sum, size) => sum + size, 0) < 25_000_000);
});

test('ship easing converges without overshoot and is stable across frame rates', () => {
  const origin = 100;
  const target = 300;
  const byFrame = Array.from({ length: 10 }).reduce(value => follow(value, target, 16), origin);
  assert.ok(byFrame > origin && byFrame < target);
  assert.ok(Math.abs(byFrame - follow(origin, target, 160)) < 1e-9);
});

test('projectile travels from the ship to the chain with a continuous arc', () => {
  const start = { x: 80, y: 220 };
  const end = { x: 280, y: 250 };
  const center = shotPose(start, end, shotFlightMs/2);
  assert.deepEqual(shotPose(start, end, 0), start);
  assert.deepEqual(shotPose(start, end, shotFlightMs), end);
  assert.equal(center.x, 180);
  assert.ok(center.y < 235);
});

test('the scene renders ship, shot overlay, sinking and a cleared effect layer', () => {
  function surface() {
    const log = { fills: 0, clears: 0 };
    const validate = (...numbers) => assert.ok(numbers.every(Number.isFinite));
    const context = {
      globalAlpha: 1,
      save() {},
      restore() { this.globalAlpha = 1; },
      beginPath() {},
      closePath() {},
      stroke() {},
      fill() { log.fills++; },
      clearRect(...numbers) { validate(...numbers); log.clears++; },
      createLinearGradient() { return { addColorStop() {} }; },
      createRadialGradient() { return { addColorStop() {} }; },
      setTransform: validate,
      translate: validate,
      rotate: validate,
      scale: validate,
      moveTo: validate,
      lineTo: validate,
      bezierCurveTo: validate,
      ellipse(...values) { validate(...values.slice(0, 7)); },
      fillRect: validate
    };
    return { width: 0, height: 0, getContext: () => context, log };
  }
  const canvas = surface();
  const overlay = surface();
  const originalWindow = globalThis.window;
  globalThis.window = { devicePixelRatio: 2 };
  try {
    const scene = makeScene(canvas, overlay);
    const frame = {
      width: 390, height: 740, x: 70, y: 220, angle: Math.PI, scale: .48,
      mobile: true, pursuers: [{ x: 120, y: 110, angle: Math.PI, opacity: .8, scale: .31 }], ending: 'sailing', sinking: 0,
      projectiles: [{ start: { x: 80, y: 220 }, end: { x: 265, y: 250 }, elapsed: shotFlightMs/2 }]
    };
    scene(frame);
    assert.ok(canvas.log.fills > 10);
    assert.equal(overlay.log.clears, 1);
    scene({ ...frame, projectiles: [], ending: 'lost', sinking: .48 });
    assert.equal(overlay.log.clears, 2);
    scene({ ...frame, projectiles: [], ending: 'lost', sinking: 1 });
    assert.equal(overlay.log.clears, 2);
  } finally {
    if (originalWindow === undefined) delete globalThis.window;
    else globalThis.window = originalWindow;
  }
});

test('pursuers steer into the bend behind the lead vessel', () => {
  const route = [{ x: 300, y: -100 }, { x: 300, y: 100 }, { x: 490, y: 300 }];
  const state = { ids: ['interests'], route, leadY: 275, width: 820, mobile: false, elapsed: 32, sinking: 0 };
  const fleet = new Map();
  pursuitFrame(fleet, { ...state, now: 0 });
  let result;
  for (let now = 32; now <= 2600; now += 32) {
    result = pursuitFrame(fleet, { ...state, now });
  }
  const [enemy] = result.ships;
  assert.ok(enemy.y < state.leadY);
  assert.ok(enemy.x < routePosition(route, state.leadY).x);
  assert.ok(Math.abs(enemy.angle-routePosition(route, enemy.y).angle) < .01);
});

test('clearing one pursuer lets it peel away while the follower retains its course', () => {
  const fleet = new Map();
  const state = {
    route: [{ x: 280, y: -200 }, { x: 280, y: 400 }],
    leadY: 240, width: 800, mobile: false, elapsed: 32
  };
  for (let now = 0; now < 2400; now += 32) {
    pursuitFrame(fleet, { ...state, ids: ['hobbies', 'interests'], now });
  }
  const follower = fleet.get('interests');
  pursuitFrame(fleet, { ...state, ids: ['interests'], now: 2400 });
  const leaving = pursuitFrame(fleet, { ...state, ids: ['interests'], now: 2800 });
  assert.equal(leaving.ships.length, 2);
  assert.ok(leaving.ships[0].opacity < leaving.ships[1].opacity);
  const departed = pursuitFrame(fleet, { ...state, ids: ['interests'], now: 3300 });
  assert.equal(departed.ships.length, 1);
  assert.equal(fleet.get('interests'), follower);
});

test('skipping education alone shows a wreck encounter and still permits docking', () => {
  const reviewed = new Set(stops.filter(id => id !== 'education'));
  assert.deepEqual(voyageStatus(reviewed, stops.length, true), {
    enemies: ['education'], threats: [], ending: 'docked'
  });
});

test('the six encounters settle into their own courses and the gunship stays put', () => {
  const state = {
    ids: voyageStatus(new Set(), stops.length, true).enemies, route: [{ x: 420, y: -400 }, { x: 420, y: 560 }],
    leadY: 300, width: 840, mobile: false, elapsed: 32,
    reef: { x: 240, y: 280 }, station: { x: 300, y: 240 }
  };
  const fleet = new Map();
  function settle(from, until, input) {
    let result;
    for (let now = from; now <= until; now += 32) {
      result = pursuitFrame(fleet, { ...input, now });
    }
    return Object.fromEntries(result.ships.map(ship => [ship.id, ship]));
  }
  const ships = settle(0, 4100, state);
  assert.equal(ships.education.wreck, 1);
  assert.ok(Math.abs(ships.education.x-state.reef.x) < 1);
  assert.ok(ships.interests.y < state.leadY);
  assert.ok(ships.achievement.y > state.leadY);
  assert.ok(ships.hobbies.x < ships.interests.x && ships.project.x > ships.interests.x);
  const moved = settle(4160, 4800, { ...state, leadY: 390 });
  assert.equal(moved.plans.x, ships.plans.x);
  assert.equal(moved.plans.y, ships.plans.y);
});

test('every active encounter fires at the main ship before its encounter ends', () => {
  const state = {
    ids: voyageStatus(new Set(), stops.length, true).enemies, route: [{ x: 420, y: -400 }, { x: 420, y: 900 }],
    leadX: 420, leadY: 300, width: 840, height: 800, mobile: false, elapsed: 32,
    reef: { x: 240, y: 280 }, station: { x: 300, y: 240 }
  };
  const fleet = new Map();
  const fired = new Set();
  for (let now = 0; now <= 1800; now += 32) {
    for (const shot of pursuitFrame(fleet, { ...state, now }).projectiles) {
      assert.deepEqual(shot.end, { x: state.leadX, y: state.leadY });
      fired.add(shot.source);
    }
  }
  assert.deepEqual([...fired].sort(), [...state.ids].sort());
  assert.equal(pursuitFrame(fleet, { ...state, now: 4500 }).projectiles.length, 0);
});

test('pursuing hulls stay west of the painted shore through a fast scroll', () => {
  for (const [width, mobile] of [[840, false], [360, true]]) {
    const fleet = new Map();
    const state = {
      ids: ['interests', 'hobbies', 'achievement', 'project', 'plans'],
      route: [{ x: width*.58, y: -400 }, { x: width*.4, y: 900 }],
      leadX: width*.4, leadY: 420, width, height: 800, mobile, elapsed: 32,
      station: { x: width*.26, y: 450 }
    };
    const distantIsland = { left: 0, top: 780, width, height: 600 };
    for (let now = 0; now <= 2400; now += 32) {
      pursuitFrame(fleet, { ...state, island: distantIsland, now });
    }
    const island = { ...distantIsland, top: 140 };
    const { ships } = pursuitFrame(fleet, { ...state, island, now: 2432 });
    assert.equal(ships.length, 5);
    for (const ship of ships) {
      const lean = Math.abs(Math.sin(ship.angle));
      const forward = Math.abs(Math.cos(ship.angle));
      const beam = ship.scale*(31*forward+106*lean);
      const reach = ship.scale*(106*forward+31*lean);
      const shore = westernBank(island, ship.y, reach);
      assert.ok(Number.isFinite(shore));
      assert.ok(ship.x+beam < shore, ship.id + ' overlaps land');
    }
  }
});

test('ship hulls pass between the left and right stop islands', () => {
  const plots = [
    { side: 'left', right: 330, top: 120, bottom: 470 },
    { side: 'right', left: 480, top: 360, bottom: 700 }
  ];
  const hull = { x: 465, y: 425, angle: Math.PI-.45 };
  const result = keepInChannel(hull, plots, 1);
  const beam = 37*Math.abs(Math.cos(result.angle))+109*Math.abs(Math.sin(result.angle));
  assert.ok(result.x-beam >= 334 && result.x+beam <= 476);

  const phone = keepInChannel({ ...hull, x: 94 }, [
    { side: 'right', left: 85, top: 120, bottom: 470 }
  ], .48);
  assert.ok(phone.x+.48*(37*Math.abs(Math.cos(phone.angle))+109*Math.abs(Math.sin(phone.angle))) <= 81);
});

test('all stop cards and project subsections have balanced containers', () => {
  let markup;
  const captured = new Error('Captured portfolio markup');
  const root = {
    set innerHTML(value) {
      markup = value;
      throw captured;
    }
  };
  assert.throws(() => mountPortfolio(root), error => error === captured);
  const stack = [];
  const voidTags = new Set(['input']);
  for (const match of markup.matchAll(/<(\/?)([a-z][a-z0-9-]*)\b[^>]*>/gi)) {
    const [, closing, tag] = match;
    if (closing) assert.equal(stack.pop(), tag);
    else if (!voidTags.has(tag)) stack.push(tag);
  }
  assert.deepEqual(stack, []);
  assert.equal((markup.match(/class="stop-island"/g) || []).length, stops.length);
  assert.equal((markup.match(/class="chain-joint"/g) || []).length, stops.length);
  assert.equal((markup.match(/class="chain-fragment"/g) || []).length, stops.length*2);
  assert.equal((markup.match(/class="details" id="[^"]+" aria-hidden="true" tabindex="-1" inert/g) || []).length, stops.length);
  assert.equal((markup.match(/class="details-inner"/g) || []).length, stops.length);
  assert.equal((markup.match(/class="project-entry"/g) || []).length, 3);
  assert.doesNotMatch(markup, /data-text="(?:intro|start)"/);
});

test('ocean landmarks appear within the opening desktop and mobile viewport', () => {
  for (const width of [360, 1280]) {
    const height = 720;
    const plots = [{ left: 82, right: 345, top: 730, bottom: 1280, side: 'right' }];
    const opening = oceanScenery(width, height, plots, 3000, width < 720);
    const visible = opening.filter(({ x, y }) => x > 0 && x < width && y > 0 && y < height);
    assert.deepEqual(visible.slice(0, 4).map(({ kind }) => kind), ['buoy', 'shoal', 'birds', 'barrels']);
  }
});
