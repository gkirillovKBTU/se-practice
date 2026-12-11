const vertex = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fragment = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 resolution;
uniform float time;
uniform float travel;
uniform float detail;

float hash(vec2 p) {
  vec3 v = fract(vec3(p.xyx) * 0.1031);
  v += dot(v, v.yzx + 33.33);
  return fract((v.x + v.y) * v.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1.0,0.0)), f.x),
             mix(hash(i+vec2(0.0,1.0)), hash(i+1.0), f.x), f.y);
}

// Intersect irregular swells with shorter ripples carried by the wind.
float heightAt(vec2 p, vec2 current) {
  p += current * 0.88;
  float broad = noise(p*0.59 + vec2(time*.13,-time*.09));
  float broken = noise(vec2(p.x*.89,p.y*1.64) + vec2(-time*.18,time*.31));
  float swell = sin(dot(p, vec2(1.13,1.82)) + time*.66 + broad*5.2) * 0.084;
  swell += sin(dot(p, vec2(-1.97,.78)) - time*.51 + broken*4.7) * 0.042;
  float chop = (broken-.5) * 0.16;
  chop += noise(vec2(p.x*1.8,p.y*3.7) + current*2.0 + vec2(time*.27,time*.48))*0.07;
  float ripple = noise(vec2(p.x*4.6,p.y*8.8) - current*2.5 + vec2(-time*.39,time*.82))*0.026;
  return swell + chop + ripple * mix(.55,1.0,detail);
}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution;
  vec2 centered = (gl_FragCoord.xy - 0.5*resolution) / resolution.y;
  vec2 p = centered * 15.0;
  p.y -= travel;
  vec2 current = vec2(noise(p*0.39 + time*0.07), noise(p*0.53 - time*0.09 + 17.0));
  float stepSize = max(0.027, 19.0 / resolution.y);
  float dx = heightAt(p+vec2(stepSize,0.0),current) - heightAt(p-vec2(stepSize,0.0),current);
  float dy = heightAt(p+vec2(0.0,stepSize),current) - heightAt(p-vec2(0.0,stepSize),current);
  vec3 normal = normalize(vec3(-dx, -dy, 2.0*stepSize));
  vec3 view = normalize(vec3(-centered.x*0.48, -0.25-centered.y*0.35, 1.0));
  vec3 sun = normalize(vec3(0.54, 0.52, 0.92));
  vec3 halfway = normalize(sun+view);

  float depth = noise(p*0.11 + vec2(3.0,7.0));
  float facing = max(dot(normal, view), 0.0);
  float fresnel = 0.025 + 0.55*pow(1.0-facing, 3.0);
  vec3 sea = mix(vec3(0.021,0.101,0.135), vec3(0.044,0.211,0.235), depth);
  sea *= 0.82 + 0.29*max(dot(normal, sun),0.0);
  vec3 sky = mix(vec3(0.31,0.49,0.54), vec3(0.62,0.75,0.75), uv.y);
  vec3 color = mix(sea, sky, fresnel);
  float reflection = pow(max(dot(normal,halfway),0.0), 21.0);
  float lightPath = exp(-pow((uv.x - 0.68 + uv.y*0.12)*2.0, 2.0));
  color += reflection*lightPath*vec3(0.084,0.116,0.119);

  float grain = noise(p*8.0 + current*5.0);
  float foam = smoothstep(0.79,0.97,normal.y*0.7 + grain*0.48);
  color = mix(color, vec3(0.31,0.52,0.52), foam*0.19);
  color *= 0.91 + 0.09*uv.y;
  gl_FragColor = vec4(color, 1.0);
}
`;

function compile(gl, kind, source) {
  const shader = gl.createShader(kind);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

function setup(canvas) {
  const gl = canvas.getContext('webgl', {
    alpha: false, antialias: false, depth: false, stencil: false
  });
  if (!gl) return null;
  const vs = compile(gl, gl.VERTEX_SHADER, vertex);
  const fs = compile(gl, gl.FRAGMENT_SHADER, fragment);
  const program = gl.createProgram();
  if (!vs || !fs || !program) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    if (program) gl.deleteProgram(program);
    return null;
  }
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  const buffer = gl.createBuffer();
  if (!buffer) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const resolution = gl.getUniformLocation(program, 'resolution');
  const time = gl.getUniformLocation(program, 'time');
  const travel = gl.getUniformLocation(program, 'travel');
  const detail = gl.getUniformLocation(program, 'detail');

  return {
    draw(seconds) {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return false;
      const mobile = width <= 720;
      const scale = Math.min(mobile ? .84 : 1, (mobile ? 680 : 1060)/width, 820/height);
      const pixelsWide = Math.max(1, Math.round(width*scale));
      const pixelsHigh = Math.max(1, Math.round(height*scale));
      if (canvas.width !== pixelsWide || canvas.height !== pixelsHigh) {
        canvas.width = pixelsWide;
        canvas.height = pixelsHigh;
      }
      gl.viewport(0, 0, pixelsWide, pixelsHigh);
      gl.uniform2f(resolution, pixelsWide, pixelsHigh);
      gl.uniform1f(time, seconds);
      gl.uniform1f(travel, (window.scrollY || 0)*.004);
      gl.uniform1f(detail, mobile ? 0 : 1);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return true;
    },
    destroy() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    }
  };
}

export function mountWater(canvas, motion) {
  let renderer = setup(canvas);
  let frame = 0;
  let last = 0;
  let seconds = 0;
  const lifecycle = new AbortController();
  const { signal } = lifecycle;

  function draw(now) {
    frame = 0;
    if (!renderer || document.hidden) return;
    const elapsed = last ? now-last : 34;
    if (elapsed >= 32 || motion.matches) {
      if (!motion.matches) seconds += Math.min(elapsed, 80)/1000;
      last = now;
      if (renderer.draw(seconds)) canvas.classList.add('ready');
    }
    if (!motion.matches) schedule();
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    renderer = null;
    canvas.classList.remove('ready');
  }, { signal });
  canvas.addEventListener('webglcontextrestored', () => {
    renderer = setup(canvas);
    schedule();
  }, { signal });
  window.addEventListener('resize', schedule, { passive: true, signal });
  motion.addEventListener('change', schedule, { signal });
  document.addEventListener('visibilitychange', schedule, { signal });
  if (renderer) schedule();

  return () => {
    lifecycle.abort();
    cancelAnimationFrame(frame);
    renderer?.destroy();
  };
}
