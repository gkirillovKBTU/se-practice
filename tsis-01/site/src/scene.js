import { blend, ease, shotFlightMs, shotImpactMs, shotPose, smooth, unit } from './animation.js';

const tau = 2 * Math.PI;
const outline = [
  [0, -106], [7, -101], [14, -90], [21, -72], [27, -48], [30, -20],
  [31, 10], [30, 36], [26, 62], [21, 77], [15, 83], [0, 86],
  [-15, 83], [-21, 77], [-26, 62], [-30, 36], [-31, 10], [-30, -20],
  [-27, -48], [-21, -72], [-14, -90], [-7, -101]
];
const inset = (shape, factor) => shape.map(([x, y]) => [x * factor, y * factor]);

function makeShip(detailed, enemy) {
  const faces = [];
  const face = (color, points) => faces.push({ color, points });
  const line = (a, b, color, width = .7) => faces.push({ color, points: [a, b], width });

  function prism(shape, bottom, top, side, surface) {
    shape.forEach(([x, y], index) => {
      const [nextX, nextY] = shape[(index + 1) % shape.length];
      face(side, [[x, y, bottom], [nextX, nextY, bottom], [nextX, nextY, top], [x, y, top]]);
    });
    face(surface, shape.map(([x, y]) => [x, y, top]));
  }

  function box(x, y, w, h, bottom, top, shade, surface) {
    prism([[x, y], [x+w, y], [x+w, y+h], [x, y+h]], bottom, top, shade, surface);
  }

  prism(inset(outline, .90), -11, 1, '#522b22', '#6e3e2c');
  prism(outline, 1, 9, '#352820', '#33271e');
  prism(inset(outline, .98), 9, 12, '#805a3c', '#8e6949');
  prism(inset(outline, .89), 12, 13, '#805a3c', '#956b43');

  if (detailed) {
    const deck = inset(outline, .88);
    const deckWidth = y => {
      const edge = deck.slice(0, 12).findIndex((point, index) => index > 0 && point[1] >= y);
      if (edge < 1) return 0;
      const [x0, y0] = deck[edge-1];
      const [x1, y1] = deck[edge];
      return blend(x0, x1, (y-y0)/(y1-y0));
    };
    for (let y = -86; y <= 71; y += 3) {
      const w = deckWidth(y);
      line([-w, y, 13.2], [w, y, 13.2], '#b28a5a', .65);
      if (y % 6 === 1 && w > 9) line([-2, y, 13.3], [5, y+1, 13.3], '#6f4f35', .6);
    }
  }

  for (const side of [-1, 1]) {
    const rails = outline.filter(([x]) => side*x >= 0);
    for (let i = 1; i < rails.length; i++) {
      const [x, y] = rails[i-1];
      const [nextX, nextY] = rails[i];
      if (Math.abs(nextY-y) < 36) {
        line([x*.94, y*.96, 15], [nextX*.94, nextY*.96, 15], '#c39a67', 1.6);
        if (detailed) line([x*.94, y*.96, 12], [x*.94, y*.96, 15], '#583d26', 1.5);
      }
    }
    for (const y of [-39, -23, -7, 9, 25, 41]) {
      const x = side * (y < -28 || y > 33 ? 21 : 25);
      box(x-2, y, 4, 4, 13, 17, '#473122', '#634833');
      line([x, y+2, 17], [x+side*8, y+2, 17], '#303538', 2.6);
    }
  }

  box(-17, 43, 34, 29, 13, 20, '#543b29', '#79583e');
  box(-13, 57, 26, 15, 20, 24, '#422f26', '#a98150');
  box(-9, -73, 18, 16, 13, 18, '#634730', '#b18a5b');
  for (const y of [-26, 17, 34]) {
    box(-7, y, 14, 7, 13, 15, '#513825', '#6a4e36');
    if (detailed) {
      for (let x = -5; x < 7; x += 3) line([x, y, 15.2], [x, y+7, 15.2], '#ad8456');
    }
  }
  line([0, -79, 15], [0, -115, 22], '#ad8554', 2.3);
  line([-5, -95, 15], [0, -115, 22], '#5f5a47');
  line([5, -95, 15], [0, -115, 22], '#5f5a47');

  for (const [mastY, mastWidth, top] of [[-45, 21, 53], [0, 27, 63], [35, 17, 49]]) {
    line([0, mastY, 15], [0, mastY, top+12], '#805839', 3.1);
    const panels = detailed ? 8 : 4;
    for (const [span, height, drop] of [[mastWidth, top-16, 13], [mastWidth*.72, top, 11]]) {
      const cloth = enemy ? ['#8a4e44', '#ac7060', '#c9907a', '#b97a66']
        : ['#baa586', '#dfca9d', '#f4dfaf', '#e7d2a2'];
      for (let i = 0; i < panels; i++) {
        const a = i / panels;
        const b = (i+1) / panels;
        const cut = (p, foot) => {
          const luff = Math.sin(Math.PI*p);
          return [(2*p-1)*span*(foot ? 1 : .88),
            mastY + (foot ? 12 + 13*luff : 1 + 3*luff), foot ? height-drop+4*luff : height];
        };
        const aTop = cut(a, false);
        const bTop = cut(b, false);
        const aFoot = cut(a, true);
        face(cloth[Math.min(3, Math.floor((i+1)/panels*4))], [aTop, bTop, cut(b, true), aFoot]);
        if (detailed) line(aTop, aFoot, enemy ? '#6a4640' : '#b6a483', .31);
      }
      line([-span, mastY, height+.5], [span, mastY, height+.5], '#62472f', 1.7);
    }
    if (detailed) {
      for (const side of [-1, 1]) {
        for (const offset of [-7, 0, 7]) {
          line([side*22, mastY+offset+8, 16], [0, mastY, top+3], '#6a6250', .52);
        }
      }
    }
  }
  line([0, 78, 21], [0, 78, 44], '#6f553a', 1.3);
  face(enemy ? '#803b34' : '#b6924e', [[0, 78, 44], [9, 83, 42], [16, 80, 42], [16, 81, 35], [0, 78, 37]]);

  const depth = points => points.reduce((sum, [, , z]) => sum + z, 0) / points.length;
  return faces.sort((a, b) => depth(a.points) - depth(b.points));
}

