import { traceCoast } from './coast.js';

const grove = [
  [.36,.15], [.39,.12], [.43,.15], [.82,.19], [.86,.20], [.9,.24],
  [.89,.31], [.92,.36], [.88,.42], [.91,.51], [.85,.55], [.89,.58],
  [.21,.62], [.19,.69], [.23,.74], [.26,.79], [.32,.86], [.29,.89],
  [.67,.87], [.73,.89], [.79,.84], [.84,.78], [.86,.73]
];

function path(ctx, points, fill) {
  ctx.beginPath();
  points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  if (fill) {
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }
}

function drawLandscape(ctx) {
  // The west bluff shades the town below it. Sandy paths connect the dock,
  // ridge and village square without crossing the water.
  for (const [x, y, rx, ry] of [[.39,.43,.14,.19], [.56,.16,.19,.088], [.64,.78,.26,.15]]) {
    const relief = ctx.createRadialGradient(x-.025, y-.02, .01, x, y, rx);
    relief.addColorStop(0, '#aeb68b80');
    relief.addColorStop(.55, '#84906339');
    relief.addColorStop(1, '#354e3400');
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, -.28, 0, Math.PI*2);
    ctx.clip();
    ctx.fillStyle = relief;
    ctx.fillRect(x-rx*1.2, y-ry*1.4, rx*2.4, ry*2.8);
    ctx.restore();
  }

  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.ellipse(.345+i*.009, .474+i*.014, .049+i*.007, .075+i*.012, -.36, 1.1, 4.65);
    ctx.strokeStyle = i%2 ? '#b8bc8544' : '#263d3060';
    ctx.lineWidth = .003;
    ctx.stroke();
  }

  const paths = [
    [[.26,.29],[.34,.26],[.43,.22],[.56,.19],[.68,.20],[.76,.26]],
    [[.34,.27],[.29,.44],[.24,.55],[.27,.69],[.32,.80],[.46,.85],[.58,.86]],
    [[.68,.20],[.80,.28],[.86,.41],[.86,.58],[.81,.70],[.68,.84]]
  ];
  for (const points of paths) {
    path(ctx, points);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#334134aa';
    ctx.lineWidth = .016;
    ctx.stroke();
    ctx.strokeStyle = '#c1ac7cb8';
    ctx.lineWidth = .009;
    ctx.stroke();
  }
  path(ctx, [[.46,.18],[.51,.142],[.60,.15],[.63,.22],[.56,.256],[.49,.237]], '#b5a482');
  for (let i = 0; i < 19; i++) {
    const x = .50 + (i*.016 % .086);
    const y = .17 + (i*.013 % .052);
    ctx.fillStyle = i%2 ? '#d0bfa095' : '#887b6a80';
    ctx.fillRect(x, y, .010, .0045);
  }
  ctx.fillStyle = '#627344';
  ctx.fillRect(.41, .71, .12, .085);
  for (let i = 0; i < 6; i++) {
    path(ctx, [[.412+i*.019,.713],[.419+i*.019,.787]]);
    ctx.strokeStyle = i%2 ? '#a8ad65' : '#798746';
    ctx.lineWidth = .006;
    ctx.stroke();
  }
}

function drawTerrain(ctx, width, height) {
  ctx.save();
  ctx.scale(width, height);
  traceCoast(ctx);
  ctx.lineJoin = 'round';
  ctx.lineWidth = .034;
  ctx.strokeStyle = '#a6c6a62f';
  ctx.stroke();
  ctx.lineWidth = .022;
  ctx.strokeStyle = '#bad8bc86';
  ctx.stroke();
  ctx.lineWidth = .015;
  ctx.strokeStyle = '#a48c62';
  ctx.stroke();
  const terrain = ctx.createLinearGradient(.25, .13, .88, .87);
  terrain.addColorStop(0, '#6f8560');
  terrain.addColorStop(.35, '#48644b');
  terrain.addColorStop(.76, '#344f43');
  terrain.addColorStop(1, '#243c33');
  ctx.fillStyle = terrain;
  ctx.fill();
  ctx.save();
  ctx.clip();
  for (let index = 0; index < 130; index++) {
    const x = (index*.6180339887) % 1;
    const y = (index*.4142135623) % 1;
    ctx.beginPath();
    ctx.ellipse(x, y, .013 + x*.036, .009 + y*.018, 0, 0, Math.PI*2);
    ctx.fillStyle = index%2 ? '#152e2319' : '#a7b87917';
    ctx.fill();
  }
  drawLandscape(ctx);
  ctx.restore();
  ctx.restore();
}

function drawTrees(ctx, width, height) {
  const size = Math.min(12, width*.015);
  grove.forEach(([u, v], index) => {
    const x = width*u;
    const y = height*v;
    const r = size*(.65+(index%4)*.17);
    ctx.beginPath();
    ctx.ellipse(x+r*.45, y+r*.55, r, r*.78, .1, 0, Math.PI*2);
    ctx.fillStyle = '#102a2a5e';
    ctx.fill();
    for (const [dx, dy, shade] of [[-.4,.12,'#244637'], [.35,.10,'#35583d'], [.05,-.45,'#638054']]) {
      ctx.beginPath();
      ctx.arc(x+dx*r, y+dy*r, r*.76, 0, Math.PI*2);
      ctx.fillStyle = shade;
      ctx.fill();
    }
  });
}

