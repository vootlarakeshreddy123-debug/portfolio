import { useEffect, useRef } from 'react';

/*
 * A slowly turning wireframe solid behind the portrait. Written directly against WebGL
 * because one line drawing does not justify a 3D library.
 */

const VERTEX = `
attribute vec3 point;
uniform vec2 angle;
varying float depth;
void main() {
  float cy = cos(angle.x), sy = sin(angle.x), cx = cos(angle.y), sx = sin(angle.y);
  vec3 p = vec3(cy * point.x + sy * point.z, point.y, cy * point.z - sy * point.x);
  p = vec3(p.x, cx * p.y - sx * p.z, sx * p.y + cx * p.z);
  depth = p.z;
  float k = 3.2 / (3.2 - p.z);
  gl_Position = vec4(p.xy * k * 0.66, 0.0, 1.0);
}`;

const FRAGMENT = `
precision mediump float;
varying float depth;
void main() {
  float a = 0.14 + 0.5 * clamp((depth + 1.0) / 2.0, 0.0, 1.0);
  gl_FragColor = vec4(vec3(0.067) * a, a);
}`;

/** Edges of an icosahedron with every face divided once, plus one orbit ring. */
function geometry() {
  const t = (1 + Math.sqrt(5)) / 2;
  const unit = (v: number[]) => {
    const l = Math.hypot(v[0], v[1], v[2]);
    return [v[0] / l, v[1] / l, v[2] / l];
  };
  const points = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t],
    [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ].map(unit);
  const faces = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];
  const lines: number[] = [];
  const done = new Set<string>();
  const edge = (a: number[], b: number[]) => {
    const key = [a, b].map((v) => v.map((n) => n.toFixed(4)).join()).sort().join('|');
    if (done.has(key)) return;
    done.add(key);
    lines.push(...a, ...b);
  };
  faces.forEach(([i, j, k]) => {
    const [a, b, c] = [points[i], points[j], points[k]];
    const mid = (p: number[], q: number[]) => unit([p[0] + q[0], p[1] + q[1], p[2] + q[2]]);
    const [ab, bc, ca] = [mid(a, b), mid(b, c), mid(c, a)];
    [[a, ab, ca], [ab, b, bc], [ca, bc, c], [ab, bc, ca]].forEach(([p, q, r]) => {
      edge(p, q);
      edge(q, r);
      edge(r, p);
    });
  });
  const ring = 96;
  for (let i = 0; i < ring; i += 1) {
    for (const j of [i, i + 1]) {
      const a = (j / ring) * Math.PI * 2;
      lines.push(Math.cos(a) * 1.28, Math.sin(a) * 0.28, Math.sin(a) * 1.25);
    }
  }
  return new Float32Array(lines);
}

export default function HeroObject() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext('webgl', { antialias: true, premultipliedAlpha: true });
    if (!canvas || !gl) return;

    const shader = (type: number, source: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      return s;
    };
    const program = gl.createProgram()!;
    const shaders = [shader(gl.VERTEX_SHADER, VERTEX), shader(gl.FRAGMENT_SHADER, FRAGMENT)];
    shaders.forEach((s) => gl.attachShader(program, s));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const data = geometry();
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const point = gl.getAttribLocation(program, 'point');
    gl.enableVertexAttribArray(point);
    gl.vertexAttribPointer(point, 3, gl.FLOAT, false, 0, 0);
    const angle = gl.getUniformLocation(program, 'angle');
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    const hero = canvas.closest<HTMLElement>('.hero');
    let frame = 0;
    const draw = (time: number) => {
      const mx = parseFloat(hero?.style.getPropertyValue('--mx') || '0');
      const my = parseFloat(hero?.style.getPropertyValue('--my') || '0');
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(angle, time * 0.00018 + mx * 0.7 + window.scrollY * 0.003, 0.42 + my * 0.4);
      gl.drawArrays(gl.LINES, 0, data.length / 3);
      frame = requestAnimationFrame(draw);
    };
    // No work at all once the first page has scrolled out of view.
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    visibility.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      observer.disconnect();
      gl.deleteBuffer(buffer);
      shaders.forEach((s) => gl.deleteShader(s));
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas ref={ref} className="hero__object" aria-hidden="true" />;
}
