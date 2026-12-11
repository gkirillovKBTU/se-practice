const themes = {
  education: ['#7e9460', '#405c48', '#c4a678', '#4e5141'],
  interests: ['#67938a', '#315854', '#a6b28b', '#3a5050'],
  hobbies: ['#9aab63', '#4d704e', '#cabb84', '#525740'],
  achievement: ['#af9970', '#635846', '#d0ab72', '#644938'],
  plans: ['#898b86', '#504e66', '#ada89b', '#4b465b']
};

const shore = [
  [.06,.23],[.13,.105],[.29,.065],[.41,.09],[.57,.035],[.75,.055],[.88,.135],
  [.95,.27],[.925,.41],[.955,.57],[.90,.75],[.94,.87],[.81,.94],[.63,.93],
  [.49,.965],[.34,.93],[.21,.945],[.10,.89],[.06,.77],[.08,.59],[.037,.47]
];

function polygon(ctx, points, fill, stroke) {
  ctx.beginPath();
  points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

function terrain(ctx, width, height, colors, seed) {
  const outline = shore.map(([x, y], i) => {
    const taper = .92 + .08*Math.cos(y*4.3+seed*1.75);
    const inlet = Math.sin(i*.79+seed*1.57)*.022;
    return [
      (.5+(x-.5)*taper+inlet)*width,
      (y+Math.cos(i*2.17+seed)*.013)*height
    ];
  });
  const depth = Math.min(18, width*.04);
  const [grass, shade, sand, stone] = colors;
  const lower = outline.map(([x, y]) => [x+2, y+depth]);
  ctx.lineJoin = 'round';
  ctx.lineWidth = depth*.85;
  polygon(ctx, lower, '#183d41', '#a1d2c459');
  ctx.lineWidth = 1;
  for (let i = 0; i < outline.length; i++) {
    const next = (i+1)%outline.length;
    polygon(ctx, [outline[i], outline[next], lower[next], lower[i]], i%3 ? stone : sand);
  }
  const top = ctx.createLinearGradient(0, 0, width*.75, height);
  top.addColorStop(0, grass);
  top.addColorStop(1, shade);
  ctx.lineWidth = Math.max(3, depth*.38);
  polygon(ctx, outline, top, sand);
  ctx.save();
  ctx.clip();
  for (let i = 0; i < 110; i++) {
    const x = (i*.618 + seed*.13)%1*width;
    const y = (i*.37 + seed*.22)%1*height;
    ctx.beginPath();
    ctx.ellipse(x, y, 3+i%7*2.8, 2+i%5*1.5, -.26, 0, Math.PI*2);
    ctx.fillStyle = i%4 ? '#1b39402a' : '#f1e8aa32';
    ctx.fill();
  }
  ctx.restore();
}

function stage(ctx, x, y, scale) {
  const project = ([x, y, z = 0]) => [(x+y*.42)*scale, (y*.58-z*.83)*scale];
  function face(points, color, stroke) {
    polygon(ctx, points.map(project), color, stroke);
  }
  function line(points, color, weight = 1) {
    ctx.beginPath();
    points.map(project).forEach(([px, py], index) => index ? ctx.lineTo(px, py) : ctx.moveTo(px, py));
    ctx.strokeStyle = color;
    ctx.lineWidth = weight*scale;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
  function box(x, y, w, d, height, [top, sun, shade], base = 0) {
    const z = base+height;
    face([[x,y+d,base],[x+w,y+d,base],[x+w,y+d,z],[x,y+d,z]], sun);
    face([[x+w,y,base],[x+w,y+d,base],[x+w,y+d,z],[x+w,y,z]], shade);
    face([[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]], top);
  }
  function dome(x, y, z, r, colors) {
    for (let ring = 0; ring < 4; ring++) {
      const a = ring*Math.PI/8;
      const b = (ring+1)*Math.PI/8;
      for (let panel = 0; panel < 12; panel++) {
        const turn = panel*Math.PI/6;
        const next = (panel+1)*Math.PI/6;
        const point = (elevation, angle) => [
          x+r*Math.cos(elevation)*Math.cos(angle),
          y+r*Math.cos(elevation)*Math.sin(angle),
          z+r*Math.sin(elevation)
        ];
        const light = Math.cos(turn+.6) > .25 ? 0 : Math.sin(turn) > 0 ? 1 : 2;
        face([point(a,turn),point(a,next),point(b,next),point(b,turn)], colors[light]);
      }
    }
  }
  function tree(x, y, size, [light, dark]) {
    line([[x,y,0],[x,y,size*.7]], '#514332', 2);
    for (let z = 0; z < 3; z++) {
      const r = size*(.36-z*.09);
      const base = size*(.20+z*.24);
      face([[x-r,y,base],[x,y+r,base],[x,y,base+size*.46]], light);
      face([[x,y+r,base],[x+r,y,base],[x,y,base+size*.46]], dark);
    }
  }
  ctx.save();
  ctx.translate(x, y);
  return { face, line, box, dome, tree };
}

const stone = ['#e7cfa0', '#bfa683', '#82715d'];
const slate = ['#8aaeb0', '#688987', '#3c5a61'];
const bronze = ['#ffe3a0', '#c89243', '#785139'];

const landmarks = {
  education({ box, face, line }) {
    box(-78,-41,156,75,4,stone);
    box(-66,-34,52,45,27,stone,4);
    box(14,-34,52,45,27,stone,4);
    box(-68,-36,56,47,4,slate,31);
    box(12,-36,56,47,4,slate,31);
    box(-16,-24,32,42,47,stone,4);
    face([[-19,-27,51],[19,-27,51],[0,-3,71]], '#b77550');
    face([[19,-27,51],[19,21,51],[0,-3,71]], '#805541');
    face([[-19,21,51],[19,21,51],[0,-3,71]], '#d99867');
    for (const x of [-56,-39,-22,25,42,59]) {
      face([[x,11,12],[x+6,11,12],[x+6,11,23],[x,11,23]], '#394f50');
    }
    box(-11,17,22,10,3,stone);
    line([[0,18,40],[0,18,33],[5,18,33]], '#3e514d', 2);
  },
  interests({ box, dome, line, face }) {
    box(-74,-30,148,58,4,slate);
    box(-31,-25,52,44,18,stone,4);
    dome(-5,-3,22,24,['#abd2c8','#709a9d','#42666e']);
    line([[-13,-3,40],[1,-3,55],[19,-3,51]], '#f2c884', 3);
    const nodes = [[33,-12,13],[49,-20,24],[66,3,15],[37,14,11]];
    line([nodes[0],nodes[1],nodes[2],nodes[3],nodes[0],nodes[2]], '#f4d598', 2);
    for (const [x,y,z] of nodes) {
      face([[x-4,y,z],[x,y-4,z+3],[x+4,y,z],[x,y+4,z-3]], '#fbdfa2');
    }
  },
  hobbies({ box, line, face }) {
    box(-78,-38,156,76,4,['#cc885a','#a56649','#704b3a']);
    const z = 4.2;
    line([[-68,-29,z],[68,-29,z],[68,29,z],[-68,29,z],[-68,-29,z]], '#ffdbac', 1.7);
    line([[0,-29,z],[0,29,z]], '#ffdbac', 1.4);
    for (const side of [-1,1]) {
      line([[68*side,-11,z],[48*side,-11,z],[48*side,11,z],[68*side,11,z]], '#ffdbac', 1.5);
      line([[64*side,1,4],[64*side,1,23]], '#4b544c', 2.6);
      face([[63*side,-7,18],[63*side,9,18],[63*side,9,28],[63*side,-7,28]], '#dddfbd', '#6e7870');
      line([[62*side,1,21],[56*side,1,21],[56*side,6,21],[62*side,6,21]], '#bc5033', 1.6);
    }
    const center = Array.from({ length: 17 }, (_, i) => [11*Math.cos(i*Math.PI/8),11*Math.sin(i*Math.PI/8),z]);
    line(center, '#ffdbac', 1.5);
  },
  achievement({ box, dome, face, line }) {
    box(-83,-34,166,67,5,stone);
    box(-68,-26,40,48,28,slate,5);
    box(-21,-26,42,48,23,slate,5);
    box(28,-26,40,48,20,stone,5);
    dome(47,-2,25,17,['#98c7a4','#639e85','#416f6a']);
    face([[-16,22,10],[16,22,10],[16,22,24],[-16,22,24]], '#193d46');
    line([[-14,22,16],[-8,22,16],[-4,22,22],[1,22,12],[6,22,19],[13,22,17]], '#b8e5bd', 1.4);
    const nodes = [[-59,22,12],[-45,22,22],[-34,22,14]];
    line(nodes, '#e8c083', 1.5);
    for (const [x,y,z] of nodes) box(x-2,y-1,4,2,4,bronze,z);
    box(-10,-6,20,12,4,bronze,28);
    face([[-7,3,33],[7,3,33],[12,3,48],[-12,3,48]], '#efc679');
    face([[-12,-5,48],[12,-5,48],[12,3,48],[-12,3,48]], '#fff1b6');
    for (const side of [-1,1]) {
      line([[side*10,0,45],[side*16,0,45],[side*14,0,39],[side*8,0,37]], '#e9c078', 2);
    }
  },
  plans({ box, face, line }) {
    box(-72,-32,144,64,5,slate);
    box(-44,-25,88,50,8,stone,5);
    box(-20,-16,40,32,12,stone,13);
    box(-9,-8,18,16,17,bronze,25);
    face([[-30,8,40],[-25,-5,43],[36,-15,66],[30,0,63]], '#c0cfc3');
    face([[-25,-5,43],[-22,-7,48],[40,-17,71],[36,-15,66]], '#e3e4c7');
    face([[30,0,63],[36,-15,66],[40,-17,71],[35,-1,68]], '#436f75');
    line([[-50,21,14],[-25,21,14],[-15,14,19]], '#a7c9c2', 1.4);
  }
};

export function mountStopIslands(sections) {
  const drawings = sections.map(({ id, canvas }, index) => {
    const ctx = canvas.getContext('2d');
    return { id, canvas, ctx, index };
  });

  function draw({ id, canvas, ctx, index }) {
    if (!ctx) return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.6);
    canvas.width = Math.round(width*ratio);
    canvas.height = Math.round(height*ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    terrain(ctx, width, height, themes[id], index);
    const scale = Math.min(1.37, width*.0046);
    const art = stage(ctx, width*.5, Math.min(128, width*.36), scale);
    art.tree(-85,-15,24,['#739464','#3f6452']);
    art.tree(77,-23,19,['#9ea56c','#577154']);
    art.tree(91,13,23,['#789667','#446a58']);
    landmarks[id](art);
    art.tree(-83,25,20,['#86a264','#456c55']);
    ctx.restore();
  }

  const byCanvas = new Map(drawings.map(drawing => [drawing.canvas, drawing]));
  const observer = typeof ResizeObserver === 'function'
    ? new ResizeObserver(entries => entries.forEach(entry => draw(byCanvas.get(entry.target))))
    : null;
  function drawAll() {
    drawings.forEach(draw);
  }
  for (const { canvas } of drawings) observer?.observe(canvas);
  if (!observer) window.addEventListener('resize', drawAll);
  drawAll();
  return () => {
    observer?.disconnect();
    window.removeEventListener('resize', drawAll);
  };
}