function drawDock(ctx, width, height) {
  const x = width*.15;
  const y = height*.29;
  const span = width*.145;
  const depth = Math.max(10, width*.018);
  ctx.fillStyle = '#071a1d85';
  ctx.fillRect(x-2, y+5, span+4, depth+4);
  ctx.fillStyle = '#8e6144';
  ctx.fillRect(x, y, span, depth);
  for (let offset = 2; offset < span; offset += Math.max(3, width*.004)) {
    ctx.fillStyle = offset%2 ? '#ad825b' : '#604732';
    ctx.fillRect(x+offset, y+1, 1.5, depth-2);
  }
  for (const u of [0, .36, .7, 1]) {
    ctx.fillStyle = '#48372a';
    ctx.fillRect(x+u*span-2, y-2, 4, depth+4);
    ctx.fillStyle = '#d8b584';
    ctx.fillRect(x+u*span-2, y-2, 4, 2);
  }
}

const buildings = [
  { x: .323, y: .245, w: 2.3, d: 1.23, angle: -.24, roof: '#8f513b' }, // dock warehouse
  { x: .395, y: .223, w: 1.35, d: 1.1, angle: -.29, roof: '#9d6043' },
  { x: .464, y: .140, w: 1.37, d: 1.1, angle: -.15, roof: '#6c756c' },
  { x: .691, y: .166, w: 1.55, d: 1.06, angle: .07, roof: '#94674e' },
  { x: .752, y: .225, w: 1.28, d: 1.1, angle: .42, roof: '#727871' },
  { x: .839, y: .294, w: 1.5, d: 1.06, angle: .54, roof: '#a76547' },
  { x: .902, y: .457, w: 1.36, d: 1.1, angle: .05, roof: '#a67151' },
  { x: .855, y: .654, w: 1.38, d: 1.05, angle: -.16, roof: '#786651' },
  { x: .759, y: .816, w: 1.48, d: 1.22, angle: -.27, roof: '#925b44' },
  { x: .308, y: .754, w: 1.58, d: 1.06, angle: .15, roof: '#9b6548' }
];

function drawVillage(ctx, width, height) {
  const size = Math.min(22, width*.024);
  for (const house of buildings) {
    const { x, y, d, w, angle, roof } = house;
    const left = -w/2;
    const right = w/2;
    ctx.save();
    ctx.translate(width*x, height*y);
    ctx.scale(size, size);
    ctx.rotate(angle);
    path(ctx, [[left-.1,-.18],[right+.12,-.18],[right+.29,d+.25],[left+.13,d+.25]], '#1c2e274d');
    ctx.fillStyle = '#dcbe91';
    ctx.fillRect(left, 0, w, d);
    path(ctx, [[right-.04,0],[right+.13,.03],[right+.13,d-.07],[right-.04,d]], '#8b7964');
    path(ctx, [[left-.08,-.04],[right+.06,-.04],[right+.06,d*.43],[left-.08,d*.43]], roof);
    path(ctx, [[left-.08,d*.43],[right+.06,d*.43],[right+.06,d*.77],[left-.08,d*.77]], '#4a322b');
    ctx.fillStyle = '#e6b48780';
    ctx.fillRect(left-.06, d*.40, w+.12, .035);
    for (let offset = left+.22; offset < right-.13; offset += .31) {
      ctx.fillStyle = '#465551';
      ctx.fillRect(offset, d*.81, .11, .105);
    }
    ctx.fillStyle = '#694c39';
    ctx.fillRect(-.07, d*.82, .14, .18);
    ctx.restore();
  }
}

