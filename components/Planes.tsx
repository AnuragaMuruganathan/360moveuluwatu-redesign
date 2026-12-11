"use client";
import { useEffect } from "react";
import gsap from "gsap";

// Photos inside a [data-plane] tile are redrawn as WebGL planes that bend with scroll speed and unfold
// the first time they come into view (motion inspired by orchestrated.nl).
// Each section with photos gets its own canvas, placed over just its photo area and scrolling with it,
// and each plane is drawn only inside its own tile's rounded rectangle, so nothing leaves its tile.
// The canvas only redraws while something bends, unfolds or reacts to hover.
// The real <img> stays underneath: phones, touch screens, reduced motion and browsers without WebGL see it as is.

const VS = `
attribute vec2 aUv;
uniform vec4 uRect;
uniform vec2 uView;
uniform float uBend;
uniform float uFlat;
varying vec2 vUv;
varying float vCurve;
void main() {
  vec2 p = uRect.xy + aUv * uRect.zw;
  float c = sin(aUv.x * 3.14159265);
  if (uFlat < 0.5) {
    p.y += uBend * c;
    vec2 ctr = uRect.xy + uRect.zw * 0.5;
    p = ctr + (p - ctr) * (1.0 + abs(uBend) * c * 0.0018);
  }
  vUv = aUv;
  vCurve = c;
  vec2 clip = p / uView * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}`;

const FS = `
precision highp float;
uniform sampler2D uTex;
uniform vec2 uImg;
uniform vec4 uRect;
uniform vec2 uView;
uniform vec2 uFocus;
uniform float uZoom;
uniform float uBend;
uniform float uAlpha;
uniform float uFlat;
uniform float uRad;
uniform float uDpr;
varying vec2 vUv;
varying float vCurve;
float box(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
void main() {
  vec2 px = vec2(gl_FragCoord.x, uView.y * uDpr - gl_FragCoord.y) / uDpr;
  float d = box(px - (uRect.xy + uRect.zw * 0.5), uRect.zw * 0.5, uRad);
  float inside = clamp(0.5 - d, 0.0, 1.0);
  if (inside <= 0.0) discard;
  if (uFlat > 0.5) {
    gl_FragColor = vec4(0.075, 0.067, 0.063, 1.0) * inside;
    return;
  }
  float ra = uRect.z / uRect.w;
  float ri = uImg.x / uImg.y;
  vec2 s = ra > ri ? vec2(1.0, ri / ra) : vec2(ra / ri, 1.0);
  vec2 uv = uFocus * (1.0 - s) + (0.5 + (vUv - 0.5) / uZoom) * s;
  vec3 col = texture2D(uTex, uv).rgb;
  float b = clamp(abs(uBend) / 46.0, 0.0, 1.0);
  col *= 1.0 - 0.3 * b * (1.0 - vCurve);
  col += vec3(0.86, 0.8, 0.74) * pow(vCurve, 8.0) * b * 0.2;
  gl_FragColor = vec4(col, 1.0) * uAlpha * inside;
}`;

type Plane = {
  el: HTMLElement;
  img: HTMLImageElement;
  tex: WebGLTexture | null;
  w: number;
  h: number;
  focus: [number, number];
  rect: [number, number, number, number];
  rad: number;
  due: boolean;
  t0: number;
  hover: number;
  hoverTo: number;
};

type Stage = {
  sec: HTMLElement;
  cv: HTMLCanvasElement;
  planes: Plane[];
  gl: WebGLRenderingContext | null;
  U: Record<string, WebGLUniformLocation | null>;
  mip: boolean;
  vis: boolean;
  dirty: boolean;
  cw: number;
  ch: number;
};

const SEG = 36;
const VERTS = (() => {
  const v: number[] = [];
  for (let i = 0; i <= SEG; i++) v.push(i / SEG, 0, i / SEG, 1);
  return new Float32Array(v);
})();

