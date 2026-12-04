const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./ui-C94P7kKU.js",
      "./fish-shadow.js",
      "./three.core.js",
      "./rocks.js",
      "./buffer-geometry-utils.js",
      "./quality.js",
      "./gizmo-CvyTxMWA.js",
      "./site.js",
      "./follow-count.js",
      "./three.module.js",
      "./pass.js",
      "./squid.js",
      "./skin.js",
      "./space.js",
      "./pect-shader.js",
      "./swim-style.js",
      "./gltfloader.js",
      "./tetra.js",
      "./oikawa.js",
      "./school.js",
      "./shaft.js",
      "./merge.js",
      "./tank.js",
      "./sword.js",
      "./plants.js",
      "./lite-common.js",
      "./drift.js",
      "./look.js",
      "./shape.js",
      "./swimmers.js",
      "./tank-ui.js",
    ]),
) => i.map((i) => d[i]);
import {
  Bt as e,
  Cr as t,
  Ct as n,
  Dr as r,
  Et as i,
  Ht as a,
  In as o,
  Jn as s,
  K as c,
  Kn as l,
  N as u,
  Nt as d,
  Sr as f,
  Vt as p,
  Yn as m,
  _ as h,
  nr as g,
  q as _,
  sr as ee,
  zn as v,
  zt as y,
} from "./three.core.js";
import {
  A as b,
  C as te,
  E as ne,
  _ as re,
  a as ie,
  b as ae,
  d as oe,
  n as se,
  o as ce,
  r as le,
  s as ue,
  t as de,
  v as fe,
  x as pe,
} from "./follow-count.js";
import { i as me, t as he } from "./three.module.js";
import { n as ge, t as _e } from "./room-environment.js";
import { i as ve, n as ye, r as be, t as xe } from "./output-pass.js";
import { n as Se, t as Ce } from "./pass.js";
import {
  _ as we,
  b as Te,
  c as Ee,
  m as De,
  o as Oe,
  p as x,
  x as ke,
  y as Ae,
} from "./fish-shadow.js";
import { t as je } from "./particles.js";
import { t as Me } from "./space.js";
import {
  a as Ne,
  i as Pe,
  n as Fe,
  o as Ie,
  r as Le,
  t as Re,
} from "./vr-entry.js";
import { a as ze, i as Be, n as Ve, r as He, t as Ue } from "./tank-ui.js";
import { i as We, n as S, r as Ge } from "./quality.js";
import { n as Ke, t as qe } from "./food.js";
import { c as Je } from "./tank.js";
import { t as Ye } from "./director.js";
import { u as Xe } from "./skin.js";
import { a as Ze, r as Qe } from "./school.js";
import { t as $e } from "./shaft.js";
import { t as et } from "./preload-helper.js";
var tt = `nachat.mytank.perf`,
  nt =
    /\.(m?[jt]sx?|css|html?)(\?|#|$)|\/@(vite|fs|id)\/|\/node_modules\/|\/__/,
  C = new Map(),
  rt = new Set(),
  it = [],
  at = 0;
function ot() {
  for (; at < 6 && it.length; ) {
    let e = it.shift();
    at++,
      fetch(e, { method: `HEAD`, cache: `no-store` })
        .then((t) => {
          let n = Number(t.headers.get(`content-length`));
          t.ok && n > 0 && C.set(e, n);
        })
        .catch(() => {})
        .finally(() => {
          at--, ot();
        });
  }
}
function st() {
  for (let e of performance.getEntriesByType(`resource`)) {
    let t;
    try {
      t = new URL(e.name);
    } catch {
      continue;
    }
    if (t.origin !== location.origin || nt.test(t.pathname)) continue;
    let n = t.pathname,
      r = e.encodedBodySize || e.decodedBodySize;
    r > 0
      ? C.set(n, Math.max(C.get(n) ?? 0, r))
      : !C.has(n) && !rt.has(n) && (rt.add(n), it.push(n));
  }
  ot();
  let e = 0;
  for (let t of C.values()) e += t;
  return e;
}
var ct = () => C.size;
function lt(e, t) {
  let n = document.createElement(`div`);
  (n.id = `mt-perf`),
    (n.className = `mt`),
    (n.innerHTML = `<span class="fps" data-k="fps"><b>--</b> fps</span><span class="ms" data-k="ms">-- ms</span><span class="dc" data-k="dc">--</span><span class="mb" data-k="mb">--</span>`);
  let r = document.createElement(`div`);
  (r.id = `mt-perf-tip`), (r.className = `mt off`), t.append(n, r);
  let i = n.querySelector(`.fps b`),
    a = n.querySelector(`.ms`),
    o = n.querySelector(`.dc`),
    s = n.querySelector(`.mb`),
    c = document.documentElement.lang !== `en`,
    l = 0,
    u = performance.now(),
    d = 0,
    f = 0,
    p = u,
    m = -1,
    h = 0,
    g = !0,
    _ = null;
  try {
    g = localStorage.getItem(tt) !== `0`;
  } catch {}
  n.classList.toggle(`off`, !g);
  function ee(e) {
    return e === `fps`
      ? c
        ? [
            `fps（1 秒に描けた枚数）`,
            `多いほど動きがなめらか。60 前後ならなめらか、30 を下回るとカクつきます。`,
            `画面の書き換えの速さ（60Hz・144Hz など）より上にはなりません。緑：50 以上・黄：30 以上・赤：それより下`,
          ]
        : [
            `FPS (frames per second)`,
            `Higher is smoother. Around 60 is smooth; below 30 looks choppy.`,
            `It never exceeds the display refresh rate (60 Hz, 144 Hz…). Green: 50+, yellow: 30+, red: below`,
          ]
      : e === `ms`
        ? c
          ? [
              `1 枚にかかった時間`,
              `絵を 1 枚描くのにかかった平均の時間（ミリ秒）。小さいほど軽い。16.7 ms で 60 fps です。`,
              `直近 0.5 秒でいちばん長くかかった 1 枚：${f.toFixed(0)} ms`,
            ]
          : [
              `Time per frame`,
              `Average time to draw one frame (milliseconds). Lower is lighter; 16.7 ms is 60 FPS.`,
              `Slowest frame in the last 0.5 s: ${f.toFixed(0)} ms`,
            ]
        : e === `dc`
          ? c
            ? [
                `描画（1 枚を描く命令の数）`,
                `1 枚の絵を描くのに、グラフィックスへ出した命令の数。物の種類や仕上げの重ね描きが増えると増え、多いほど重くなります。`,
                `三角形の数：${(h / 1e6).toFixed(2)} 百万`,
              ]
            : [
                `Draw calls per frame`,
                `Draw commands one frame sends to the GPU. More kinds of things and effects mean more calls and more load.`,
                `Triangles: ${(h / 1e6).toFixed(2)} M`,
              ]
          : c
            ? [
                `アセット（読み込んだデータの大きさ）`,
                `このページが読み込んだ絵・形・データ（石・水草・生き物・砂など）の大きさの合計。初めて開く人が受け取る量の目安です。プログラム（js・css）は入りません。`,
                `生き物や水草を足して、新しく読み込むと増えます（今は ${ct()} ファイル）`,
              ]
            : [
                `Assets (downloaded data)`,
                `Total size of the textures, models and data this page has loaded (stones, plants, animals, sand…): roughly what a first-time visitor downloads. Code (JS, CSS) is not included.`,
                `Grows when you add animals or plants that need new files (${ct()} files now)`,
              ];
  }
  function v() {
    if (!_) return;
    let [e, t, n] = ee(_),
      i = document.createElement(`b`);
    i.textContent = e;
    let a = document.createElement(`p`);
    a.textContent = t;
    let o = document.createElement(`small`);
    (o.textContent = n), r.replaceChildren(i, a, o);
  }
  function y(e) {
    _ = e;
    for (let t of n.querySelectorAll(`[data-k]`))
      t.classList.toggle(`on`, t.dataset.k === e);
    if ((r.classList.toggle(`off`, !e), !e)) return;
    v();
    let t = n.querySelector(`[data-k="${e}"]`).getBoundingClientRect(),
      i = Math.min(280, innerWidth - 24);
    (r.style.top = `${n.getBoundingClientRect().bottom + 6}px`),
      (r.style.width = `${i}px`),
      (r.style.left = `${Math.max(12, Math.min(innerWidth - i - 12, t.left - 8))}px`);
  }
  for (let e of n.querySelectorAll(`[data-k]`)) {
    let t = e.dataset.k;
    e.addEventListener(`pointerenter`, (e) => {
      e.pointerType === `mouse` && y(t);
    }),
      e.addEventListener(`pointerleave`, (e) => {
        e.pointerType === `mouse` && y(null);
      }),
      e.addEventListener(`click`, () =>
        y(_ === t && matchMedia(`(hover: none)`).matches ? null : t),
      );
  }
  addEventListener(`pointerdown`, (e) => {
    _ && !n.contains(e.target) && y(null);
  });
  function b() {
    let e = Math.round(st() / 1e5) / 10;
    e !== m &&
      ((m = e),
      (s.textContent = `${c ? `アセット` : `Assets`} ${e.toFixed(1)} MB`));
  }
  return {
    get shown() {
      return g;
    },
    setShown(e) {
      (g = e), n.classList.toggle(`off`, !e), e || y(null);
      try {
        localStorage.setItem(tt, e ? `1` : `0`);
      } catch {}
    },
    setLang(e) {
      (c = e), (m = -1), b(), v();
    },
    tick(t) {
      if (t - p > 1e3) {
        (p = u = t), (l = 0), (d = 0);
        return;
      }
      l++, (d = Math.max(d, t - p)), (p = t);
      let r = t - u;
      if (!(r < 500)) {
        if (g) {
          let t = (l * 1e3) / r;
          (i.textContent = t.toFixed(0)),
            (n.dataset.load = t >= 50 ? `ok` : t >= 30 ? `mid` : `bad`),
            (a.textContent = `${(r / l).toFixed(1)} ms`),
            (f = d);
          let s = e.info.render;
          (o.textContent = `${c ? `描画` : `Draws`} ${s.calls}`),
            (h = s.triangles),
            b(),
            v();
        }
        (l = 0), (d = 0), (u = t);
      }
    },
  };
}
var ut = 10,
  dt = 2,
  ft = 3;
function pt(e) {
  let t = e.userData.uid,
    n = [],
    r = (i) => {
      if ((i !== e && i.userData.uid && i.userData.uid !== t) || !i.visible)
        return;
      let a = i;
      (a.isMesh || a.isPoints) && !a.userData.noPick && n.push(a);
      for (let e of i.children) r(e);
    };
  return r(e), n;
}
var mt = class {
    renderer;
    scene;
    camera;
    sel = new r(1, 1, { samples: 4 });
    hov = new r(1, 1, { samples: 4 });
    half = [0, 1, 2, 3].map(() => new r(1, 1, { depthBuffer: !1 }));
    morph = new Ce(
      new m({
        uniforms: {
          tIn: { value: null },
          uStep: { value: new f() },
          uR: { value: 5 },
          uMin: { value: 0 },
          uBin: { value: 0 },
        },
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
        fragmentShader: `
uniform sampler2D tIn; uniform vec2 uStep; uniform float uR; uniform float uMin; uniform float uBin;
varying vec2 vUv;
// はじめ（uBin）は、縮めて薄くなった細い茎も、しっかり 1 に
float S(vec2 uv) { float a = texture2D(tIn, uv).a; return uBin > 0.5 ? smoothstep(0.02, 0.2, a) : a; }
// 半径 uR（点）の円の中でいちばん大きい（uMin なら小さい）値
void main() {
  float v = S(vUv);
  float r2 = uR * uR + 0.5;
  for (int y = -7; y <= 7; y++) {
    for (int x = -7; x <= 7; x++) {
      float d2 = float(x * x + y * y);
      if (d2 > r2 || d2 == 0.0) continue;
      float a = S(vUv + uStep * vec2(float(x), float(y)));
      v = uMin > 0.5 ? min(v, a) : max(v, a);
    }
  }
  gl_FragColor = vec4(0.0, 0.0, 0.0, v);
}`,
        depthTest: !1,
        depthWrite: !1,
      }),
    );
    selMeshes = [];
    hovMeshes = [];
    selObj = null;
    hovObj = null;
    flashAt = -1e9;
    lightsReady = !1;
    pass;
    constructor(e, t, n) {
      (this.renderer = e),
        (this.scene = t),
        (this.camera = n),
        (this.pass = new ve({
          uniforms: {
            tDiffuse: { value: null },
            tSel: { value: this.sel.texture },
            tHov: { value: this.hov.texture },
            tSelC: { value: null },
            tHovC: { value: null },
            uPx: { value: new f(1, 1) },
            uDpr: { value: 1 },
            uFlash: { value: 0 },
            uHasSel: { value: 0 },
            uHasHov: { value: 0 },
            uSelC: { value: new h(10483154) },
            uHovC: { value: new h(15265535) },
          },
          vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
          fragmentShader: `
uniform sampler2D tDiffuse; uniform sampler2D tSel; uniform sampler2D tHov; uniform sampler2D tSelC; uniform sampler2D tHovC;
uniform vec2 uPx; uniform float uDpr; uniform float uFlash; uniform float uHasSel; uniform float uHasHov;
uniform vec3 uSelC; uniform vec3 uHovC;
varying vec2 vUv;
// 印を半径 r（画面の点）まで広げた値：16 方向と、その半分の距離
float grow(sampler2D t, float r) {
  float m = 0.0;
  for (int i = 0; i < 16; i++) {
    float a = float(i) * 0.3926991;
    vec2 d = vec2(cos(a), sin(a)) * uPx * r * uDpr;
    m = max(m, texture2D(t, vUv + d).a);
    m = max(m, texture2D(t, vUv + d * 0.5).a);
  }
  return m;
}
void main() {
  vec4 c = texture2D(tDiffuse, vUv);
  if (uHasHov > 0.5) {
    float a = texture2D(tHov, vUv).a;
    float e = clamp(grow(tHovC, 1.6) - texture2D(tHovC, vUv).a, 0.0, 1.0);
    c.rgb = mix(c.rgb, uHovC, e * 0.55);
    c.rgb += uHovC * a * 0.035;
  }
  if (uHasSel > 0.5) {
    float a = texture2D(tSel, vUv).a;
    float ac = texture2D(tSelC, vUv).a;
    float o1 = grow(tSelC, 2.4 + uFlash * 1.5);
    float o2 = grow(tSelC, 4.4 + uFlash * 2.0);
    float edge = clamp(o1 - ac, 0.0, 1.0);
    float halo = clamp(o2 - o1, 0.0, 1.0);
    // 外側の暗いふち（白い砂の上でも線が浮く）→ 明るい線 → 中はうっすら明るく
    c.rgb *= 1.0 - halo * 0.45;
    c.rgb = mix(c.rgb, uSelC, edge * 0.95);
    c.rgb += uSelC * a * (0.06 + 0.16 * uFlash);
  }
  gl_FragColor = c;
}`,
        })),
        (this.pass.uniforms.tSel.value = this.sel.texture),
        (this.pass.uniforms.tHov.value = this.hov.texture),
        (this.pass.uniforms.tSelC.value = this.half[1].texture),
        (this.pass.uniforms.tHovC.value = this.half[3].texture),
        (this.pass.enabled = !1);
    }
    set(e, t) {
      t === e && (t = null);
      let n = (e, t) => e.length === t.length && e.every((e, n) => e === t[n]),
        r = e ? pt(e) : [];
      if (!n(r, this.selMeshes)) {
        for (let e of this.selMeshes) e.layers.disable(dt);
        for (let e of r) e.layers.enable(dt);
        this.selMeshes = r;
      }
      e && e !== this.selObj && (this.flashAt = performance.now()),
        (this.selObj = e);
      let i = t ? pt(t) : [];
      if (!n(i, this.hovMeshes)) {
        for (let e of this.hovMeshes) e.layers.disable(ft);
        for (let e of i) e.layers.enable(ft);
        this.hovMeshes = i;
      }
      (this.hovObj = t),
        (this.pass.enabled = !!(
          this.selMeshes.length || this.hovMeshes.length
        ));
    }
    get selected() {
      return this.selObj;
    }
    get hovered() {
      return this.hovObj;
    }
    render() {
      if (!this.pass.enabled) return;
      let { renderer: e, scene: t, camera: n } = this;
      this.lightsReady ||=
        (t.traverse((e) => {
          e.isLight && (e.layers.enable(dt), e.layers.enable(ft));
        }),
        !0);
      let r = e.getDrawingBufferSize(new f());
      if (this.sel.width !== r.x || this.sel.height !== r.y) {
        this.sel.setSize(r.x, r.y), this.hov.setSize(r.x, r.y);
        let t = e.getPixelRatio() >= 1.5 ? 2 : 1;
        for (let e of this.half)
          e.setSize(Math.max(1, r.x >> t), Math.max(1, r.y >> t));
      }
      let i = this.pass.uniforms;
      i.uPx.value.set(1 / r.x, 1 / r.y), (i.uDpr.value = e.getPixelRatio());
      let a = Math.max(0, 1 - (performance.now() - this.flashAt) / 700);
      (i.uFlash.value = a * a),
        (i.uHasSel.value = +!!this.selMeshes.length),
        (i.uHasHov.value = +!!this.hovMeshes.length);
      let o = t.background,
        s = t.environment,
        c = n.layers.mask,
        l = e.getRenderTarget(),
        u = e.getClearColor(new h()),
        d = e.getClearAlpha(),
        p = e.autoClear,
        m = e.shadowMap.autoUpdate,
        g = e.shadowMap.needsUpdate;
      (t.background = null),
        (e.shadowMap.autoUpdate = !1),
        (e.shadowMap.needsUpdate = !1),
        (e.autoClear = !0),
        e.setClearColor(0, 0);
      for (let [i, a, o] of [
        [this.sel, dt, this.selMeshes],
        [this.hov, ft, this.hovMeshes],
      ]) {
        if (!o.length) continue;
        n.layers.set(a), e.setRenderTarget(i), e.render(t, n);
        let [s, c] =
            i === this.sel
              ? [this.half[0], this.half[1]]
              : [this.half[2], this.half[3]],
          l = this.morph.material;
        l.uniforms.uStep.value.set(1 / s.width, 1 / s.height),
          (l.uniforms.uR.value = Math.min(
            7,
            Math.max(1, Math.round((ut * e.getPixelRatio() * s.width) / r.x)),
          ));
        for (let [t, n, r] of [
          [i, s, 0],
          [s, c, 1],
        ])
          (l.uniforms.tIn.value = t.texture),
            (l.uniforms.uMin.value = r),
            (l.uniforms.uBin.value = +(t === i)),
            e.setRenderTarget(n),
            this.morph.render(e);
      }
      (n.layers.mask = c),
        (t.background = o),
        (t.environment = s),
        e.setRenderTarget(l),
        e.setClearColor(u, d),
        (e.autoClear = p),
        (e.shadowMap.autoUpdate = m),
        (e.shadowMap.needsUpdate = g);
    }
  },
  ht = `aq-music`,
  gt = 3,
  _t = 0.5,
  vt = `
#shots .music {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 34px;
  box-sizing: border-box;
  padding: 3px 12px 3px 3px;
  border-radius: 999px;
  border: 1px solid rgba(160, 180, 255, 0.22);
  background: rgba(8, 12, 30, 0.6);
  backdrop-filter: blur(6px);
  color: #aab6e8;
  transition: opacity 0.4s, border-color 0.3s;
}
#shots .music[hidden] { display: none; }
#shots .music.in { animation: music-in 0.4s ease-out; }
@keyframes music-in { from { opacity: 0; transform: translateY(4px); } }
#shots .music button.spk {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: inherit;
  backdrop-filter: none;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
#shots .music button.spk svg { width: 18px; height: 18px; }
#shots .music button.spk .wave { display: none; }
#shots .music.on button.spk .wave { display: inline; }
#shots .music.on button.spk .x { display: none; }
#shots .music.on { color: #e2e8ff; border-color: rgba(200, 212, 255, 0.45); }
/* 出たときに一度だけ、音を入れられると気づくように小さく光らせる */
#shots .music.hint button.spk { animation: music-hint 1.2s ease-in-out 2; }
@keyframes music-hint { 50% { background: rgba(160, 180, 255, 0.3); color: #fff; } }
@media (hover: hover) {
  #shots .music button.spk:hover { background: rgba(160, 180, 255, 0.14); color: #fff; }
}
/* 音量のつまみ：細い線と丸。入っている所だけ明るく（--v） */
#shots .music input[type='range'] {
  -webkit-appearance: none;
  appearance: none;
  width: 84px;
  height: 22px;
  margin: 0;
  background: transparent;
  cursor: pointer;
  touch-action: none;
  --v: 60%;
}
#shots .music input[type='range']::-webkit-slider-runnable-track {
  height: 3px;
  border-radius: 2px;
  background: linear-gradient(to right, currentColor var(--v), rgba(160, 180, 255, 0.25) var(--v));
}
#shots .music input[type='range']::-moz-range-track {
  height: 3px;
  border-radius: 2px;
  background: linear-gradient(to right, currentColor var(--v), rgba(160, 180, 255, 0.25) var(--v));
}
#shots .music input[type='range']::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 13px;
  height: 13px;
  margin-top: -5px;
  border: none;
  border-radius: 50%;
  background: #e2e8ff;
}
#shots .music input[type='range']::-moz-range-thumb {
  width: 13px;
  height: 13px;
  border: none;
  border-radius: 50%;
  background: #e2e8ff;
}
#shots .music:not(.on) input[type='range'] { opacity: 0.55; }
#shots .music input[type='range']:focus-visible { outline: 2px solid #8ea2ff; outline-offset: 2px; border-radius: 4px; }
/* スマホ：指で押しやすいよう、ボタンと丸を大きく。下のボタンの並びの中（低画質の左。入らなければ折り返す） */
@media (max-width: 820px), (pointer: coarse) {
  #shots .music {
    min-height: 38px;
    padding: 2px 14px 2px 2px;
    background: rgba(8, 12, 30, 0.66);
  }
  #shots .music button.spk { width: 32px; height: 32px; }
  #shots .music button.spk svg { width: 20px; height: 20px; }
  #shots .music input[type='range'] { width: 96px; height: 32px; }
  #shots .music input[type='range']::-webkit-slider-thumb { width: 18px; height: 18px; margin-top: -7.5px; }
  #shots .music input[type='range']::-moz-range-thumb { width: 18px; height: 18px; }
}
@media (max-width: 360px) {
  #shots .music input[type='range'] { width: 80px; }
}
`,
  yt = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke-width="1.4"/><path class="x" d="M16 9.5l5 5M21 9.5l-5 5"/><path class="wave" d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a8 8 0 0 1 0 11"/></svg>`;
function bt() {
  try {
    let e = JSON.parse(localStorage.getItem(ht) ?? ``);
    if (typeof e?.vol == `number`)
      return { on: !!e.on, vol: Math.min(1, Math.max(0, e.vol)) };
  } catch {}
  return { on: !1, vol: 0.6 };
}
function xt(e) {
  let t = document.createElement(`style`);
  (t.textContent = vt), document.head.appendChild(t);
  let n = bt(),
    r = document.createElement(`div`);
  (r.className = `music`),
    (r.hidden = !0),
    r.setAttribute(`role`, `group`),
    r.setAttribute(`aria-label`, `音楽 / Music`);
  let i = document.createElement(`button`);
  (i.className = `spk`), (i.innerHTML = yt);
  let a = document.createElement(`input`);
  (a.type = `range`),
    (a.min = `0`),
    (a.max = `1`),
    (a.step = `0.01`),
    (a.value = String(n.vol)),
    a.setAttribute(`aria-label`, `音量 / Volume`),
    r.append(i, a),
    e.buttons.insertBefore(r, e.before ?? null);
  let o = null,
    s = null,
    c = null,
    l = !1,
    u = !1,
    d = 0,
    f = () => Number(a.value) ** 2,
    p = () => {
      try {
        localStorage.setItem(
          ht,
          JSON.stringify({ on: l, vol: Number(a.value) }),
        );
      } catch {}
    },
    m = () => {
      r.classList.toggle(`on`, l), i.setAttribute(`aria-pressed`, String(l));
      let e = l ? `音を消す / Mute` : `音楽を流す / Play music`;
      (i.title = e),
        i.setAttribute(`aria-label`, e),
        a.style.setProperty(`--v`, `${Number(a.value) * 100}%`);
    },
    h = (e, t) => {
      if (!s || !c) return;
      let n = s.currentTime;
      c.gain.cancelScheduledValues(n),
        c.gain.setValueAtTime(c.gain.value, n),
        c.gain.linearRampToValueAtTime(e, n + t);
    },
    g = (t = gt) => {
      clearTimeout(d),
        o ||
          ((o = new Audio(e.src)),
          (o.loop = !0),
          (o.preload = `auto`),
          (s = new (window.AudioContext ?? window.webkitAudioContext)()),
          (c = s.createGain()),
          (c.gain.value = 0),
          s.createMediaElementSource(o).connect(c).connect(s.destination)),
        s.resume(),
        o.play().catch(() => {
          (l = !1), m();
        }),
        h(f(), t);
    },
    _ = (e) => {
      h(0, e),
        clearTimeout(d),
        (d = window.setTimeout(() => o?.pause(), e * 1e3 + 50));
    };
  return (
    (i.onclick = () => {
      (l = !l),
        l && Number(a.value) < 0.05 && (a.value = `0.4`),
        l ? g() : _(_t),
        r.classList.remove(`hint`),
        m(),
        p();
    }),
    (a.oninput = () => {
      r.classList.remove(`hint`);
      let e = Number(a.value);
      l && e <= 0
        ? ((l = !1), _(0.1))
        : l
          ? h(f(), 0.08)
          : e > 0 && ((l = !0), g(0.4)),
        m();
    }),
    (a.onchange = p),
    document.addEventListener(`visibilitychange`, () => {
      l && u && (document.hidden ? _(0.15) : g());
    }),
    m(),
    {
      show(e) {
        e !== u &&
          ((u = e),
          e
            ? ((r.hidden = !1),
              r.classList.remove(`in`, `hint`),
              r.offsetWidth,
              r.classList.add(`in`),
              (l = bt().on),
              l ? g() : r.classList.add(`hint`))
            : (l && _(1.2), (r.hidden = !0)),
          m());
      },
    }
  );
}
function St(e) {
  let r = document.getElementById(`ui`),
    i = document.getElementById(`shots`),
    a = document.getElementById(`cap`),
    s = `wide`,
    c = null;
  document.head.appendChild(document.createElement(`style`)).textContent = de;
  let l = (e, t, n) => {
      let r = document.createElement(`button`);
      return (
        (r.innerHTML = `${t}<small>${n}</small>`),
        (r.dataset.id = e),
        i.appendChild(r),
        r
      );
    },
    u = l(`wide`, `全体`, `Whole tank`),
    d = l(`follow`, `追従`, `Follow`),
    m = l(`free`, `自由`, `Free view`),
    h = () => {
      for (let e of i.querySelectorAll(`button[data-id]`))
        e.classList.toggle(`on`, e.dataset.id === s);
      let t = s === `follow` ? fe.find((e) => e.id === c) : null,
        n = fe.filter((t) => e.count(t.id) > 0);
      (d.innerHTML =
        `追従<small>Follow</small>` + se(n.length, t ? n.indexOf(t) : -1)),
        (a.textContent =
          s === `free`
            ? `ドラッグで回す・ホイール／ピンチで寄る / Drag to orbit, scroll or pinch to zoom`
            : t
              ? `${t.ja} / ${t.en}`
              : `水槽の全体 / The whole tank`),
        (d.title = `もう一度押すと、次の生き物へ / Press again for the next animal`);
    };
  (u.onclick = () => {
    (s = `wide`), e.setView(`wide`), h();
  }),
    (m.onclick = () => {
      (s = `free`), e.setView(`free`), h();
    }),
    (d.onclick = () => {
      let t = fe.filter((t) => e.count(t.id) > 0);
      if (!t.length) return;
      let n = c ? t.findIndex((e) => e.id === c) : -1;
      (s === `follow` || n < 0) && (n += 1);
      for (let r = 0; r < t.length; r++) {
        let i = t[(n + r) % t.length];
        if (e.follow(i.id)) {
          (c = i.id), (s = `follow`);
          break;
        }
      }
      h();
    }),
    e.onViewShot((e) => {
      (s = e), h();
    });
  let g = Be({ buttons: i, root: r });
  e.feed && Ke(i, e.feed);
  let _ = null;
  if (e.reskin) {
    let t = e.reskin,
      n = document.createElement(`button`);
    (n.innerHTML = `${t.label[0]}<small>${t.label[1]}</small>`),
      t.icon && (n.dataset.icon = t.icon);
    let r = !1;
    (n.onclick = () => {
      (r = !r), n.classList.toggle(`on`, r), t.set(r), _?.show(r);
    }),
      i.appendChild(n);
  }
  let ee = He(i);
  e.reskin?.music && (_ = xt({ buttons: i, before: ee, src: e.reskin.music })),
    ze(e.camera, r),
    h();
  let v = e.renderer.domElement,
    y = null;
  v.addEventListener(
    `pointerdown`,
    (e) => (y = { x: e.clientX, y: e.clientY, t: performance.now() }),
  ),
    v.addEventListener(`pointerup`, (r) => {
      let i = y;
      if (
        ((y = null),
        !g.isOn() ||
          !i ||
          Math.hypot(r.clientX - i.x, r.clientY - i.y) > 6 ||
          performance.now() - i.t > 350)
      )
        return;
      let a = v.getBoundingClientRect(),
        s = new o();
      s.setFromCamera(
        new f(
          ((r.clientX - a.left) / a.width) * 2 - 1,
          -((r.clientY - a.top) / a.height) * 2 + 1,
        ),
        e.camera,
      );
      let c = x.d / 2,
        l = new t();
      e.camera.position.z > c &&
      s.ray.intersectPlane(new p(new t(0, 0, 1), -c), l)
        ? (l.z = c - 0.01)
        : s.ray.at(0.15, l),
        (l.x = n.clamp(l.x, -x.w / 2, x.w / 2)),
        e.tap(l);
    });
  let b = performance.now(),
    te = () => {
      (b = performance.now()), r.classList.remove(`hide`);
    };
  return (
    addEventListener(`pointermove`, te),
    addEventListener(`pointerdown`, te),
    {
      update() {
        (performance.now() - b) / 1e3 > Ve() &&
          !g.noteShown() &&
          r.classList.add(`hide`);
      },
      buttons: i,
    }
  );
}
var Ct = 512,
  wt = `
  uniform float uT; uniform float uOn; uniform float uBeat; varying vec2 vUv;
  vec3 hue(float h){ return clamp(abs(fract(h + vec3(0.0, 2.0/3.0, 1.0/3.0)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); }
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  void main(){
    vec2 p = vUv - 0.5;
    // 地：暗い青紫〜赤紫
    vec3 base = mix(vec3(0.06, 0.035, 0.17), vec3(0.15, 0.03, 0.12), 0.5 + 0.5 * sin(uT * 0.21));
    // ミラーボールの粒：輪の番号 ri、輪の中の番号 ci のます目に 1 つずつ（半分ほどだけ光る）
    float r = length(p);
    float ring = r * 22.0;
    float ri = floor(ring);
    float n = max(6.0, floor(ri * 6.2832));
    float a01 = fract(atan(p.y, p.x) / 6.2832 + uT * 0.035 * (mod(ri, 2.0) * 0.3 + 0.85));
    float ai = a01 * n;
    float ci = floor(ai);
    vec2 f = vec2((fract(ai) - 0.5) * (6.2832 * (ri + 0.5) / n), fract(ring) - 0.5);
    float h = hash(vec2(ri, ci));
    float lit = step(0.5, h) * step(1.0, ri);
    float tw = 0.65 + 0.35 * sin(uT * (1.1 + 1.7 * hash(vec2(ci, ri + 7.0))) + h * 40.0);
    float sp = smoothstep(0.3, 0.12, length(f)) * lit * tw;
    vec3 spec = hue(h * 5.0 + uT * 0.06) * 0.7 + 0.3;
    // ムービングライトの丸い光（3 つ。ゆっくりさまよう）
    vec3 pool = vec3(0.0);
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      vec2 c = 0.27 * vec2(sin(uT * (0.13 + 0.04 * fi) + fi * 2.1), cos(uT * (0.11 + 0.05 * fi) + fi * 4.3));
      float d = length(p - c);
      pool += hue(fi / 3.0 + uT * 0.025) * smoothstep(0.13, 0.04, d) * 0.9;
    }
    // 拍：拍の頭でふわっと明るく（なめらかに戻る）
    float bp = fract(uBeat);
    float pulse = 0.82 + 0.45 * smoothstep(0.0, 0.06, bp) * exp(-bp * 4.0);
    vec3 c = base + (spec * sp * 3.0 + pool) * pulse;
    gl_FragColor = vec4(mix(vec3(1.0), c, uOn), 1.0);
  }`,
  Tt = class {
    renderer;
    scene;
    rt = new r(Ct, Ct, { type: c, depthBuffer: !1, generateMipmaps: !1 });
    cam = new y(-1, 1, 1, -1, 0, 1);
    quad;
    u = { uT: { value: 0 }, uOn: { value: 0 }, uBeat: { value: 0 } };
    want = 0;
    dirty = !0;
    base;
    sc = new s();
    env;
    constructor(e, t, n, r) {
      (this.renderer = e),
        (this.scene = n),
        (this.quad = new i(
          new a(2, 2),
          new m({
            uniforms: this.u,
            vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
            fragmentShader: wt,
            depthTest: !1,
            depthWrite: !1,
          }),
        )),
        (this.quad.frustumCulled = !1),
        this.sc.add(this.quad),
        (t.map = this.rt.texture),
        (this.base = r.map((e) => ({ o: e, c: e.color.clone() }))),
        (this.env = n.environmentIntensity);
    }
    set(e) {
      Ze(e), (this.want = +!!e), (this.dirty = !0);
    }
    update(e) {
      let t = this.u,
        r = Math.min(1, e / 1.2);
      if (
        ((t.uOn.value = n.clamp(
          t.uOn.value + Math.sign(this.want - t.uOn.value) * r,
          0,
          1,
        )),
        !this.dirty)
      )
        return;
      (t.uT.value += e), (t.uBeat.value = (Qe.clock * Qe.bpm) / 60);
      let i = t.uOn.value,
        a = new h();
      this.base.forEach((e, n) => {
        a.setHSL((t.uT.value * 0.02 + n * 0.29) % 1, 0.9, 0.5);
        let r = (e) => 0.3 * e.r + 0.59 * e.g + 0.11 * e.b;
        a.multiplyScalar(r(e.c) / Math.max(1e-4, r(a))),
          e.o.color.copy(e.c).lerp(a, i * 0.8);
      }),
        (this.scene.environmentIntensity = this.env * (1 - 0.5 * i));
      let o = this.renderer,
        s = o.getRenderTarget(),
        c = o.xr.enabled;
      (o.xr.enabled = !1),
        o.setRenderTarget(this.rt),
        o.render(this.sc, this.cam),
        o.setRenderTarget(s),
        (o.xr.enabled = c),
        this.want === 0 && i === 0 && (this.dirty = !1);
    }
  },
  w = globalThis.__mtPreset ?? null,
  Et = `./`;
Ge();
var T = Fe(w ? w.name : [`自分の水槽`, `My Aquarium`]),
  E = new me({ antialias: !1, powerPreference: `high-performance` });
E.setPixelRatio(We()),
  E.setSize(innerWidth, innerHeight),
  (E.toneMapping = 4),
  (E.toneMappingExposure = 1),
  document.body.appendChild(E.domElement);
var D = new s();
D.background = new h().setRGB(0.002, 0.003, 0.016);
var Dt = new he(E);
(D.environment = Dt.fromScene(new _e(), 0.04).texture),
  (D.environmentIntensity = 0.12),
  Xe(Dt);
var O = new e(36, innerWidth / innerHeight, 0.02, 20),
  k = De.k,
  Ot = De.hs;
O.position.set(0, 0.5 * Ot, 2.3 * k);
var A = new g(new h().setRGB(0.86, 0.9, 1), 4.2, 0, 0.62, 1, 0);
A.position.set(-0.45, 1.55, -0.2).multiplyScalar(k),
  A.target.position.set(0.05, 0, 0.1).multiplyScalar(k),
  (A.castShadow = !0),
  A.shadow.mapSize.set(S.shadowMap, S.shadowMap),
  (A.shadow.camera.near = 0.9 * k),
  (A.shadow.camera.far = 2 * k),
  (A.shadow.radius = 10),
  (A.shadow.blurSamples = 20),
  (A.shadow.bias = -5e-4),
  (E.shadowMap.enabled = !0),
  (E.shadowMap.type = 3),
  (E.shadowMap.autoUpdate = !1),
  (E.shadowMap.needsUpdate = !0),
  D.add(A, A.target);
var j = new g(new h().setRGB(0.55, 0.62, 1), 0.8, 0, 0.5, 1, 0);
j.position.set(-0.55, 1.6, -0.1).multiplyScalar(k),
  j.target.position.set(-0.5, 0, 0).multiplyScalar(k),
  D.add(j, j.target);
var kt = new u(new h().setRGB(0.25, 0.32, 1), 0.25);
kt.position.set(0.3, 0.2, 1), D.add(kt);
var At = new _(
  new h().setRGB(0.2, 0.26, 0.8),
  new h().setRGB(0.02, 0.02, 0.04),
  0.15,
);
D.add(At);
for (let e of [A, j, kt, At]) e.layers.enable(1);
var jt = w?.reskin?.disco ? new Tt(E, A, D, [j, kt, At, $e]) : null,
  M = { dist: { value: 1.7 }, aperture: { value: 0 } },
  N = { value: 0 },
  Mt = { value: innerHeight * E.getPixelRatio() },
  P = new be(E, new r(1, 1, { type: c, samples: S.msaa })),
  F = new Ie(D, O);
P.addPass(F);
var I = new Ne(O, M, F.rt),
  L = new Pe(O, I, A, N);
P.addPass(L), P.addPass(I);
var Nt = class extends Se {
  needsSwap = !1;
  render(e, t, n) {
    if (!W.finsAfter(F.rt, O, M, I.maxR)) return;
    (Je.tSceneDepth.value = F.rt.depthTexture),
      Je.uSceneRes.value.set(F.rt.width, F.rt.height),
      Je.uNearFar.value.set(O.near, O.far);
    let r = e.autoClear,
      i = D.background;
    (e.autoClear = !1),
      (D.background = null),
      e.setRenderTarget(n),
      e.clearDepth(),
      O.layers.set(1),
      (D.matrixWorldAutoUpdate = !1),
      e.render(D, O),
      (D.matrixWorldAutoUpdate = !0),
      O.layers.set(0),
      (D.background = i),
      (e.autoClear = r);
  }
};
S.fishDetail && P.addPass(new Nt());
var R = new Le(O, I);
P.addPass(R), (R.enabled = S.motionBlur);
var Pt = new ye(new f(innerWidth, innerHeight), 0.22, 0.75, 1.1);
(Pt.enabled = S.bloom), P.addPass(Pt), S.leanPost || P.addPass(new xe());
var z = new ve({
  uniforms: {
    tDiffuse: { value: null },
    uTime: N,
    uFade: { value: 0 },
    uCA: { value: 0.008 },
    uDist: { value: Ue },
    uAspect: { value: innerWidth / innerHeight },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uTime; uniform float uFade; uniform float uCA; uniform float uDist; uniform float uAspect; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    vec3 src(vec2 p){ vec4 c = texture2D(tDiffuse, p); ${S.leanPost ? `c.rgb = toneMapping(c.rgb); c = linearToOutputTexel(c);` : ``} return c.rgb; }
    void main(){
      vec2 d0 = vUv - 0.5;
      vec2 dq = d0 * vec2(uAspect, 1.0);
      float r2 = dot(dq, dq);
      vec2 uv = 0.5 + d0 * (1.0 - uDist * r2) / (1.0 - uDist * 0.25);
      vec2 d = uv - 0.5;
      vec2 off = d * (r2 * uCA);
      vec3 c;
      c.r = src(uv - off).r;
      c.g = src(uv).g;
      c.b = src(uv + off).b;
      c = c + vec3(0.001, 0.0015, 0.01) * (1.0 - c);
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      c = mix(c * vec3(0.9, 0.95, 1.18), c, smoothstep(0.05, 0.5, l));
      vec2 q = d * vec2(uAspect, 1.0);
      c *= mix(1.0, smoothstep(1.15, 0.25, length(q)), 0.55);
      vec2 px = floor(vUv * vec2(1920.0, 1080.0));
      float fr = fract(uTime * 7.31);
      float g = (h(px + fr * 113.0) + h(px * 1.37 + fr * 71.0) - 1.0);
      vec3 cn = vec3(h(px + fr * 31.0), h(px + fr * 57.0 + 9.0), h(px + fr * 83.0 + 4.0)) - 0.5;
      float amt = 0.006 + 0.012 * (1.0 - smoothstep(0.0, 0.35, l));
      c += (g * 0.75 + cn * 0.35) * amt;
      c *= 1.0 - uFade;
      gl_FragColor = vec4(c, 1.0);
    }`,
});
P.addPass(z);
var B = new mt(E, D, O);
P.addPass(B.pass), await T.stage(0.25, [`水槽と砂`, `Tank and sand`]), ke([]);
var V = await we(Et, { rocks: !1 });
D.add(V.group), Ee(V.sand.material, N);
{
  let e = V.sand.geometry;
  (V.sand.onBeforeShadow = () => e.setDrawRange(0, 0)),
    (V.sand.onAfterShadow = () => e.setDrawRange(0, 1 / 0));
}
var Ft = V.outside.find((e) => e.isMesh && e.material.map),
  It = {
    white: {
      files: [
        `aquarium/sand_top.webp`,
        `aquarium/sand_top_nrm.avif`,
        `aquarium/sand_side.webp`,
      ],
      top: new h().setRGB(0.92, 0.92, 0.82),
      side: new h(1, 1, 1),
      tile: 1,
    },
    river: {
      files: [
        `aquarium/river_sand_top.webp`,
        `aquarium/river_sand_top_nrm.avif`,
        `aquarium/river_sand_side.webp`,
      ],
      top: new h().setRGB(0.92, 0.92, 0.82),
      side: new h(1, 1, 1),
      tile: 1,
    },
    soil: {
      files: [
        `my-tank/soil_top.webp`,
        `my-tank/soil_top_nrm.avif`,
        `my-tank/soil_side.webp`,
      ],
      top: new h().setRGB(1, 0.8, 0.55),
      side: new h().setRGB(1, 0.8, 0.55),
      tile: 0.9,
    },
  },
  Lt = new Map();
{
  let e = V.sand.material;
  Lt.set(
    `white`,
    Promise.resolve({
      top: e.map,
      nrm: e.normalMap,
      side: Ft ? (Ft.material.map ?? null) : null,
    }),
  );
}
async function Rt(e) {
  let t = It[e];
  if (!Lt.has(e)) {
    let n = new ee(),
      r = (e, t) =>
        n.loadAsync(`${Et}${e}`).then(
          (e) => (
            (e.colorSpace = t ? l : ``),
            (e.wrapS = e.wrapT = v),
            (e.anisotropy = 16),
            e
          ),
          () => null,
        );
    Lt.set(
      e,
      Promise.all([
        r(t.files[0], !0),
        r(t.files[1], !1),
        r(t.files[2], !0),
      ]).then(([e, n, r]) => {
        r && (r.wrapT = d);
        for (let r of [e, n]) r?.repeat.setScalar(1 / t.tile);
        return { top: e, nrm: n, side: r };
      }),
    );
  }
  let n = await Lt.get(e),
    r = V.sand.material;
  if (
    ((r.map = n.top),
    (r.normalMap = n.nrm),
    r.color.copy(t.top),
    (r.needsUpdate = !0),
    Ft)
  ) {
    let e = Ft.material;
    (e.map = n.side), e.color.copy(t.side), (e.needsUpdate = !0);
  }
}
await T.stage(0.45, [`石・流木`, `Stones and wood`]);
var H = new ne(Et, E, N);
await H.init(), D.add(H.group);
var zt = je(M, N, Mt, A);
D.add(zt);
var U = new b({
  scene: D,
  renderer: E,
  camera: O,
  composer: P,
  scenePass: F,
  waterFx: L,
  tank: V,
  focus: M,
  time: N,
  px: Mt,
  key: A,
  floor: (e, t) => (W.discus.ground ? W.discus.ground.at(e, t) : Ae(e, t)),
});
w?.fx && (U.look = w.fx);
var W,
  G = new qe({
    kind: w?.feedKind ?? `flake`,
    flow: (e, t) => W.flow(e, t),
    floor: (e, t) => (W.discus.ground ? W.discus.ground.at(e, t) : Ae(e, t)),
    max: 220,
  });
D.add(G.mesh),
  (W = new pe(D, N, G, A)),
  (W.haze = L.mat.uniforms),
  (W.instant = !0),
  (W.blocked = (e, t) => H.under(e, t));
function Bt() {
  (E.shadowMap.needsUpdate = !0), H.refreshSolid();
  let e = H.derive(),
    t = H.grids.get(`hair`).every((e) => e === 0)
      ? [`hc`, `montecarlo`].some((e) => H.grids.get(e).some((e) => e > 0))
        ? 0.02
        : 0
      : 0.055;
  W.settle(
    H.solidMeshes(),
    new Me(H.solidMeshes(), t, !0),
    e.solids,
    e.obstacles,
  ),
    Ht();
}
var Vt = 0;
function Ht() {
  clearTimeout(Vt), (Vt = window.setTimeout(Ut, 400));
}
function Ut() {
  let e = !1,
    t = new Set();
  if (
    (D.traverse((n) => {
      let r = n.material;
      if (r) {
        for (let n of Array.isArray(r) ? r : [r])
          if (!E.properties.get(n).currentProgram) {
            e = !0;
            for (let e of Object.values(n)) e && e.isTexture && t.add(e);
          }
      }
    }),
    !e)
  )
    return;
  let n = E.getRenderTarget();
  E.setRenderTarget(F.rt), E.compile(D, O), E.setRenderTarget(n);
  for (let e of t) {
    let t = e.image;
    (t instanceof HTMLImageElement
      ? t.decode().catch(() => {})
      : Promise.resolve()
    ).then(() => E.initTexture(e));
  }
}
function Wt(e) {
  Te(re(e)), V.reshapeSand(), U.regrounded();
}
function Gt(e) {
  return W.set(e).then(() => Ht());
}
var K = new ge(O, E.domElement);
K.target.set(0, 0.24 * Ot, 0),
  (K.enableDamping = !0),
  (K.dampingFactor = 0.12),
  (K.zoomToCursor = !0),
  (K.minDistance = 0.35 * k),
  (K.maxDistance = 5.5 * k),
  (K.maxPolarAngle = Math.PI * 0.53),
  K.update();
var q = new Ye(
  O,
  {
    get agents() {
      return W.school?.agents ?? [];
    },
  },
  M,
  (e) => (z.uniforms.uFade.value = e),
);
(W.onChange = () => {
  (q.discus = W.discus), (q.shrimp = W.shrimps?.list[0] ?? null);
}),
  W.onChange();
var J = `build`,
  Y = `wide`,
  Kt = 0.9,
  qt = null,
  X = class {
    get;
    len;
    yaw0;
    yawOf;
    pos = new t();
    center = new t();
    yaw = 0;
    last = new t();
    has = !1;
    constructor(e, t, n = Math.PI / 2, r) {
      (this.get = e),
        (this.len = t),
        (this.yaw0 = n),
        (this.yawOf = r),
        this.update(0);
    }
    update(e) {
      let t = this.get();
      if (t) {
        if (this.yawOf) {
          let t = this.yawOf();
          this.has || (this.yaw = t);
          let n = Math.atan2(Math.sin(t - this.yaw), Math.cos(t - this.yaw));
          (this.yaw += n * Math.min(1, e * 0.8)), (this.has = !0);
        } else if (this.has) {
          let n = t.x - this.last.x,
            r = t.z - this.last.z;
          if (n * n + r * r > 1e-10) {
            let t = Math.atan2(n, r) - this.yaw;
            (t = Math.atan2(Math.sin(t), Math.cos(t))),
              (this.yaw += t * Math.min(1, e * 3));
          }
        } else (this.yaw = this.yaw0), (this.has = !0);
        this.last.copy(t), this.pos.copy(t), this.center.copy(t);
      }
    }
  },
  Z = [],
  Jt = { discus_blue: `blue`, discus_red: `red`, discus_turq: `turq` };
function Yt(e) {
  if (Jt[e])
    return W.discus.agents
      .filter((t) => t.strain === Jt[e] && !t.kind)
      .map((e) => new X(() => e.center, e.len, e.yaw));
  if (e === `oikawa_m` || e === `oikawa_f`)
    return (W.oikawa?.agents ?? [])
      .filter(
        (t) => t.sex === (e === `oikawa_m` ? `male` : `female`) && !t.kind,
      )
      .map((e) => new X(() => e.center, e.len, e.yaw));
  let n = ae[e];
  if (n?.pattern === `tetra`)
    return (W.freshTetra.get(e)?.agents ?? []).map(
      (e) => new X(() => e.center, e.len, e.yaw),
    );
  if (n?.pattern === `discus`)
    return W.discus.agents
      .filter((t) => t.kind === e)
      .map((e) => new X(() => e.center, e.len, e.yaw));
  if (n?.pattern === `oikawa`)
    return (W.oikawa?.agents ?? [])
      .filter((t) => t.kind === e)
      .map((e) => new X(() => e.center, e.len, e.yaw));
  let r = W.schools.get(e);
  if (r)
    return r.fish
      .filter((e) => e.mode !== `gone`)
      .map((e) => {
        let n = new t(),
          i = !!e.bur;
        return new X(
          () => (e.mode === `gone` ? null : r.focusPoint(e, n)),
          i ? e.len * 0.38 : e.len,
          i
            ? e.yaw
            : e.vel.x * e.vel.x + e.vel.z * e.vel.z > 1e-8
              ? Math.atan2(e.vel.x, e.vel.z)
              : void 0,
          i ? () => e.yaw : void 0,
        );
      });
  let i = W.squids.get(e);
  if (i) return i.agents.map((e) => new X(() => e.pos, e.ml * 1.8));
  let a = W.plushOf(e);
  return a.length
    ? a.map(
        (e) =>
          new X(
            () => (e.toy.object.parent ? e.toy.object.position : null),
            e.len,
            Math.atan2(e.dir.x, e.dir.z),
          ),
      )
    : [];
}
function Xt(e) {
  (Y = e),
    (Z = []),
    W.onChange?.(),
    (K.enabled = !0),
    (Q = !1),
    e === `free`
      ? (K.target.copy(q.lookAt),
        (M.aperture.value = 0.004),
        (z.uniforms.uFade.value = 0),
        (Kt = 0.9))
      : q.play(`wide`);
}
function Zt(e) {
  return W.get(e) <= 0
    ? !1
    : ((Y = `follow`),
      (K.enabled = !1),
      (Z = []),
      W.onChange?.(),
      e === `tetra`
        ? (q.play(`group`), !0)
        : e === `redbee` || e === `tenaga`
          ? ((q.shrimp =
              e === `redbee`
                ? (W.shrimps?.list[0] ?? null)
                : (W.prawns[0] ?? null)),
            q.shrimp ? (q.play(`shrimp`), !0) : !1)
          : ((Z = Yt(e)),
            Z.length
              ? ((q.discus = { agents: Z }), q.play(`discus`), !0)
              : !1));
}
var Q = !1,
  Qt = { x: 0, y: 0 };
E.domElement.addEventListener(`pointerdown`, (e) => {
  (Qt.x = e.clientX), (Qt.y = e.clientY), (Q = !1);
}),
  E.domElement.addEventListener(`pointermove`, (e) => {
    e.buttons && Math.hypot(e.clientX - Qt.x, e.clientY - Qt.y) > 6 && (Q = !0);
  }),
  E.domElement.addEventListener(`wheel`, () => (Q = !0), { passive: !0 });
var $t = new t();
function en() {
  K.target.copy(q.lookAt), $t.copy(O.position);
}
function tn() {
  !Q ||
    O.position.distanceToSquared($t) < 1e-10 ||
    ((Y = `free`),
    (z.uniforms.uFade.value = 0),
    (Kt = q.exposure),
    qt?.(`free`));
}
function nn(e) {
  (J = e),
    e === `view` ? (B.pass.enabled = !1) : B.set(B.selected, B.hovered),
    (K.enabled = e === `build` || Y !== `follow`),
    (R.enabled = e === `view` && S.motionBlur),
    (z.uniforms.uCA.value = e === `view` ? 0.008 : 0),
    e === `build`
      ? ((z.uniforms.uFade.value = 0), (M.aperture.value = 0))
      : Xt(`wide`);
}
nn(`build`);
var rn = !1,
  $ = 0,
  an = performance.now();
function on() {
  Oe(A.position), W.castShadows();
}
var sn = null;
E.info.autoReset = !1;
var cn = w ? null : lt(E, document.body),
  ln = null,
  un = { on: !1 };
function dn(e) {
  if (un.on) return;
  E.info.reset();
  let t = Math.max(0, Math.min(0.05, (e - an) / 1e3));
  if (
    ((an = e),
    rn ||
      (($ += t),
      (N.value = $),
      W.update(t, $, O, E.domElement.height),
      G.update(t),
      U.update(t, $, O, W.oikawa?.agents ?? []),
      V.update(t, $)),
    on(),
    jt?.update(t),
    J === `view` && Y === `wide` && tn(),
    J === `view` && Y !== `free`)
  ) {
    for (let e of Z) e.update(t);
    q.update(t), Y === `wide` && en();
  } else K.update(), (M.dist.value = O.position.distanceTo(K.target));
  W.lod(O, E.domElement.height, M);
  let n = J === `view` ? (Y === `free` ? Kt : q.exposure) : 0.9;
  if (
    ((E.toneMappingExposure +=
      (n - E.toneMappingExposure) * Math.min(1, t * 2.5)),
    I.frame++,
    (I.enabled = I.wanted()),
    sn?.(),
    J === `build` && B.render(),
    P.render(t),
    ln)
  ) {
    let e = ln;
    (ln = null), E.domElement.toBlob(e, `image/jpeg`, 0.92);
  }
  cn?.tick(e), requestAnimationFrame(dn);
}
addEventListener(`resize`, () => {
  (O.aspect = innerWidth / innerHeight),
    O.updateProjectionMatrix(),
    E.setPixelRatio(We()),
    E.setSize(innerWidth, innerHeight),
    P.setPixelRatio(We()),
    P.setSize(innerWidth, innerHeight),
    (Mt.value = innerHeight * E.getPixelRatio()),
    (z.uniforms.uAspect.value = innerWidth / innerHeight);
}),
  P.setSize(innerWidth, innerHeight),
  await T.stage(0.8, [
    `置き方と生き物を読む`,
    `Loading your layout and creatures`,
  ]);
var fn = w ? null : await ce();
w ||
  addEventListener(`hashchange`, () => {
    /[#&]t=/.test(location.hash) && location.reload();
  });
var pn = w?.state ?? fn ?? ue() ?? ie();
ne.needsPlants(pn.items, pn.carpets) && (await H.plants()),
  (H.onPlantsLoaded = () => Bt());
async function mn(e) {
  await Rt(e.sand), Wt(e.terrain), await Gt(e.fish);
  for (let t of e.items) await H.build({ ...t });
  for (let t of te) {
    let n = e.carpets[t];
    n && H.grids.set(t, oe(n));
  }
  H.refreshSolid(),
    H.rebuildCarpets(te),
    U.set(le(e.fx) ?? {}),
    w?.reskin && (await W.preloadSkin(w.reskin.to)),
    Bt(),
    W.reseat();
}
function hn(e) {
  W.school?.startle(e, 0.3);
  for (let t of W.freshTetra.values()) t.startle(e, 0.3);
  W.discus.startle(e, 0.35), W.startleSea(e, 0.35);
}
function gn() {
  let e = J === `view` && Y !== `free` ? q.lookAt : K.target;
  _n(e.x + (Math.random() - 0.5) * 0.08, e.z);
}
function _n(e, t) {
  let r = n.clamp(e, -x.w / 2 + 0.15, x.w / 2 - 0.15),
    i = n.clamp(t, -0.12, 0.12);
  if (w?.feedKind === `plankton`) {
    let e = -x.w / 2 + 0.12,
      t = (Math.random() - 0.5) * 0.16;
    G.drop(e, t, 90, w.feedAt ? Ae(e, t) + w.feedAt : void 0);
  } else G.drop(r, i, 45, w?.feedAt ? Ae(r, i) + w.feedAt : void 0);
}
var vn = w
  ? null
  : await (
      await et(
        async () => {
          let { startBuilder: e } = await import(`./ui-C94P7kKU.js`);
          return { startBuilder: e };
        },
        __vite__mapDeps([
          0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
          20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
        ]),
        import.meta.url,
      )
    ).startBuilder({
      renderer: E,
      camera: O,
      controls: K,
      scene: D,
      things: H,
      ground: V.sand,
      state: pn,
      fromLink: !!fn,
      settled: Bt,
      setSand: Rt,
      setCounts: Gt,
      setTerrain: Wt,
      setFx: (e) => U.set(e),
      outline: (e, t) => B.set(e, t),
      reseat: () => W.reseat(),
      setMode: nn,
      setView: Xt,
      follow: Zt,
      onViewShot: (e) => (qt = e),
      feed: gn,
      tap: hn,
      photo: () => new Promise((e) => (ln = e)),
      onFrame: (e) => (sn = e),
      perf: cn,
    });
if (w) {
  await mn(pn), nn(`view`);
  let e = St({
    renderer: E,
    camera: O,
    setView: Xt,
    follow: Zt,
    count: (e) => W.get(e),
    onViewShot: (e) => (qt = e),
    tap: hn,
    feed: w.feed ? gn : void 0,
    reskin: w.reskin
      ? {
          label: w.reskin.label,
          icon: w.reskin.icon,
          music: w.reskin.music && `./` + w.reskin.music,
          set: (e) => {
            W.reskin(w.reskin.from, e ? w.reskin.to : null), jt?.set(e);
          },
        }
      : void 0,
  });
  (sn = () => e.update()),
    (un = Re({
      renderer: E,
      scene: D,
      buttons: e.buttons,
      water: L,
      focus: M,
      pxScale: Mt,
      center: new t(0, x.water * 0.5, 0),
      hide: [V.surface, ...V.outside],
      feed: w.feed
        ? { label: [`餌をやる`, `Feed`], drop: (e) => _n(e.x, e.z) }
        : void 0,
      resume() {
        R.reset(), (an = performance.now()), requestAnimationFrame(dn);
      },
      update(e, t, n, r) {
        ($ += e),
          (N.value = $),
          W.update(e, $, t, n),
          G.update(e),
          U.update(e, $, t, W.oikawa?.agents ?? []),
          V.update(e, $),
          on(),
          jt?.update(e),
          W.lod(t, r, M);
      },
    }));
}
await T.stage(0.95, [`群れを泳がせる`, `Letting the school settle`]),
  W.school?.finEvery(1e3);
for (let e = 0; e < 60; e++)
  W.update(1 / 30, ($ += 1 / 30), O, E.domElement.height);
W.school?.finEvery(1),
  requestAnimationFrame(dn),
  T.done(),
  (W.instant = !1),
  vn?.ready(),
  addEventListener(`keydown`, (e) => {
    e.target?.tagName !== `INPUT` &&
      e.key === ` ` &&
      J === `view` &&
      (rn = !rn);
  }),
  Object.assign(window, {
    __my: {
      disco: jt,
      composer: P,
      waterFx: L,
      dof: I,
      bloom: Pt,
      motionBlur: R,
      snow: zt,
      effects: U,
      things: H,
      life: W,
      director: q,
      renderer: E,
      scene: D,
      camera: O,
      controls: K,
      tank: V,
      builder: vn,
      key: A,
      focus: M,
      grade: z,
      photo: () => new Promise((e) => (ln = e)),
    },
  });