function drawHarborHouse(ctx, width, height) {
  const size = Math.min(1.62, width/660);
  ctx.save();
  ctx.translate(width*.588, height*.201);
  ctx.scale(size, size);

  const project = ([x, y, z]) => [x+z*.29, y-z*.71];
  const face = (points, color) => path(ctx, points.map(project), color);
  function mark(from, to, color, weight = 1) {
    path(ctx, [project(from), project(to)]);
    ctx.strokeStyle = color;
    ctx.lineWidth = weight;
    ctx.stroke();
  }

  function wing(left, back, w, d, wall, pitch) {
    const right = left+w;
    const front = back+d;
    const ridge = (back+front)/2;
    face([[left,back,0],[right,back,0],[right+28,front+16,0],[left+15,front+19,0]], '#1829207a');
    face([[right,back,0],[right,front,0],[right,front,wall],[right,ridge,wall+pitch],[right,back,wall]], '#8e795f');
    face([[left,front,0],[right,front,0],[right,front,wall],[left,front,wall]], '#d7c29a');

    for (let row = 4; row < wall; row += 5) {
      mark([left,front,row], [right,front,row], '#8b765b50', .65);
      mark([right,front,row], [right,back,row], '#514a3c48', .7);
    }
    for (let x = left+12; x < right-5; x += 17) {
      const sill = wall > 22 ? 10 : 6;
      face([[x-1,front,sill-2],[x+8,front,sill-2],[x+8,front,sill+10],[x-1,front,sill+10]], '#f2dec0');
      face([[x,front,sill],[x+7,front,sill],[x+7,front,sill+8],[x,front,sill+8]], '#304d50');
      mark([x+3.5,front,sill], [x+3.5,front,sill+8], '#b5a489', .7);
      mark([x,front,sill+4], [x+7,front,sill+4], '#b5a489', .7);
    }

    const eave = wall+1;
    face([[left-3,back-3,eave],[right+3,back-3,eave],
      [right+3,ridge,wall+pitch],[left-3,ridge,wall+pitch]], '#ad6f4d');
    face([[left-3,ridge,wall+pitch],[right+3,ridge,wall+pitch],
      [right+3,front+4,eave],[left-3,front+4,eave]], '#794937');
    for (let i = 1; i < 7; i++) {
      const fraction = i/7;
      const y = ridge+(front+4-ridge)*fraction;
      const z = wall+pitch+(eave-wall-pitch)*fraction;
      mark([left-3,y,z], [right+3,y,z], i%2 ? '#d49b6c67' : '#3d302a60', .8);
      for (let x = left+3+(i%2)*3; x < right+2; x += 7) {
        mark([x,y,z], [x,y+1.8,z-.7], '#38292170', .65);
      }
    }
    mark([left-4,ridge,wall+pitch+.5], [right+4,ridge,wall+pitch+.5], '#e3ad7c', 2);
    mark([left-4,front+4,eave], [right+4,front+4,eave], '#392f29', 1.7);
  }

  path(ctx, [[-87,-34],[43,-43],[79,-10],[82,43],[65,52],[-76,56],[-91,32]], '#b9aa86');
  for (let i = 0; i < 24; i++) {
    const x = -78 + (i*31 % 145);
    const y = 39 + i%4*3;
    ctx.fillStyle = i%3 ? '#9c8f74' : '#d3c5a6';
    ctx.fillRect(x, y, 6, 2);
  }
  wing(-59, -31, 116, 58, 22, 25);
  wing(31, -20, 36, 47, 16, 17);
  wing(-23, -29, 41, 64, 27, 22);
  face([[-5,35,0],[9,35,0],[9,35,15],[7,35,19],[-3,35,19],[-5,35,15]], '#f2d9ab');
  face([[-2,35,0],[6,35,0],[6,35,14],[2,35,16],[-2,35,14]], '#594030');
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i%2 ? '#c9b18e' : '#a18d70';
    ctx.fillRect(-10-i, 35+i*2, 24+2*i, 2);
  }

  const tower = [[-45,20,0],[-29,20,0],[-29,20,39],[-45,20,39]];
  face([[-29,6,0],[-29,20,0],[-29,20,39],[-29,6,39]], '#9d8368');
  face(tower, '#e6caa0');
  face([[-47,22,39],[-27,22,39],[-37,13,61]], '#754e3f');
  face([[-27,22,39],[-27,4,39],[-37,13,61]], '#523b35');
  face([[-47,22,39],[-47,4,39],[-37,13,61]], '#b57657');
  face([[-40,20,26],[-34,20,26],[-34,20,34],[-40,20,34]], '#39514f');
  mark([-37,13,60], [-37,13,71], '#4f4034', 1);
  face([[-37,13,70],[-21,13,66],[-37,13,62]], '#ab5e42');

  ctx.restore();
}

function drawLighthouse(ctx, width, height) {
  const size = Math.min(15, width*.025);
  ctx.save();
  ctx.translate(width*.37, height*.145);
  ctx.scale(size, size);
  ctx.fillStyle = '#2139368c';
  ctx.beginPath();
  ctx.ellipse(.39, .43, 1.1, .74, .4, 0, Math.PI*2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, .83, 0, Math.PI*2);
  ctx.fillStyle = '#b5a178';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, .58, 0, Math.PI*2);
  ctx.fillStyle = '#ded3b5';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-.11, -.2, .44, 0, Math.PI*2);
  ctx.fillStyle = '#9a503c';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-.15, -.25, .25, 0, Math.PI*2);
  ctx.fillStyle = '#e5b87c';
  ctx.fill();
  ctx.restore();
}

export function mountIsland(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  function draw() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.6);
    canvas.width = Math.round(width*ratio);
    canvas.height = Math.round(height*ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    drawTerrain(ctx, width, height);
    drawTrees(ctx, width, height);
    drawDock(ctx, width, height);
    drawVillage(ctx, width, height);
    drawHarborHouse(ctx, width, height);
    drawLighthouse(ctx, width, height);
  }
  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(draw) : null;
  observer?.observe(canvas);
  window.addEventListener('resize', draw);
  draw();
  return () => {
    observer?.disconnect();
    window.removeEventListener('resize', draw);
  };
}