function setup(cv: HTMLCanvasElement) {
  const opts = { alpha: true, antialias: true, premultipliedAlpha: true };
  const gl2 = cv.getContext("webgl2", opts);
  const gl = (gl2 || cv.getContext("webgl", opts)) as WebGLRenderingContext | null;
  if (!gl) return null;
  const compile = (type: number, src: string) => {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return sh;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn("Photo planes off:", gl.getProgramInfoLog(prog));
    return null;
  }
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, VERTS, gl.STATIC_DRAW);
  const aUv = gl.getAttribLocation(prog, "aUv");
  gl.enableVertexAttribArray(aUv);
  gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const U: Record<string, WebGLUniformLocation | null> = {};
  for (const n of ["uRect", "uView", "uBend", "uFlat", "uImg", "uFocus", "uZoom", "uAlpha", "uRad", "uDpr", "uTex"]) U[n] = gl.getUniformLocation(prog, n);
  gl.uniform1i(U.uTex, 0);
  return { gl, U, mip: !!gl2 };
}

export default function Planes() {
  useEffect(() => {
    const ok = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!ok.matches) return;

    const pct = (v: string) => (v.endsWith("%") ? parseFloat(v) / 100 : 0.5);
    const stages: Stage[] = Array.from(document.querySelectorAll<HTMLElement>("main > section")).flatMap((sec) => {
      const planes: Plane[] = Array.from(sec.querySelectorAll<HTMLElement>("[data-plane]")).flatMap((el) => {
        const img = el.querySelector<HTMLImageElement>("img.pic");
        if (!img) return [];
        const [fx = "50%", fy = "50%"] = getComputedStyle(img).objectPosition.split(" ");
        return [{ el, img, tex: null, w: 1, h: 1, focus: [pct(fx), pct(fy)] as [number, number], rect: [0, 0, 0, 0] as Plane["rect"], rad: 0, due: false, t0: 0, hover: 0, hoverTo: 0 }];
      });
      if (!planes.length) return [];
      const cv = document.createElement("canvas");
      cv.className = "planes";
      cv.setAttribute("aria-hidden", "true");
      sec.appendChild(cv);
      return [{ sec, cv, planes, gl: null, U: {}, mip: false, vis: false, dirty: true, cw: 0, ch: 0 }];
    });
    if (!stages.length) return;
    document.documentElement.classList.add("gl");

    // Shows the still photos of a stage that can't draw, so nothing stays hidden.
    const giveUp = (st: Stage) => {
      st.planes.forEach((p) => (p.el.dataset.lit = ""));
      st.cv.remove();
      st.gl = null;
    };

    // The canvas covers the union of the stage's photo tiles; plane rects are kept relative to it.
    const layout = (st: Stage) => {
      const sr = st.sec.getBoundingClientRect();
      const rs = st.planes.map((p) => p.el.getBoundingClientRect());
      const x0 = Math.min(...rs.map((r) => r.left)) - sr.left;
      const y0 = Math.min(...rs.map((r) => r.top)) - sr.top;
      const x1 = Math.max(...rs.map((r) => r.right)) - sr.left;
      const y1 = Math.max(...rs.map((r) => r.bottom)) - sr.top;
      st.cw = x1 - x0;
      st.ch = y1 - y0;
      Object.assign(st.cv.style, { left: `${x0}px`, top: `${y0}px`, width: `${st.cw}px`, height: `${st.ch}px` });
      st.planes.forEach((p, i) => {
        p.rect = [rs[i].left - sr.left - x0, rs[i].top - sr.top - y0, rs[i].width, rs[i].height];
        p.rad = parseFloat(getComputedStyle(p.el).borderTopLeftRadius) || 0;
      });
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      st.cv.width = Math.max(1, Math.round(st.cw * dpr));
      st.cv.height = Math.max(1, Math.round(st.ch * dpr));
      st.gl?.viewport(0, 0, st.cv.width, st.cv.height);
      st.dirty = true;
    };

    const upload = (st: Stage, p: Plane) => {
      const gl = st.gl;
      if (!gl || p.tex || !p.img.complete || !p.img.naturalWidth) return;
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, p.img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      if (st.mip) {
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      } else {
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      }
      p.tex = t;
      p.w = p.img.naturalWidth;
      p.h = p.img.naturalHeight;
      st.dirty = true;
    };
    const load = (st: Stage, p: Plane) => {
      if (p.img.complete) upload(st, p);
      else p.img.addEventListener("load", () => upload(st, p), { once: true });
    };

    // A stage wakes up (WebGL context, textures) once its section is within a screen of the viewport.
    const near = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          const st = stages.find((s) => s.sec === en.target);
          if (!st) return;
          st.vis = en.isIntersecting;
          if (st.vis && !st.gl && st.cv.isConnected) {
            const g = setup(st.cv);
            if (!g) return giveUp(st);
            st.gl = g.gl;
            st.U = g.U;
            st.mip = g.mip;
            st.cv.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
              giveUp(st);
            });
            layout(st);
            st.planes.forEach((p) => load(st, p));
          }
          st.dirty = true;
        }),
      { rootMargin: "100% 0px" }
    );
    // A photo unfolds once its tile is properly on screen, not while still below the fold.
    const due = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          for (const st of stages) for (const p of st.planes) if (p.el === en.target) p.due = true;
          due.unobserve(en.target);
        }),
      { rootMargin: "0px 0px -12% 0px" }
    );
    const ro = new ResizeObserver((entries) => entries.forEach((en) => stages.forEach((st) => st.sec === en.target && st.gl && layout(st))));
    const offs: (() => void)[] = [];
    stages.forEach((st) => {
      near.observe(st.sec);
      ro.observe(st.sec);
      st.planes.forEach((p) => {
        due.observe(p.el);
        const on = () => (p.hoverTo = 1);
        const off = () => (p.hoverTo = 0);
        p.el.addEventListener("pointerenter", on);
        p.el.addEventListener("pointerleave", off);
        offs.push(() => {
          p.el.removeEventListener("pointerenter", on);
          p.el.removeEventListener("pointerleave", off);
        });
      });
    });

    let bend = 0;
    let lastY = window.scrollY;
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

    const render = () => {
      const y = window.scrollY;
      const lenis = window.__lenis;
      const v = lenis ? lenis.velocity : y - lastY;
      lastY = y;
      const target = Math.max(-46, Math.min(46, v * 1.15));
      const before = bend;
      bend += (target - bend) * 0.14;
      if (Math.abs(bend) < 0.02) bend = 0;
      const bending = bend !== 0 || before !== 0;
      const now = performance.now();

      for (const st of stages) {
        const gl = st.gl;
        if (!gl || !st.vis) continue;
        let busy = st.dirty || bending;
        for (const p of st.planes) {
          if (p.due && p.tex && !p.t0) {
            p.t0 = now;
            p.el.dataset.lit = "";
          }
          if (p.t0 && now - p.t0 < 1600) busy = true;
          if (p.hover !== p.hoverTo) {
            p.hover += (p.hoverTo - p.hover) * 0.1;
            if (Math.abs(p.hover - p.hoverTo) < 0.002) p.hover = p.hoverTo;
            busy = true;
          }
        }
        if (!busy) continue;
        st.dirty = false;

        const U = st.U;
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(U.uView, st.cw, st.ch);
        gl.uniform1f(U.uDpr, st.cv.width / Math.max(1, st.cw));
        for (const p of st.planes) {
          if (!p.t0 || !p.tex) continue;
          const [x, yy, w, h] = p.rect;
          const k = easeOut(Math.min(1, (now - p.t0) / 1500));
          gl.uniform4f(U.uRect, x, yy, w, h);
          gl.uniform1f(U.uRad, p.rad);
          // backing: the tile in ink, so a bending photo never shows the still image behind it
          gl.uniform1f(U.uFlat, 1);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2);
          gl.uniform1f(U.uFlat, 0);
          gl.bindTexture(gl.TEXTURE_2D, p.tex);
          gl.uniform2f(U.uImg, p.w, p.h);
          gl.uniform2f(U.uFocus, p.focus[0], p.focus[1]);
          gl.uniform1f(U.uBend, bend + (1 - k) * h * 0.28);
          gl.uniform1f(U.uZoom, 1 + (1 - k) * 0.18 + p.hover * 0.04);
          gl.uniform1f(U.uAlpha, Math.min(1, k * 1.6));
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2);
        }
      }
    };
    // runs after Lenis has moved the page in the same tick
    gsap.ticker.add(render);

    return () => {
      gsap.ticker.remove(render);
      near.disconnect();
      due.disconnect();
      ro.disconnect();
      offs.forEach((f) => f());
      document.documentElement.classList.remove("gl");
      stages.forEach((st) => {
        st.planes.forEach((p) => {
          if (p.tex) st.gl?.deleteTexture(p.tex);
          delete p.el.dataset.lit;
        });
        st.cv.remove();
      });
    };
  }, []);

  return null;
}