const models = {
  detailed: makeShip(true, false),
  light: makeShip(false, false),
  enemy: makeShip(false, true)
};

export function makeScene(canvas, effectsCanvas) {
  const seaContext = canvas.getContext('2d');
  if (!seaContext) return null;
  const effectsContext = effectsCanvas?.getContext('2d');
  let ctx = seaContext;
  let effectsVisible = false;

  function prepare(context, surface, width, height, ratio) {
    const pixelsWide = Math.round(width*ratio);
    const pixelsHigh = Math.round(height*ratio);
    if (surface.width !== pixelsWide || surface.height !== pixelsHigh) {
      surface.width = pixelsWide;
      surface.height = pixelsHigh;
    }
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
  }

  function trace(points, close = false) {
    ctx.beginPath();
    points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    if (close) ctx.closePath();
  }

  function glow(x, y, radius, core, mid) {
    if (radius <= .1) return;
    const shade = ctx.createRadialGradient(x, y, 0, x, y, radius);
    shade.addColorStop(0, core);
    shade.addColorStop(.38, mid);
    shade.addColorStop(1, 'transparent');
    ctx.fillStyle = shade;
    ctx.fillRect(x-radius, y-radius, radius*2, radius*2);
  }

  function wake(strength = 1) {
    ctx.save();
    ctx.globalAlpha *= strength;
    ctx.lineCap = 'round';
    for (const side of [-1, 1]) {
      for (let i = 0; i < 6; i++) {
        const light = ctx.createLinearGradient(0, -153, 0, 96);
        light.addColorStop(0, '#c2e1d000');
        light.addColorStop(.38, '#c2e1d021');
        light.addColorStop(.82, '#e8f6e63d');
        light.addColorStop(1, '#e8f6e679');
        ctx.beginPath();
        ctx.moveTo(side*(8+i*.9), 88-i*2);
        ctx.bezierCurveTo(side*(36+i*1.8), 39, side*(26+i*2.2), -37, side*(42+i*6), -116-i*8);
        ctx.strokeStyle = light;
        ctx.lineWidth = i % 2 ? .75 : 1.6;
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function ship(x, y, scale, angle, kind, sinking = 0) {
    const submerge = smooth(unit((sinking-.16)/.84));
    ctx.save();
    ctx.translate(x+submerge*12, y+submerge*24);
    ctx.rotate(angle-.36*submerge);
    ctx.scale(scale*(1-.08*submerge), scale*(1-.23*submerge));
    ctx.globalAlpha *= 1-submerge;
    ctx.shadowColor = '#00171b99';
    ctx.shadowBlur = 13;
    ctx.shadowOffsetY = -8;
    trace(outline.map(([px, py]) => [px, py*.92]), true);
    ctx.fillStyle = '#071b1c';
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    wake(1-submerge);
    const roll = Math.sin(submerge*Math.PI)*.2;
    for (const { color, points, width } of models[kind]) {
      trace(points.map(([px, py, z]) => [px+z*.10+roll*z, py*.92+z*.25]), !width);
      if (width) {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.stroke();
      } else {
        ctx.fillStyle = color;
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function sparks(x, y, progress, size, count) {
    if (progress >= 1) return;
    ctx.save();
    ctx.globalAlpha = (1-progress)**2;
    for (let i = 0; i < count; i++) {
      const angle = i*2.399;
      const radius = ease(progress)*(8+i*2)*size;
      const px = x+Math.cos(angle)*radius;
      const py = y+Math.sin(angle)*radius;
      ctx.strokeStyle = i % 3 ? '#ffb96e' : '#fff1bf';
      ctx.lineWidth = i % 3 ? 1 : 2;
      trace([[px, py], [px+Math.cos(angle)*5*size, py+Math.sin(angle)*5*size]]);
      ctx.stroke();
    }
    ctx.restore();
  }

  function shotEffect({ start, end, elapsed, hostile }) {
    const p = unit(elapsed / shotFlightMs);
    const flash = 1-unit(elapsed/130);
    glow(start.x, start.y, 23*flash, '#ffedbc', '#f6924c90');
    if (p < 1) {
      const trail = Array.from({ length: 9 }, (_, i) => {
        const point = shotPose(start, end, Math.max(0, elapsed - (8-i)*11));
        return [point.x, point.y];
      });
      trace(trail);
      ctx.strokeStyle = hostile ? '#e99573be' : '#ffc97ebe';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      const [x, y] = trail[trail.length-1];
      glow(x, y, 8, '#ffefbf', '#ffb16d97');
      return;
    }
    const impact = unit((elapsed-shotFlightMs)/shotImpactMs);
    glow(end.x, end.y, (hostile ? 37 : 26)*(1-impact), '#fff2bde8', '#ee8e4680');
    if (hostile) {
      glow(end.x+impact*9, end.y-impact*22, 18+impact*11,
        `rgba(35, 38, 32, ${.56*(1-impact)})`, `rgba(79, 67, 53, ${.28*(1-impact)})`);
    }
    sparks(end.x, end.y, impact, 1, 12);
  }

  function wreck(x, y, progress, scale) {
    if (progress >= 1) return;
    const flash = 1-unit(progress/.21);
    glow(x, y, scale*(22+48*flash), '#fff4cd', '#f78a4bb0');
    sparks(x, y, unit(progress*1.9), scale*1.15, 24);
    for (let i = 0; i < 11; i++) {
      const drift = (i-5)*5*scale;
      const rise = (19+i*6)*progress*scale;
      const fade = Math.sin(Math.PI * progress);
      glow(x+drift*progress, y-rise, (10+i*1.8+progress*14)*scale,
        `rgba(38, 47, 44, ${fade*.78})`, `rgba(66, 71, 60, ${fade*.39})`);
    }
    for (let i = 0; i < 3; i++) {
      const ring = unit(progress*1.5-i*.17);
      if (ring === 0 || ring === 1) continue;
      ctx.beginPath();
      ctx.ellipse(x, y+7, (9+77*ring)*scale, (5+39*ring)*scale, -.14, 0, tau);
      ctx.strokeStyle = `rgba(206, 233, 220, ${.53*(1-ring)**2})`;
      ctx.lineWidth = 1.7;
      ctx.stroke();
    }
  }

  return ({ width, height, x, y, angle, scale, mobile, reef, pursuers, ending, sinking, projectiles }) => {
    const ratio = Math.min(window.devicePixelRatio || 1, mobile ? 1.35 : 2);
    prepare(seaContext, canvas, width, height, ratio);

    if (reef && reef.y > -60 && reef.y < height+60) {
      for (const [dx, dy, w, h] of [[-14, 3, 14, 11], [2, -7, 18, 13], [17, 8, 10, 8]]) {
        const rx = reef.x+dx;
        const ry = reef.y+dy;
        ctx.beginPath();
        ctx.ellipse(rx, ry, w+4, h+3, .3, 0, tau);
        ctx.strokeStyle = '#d2e6d26b';
        ctx.lineWidth = 2;
        ctx.stroke();
        trace([[rx-w, ry+4], [rx-w*.52, ry-h*.7], [rx+2, ry-h],
          [rx+w*.78, ry-h*.36], [rx+w, ry+h*.46], [rx-3, ry+h]], true);
        ctx.fillStyle = '#596965';
        ctx.fill();
        trace([[rx-w*.52, ry-h*.7], [rx+2, ry-h], [rx+w*.78, ry-h*.36], [rx+1, ry+2]], true);
        ctx.fillStyle = '#8f9d87';
        ctx.fill();
      }
    }
    for (const enemy of pursuers) {
      if (enemy.y < -125 || enemy.y > height+125 || enemy.wreck >= 1) continue;
      ctx.save();
      ctx.globalAlpha = enemy.opacity;
      ship(enemy.x, enemy.y, enemy.scale, enemy.angle, 'enemy', enemy.wreck);
      if (enemy.wreck > 0) wreck(enemy.x, enemy.y, enemy.wreck, enemy.scale*.68);
      ctx.restore();
    }
    if (ending !== 'lost' || sinking < 1) {
      ship(x, y, scale, angle, mobile ? 'light' : 'detailed', sinking);
    }
    if (ending === 'lost' && sinking > 0) wreck(x, y, sinking, scale);
    if (effectsContext && (projectiles.length || effectsVisible)) {
      prepare(effectsContext, effectsCanvas, width, height, ratio);
      ctx = effectsContext;
    }
    projectiles.forEach(shotEffect);
    ctx = seaContext;
    effectsVisible = projectiles.length > 0;
  };
}
