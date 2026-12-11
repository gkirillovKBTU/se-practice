const circle = Math.PI*2;

export function oceanScenery(width, height, plots, portTop, mobile, scrollY = 0) {
  const objects = [
    { kind: 'buoy', x: width*(mobile ? .80 : .91), y: height*.25-scrollY, red: true },
    { kind: 'shoal', x: width*(mobile ? .22 : .57), y: height*.22-scrollY },
    { kind: 'birds', x: width*(mobile ? .82 : .88), y: height*.43-scrollY },
    { kind: 'barrels', x: width*(mobile ? .81 : .91), y: height*.55-scrollY },
    { kind: 'buoy', x: width*(mobile ? .69 : .25), y: portTop-75 }
  ];
  plots.forEach((plot, index) => {
    const oceanX = distance => width * (plot.side === 'left' ? 1-distance : distance);
    const nextTop = plots[index+1]?.top ?? portTop;
    const gap = (plot.bottom+nextTop)*.5;
    objects.push(
      {
        kind: 'buoy', x: mobile ? width*.092 : oceanX(.20), y: plot.top+90,
        red: index%2 === 0
      },
      {
        kind: index%2 ? 'barrels' : 'shoal',
        x: mobile ? width*.095 : oceanX(.11), y: mobile ? plot.top+195 : plot.top+190
      }
    );
    objects.push({ kind: 'birds', x: mobile ? width*.68 : oceanX(.29), y: mobile ? gap : plot.top+270 });
  });
  return objects.filter(({ x, y }) => y >= -64 && y <= height+64 &&
    !plots.some(plot => {
      const margin = mobile ? 18 : 28;
      return x > plot.left-margin && x < plot.right+margin && y > plot.top-12 && y < plot.bottom+12;
    }));
}

export function drawOceanScenery(ctx, objects, mobile) {
  function ellipse(x, y, rx, ry, fill, stroke) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, circle);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  }

  function strokes(points, color, fill) {
    ctx.beginPath();
    points.forEach(([x,y], index) => index ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    if (fill) {
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    } else {
      ctx.strokeStyle = color;
      ctx.stroke();
    }
  }

  for (const { kind, x, y, red } of objects) {
    ctx.save();
    ctx.translate(x,y);
    const scale = mobile ? 1.18 : 1.72;
    ctx.scale(scale,scale);
    ctx.lineWidth = 1.2;
    switch (kind) {
      case 'buoy': {
        ellipse(0,5,19,10,null,'#bfe5d093');
        ellipse(0,5,13,7,'#031b2380');
        ellipse(0,1,10,7,red ? '#8c4534' : '#426e59');
        ellipse(0,-2,9,5,red ? '#efa36f' : '#93ae80');
        strokes([[-3,-2],[-2,-18],[2,-18],[3,-2]], '#dcbc8c', true);
        ellipse(0,-19,4,2.6,'#fff0b2');
        break;
      }
      case 'shoal':
        for (const [dx, dy, size] of [[-12,4,9],[4,-4,12],[16,9,6]]) {
          ellipse(dx,dy+4,size+5,size*.58,null,'#c3dfc282');
          strokes([[dx-size,dy+2],[dx-size*.45,dy-size*.66],[dx+4,dy-size*.74],
            [dx+size,dy+2],[dx+size*.27,dy+size*.52]], '#506760', true);
          strokes([[dx-size*.45,dy-size*.66],[dx+4,dy-size*.74],
            [dx+size,dy+2],[dx+.5,dy+1]], '#a5ae93', true);
        }
        break;
      case 'barrels':
        for (const [dx,dy] of [[-7,2],[8,-5],[10,12]]) {
          ellipse(dx,dy+3,10,6,null,'#b7d4bc48');
          ellipse(dx,dy+1,7,5,'#624936');
          ellipse(dx,dy-2,6,4,'#af8656');
          strokes([[dx-4,dy+1],[dx+3,dy-4]], '#67523c', false);
        }
        break;
      case 'birds':
        for (const [dx,dy,span] of [[-17,2,7],[2,-10,9],[15,4,6]]) {
          ctx.beginPath();
          ctx.moveTo(dx-span,dy-2);
          ctx.bezierCurveTo(dx-span*.5,dy-5,dx-1,dy,dx,dy+2);
          ctx.bezierCurveTo(dx+2,dy-1,dx+span*.6,dy-5,dx+span,dy-3);
          ctx.strokeStyle = '#f3f4e9';
          ctx.stroke();
        }
    }
    ctx.restore();
  }
}

export function makeOceanScenery(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  return ({ width, height, plots, portTop, mobile, scrollY }) => {
    const ratio = Math.min(window.devicePixelRatio || 1, mobile ? 1.35 : 2);
    const pixelsWide = Math.round(width*ratio);
    const pixelsHigh = Math.round(height*ratio);
    if (canvas.width !== pixelsWide || canvas.height !== pixelsHigh) {
      canvas.width = pixelsWide;
      canvas.height = pixelsHigh;
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    drawOceanScenery(ctx, oceanScenery(width, height, plots, portTop, mobile, scrollY), mobile);
  };
}
