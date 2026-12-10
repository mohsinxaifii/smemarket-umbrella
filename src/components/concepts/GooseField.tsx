"use client";
import { useEffect, useRef } from "react";

/**
 * Hero surface: a dark skin of tiny bumps (goosebumps) with heavy animated film grain.
 * A light follows the pointer and rakes across the bumps; bumps near it rise.
 * With no pointer (phones, idle), the light drifts on its own.
 * Plain WebGL, one full-screen triangle, capped DPR, paused off screen.
 * `fadeAt` is the y (px from the canvas top) where the surface melts into the floor.
 */
const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;

const FRAG = `
precision highp float;
uniform vec2 res;      // canvas px
uniform float t;       // seconds
uniform vec2 m;        // light position, px, origin top-left
uniform float lift;    // 0..1 how active the pointer is
uniform float fadeAt;  // px from top
uniform float dpr;

float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vnoise(vec2 p){
  vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),u.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),u.x), u.y);
}

void main(){
  vec2 px = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) / dpr; // css px, top-left origin
  vec2 R = res / dpr;

  // bump lattice: staggered rows, ~13px apart
  float S = 12.5;
  vec2 g = px / S;
  float row = floor(g.y);
  g.x += mod(row, 2.0) * 0.5;
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  // jitter each bump a little so it reads organic, not printed
  f += (vec2(h21(id), h21(id+7.1)) - 0.5) * 0.12;

  // how raised this bump is: a slow travelling ripple + a swell around the light
  vec2 c = (id + 0.5) * S;
  float wave = vnoise(c * 0.006 + vec2(t*0.08, -t*0.05));
  float dl = length(c - m);
  float near = exp(-(dl*dl) / (2.0*170.0*170.0)) * lift;
  // bump radius in px, same as the first version (~3-6px); only the spacing is denser
  float r = min(0.49, (mix(2.7, 5.4, smoothstep(0.35, 0.85, wave)) + near * 1.6) / S);
  float amp = 0.8 + near * 1.6 + h21(id+3.3) * 0.3;

  float d2 = dot(f,f) / (r*r);
  float hgt = max(0.0, 1.0 - d2);
  // dome normal
  vec2 grad = d2 < 1.0 ? (-2.0 * f / (r*r)) * amp : vec2(0.0);
  vec3 n = normalize(vec3(-grad, 1.0));

  // light from above the pointer
  vec3 L = normalize(vec3(m - px, 180.0));
  float diff = max(dot(n, L), 0.0);
  float spec = pow(max(dot(reflect(-L, n), vec3(0,0,1)), 0.0), 28.0);
  float fall = 1.0 / (1.0 + pow(dl / 560.0, 2.0));

  // base: near-black with a faint lime breath around the light
  vec3 col = vec3(0.022);
  col += vec3(0.83,1.0,0.25) * 0.05 * fall;
  // bumps catch light; shadowed side darkens
  float shade = (diff - 0.62) * hgt;
  col += vec3(1.0) * max(shade, 0.0) * 0.9 * (0.45 + fall);
  col -= vec3(1.0) * max(-shade, 0.0) * 0.12;
  col += mix(vec3(1.0), vec3(0.83,1.0,0.25), 0.6) * spec * hgt * 0.75 * fall;
  // ambient rim so the field reads even far from the light
  col += vec3(1.0) * hgt * 0.035;

  // vignette + melt into the floor
  vec2 q = px / R - vec2(0.5, 0.35);
  col *= 1.0 - smoothstep(0.35, 0.95, length(q * vec2(1.0, 1.4)));
  col *= 1.0 - smoothstep(fadeAt - 260.0, fadeAt, px.y);

  // film grain, re-rolled ~24 times a second
  float fr = mod(floor(t * 24.0), 64.0);
  float gr = h21(floor(gl_FragCoord.xy) + vec2(fr * 37.0, fr * 91.0)) - 0.5;
  col += gr * 0.075;

  gl_FragColor = vec4(max(col, 0.0), 1.0);
}`;

export default function GooseField({ className = "", fade }: { className?: string; fade: React.RefObject<HTMLElement | null> }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const gl = c.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = U("res"), uT = U("t"), uM = U("m"), uLift = U("lift"), uFade = U("fadeAt"), uDpr = U("dpr");

    let dpr = 1, w = 0, h = 0, raf = 0, on = true, fadeAt = 600;
    let mx = 0, my = 0, tx = 0, ty = 0, lift = 0, liftT = 0, lastMove = -1e9;
    const size = () => {
      // touch devices and small screens render fewer pixels; the bumps are soft enough not to show it
      dpr = Math.min(window.devicePixelRatio || 1, window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768 ? 1 : 1.5);
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
      gl.viewport(0, 0, c.width, c.height);
      const f = fade.current;
      fadeAt = f ? f.getBoundingClientRect().top - c.getBoundingClientRect().top + f.offsetHeight * 0.34 : h * 0.6;
      if (!mx && !my) { mx = tx = w / 2; my = ty = h * 0.3; }
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(c);

    const move = (e: PointerEvent) => {
      const b = c.getBoundingClientRect();
      tx = e.clientX - b.left;
      ty = e.clientY - b.top;
      lastMove = performance.now();
    };
    // touch: the light jumps to where a finger lands, then drifts again
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move, { passive: true });

    const render = (now: number) => {
      const t = now / 1000;
      const idle = now - lastMove > 2500;
      if (idle) {
        // drift on a slow figure-eight across the upper hero
        tx = w * (0.5 + 0.32 * Math.sin(t * 0.23));
        ty = h * (0.28 + 0.12 * Math.sin(t * 0.46));
      }
      liftT = idle ? 0.45 : 1;
      mx += (tx - mx) * 0.08;
      my += (ty - my) * 0.08;
      lift += (liftT - lift) * 0.05;
      gl.uniform2f(uRes, c.width, c.height);
      gl.uniform1f(uT, still ? 0 : t);
      gl.uniform2f(uM, mx, my);
      gl.uniform1f(uLift, lift);
      gl.uniform1f(uFade, fadeAt);
      gl.uniform1f(uDpr, dpr);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const frame = (now: number) => {
      render(now);
      if (on && !still && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (on) raf = requestAnimationFrame(frame);
    });
    io.observe(c);
    const vis = () => {
      cancelAnimationFrame(raf);
      if (on && !still && !document.hidden) raf = requestAnimationFrame(frame);
    };
    document.addEventListener("visibilitychange", vis);
    if (still) render(0);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      document.removeEventListener("visibilitychange", vis);
    };
  }, [fade]);
  return <canvas ref={ref} aria-hidden className={`pointer-events-none ${className}`} />;
}
