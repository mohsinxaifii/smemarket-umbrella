"use client";
import { useEffect, useRef, useState } from "react";

/**
 * A cinema curtain that parts once when the Video Studio page loads.
 * A real photo of red stage velvet (Unsplash, free licence), split down the middle and bent on the GPU,
 * so it runs at full frame rate. The rail eases each half aside from rest and glides to a stop against
 * air drag; the lower cloth trails the rail a little while it moves, and the middle of the drop
 * billows back while it moves, so the free edge sweeps out in a live curve. The cloth bunches as it goes.
 * For people who asked for less motion, without WebGL, or if the photo is slow to arrive, there is no curtain.
 */

const SRC = "/images/curtain-velvet.jpg";
const SRC_SM = "/images/curtain-velvet-sm.jpg";

const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

const FRAG = `
precision highp float;
uniform sampler2D img;
uniform vec2 R;      // canvas size, device pixels
uniform vec2 V;      // viewport size, css pixels
uniform vec2 I;      // photo size, pixels
uniform float T;     // seconds since start
uniform vec3 M;      // hold (s), duration (s), how far the hem lags

// the rail: from rest, a soft build-up, then a long glide to a stop. Speed is zero at both ends.
float rail(float t){ t = clamp(t, 0.0, 1.0); return 1.0 - pow(1.0 - pow(t, 1.5), 3.0); }
float railV(float t){ if (t <= 0.0 || t >= 1.0) return 0.0; return 4.5 * pow(1.0 - pow(t, 1.5), 2.0) * sqrt(t); }

void main(){
  vec2 px = vec2(gl_FragCoord.x, R.y - gl_FragCoord.y) * (V / R);   // css px, y down
  float W = V.x, H = V.y, y = px.y / H;
  // every row starts together (no front sweeping down the cloth); lower rows just lag a little
  // behind while it moves, by an amount that is zero at the start and at the end
  float tau = (T - M.x) / M.y;
  float p0 = rail(tau), v = railV(tau);
  float p = p0 * (1.0 - M.z * pow(y, 1.3) * (1.0 - p0));
  float drag = sin(3.14159 * y) * v * W * 0.018;   // the air holds the middle back
  float flutter = sin(y * 9.0 - T * 7.0) * v * 1.6;
  float gth = 1.0 - 0.34 * p;                                      // the cloth bunches as it travels
  float half_ = W * 0.5;
  float dw = half_ * gth;
  float travel = p * (dw + W * 0.06) - drag + flutter;

  // cover-fit the photo to the screen
  float sc = max(W / I.x, H / I.y);
  vec2 o = (I * sc - V) * 0.5;

  float u; float sx;
  if (px.x < half_) {          // left half: its outer side at -travel
    u = (px.x + travel) / dw;  // 0 outer .. 1 free edge
    sx = o.x + u * half_;
  } else {
    float rx = W - dw + travel;
    u = 1.0 - (px.x - rx) / dw;
    sx = o.x + half_ + (1.0 - u) * half_;
  }
  float aa = 1.0 / dw;
  float cover = smoothstep(-aa, aa, u) * smoothstep(1.0 + aa, 1.0 - aa, u);
  if (cover <= 0.0) { gl_FragColor = vec4(0.0); return; }

  vec2 uv = vec2(sx, px.y + o.y) / (I * sc);
  vec3 col = texture2D(img, uv).rgb;
  col *= 1.0 - 0.7 * smoothstep(0.9, 1.0, u);          // the free edge turns away into shadow
  col *= 1.0 - 0.55 * (1.0 - smoothstep(0.0, 0.12, y)); // the shadow under the rail
  gl_FragColor = vec4(col, 1.0) * cover;
}`;

export function FilmCurtain() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<"dark" | "drawing" | "gone">("dark");

  useEffect(() => {
    const html = document.documentElement;
    const open = () => (html.dataset.stage = "open");
    const skip = () => {
      open();
      setState("gone");
    };
    const cv = ref.current;
    if (!cv || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return skip();
    const gl = cv.getContext("webgl", { premultipliedAlpha: true, antialias: false });
    if (!gl) return skip();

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
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return skip();
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uR = u("R"), uV = u("V"), uI = u("I"), uT = u("T"), uM = u("M");

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(window.innerWidth * dpr);
      cv.height = Math.round(window.innerHeight * dpr);
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform2f(uR, cv.width, cv.height);
      gl.uniform2f(uV, window.innerWidth, window.innerHeight);
    };

    const img = new Image();
    img.src = window.innerWidth * (window.devicePixelRatio || 1) > 1700 ? SRC : SRC_SM;
    let raf = 0, cancelled = false;
    const late = window.setTimeout(() => !cancelled && skip(), 2500);

    const run = () => {
      if (cancelled) return;
      window.clearTimeout(late);
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform2f(uI, img.naturalWidth, img.naturalHeight);
      size();
      window.addEventListener("resize", size);
      setState("drawing");

      const phone = window.innerWidth < 640;
      const HOLD = 0.3, D = phone ? 3.4 : 4.2, LAG = 0.5;
      gl.uniform3f(uM, HOLD, D, LAG);
      let t0 = 0;
      const frame = (now: number) => {
        if (!t0) t0 = now;
        const seek = (window as unknown as { __curtainSeek?: number }).__curtainSeek; // for visual checks
        const t = seek != null ? HOLD + seek * D : (now - t0) / 1000;
        if (t - HOLD > 0.15 && html.dataset.stage !== "open") open();
        gl.uniform1f(uT, t);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (seek == null && t > HOLD + D + 0.05) return setState("gone");
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    };
    img.decode().then(run, () => !cancelled && skip());

    return () => {
      cancelled = true;
      open();
      window.clearTimeout(late);
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
    };
  }, []);

  if (state === "gone") return null;
  return (
    <div aria-hidden className="curtain">
      {state === "dark" && <div className="curtain-dark" />}
      <canvas ref={ref} className="absolute inset-0 size-full" />
    </div>
  );
}
