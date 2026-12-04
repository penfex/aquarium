import {
  $ as e,
  B as t,
  Cr as n,
  Ct as r,
  D as i,
  Dr as a,
  Dt as o,
  E as s,
  Et as c,
  F as l,
  G as u,
  Ht as d,
  Jn as f,
  K as p,
  Kn as m,
  Ln as h,
  Mt as g,
  Ot as _,
  P as v,
  Q as y,
  Sr as b,
  Tt as x,
  Wt as S,
  X as C,
  Yn as w,
  Z as T,
  _ as E,
  c as D,
  d as O,
  dr as k,
  en as ee,
  er as A,
  f as j,
  h as te,
  ht as ne,
  l as re,
  lr as ie,
  m as ae,
  mt as M,
  o as oe,
  or as se,
  ot as ce,
  p as le,
  pr as ue,
  qt as N,
  s as de,
  sr as fe,
  tn as pe,
  ur as me,
  w as he,
  z as ge,
  zn as _e,
  zt as ve,
} from "./three.core.js";
import { r as ye } from "./three.module.js";
import { n as be, t as xe } from "./pass.js";
import { a as Se } from "./squid.js";
import {
  S as Ce,
  a as P,
  c as we,
  f as Te,
  h as Ee,
  i as De,
  l as Oe,
  m as ke,
  n as Ae,
  p as F,
  r as je,
  s as Me,
  v as Ne,
  y as I,
} from "./fish-shadow.js";
import { n as Pe } from "./quality.js";
import { a as Fe, i as Ie, n as Le, r as Re, t as ze } from "./rocks.js";
import { f as Be, n as Ve, o as He, s as Ue, t as We } from "./skin.js";
import { n as Ge } from "./space.js";
import { n as Ke, r as qe } from "./pect-shader.js";
import {
  a as Je,
  g as Ye,
  h as Xe,
  m as L,
  p as Ze,
  s as Qe,
  u as $e,
  v as et,
} from "./swim-style.js";
import { i as tt, n as nt, t as rt } from "./school.js";
import { n as it, r as at, t as R } from "./shaft.js";
import { D as ot, O as st, T as ct } from "./merge.js";
import { l as lt, n as ut, s as dt, t as ft, u as pt } from "./tank.js";
import {
  d as mt,
  h as z,
  l as ht,
  n as gt,
  o as _t,
  p as vt,
  t as yt,
} from "./sword.js";
import { i as bt, n as xt, r as St, t as Ct } from "./plants.js";
import { i as wt, r as Tt, t as Et } from "./lite-common.js";
import {
  a as Dt,
  c as Ot,
  l as kt,
  o as B,
  r as At,
  s as jt,
  t as Mt,
  u as Nt,
} from "./drift.js";
import {
  a as Pt,
  c as Ft,
  d as It,
  p as Lt,
  r as Rt,
  s as zt,
  u as Bt,
} from "./shape.js";
import {
  a as Vt,
  d as Ht,
  i as Ut,
  n as Wt,
  o as Gt,
  r as Kt,
  s as qt,
  t as Jt,
} from "./swimmers.js";
function Yt(e) {
  let t = String(e ?? ``);
  return Ee.some((e) => e.id === t) ? t : null;
}
function Xt() {
  let e = globalThis.__mtPreset;
  if (e) return Yt(e.state?.size) ?? `180`;
  let t = /[#&]s=(\w+)/.exec(location.hash);
  if (/[#&]t=/.test(location.hash)) return Yt(t?.[1]) ?? `180`;
  if (t) return Yt(t[1]) ?? `180`;
  try {
    let e = localStorage.getItem(`nachat.mytank.v1`);
    if (e) return Yt(JSON.parse(e).size) ?? `180`;
  } catch {}
  return `180`;
}
var Zt = Xt();
Ce(Zt);
var V = 0.0125,
  Qt = `
vec2 sway(float h, float t) {
  return h * vec2(0.055 * sin(t * 1.9 - h * 7.0) + 0.03 * sin(t * 4.3 - h * 15.0 + 1.3), 0.04 * sin(t * 1.5 - h * 6.0 + 2.1) + 0.025 * sin(t * 3.7 - h * 13.0 + 0.4));
}`,
  $t = `
uniform float uTime; uniform float uFocus; uniform float uAperture; uniform float uPx; uniform float uProj; uniform float uWater;
uniform vec3 uLight; uniform vec3 uLightDir; uniform float uCone; uniform vec3 uKey; uniform vec3 uAmb; uniform vec2 uWall; uniform float uHide;
attribute vec4 aSeed; // 周期のずれ・横へ広がる向き（rad）・広がりの割合・揺れのずれ
attribute vec4 aKin;  // 上がる速さ（m/s）・半径（m）・水面に残る時間（秒）・1 秒に揺れる回数
attribute vec2 aAxis; // 柱の真ん中（x・z）
varying vec3 vLit; varying float vA; varying float vSoft; varying float vFlat;
${Qt}
void main(){
  if (uHide > 0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float r = aKin.y;
  float H = max(uWater - 0.4 * r - position.y, 0.0);
  // 出たては遅い（0.12 秒で終端の速さ）
  float Tr = H / aKin.x + 0.12;
  float T = Tr + aKin.z;
  float tt = fract(uTime / T + aSeed.x) * T;
  float rise = min(tt, Tr);
  float h = min(H, aKin.x * (rise - 0.12 * (1.0 - exp(-rise / 0.12))));
  // 水面に着いてからの時間。うねりは着いたときのまま
  float tf = tt - rise;
  vec3 p = position;
  p.xz += vec2(cos(aSeed.y), sin(aSeed.y)) * sqrt(aSeed.z) * (0.004 + 0.085 * h) + sway(h, uTime - tf);
  // 1 つずつ、らせんに揺れる（大きい泡ほど大きく）
  float wob = (0.0012 + 0.45 * r) * smoothstep(0.0, 0.08, h);
  float wp = rise * aKin.w * 6.2832 + aSeed.w * 6.2832;
  p.x += wob * sin(wp);
  p.z += wob * cos(wp * 0.93);
  p.y += h;
  float alive = smoothstep(0.0, 0.03, rise);
  if (tf > 0.0) {
    // 水面：柱から外へ流され、だんだん止まる。小さく震える
    vec2 o = p.xz - aAxis;
    o /= max(length(o), 0.004);
    p.xz += o * (0.03 + 0.13 * aSeed.z) * (1.0 - exp(-tf * 0.9));
    p.xz += 0.0012 * vec2(sin(uTime * 11.0 + aSeed.w * 40.0), cos(uTime * 9.0 + aSeed.x * 40.0));
    p.y = uWater - 0.4 * r;
    // 割れる（すっと消えるのではなく、ぱっと）
    alive = 1.0 - smoothstep(aKin.z - 0.05, aKin.z, tf);
  }
  p.x = clamp(p.x, -uWall.x + r, uWall.x - r);
  p.z = clamp(p.z, -uWall.y + r, uWall.y - r);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float dist = max(-mv.z, 0.02);
  float coc = abs(dist - uFocus) / dist * uAperture;
  float base = 2.0 * r * uPx * uProj / dist;
  float s = max(base, 1.5) + coc * uPx * 0.012;
  gl_PointSize = clamp(s, 1.5, 90.0);
  // 小さすぎる・ぼけた泡は、光の量が同じになるよう薄く
  vA = alive * clamp((base * base + 0.5) / (s * s + 0.5), 0.02, 1.0);
  vec3 ld = normalize(p - uLight);
  float spot = 0.12 + 0.88 * pow(smoothstep(uCone - 0.06, 0.99, dot(ld, uLightDir)), 0.7);
  vLit = uKey * spot + uAmb;
  vSoft = clamp(coc * 3.0, 0.0, 1.0);
  // 大きい泡は上下につぶれる
  vFlat = 1.0 + 0.4 * smoothstep(0.0012, 0.0035, r);
  gl_Position = projectionMatrix * mv;
}`,
  en = `
varying vec3 vLit; varying float vA; varying float vSoft; varying float vFlat;
void main(){
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  q.y = -q.y;
  vec2 e = vec2(q.x, q.y * mix(vFlat, 1.0, vSoft));
  float r = length(e);
  if (r > 1.0) discard;
  float up = e.y / max(r, 1e-3);
  // ふち：全反射で鏡になる輪。上は照明、下は明るい砂、横は暗い水を映す
  float rim = smoothstep(0.56, 0.9, r);
  float env = up > 0.0 ? mix(0.2, 1.3, pow(up, 0.8)) : mix(0.2, 0.62, pow(-up, 1.2));
  // 真ん中は向こうが透ける。上寄りに照明の映り込み
  vec2 sq = e - vec2(-0.2, 0.42);
  float spec = exp(-dot(sq, sq) * 22.0);
  vec3 col = vLit * (rim * env * 1.25 + spec * 1.8 + 0.06);
  float a = min(1.0, rim * 0.92 + 0.1 + spec) * smoothstep(1.0, 0.86, r);
  // ピントが外れると、うすい円にぼける
  float bokeh = smoothstep(1.0, 0.85, length(q)) * 0.6;
  a = mix(a, bokeh, vSoft) * vA;
  col = mix(col, vLit * 0.7, vSoft);
  if (a < 0.004) discard;
  gl_FragColor = vec4(col, a);
}`,
  tn = `
uniform float uTime; uniform float uFocus; uniform float uAperture; uniform float uPx; uniform float uWater;
uniform vec3 uLight; uniform vec3 uLightDir; uniform float uCone; uniform vec2 uWall; uniform float uHide;
attribute vec4 aSeed; // 周期のずれ・横へ広がる向き（rad）・生まれる高さ（0〜1）・明るさと大きさ
attribute vec4 aKin;  // 寿命（秒）・流される向き（rad）・流される速さ（m/s）・水面からの深さ（m）
varying float vA; varying float vSoft;
${it}
${Qt}
float shaftAt(vec3 p) {
  vec3 ld = normalize(p - uLight);
  float cone = shaftCone(dot(ld, uLightDir), uCone);
  float dw = uWater - p.y;
  vec2 q = p.xz - ld.xz * (dw / max(-ld.y, 0.2));
  return cone * shaftLight(q, dw, uTime) * exp(-uShFade * dw);
}
void main(){
  if (uHide > 0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float T = aKin.x;
  float tt = fract(uTime / T + aSeed.x) * T;
  float H = uWater - position.y;
  // 柱の中の、ある高さで生まれる
  float h0 = aSeed.z * H;
  vec3 p = position;
  p.xz += vec2(cos(aSeed.y), sin(aSeed.y)) * sqrt(aSeed.w) * (0.01 + 0.09 * h0) + sway(h0, uTime - tt);
  // ゆっくり上がって、水面の少し下でとどまる
  float top = H - aKin.w;
  p.y += top - (top - min(h0, top)) * exp(-tt * 0.9);
  // 水面の下を、水槽の広い方へ流される（柱を出てから、だんだん速く）
  p.xz += vec2(cos(aKin.y), sin(aKin.y)) * aKin.z * (tt - 1.2 * (1.0 - exp(-tt / 1.2)));
  p.x += 0.012 * sin(uTime * 0.9 + aSeed.x * 50.0);
  p.y += 0.008 * sin(uTime * 0.7 + aSeed.y * 9.0);
  p.z += 0.012 * cos(uTime * 0.8 + aSeed.z * 50.0);
  p.x = clamp(p.x, -uWall.x + 0.004, uWall.x - 0.004);
  p.z = clamp(p.z, -uWall.y + 0.004, uWall.y - 0.004);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float dist = max(-mv.z, 0.05);
  float coc = abs(dist - uFocus) / dist * uAperture;
  float base = (0.0005 + 0.0009 * aSeed.w) * uPx / dist;
  float s = base + coc * uPx * 0.012;
  gl_PointSize = clamp(s, 1.0, 90.0);
  vA = (0.3 + 0.7 * aSeed.w) * clamp((base * base + 1.5) / (s * s + 1.5), 0.02, 1.0);
  // 生まれてすぐ現れ、溶けるようにゆっくり消える。光の当たる所で光る
  vA *= smoothstep(0.0, 0.4, tt) * (1.0 - smoothstep(0.45, 1.0, tt / T));
  vA *= 0.2 + 0.8 * shaftAt(p);
  vSoft = clamp(coc * 3.0, 0.0, 1.0);
  gl_Position = projectionMatrix * mv;
}`,
  nn = `
uniform vec3 uColor;
varying float vA; varying float vSoft;
void main(){
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r = length(q);
  float sharp = smoothstep(1.0, 0.2, r);
  float bokeh = smoothstep(1.0, 0.85, r) * (0.75 + 0.25 * smoothstep(0.5, 0.95, r));
  float a = mix(sharp, bokeh, vSoft) * vA;
  if (a < 0.003) discard;
  gl_FragColor = vec4(uColor * a, a);
}`,
  H = (e, t) => e + Math.random() * (t - e);
function rn() {
  let e = new Uint8Array(16384);
  for (let t = 0; t < 4096; t++) {
    let n = 150 + Math.floor(Math.random() * 105);
    e.set([n, n, n, 255], t * 4);
  }
  let t = new i(e, 64, 64);
  return (t.wrapS = t.wrapT = _e), t.repeat.set(6, 2), (t.needsUpdate = !0), t;
}
function an(e) {
  let { d: t, h: r } = F,
    i = new u(),
    a = I(e.x, e.z) + V * 0.7,
    o = rn(),
    s = new c(
      new he(V, V, e.len, 20, 1).rotateZ(Math.PI / 2),
      new g({
        color: new E().setRGB(0.17, 0.21, 0.27),
        roughness: 1,
        map: o,
        bumpMap: o,
        bumpScale: 0.6,
      }),
    );
  s.position.set(e.x, a, e.z),
    (s.castShadow = !0),
    (s.receiveShadow = !0),
    i.add(s);
  let l = new g({ color: new E().setRGB(0.03, 0.035, 0.04), roughness: 0.5 });
  for (let t of [-1, 1]) {
    let n = new c(
      new he(V * 1.08, V * 1.08, 0.008, 20).rotateZ(Math.PI / 2),
      l,
    );
    n.position.set(e.x + t * (e.len / 2 + 0.004), a, e.z),
      (n.castShadow = !0),
      i.add(n);
  }
  let d = e.x + e.len / 2 + 0.008,
    f = new c(new he(0.0026, 0.0026, 0.014, 10).rotateZ(Math.PI / 2), l);
  f.position.set(d + 0.007, a, e.z), i.add(f);
  let p = -t / 2 + 0.006,
    m = d + 0.1,
    h = (e, t, r) => new n(e, I(e, t) + r, t),
    _ = new le(
      [
        new n(d + 0.012, a, e.z),
        h(d + 0.045, e.z - 0.012, 0.006),
        h(d + 0.08, e.z - 0.07, 0.004),
        h(m - 0.006, p + 0.035, 0.005),
        h(m, p + 0.004, 0.05),
        new n(m + 0.004, 0.3, p),
        new n(m - 0.005, 0.52, p + 0.003),
        new n(m + 0.002, 0.72, p),
        new n(m, r + 0.05, p),
        new n(m, r + 0.062, p - 0.03),
      ],
      !1,
      `centripetal`,
    ),
    v = new g({ color: new E().setRGB(0.5, 0.52, 0.42), roughness: 0.4 }),
    y = new c(new me(_, 120, 0.003, 8), v);
  (y.castShadow = !0), i.add(y);
  let b = new g({
    color: new E().setRGB(0.32, 0.4, 0.34),
    roughness: 0.3,
    transparent: !0,
    opacity: 0.75,
  });
  for (let e of [0.56, 0.76]) {
    let n = _.getPoint(e),
      r = new c(new he(0.012, 0.014, 0.004, 18).rotateX(Math.PI / 2), b);
    r.position.set(n.x, n.y, -t / 2 + 0.002);
    let a = new c(new ie(0.0042, 0.0013, 6, 14).rotateX(Math.PI / 2), b);
    a.position.set(n.x, n.y, n.z), i.add(r, a);
  }
  return i;
}
function on(e, t, n, i, a, o, s) {
  let { w: c, d: l, water: d } = F,
    f = new u(),
    p = a.target.position.clone().sub(a.position).normalize(),
    m = new b(c / 2, l / 2),
    h = { value: 0 },
    g = (e, t, n) => {
      h.value = n === s || o.xr.isPresenting ? 0 : 1;
    },
    _ = e.map((e) => Math.round(8e3 * e.amount * Pe.particles)),
    v = _.reduce((e, t) => e + t, 0),
    y = new Float32Array(v * 3),
    x = new Float32Array(v * 4),
    C = new Float32Array(v * 4),
    T = new Float32Array(v * 2),
    O = 0;
  e.forEach((e, t) => {
    let n = I(e.x, e.z) + V * 1.6;
    for (let r = 0; r < _[t]; r++, O++) {
      y.set([e.x + H(-0.5, 0.5) * e.len, n, e.z + H(-0.6, 0.6) * V], O * 3);
      let t = 3e-4 + 0.003 * Math.random() ** 3.4,
        r = Math.random() < 0.18 ? H(1.5, 5) : H(0.15, 1.3);
      x.set(
        [Math.random(), H(0, Math.PI * 2), Math.random() ** 1.8, Math.random()],
        O * 4,
      ),
        C.set([0.24 + 45 * t + H(-0.03, 0.03), t, r, H(4.5, 9)], O * 4),
        T.set([e.x, e.z], O * 2);
    }
  });
  let k = new re();
  k.setAttribute(`position`, new D(y, 3)),
    k.setAttribute(`aSeed`, new D(x, 4)),
    k.setAttribute(`aKin`, new D(C, 4)),
    k.setAttribute(`aAxis`, new D(T, 2));
  let ee = new w({
      uniforms: {
        uTime: n,
        uFocus: t.dist,
        uAperture: t.aperture,
        uPx: i,
        uProj: { value: 1.5 },
        uWater: { value: d },
        uLight: { value: a.position },
        uLightDir: { value: p },
        uCone: { value: Math.cos(a.angle) },
        uKey: { value: a.color.clone().multiplyScalar(a.intensity / Math.PI) },
        uAmb: { value: new E().setRGB(0.06, 0.08, 0.14) },
        uWall: { value: m },
        uHide: h,
      },
      vertexShader: $t,
      fragmentShader: en,
      transparent: !0,
      depthWrite: !1,
    }),
    A = new S(k, ee);
  (A.frustumCulled = !1),
    (A.userData.noDepth = !0),
    (A.onBeforeRender = g),
    f.add(A);
  let j = e.map((e) => Math.round(2200 * e.amount * Pe.particles)),
    te = j.reduce((e, t) => e + t, 0),
    ne = new Float32Array(te * 3),
    ie = new Float32Array(te * 4),
    ae = new Float32Array(te * 4);
  (O = 0),
    e.forEach((e, t) => {
      let n = I(e.x, e.z) + V * 1.6,
        r = Math.atan2(-e.z * 0.3, -e.x);
      for (let i = 0; i < j[t]; i++, O++) {
        ne.set([e.x + H(-0.5, 0.5) * e.len, n, e.z], O * 3),
          ie.set(
            [
              Math.random(),
              H(0, Math.PI * 2),
              0.15 + 0.85 * Math.random() ** 0.7,
              Math.random() ** 2,
            ],
            O * 4,
          );
        let t =
          Math.random() < 0.2 ? H(0, Math.PI * 2) : r + H(-1, 1) * H(0, 1.1);
        ae.set(
          [H(5, 13), t, H(0.015, 0.07), 0.006 + 0.14 * Math.random() ** 2],
          O * 4,
        );
      }
    });
  let M = new re();
  M.setAttribute(`position`, new D(ne, 3)),
    M.setAttribute(`aSeed`, new D(ie, 4)),
    M.setAttribute(`aKin`, new D(ae, 4));
  let oe = new w({
      uniforms: {
        uTime: n,
        uFocus: t.dist,
        uAperture: t.aperture,
        uPx: i,
        uWater: { value: d },
        uLight: { value: a.position },
        uLightDir: { value: p },
        uCone: { value: Math.cos(a.angle) },
        uWall: { value: m },
        uHide: h,
        ...at,
        uColor: { value: new E().setRGB(0.8, 0.86, 0.95) },
      },
      vertexShader: tn,
      fragmentShader: nn,
      transparent: !0,
      depthWrite: !1,
      blending: 2,
    }),
    se = new S(M, oe);
  (se.frustumCulled = !1),
    (se.userData.noDepth = !0),
    (se.onBeforeRender = g),
    f.add(se);
  for (let t of e) f.add(an(t));
  return {
    group: f,
    bubbles: A,
    mist: se,
    update(e) {
      ee.uniforms.uProj.value = 1 / (2 * Math.tan(r.degToRad(e.fov) / 2));
    },
  };
}
var sn = `
float gH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec2 gH2(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
float gN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(gH(i), gH(i + vec2(1, 0)), f.x), mix(gH(i + vec2(0, 1)), gH(i + vec2(1, 1)), f.x), f.y); }
float gF(vec2 p){ float a = 0.0, m = 0.5; for (int i = 0; i < 4; i++) { a += m * gN(p); p = p * 2.03 + 17.0; m *= 0.5; } return a / 0.9375; }
`,
  cn = `
uniform sampler2D tSand; uniform vec2 uSize; uniform float uWater; uniform float uDirt; uniform float uWipe; uniform float uSeed; uniform float uCloth; uniform float uFrost;
varying vec2 vUv;
${sn}
// 点のようなコケ（スポット状の緑ゴケ）：升ごとに 1 つ、dens の割合で生える
float spots(vec2 p, float dens) {
  vec2 i = floor(p), f = fract(p);
  float s = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    vec2 o = gH2(i + g);
    float rr = 0.12 + 0.26 * gH(i + g + 7.3);
    float on = step(gH(i + g + 3.1), dens);
    s = max(s, on * smoothstep(rr, rr * 0.45, length(g + o - f)));
  }
  return s;
}
void main(){
  float a = vUv.x * uSize.x, y = vUv.y * uSize.y;
  float hs = y - texture2D(tSand, vec2(vUv.x, 0.5)).r; // 砂の面からの高さ
  float dw = uWater - y;                                // 水面からの深さ
  float edge = min(a, uSize.x - a);                     // 縦の継ぎ目（四隅）からの距離
  vec2 g = vec2(a + uSeed, y);
  float n1 = gF(g * 4.0), n2 = gF(g * 19.0 + 5.0);
  vec3 col; float al;
  if (dw > 0.0) {
    if (hs < 0.0) {
      // 砂とガラスの間：光が届く浅い所に、黒っぽい緑の帯
      al = 0.5 * smoothstep(-0.035, -0.002, hs) * (0.35 + 0.9 * n2);
      col = vec3(0.02, 0.035, 0.014);
    } else {
      // コケの膜：砂の際・四隅・水面のすぐ下に厚い。ほかも薄く全体に
      float film = 0.07 + 0.8 * exp(-hs / 0.03) + 0.75 * exp(-edge / 0.04) + 0.55 * exp(-dw / 0.022);
      // 拭いた所（正面だけ）：際を残して真ん中を拭く。境目はがたがた、中に拭き残しの筋（スポンジを横に動かした跡）
      float jag = 0.035 * (n1 - 0.5) + 0.012 * (n2 - 0.5);
      float reach = smoothstep(0.025, 0.07, hs + jag) * smoothstep(0.02, 0.065, edge + jag) * smoothstep(0.012, 0.045, dw + jag);
      float streak = gN(vec2(a * 2.5 + y * 0.8, y * 52.0 + 1.6 * sin(a * 7.0 + uSeed)));
      float wipe = 1.0 - uWipe * reach * (0.86 + 0.12 * smoothstep(0.35, 0.75, streak));
      float f = film * (0.4 + 1.2 * n1) * (0.65 + 0.7 * n2) * wipe;
      float sp = spots(g * 330.0 + 3.0 * n2, clamp(f * 0.22, 0.0, 0.3));
      al = clamp(f * 0.5, 0.0, 0.72) + 0.4 * sp;
      // 茶色いコケ（ケイソウ）に、所どころ緑。点のコケは濃い緑
      col = mix(vec3(0.2, 0.16, 0.07), vec3(0.085, 0.15, 0.05), smoothstep(0.38, 0.68, gF(g * 2.3 + 9.0)));
      col = mix(col, vec3(0.04, 0.09, 0.03), sp);
    }
  } else {
    // 水面より上：白い水あか（塩）。水面の線にいちばん濃く、上へ薄く、垂れた跡。照明はほとんど当たらない
    float up = -dw;
    float drip = smoothstep(0.42, 0.72, gN(vec2(a * 60.0, y * 2.5 + 3.0)));
    float crust = exp(-up / 0.005) + 0.16 * exp(-up / 0.03) * drip * n1;
    al = clamp(crust * (0.3 + 1.0 * n2) * 0.6, 0.0, 0.75);
    col = vec3(0.2, 0.205, 0.19);
  }
  gl_FragColor = vec4(col, clamp(al * uDirt, 0.0, 0.85));
}`,
  ln = `
varying vec3 vWp; varying vec2 vUv;
void main(){
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWp = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,
  un = `
uniform sampler2D tSand; uniform vec2 uSize; uniform float uWater; uniform float uWipe; uniform float uSeed;
uniform float uCloth; uniform float uFrost;
varying vec2 vUv;
${sn}
void main(){
  float a = vUv.x * uSize.x, y = vUv.y * uSize.y;
  float hs = y - texture2D(tSand, vec2(vUv.x, 0.5)).r;
  float dw = uWater - y;
  float edge = min(a, uSize.x - a);
  vec2 g = vec2(a + uSeed, y);
  float n1 = gF(g * 4.0), n2 = gF(g * 19.0 + 5.0);
  // 汚れの拭いた所と同じ形
  float jag = 0.035 * (n1 - 0.5) + 0.012 * (n2 - 0.5);
  float reach = smoothstep(0.025, 0.07, hs + jag) * smoothstep(0.02, 0.065, edge + jag) * smoothstep(0.012, 0.045, dw + jag);
  // 布で拭いた所（外側）：もっと広く、境目はゆるい
  float cloth = smoothstep(0.06, 0.2, y + 0.06 * (gF(g * 2.0 + 3.0) - 0.5)) * smoothstep(0.08, 0.3, edge) * smoothstep(0.0, 0.08, dw);
  float cond;
  if (dw > 0.0) {
    cond = 0.3 + 0.7 * exp(-y / 0.12) + 0.6 * exp(-edge / 0.09);
    cond *= (0.55 + 0.9 * gF(g * 3.0 + 21.0));
    cond *= 1.0 - uCloth * cloth;
    // 拭いたあとにまた付き始めた薄い曇り（まだら）
    cond += uFrost * (0.5 + 1.0 * gF(g * 2.6 + 31.0));
  } else {
    cond = 0.75 + 0.35 * gF(g * 6.0 + 2.0);
  }
  float scr = (0.2 + 0.8 * uWipe * reach) * (0.4 + 1.0 * gF(g * 1.6 + 11.0)) * (dw > 0.0 ? 1.0 : 0.3);
  gl_FragColor = vec4(clamp(cond, 0.0, 1.0), clamp(scr, 0.0, 1.0), 0.0, 1.0);
}`,
  dn = `
uniform sampler2D tDepth; uniform vec2 uRes; uniform sampler2D tGrime; uniform sampler2D tFx;
uniform sampler2D tScratch; uniform sampler2D tMist; uniform sampler2D tLow;
uniform vec3 uAbsorb; uniform vec3 uScatter; uniform vec3 uBoxMin; uniform vec3 uBoxMax;
uniform vec3 uLight; uniform vec3 uLightDir; uniform float uCone; uniform vec3 uKey;
uniform vec2 uSize; uniform vec3 uT; uniform vec3 uN; uniform float uSeed; uniform float uWater;
uniform vec3 uRoomDir; uniform vec3 uRoom; uniform float uScratchAmt; uniform float uMistAmt; uniform float uAlgae; uniform float uCrust;
varying vec3 vWp; varying vec2 vUv;
float tH(float x){ return fract(sin(x * 91.7 + uSeed * 13.1) * 43758.5453); }
void main(){
  // 魚・砂などの後ろなら描かない（場面の深さと比べる）
  if (gl_FragCoord.z > texture2D(tDepth, gl_FragCoord.xy / uRes).x) discard;
  vec4 gr = texture2D(tGrime, vUv);
  vec4 fx = texture2D(tFx, vUv);
  float a = vUv.x * uSize.x, y = vUv.y * uSize.y;
  // コケ（水の中）と水あか（水面より上）の濃さ
  gr.a = min(gr.a * (y < uWater ? uAlgae : uCrust), 0.9);
  vec3 v = normalize(cameraPosition - vWp);
  vec3 N = uN * sign(dot(uN, v));       // 見ている側を向いた面
  vec3 Y = vec3(0.0, 1.0, 0.0);
  // 水槽の照明に照らされる（円すいの中ほど明るい）
  vec3 ld = normalize(vWp - uLight);
  float cd = dot(ld, uLightDir);
  float spot = pow(smoothstep(uCone - 0.06, 0.99, cd), 0.7);

  // ---- 内側：コケと水あか（重ねる色は、濃さを掛けた色） ----
  vec4 acc = vec4(gr.rgb * uKey * (0.3 + 0.55 * spot) * gr.a, gr.a);

  // ---- 内側：細かい傷。照明の光が傷で散って光る ----
  // 傷はほとんど横向きの弧。横向きの傷が目に光を返すのは、光の来る向きと目への向きの横の成分がそろう所（照明と目の間の縦の帯）
  float s = texture2D(tScratch, vec2(a, y) / 0.26 + uSeed, -0.6).r;
  float lit = smoothstep(uCone - 0.3, uCone + 0.05, cd) * smoothstep(0.0, 0.25, -ld.y);
  float dx = dot(ld, uT) - dot(v, uT);
  float glint = exp(-dx * dx / 0.03);
  vec3 scr = s * fx.g * uScratchAmt * (uKey * lit * (0.012 + 0.55 * glint) + uRoom * 0.01);
  acc.rgb += scr;

  // ---- 外側（水面より上は内側）：曇り ----
  // 粒は描かず、白くかすんだ膜として描く（水滴で結露を描くと、近くで見て変だった）。濃さのむらと拭いた跡は、曇ったガラスの写真
  // （Codex：scripts/ikesu/gen_glass.sh の mist）を 45cm と 31cm の 2 通りに貼って混ぜる（くり返しが見えないように）。
  // 濃い所ほど奥が強くぼやけ、店の明かりと水槽の照明で白っぽくなる
  float cond = fx.r * uMistAmt;
  vec2 pg = vec2(a, y);
  float mist = 0.6 * texture2D(tMist, pg / 0.45 + uSeed * 0.53).r + 0.4 * texture2D(tMist, mat2(0.8, 0.6, -0.6, 0.8) * pg / 0.31 + 0.29).r;
  float fogA = smoothstep(0.05, 0.7, cond) * (0.2 + 1.2 * mist) * 0.62;
  // 流れた跡：水面の下で、水が流れ落ちた細い筋は曇りが消える
  if (y < uWater) {
    float cw = 0.028;
    float col = floor(a / cw);
    float on = step(tH(col), 0.4 * smoothstep(0.35, 0.8, cond));
    float ys = uWater * (0.25 + 0.65 * tH(col + 0.31));
    float ye = ys * (0.1 + 0.75 * tH(col + 0.73));
    float x0 = (col + 0.2 + 0.6 * tH(col + 0.57)) * cw + 0.0025 * sin(y * 31.0 + col) + 0.0012 * sin(y * 97.0 + col * 3.0);
    float wid = 0.0012 + 0.0014 * tH(col + 0.11);
    float clear = on * smoothstep(wid * 1.6, wid * 0.8, abs(a - x0)) * smoothstep(ye - 0.002, ye + 0.006, y) * smoothstep(ys + 0.003, ys - 0.002, y);
    fogA *= 1.0 - 0.92 * clear;
  }
  fogA = clamp(fogA, 0.0, 0.85);
  vec2 suv = gl_FragCoord.xy / uRes;
  vec3 blur = mix(texture2D(tLow, suv, 2.0).rgb, texture2D(tLow, suv, 4.5).rgb, smoothstep(0.1, 0.6, fogA));
  vec3 milk = uRoom * 0.05 + uKey * lit * 0.05;
  acc = vec4((blur * 0.92 + milk) * fogA, fogA) + acc * (1.0 - fogA);

  if (acc.a < 0.002 && max(acc.r, max(acc.g, acc.b)) < 0.0005) discard;
  // ガラスの面が水の中を通って見える分だけ、かすむ（WaterPass と同じ式）
  vec3 ro = cameraPosition;
  vec3 rd = vWp - ro;
  float tS = length(rd);
  rd /= tS;
  vec3 inv = 1.0 / rd;
  vec3 t0 = (uBoxMin - ro) * inv, t1 = (uBoxMax - ro) * inv;
  vec3 tmin = min(t0, t1), tmax = max(t0, t1);
  float tIn = max(max(tmin.x, tmin.y), max(tmin.z, 0.0));
  float tOut = min(min(tmax.x, tmax.y), min(tmax.z, tS));
  vec3 tr = exp(-uAbsorb * max(0.0, tOut - tIn));
  gl_FragColor = vec4(acc.rgb * tr + uScatter * (1.0 - tr.b) * acc.a, acc.a);
}`,
  U = {
    algae: { value: 1 },
    crust: { value: 1 },
    scratch: { value: 1 },
    mist: { value: 1 },
    room: { value: new E(0.9, 0.85, 0.75) },
    roomDir: { value: new n(0.25, 1, 1.1).normalize() },
  },
  fn = class extends be {
    camera;
    scene = new f();
    res = new b(1, 1);
    baked = [];
    textures = [];
    low = new a(1, 1, {
      type: p,
      depthBuffer: !1,
      generateMipmaps: !0,
      minFilter: ne,
    });
    copy = new xe(
      new w({
        uniforms: { tDiffuse: { value: null } },
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
        fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ gl_FragColor = texture2D(tDiffuse, vUv); }`,
        depthTest: !1,
        depthWrite: !1,
      }),
    );
    constructor(e, o, s, l, u) {
      super(), (this.camera = o), (this.needsSwap = !1);
      let { w: f, d: m, h: g, water: _ } = F,
        v = l.mat.uniforms,
        y = {
          tDepth: { value: s },
          uRes: { value: this.res },
          uAbsorb: v.uAbsorb,
          uScatter: v.uScatter,
          uBoxMin: v.uBoxMin,
          uBoxMax: v.uBoxMax,
          uLight: { value: u.position },
          uLightDir: {
            value: u.target.position.clone().sub(u.position).normalize(),
          },
          uCone: { value: Math.cos(u.angle) },
          uKey: {
            value: u.color.clone().multiplyScalar(u.intensity / Math.PI),
          },
        },
        x = [
          {
            pos: [0, g / 2, m / 2 + 2e-4],
            ry: 0,
            len: f,
            dirt: 1,
            wipe: 0.9,
            cloth: 0.7,
            frost: 0.13,
            px: 2048,
          },
          {
            pos: [-f / 2 + 4e-4, g / 2, 0],
            ry: Math.PI / 2,
            len: m,
            dirt: 1.25,
            wipe: 0.25,
            cloth: 0.21,
            frost: 0,
            px: 1024,
          },
          {
            pos: [f / 2 - 4e-4, g / 2, 0],
            ry: -Math.PI / 2,
            len: m,
            dirt: 1.25,
            wipe: 0.25,
            cloth: 0.21,
            frost: 0,
            px: 1024,
          },
        ],
        S = new w({
          uniforms: {
            tSand: { value: null },
            uSize: { value: new b() },
            uWater: { value: _ },
            uDirt: { value: 1 },
            uWipe: { value: 1 },
            uSeed: { value: 0 },
            uCloth: { value: 0 },
            uFrost: { value: 0 },
          },
          vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
          fragmentShader: cn,
          depthTest: !1,
          depthWrite: !1,
        }),
        C = new w({
          uniforms: S.uniforms,
          vertexShader: S.vertexShader,
          fragmentShader: un,
          depthTest: !1,
          depthWrite: !1,
        }),
        T = (e) => {
          let t = new fe().load(`./ikesu/${e}`);
          return (
            (t.wrapS = t.wrapT = _e),
            (t.anisotropy = 8),
            this.textures.push(t),
            t
          );
        },
        E = T(`glass_scratch.webp`),
        D = T(`glass_mist.webp`),
        O = new xe(S),
        k = e.getRenderTarget();
      x.forEach((o, s) => {
        let l = new c(new d(o.len, g));
        l.position.set(...o.pos),
          (l.rotation.y = o.ry),
          l.updateMatrixWorld(!0);
        let u = new Float32Array(256),
          v = new n();
        for (let e = 0; e < 256; e++)
          v
            .set(((e + 0.5) / 256 - 0.5) * o.len, 0, 0)
            .applyMatrix4(l.matrixWorld),
            (u[e] = I(
              r.clamp(v.x, -f / 2, f / 2),
              r.clamp(v.z, -m / 2, m / 2),
            ));
        let x = new i(u, 256, 1, h, t);
        (x.minFilter = x.magFilter = M), (x.needsUpdate = !0);
        let T = new a(o.px, 1024, {
          type: p,
          depthBuffer: !1,
          generateMipmaps: !0,
          minFilter: ne,
        });
        T.texture.anisotropy = 8;
        let k = S.uniforms;
        (k.tSand.value = x),
          k.uSize.value.set(o.len, g),
          (k.uDirt.value = o.dirt),
          (k.uWipe.value = o.wipe),
          (k.uCloth.value = o.cloth),
          (k.uFrost.value = o.frost),
          (k.uSeed.value = s * 3.7),
          e.setRenderTarget(T),
          (O.material = S),
          O.render(e);
        let ee = new a(o.px / 4, 256, { depthBuffer: !1 });
        e.setRenderTarget(ee),
          (O.material = C),
          O.render(e),
          x.dispose(),
          this.baked.push(T, ee);
        let A = new n(1, 0, 0).applyQuaternion(l.quaternion),
          j = new n(0, 0, 1).applyQuaternion(l.quaternion);
        (l.material = new w({
          uniforms: {
            ...y,
            tGrime: { value: T.texture },
            tFx: { value: ee.texture },
            tScratch: { value: E },
            tMist: { value: D },
            tLow: { value: this.low.texture },
            uSize: { value: new b(o.len, g) },
            uT: { value: A },
            uN: { value: j },
            uSeed: { value: s * 0.413 },
            uWater: { value: _ },
            uScratchAmt: U.scratch,
            uMistAmt: U.mist,
            uAlgae: U.algae,
            uCrust: U.crust,
            uRoom: U.room,
            uRoomDir: U.roomDir,
          },
          vertexShader: ln,
          fragmentShader: dn,
          premultipliedAlpha: !0,
          transparent: !0,
          depthTest: !1,
          depthWrite: !1,
          side: 2,
        })),
          (l.frustumCulled = !1),
          this.scene.add(l);
      }),
        e.setRenderTarget(k),
        S.dispose(),
        C.dispose(),
        O.dispose();
    }
    setSize(e, t) {
      this.res.set(e, t),
        this.low.setSize(
          Math.max(1, Math.round(e / 2)),
          Math.max(1, Math.round(t / 2)),
        );
    }
    render(e, t, n) {
      let r = e.autoClear;
      (e.autoClear = !1),
        (this.copy.material.uniforms.tDiffuse.value = n.texture),
        e.setRenderTarget(this.low),
        this.copy.render(e),
        e.setRenderTarget(n),
        e.render(this.scene, this.camera),
        (e.autoClear = r);
    }
    dispose() {
      for (let e of this.scene.children) {
        let t = e;
        t.geometry.dispose(), t.material.dispose();
      }
      for (let e of this.baked) e.dispose();
      for (let e of this.textures) e.dispose();
      this.low.dispose(), this.copy.material.dispose(), this.copy.dispose();
    }
  };
function pn(e, t = { value: 1 }) {
  let { w: n, d: r } = F,
    i = e.onBeforeCompile;
  e.onBeforeCompile = (a, o) => {
    i.call(e, a, o),
      (a.uniforms.uMulm = t),
      (a.fragmentShader =
        `uniform float uMulm;
` +
        sn +
        a.fragmentShader.replace(
          `#include <color_fragment>`,
          `#include <color_fragment>
        {
          vec2 q = vWp.xz;
          float n = gF(q * 5.0 + 3.0);     // 20cm ほどのまだら
          float n2 = gF(q * 21.0 - 7.0);   // 5cm ほど
          float n3 = gN(q * 170.0);        // 砂の粒の間
          // 壁の際（奥は広く、左右と手前はせまく）とくぼみにたまる
          float wall = max(max(smoothstep(0.16, 0.0, q.y + ${(r / 2).toFixed(3)}), smoothstep(0.05, 0.0, ${(r / 2).toFixed(3)} - q.y)), smoothstep(0.1, 0.0, ${(n / 2).toFixed(3)} - abs(q.x)));
          float hol = smoothstep(0.99, 0.86, vColor.r);
          float dep = n * 0.9 + 0.45 * wall + 0.55 * hol + 0.35 * (n2 - 0.5) - 0.52;
          float a = smoothstep(0.0, 0.26, dep) * (0.5 + 0.5 * n3) * 0.78;
          // ほかも全体に、うすく茶色いコケ
          a = max(a, 0.14 * (0.4 + n2));
          vec3 c = mix(vec3(0.17, 0.12, 0.055), vec3(0.09, 0.1, 0.04), smoothstep(0.4, 0.7, gF(q * 3.1 + 11.0)));
          c = mix(c, vec3(0.2, 0.19, 0.17), 0.25 * n3);
          diffuseColor.rgb = mix(diffuseColor.rgb, c, clamp(a * uMulm, 0.0, 0.85));
        }`,
        ));
  };
  let a = e.customProgramCacheKey.bind(e);
  (e.customProgramCacheKey = () => a() + `-mulm`), (e.needsUpdate = !0);
}
function mn(t = { feces: 190, scales: 380 }) {
  let { w: i, d: a } = F,
    o = new u(),
    s = (e, t) => e + Math.random() * (t - e),
    c = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5,
    d = Array.from({ length: 22 }, () => [
      s(-i / 2 + 0.05, i / 2 - 0.05),
      s(-a / 2 + 0.04, a / 2 - 0.04),
    ]),
    f = () => {
      let e = Math.random(),
        t,
        n;
      if (e < 0.62) {
        let e = d[Math.floor(Math.random() * d.length)];
        (t = e[0] + c() * 0.07), (n = e[1] + c() * 0.05);
      } else
        e < 0.86
          ? ((t = s(-i / 2, i / 2)),
            (n = -a / 2 + 0.01 + Math.random() ** 2 * 0.12))
          : ((t = s(-i / 2, i / 2)), (n = s(-a / 2, a / 2)));
      return [
        r.clamp(t, -i / 2 + 0.012, i / 2 - 0.012),
        r.clamp(n, -a / 2 + 0.012, a / 2 - 0.012),
      ];
    },
    p = new x(),
    m = new N(),
    h = new l(),
    _ = new n(),
    v = new n(),
    y = new E(),
    b = new e(
      new j(0.5, 1, 2, 6).rotateZ(Math.PI / 2),
      new g({ roughness: 0.9 }),
      t.feces,
    );
  for (let e = 0; e < t.feces; e++) {
    let [t, n] = f(),
      r = 0.004 + 0.012 * Math.random() ** 1.6,
      i = s(0.001, 0.002);
    _.set(t, I(t, n) + i * 0.35, n),
      m.setFromEuler(h.set(0, s(0, Math.PI * 2), s(-0.12, 0.12))),
      v.set(r / 2, i, i),
      b.setMatrixAt(e, p.compose(_, m, v));
    let a = Math.random() < 0.3,
      o = s(0.7, 1.2);
    b.setColorAt(
      e,
      a
        ? y.setRGB(0.36 * o, 0.34 * o, 0.28 * o)
        : y.setRGB(0.19 * o, 0.14 * o, 0.08 * o),
    );
  }
  o.add(b);
  let S = new g({
      color: new E().setRGB(0.62, 0.66, 0.7),
      roughness: 0.22,
      metalness: 0.15,
      side: 2,
    }),
    C = new e(new ae(1, 8).rotateX(-Math.PI / 2), S, t.scales);
  for (let e = 0; e < t.scales; e++) {
    let [t, n] = f(),
      r = 0.001 + 0.002 * Math.random() ** 1.5;
    _.set(t, I(t, n) + 7e-4, n),
      m.setFromEuler(h.set(s(-0.3, 0.3), s(0, Math.PI * 2), s(-0.3, 0.3))),
      v.set(r, r, r * s(0.7, 1)),
      C.setMatrixAt(e, p.compose(_, m, v));
  }
  return o.add(C), o;
}
var hn = {
    light: { ja: `光`, en: `Light` },
    water: { ja: `水の中`, en: `In the water` },
    glass: { ja: `ガラス`, en: `Glass` },
    floor: { ja: `底`, en: `Bottom` },
  },
  gn = [
    { ja: `あり`, en: `On` },
    { ja: `なし`, en: `Off` },
  ],
  _n = [
    {
      id: `shafts`,
      group: `light`,
      ja: `光の筋`,
      en: `Light shafts`,
      dja: `水面から差し込む照明の光の筋`,
      den: `Beams of the tank light coming down through the surface`,
      steps: gn,
    },
    {
      id: `net`,
      group: `light`,
      ja: `水面の光の網目`,
      en: `Surface light pattern`,
      dja: `水面の揺らぎで、砂・石・流木・水草・魚に映る光の網目と波の影`,
      den: `The rippling net of light and wave shadows on the sand, stones, wood, plants and fish`,
      steps: gn,
    },
    {
      id: `drift`,
      group: `water`,
      ja: `細かい粒`,
      en: `Fine particles`,
      dja: `ほこりのような小さな点が、流れに乗って漂う`,
      den: `Dust-like specks drifting with the current`,
    },
    {
      id: `flakes`,
      group: `water`,
      ja: `流れるゴミ`,
      en: `Drifting debris`,
      dja: `葉や藻のかけらが、くるくる回りながら流れる`,
      den: `Bits of leaves and algae tumbling downstream`,
    },
    {
      id: `grains`,
      group: `water`,
      ja: `舞い上がる砂`,
      en: `Swirling sand`,
      dja: `底の流れや魚の尾で、砂の粒が跳ねて舞う`,
      den: `Sand grains kicked up by the current and fish`,
    },
    {
      id: `murk`,
      group: `water`,
      ja: `濁り`,
      en: `Murky water`,
      dja: `水に浮いた細かい物で、遠くが白っぽくかすみ、光の筋が濃くなる`,
      den: `Suspended matter hazes the far side and thickens the light shafts`,
    },
    {
      id: `air`,
      group: `water`,
      ja: `泡（エアレーション）`,
      en: `Air bubbles`,
      dja: `右奥のエアストーンから泡が上がり、水面に残る。ゴミは泡で回る流れに乗る`,
      den: `An air stone at the back right; foam on the surface; debris circulates with it`,
    },
    {
      id: `algae`,
      group: `glass`,
      ja: `コケ`,
      en: `Algae`,
      dja: `砂の際・四隅・水面の下に茶色と緑のコケ。正面は真ん中を拭いてある`,
      den: `Brown and green film along the sand, corners and waterline; the front is wiped in the middle`,
    },
    {
      id: `crust`,
      group: `glass`,
      ja: `水あか`,
      en: `Lime scale`,
      dja: `水面より上のガラスに、白い塩の線と垂れた跡`,
      den: `White salt line and drips above the waterline`,
    },
    {
      id: `scratch`,
      group: `glass`,
      ja: `傷`,
      en: `Scratches`,
      dja: `スポンジで拭いた細かい傷が、照明の光で光る`,
      den: `Fine wiping scratches that catch the tank light`,
      steps: [
        { ja: `なし`, en: `None` },
        { ja: `ごく少し`, en: `Faint` },
        { ja: `少し`, en: `Some` },
        { ja: `ふつう`, en: `Normal` },
        { ja: `多い`, en: `Lots` },
      ],
      vals: [0, 4, 1, 2, 3],
    },
    {
      id: `mist`,
      group: `glass`,
      ja: `結露（曇り）`,
      en: `Condensation`,
      dja: `冷たい水に冷やされたガラスが白く曇る。底と四隅に多い`,
      den: `Cold water fogs the glass, most at the bottom and corners`,
    },
    {
      id: `mulm`,
      group: `floor`,
      ja: `砂の汚れ`,
      en: `Dirty sand`,
      dja: `壁の際やくぼみに、茶色いくずとコケがたまる`,
      den: `Brown mulm and algae collect along the walls and in hollows`,
    },
    {
      id: `litter`,
      group: `floor`,
      ja: `ふん・うろこ`,
      en: `Droppings & scales`,
      dja: `砂の上に魚のふんと、光るうろこが落ちている`,
      den: `Fish droppings and shiny scales lying on the sand`,
    },
  ],
  vn = [
    { ja: `なし`, en: `None` },
    { ja: `少し`, en: `Some` },
    { ja: `ふつう`, en: `Normal` },
    { ja: `多い`, en: `Lots` },
  ],
  yn = [0, 0.35, 1, 2],
  W = [0, 0.45, 1, 1.7, 0.18],
  bn = (e, t) =>
    typeof e == `number` && isFinite(e)
      ? Math.max(0, Math.min(t === `scratch` ? 4 : 3, Math.round(e)))
      : 0,
  G = { x: 0.6, z: -0.13, len: 0.15, amount: 1 },
  xn = {
    k: 0.9,
    color: [0.07, 0.118, 0.118],
    shaft: { strength: 0.05, floor: 0.38, soft: 0.7 },
  },
  Sn = 0.02;
function Cn(e, t, n) {
  let { w: i, water: a } = F,
    o = r.smoothstep,
    s = jt,
    c = e.y - n,
    l = s.flowBottom + (s.flowMid - s.flowBottom) * o(c, 0.03, 0.15);
  (l *= 1 + 0.1 * o(e.y, a - 0.2, a - 0.02)),
    (l *=
      1 +
      0.35 *
        (1 - o(e.x, -i / 2, -i / 2 + 0.25)) *
        Math.exp(-(((e.y - (a - 0.2)) / 0.12) ** 2)));
  let u = o(e.x, i / 2 - 0.3, i / 2 - 0.02);
  return t.set(l * (1 - 0.75 * u), -l * 0.5 * u * o(e.y, n + 0.05, a - 0.1), 0);
}
var wn = r.smoothstep,
  Tn = r.clamp;
function En(e, t, n) {
  let { w: r, water: i } = F,
    a = Math.max(0.2, i - n),
    o = Tn((e.y - n) / a, 0, 1),
    s = e.x < G.x,
    c = s ? G.x + r / 2 : r / 2 - G.x,
    l = Tn((s ? e.x + r / 2 : r / 2 - e.x) / c, 0, 1),
    u = s ? 0.06 : 0.035,
    d = Math.sin(Math.PI * l),
    f = Math.cos(Math.PI * l),
    p = (s ? 1 : -1) * u * d * Math.cos(Math.PI * o),
    m = -u * (a / c) * f * Math.sin(Math.PI * o),
    h = 0,
    g = e.x - G.x,
    _ = e.z - G.z,
    v = g * g + _ * _;
  m +=
    0.2 * Math.exp(-v / (0.05 * 0.05)) * wn(o, 0.02, 0.2) * (1 - wn(o, 0.9, 1));
  let y = Math.sqrt(v) + 1e-4,
    b =
      0.09 *
      Math.exp(-v / (0.2 * 0.2)) *
      wn(o, 0.82, 0.97) *
      Math.min(1, y / 0.04);
  return (p += (g / y) * b), (h += (_ / y) * b), t.set(p, m, h);
}
function Dn(e) {
  e.traverse((e) => {
    let t = e;
    t.geometry?.dispose();
    let n = Array.isArray(t.material)
      ? t.material
      : t.material
        ? [t.material]
        : [];
    for (let e of n) {
      for (let t of Object.values(e)) t instanceof se && t.dispose();
      e.dispose();
    }
  });
}
var On = {
    drift: 0,
    flakes: 0,
    grains: 0,
    murk: 0,
    air: 0,
    algae: 0,
    crust: 0,
    scratch: 0,
    mist: 0,
    mulm: 0,
    litter: 0,
    shafts: 0,
    net: 0,
  },
  kn = class {
    env;
    look = {};
    levels = { ...On };
    drift = null;
    debris = null;
    air = null;
    glass = null;
    litter = null;
    mulm = null;
    clear;
    surf;
    shade = { net: Ae.net.value, wave: Ae.wave.value };
    constructor(e) {
      this.env = e;
      let t = e.waterFx.mat.uniforms;
      (this.clear = {
        absorb: t.uAbsorb.value.clone(),
        scatter: t.uScatter.value.clone(),
        shaft: {
          strength: R.strength.value,
          floor: R.floor.value,
          soft: R.soft.value,
        },
      }),
        (this.surf = e.tank.surface.material.uniforms);
    }
    get current() {
      return this.levels;
    }
    set(e) {
      let t = { ...On };
      for (let n of Object.keys(On)) t[n] = bn(e[n], n);
      let n = this.levels;
      this.levels = t;
      let r = this.env,
        i = t.air > 0 != n.air > 0;
      if (
        ((t.drift !== n.drift || i) &&
          ((this.drift &&=
            (r.scene.remove(this.drift),
            this.drift.geometry.dispose(),
            this.drift.material.dispose(),
            null)),
          t.drift > 0 &&
            ((this.drift = Mt(
              r.focus,
              r.time,
              r.px,
              r.key,
              t.air > 0 ? Sn : jt.flowMid,
              0.1,
              yn[t.drift],
            )),
            r.scene.add(this.drift))),
        (t.flakes !== n.flakes || t.grains !== n.grains) &&
          ((this.debris &&=
            (r.scene.remove(this.debris.points),
            this.debris.points.geometry.dispose(),
            this.debris.material.dispose(),
            null)),
          t.flakes + t.grains > 0))
      ) {
        let e = { flakes: kt.flakes, grains: kt.grains };
        (kt.flakes = Math.max(1, Math.round(e.flakes * yn[t.flakes]))),
          (kt.grains = Math.max(1, Math.round(e.grains * yn[t.grains])));
        let n = { at: (e, t) => r.floor(e, t) },
          i = { at: (e, t) => Ne(e, t) },
          a = (e, t, n) => (this.levels.air > 0 ? En(e, t, n) : Cn(e, t, n));
        try {
          this.debris = Nt(r.focus, r.time, r.px, r.key, a, n, i, {
            flakeCols: this.look.flakeCols,
          });
        } finally {
          (kt.flakes = e.flakes), (kt.grains = e.grains);
        }
        r.scene.add(this.debris.points);
      }
      (t.murk !== n.murk || t.shafts !== n.shafts) && this.applyMurk(),
        t.net !== n.net &&
          ((Ae.net.value = t.net ? 0 : this.shade.net),
          (Ae.wave.value = t.net ? 0 : this.shade.wave)),
        t.air !== n.air && this.buildAir(),
        (t.algae !== n.algae ||
          t.crust !== n.crust ||
          t.scratch !== n.scratch ||
          t.mist !== n.mist) &&
          this.applyGlass(!1),
        t.mulm !== n.mulm &&
          (t.mulm > 0 &&
            !this.mulm &&
            ((this.mulm = { value: 0 }), pn(r.tank.sand.material, this.mulm)),
          this.mulm && (this.mulm.value = W[t.mulm])),
        t.litter !== n.litter && this.buildLitter();
    }
    regrounded() {
      this.air && this.buildAir(),
        this.litter && this.buildLitter(),
        this.glass && this.applyGlass(!0);
    }
    applyMurk() {
      let e = this.env.waterFx.mat.uniforms,
        t = W[this.levels.murk],
        n = this.clear,
        i = xn.k * t;
      e.uAbsorb.value.set(
        n.absorb.x + i,
        n.absorb.y + i,
        n.absorb.z + i * 0.95,
      );
      let a = Math.min(1, t);
      e.uScatter.value.copy(n.scatter).lerp(new E().setRGB(...xn.color), a),
        (R.strength.value = r.lerp(n.shaft.strength, xn.shaft.strength, a)),
        (R.floor.value = r.lerp(n.shaft.floor, xn.shaft.floor, a)),
        (R.soft.value = r.lerp(n.shaft.soft, xn.shaft.soft, a)),
        this.levels.shafts && (R.strength.value = 0);
    }
    buildAir() {
      let e = this.env;
      this.air &&= (e.scene.remove(this.air.group), Dn(this.air.group), null);
      let t = this.surf.uBoil.value,
        n = W[this.levels.air];
      n > 0
        ? ((this.air = on(
            [{ ...G, amount: n }],
            e.focus,
            e.time,
            e.px,
            e.key,
            e.renderer,
            e.camera,
          )),
          e.scene.add(this.air.group),
          t.set(G.x, G.z, 0.16, Math.min(1.3, n)))
        : (t.w = 0),
        (e.renderer.shadowMap.needsUpdate = !0);
    }
    applyGlass(e) {
      let t = this.env,
        n = this.levels,
        r = n.algae + n.crust + n.scratch + n.mist > 0;
      if (
        (e &&
          this.glass &&
          (t.composer.removePass(this.glass),
          this.glass.dispose(),
          (this.glass = null)),
        r && !this.glass)
      ) {
        this.glass = new fn(
          t.renderer,
          t.camera,
          t.scenePass.rt.depthTexture,
          t.waterFx,
          t.key,
        );
        let e = t.renderer.getDrawingBufferSize(new b());
        this.glass.setSize(e.x, e.y),
          t.composer.insertPass(
            this.glass,
            t.composer.passes.indexOf(t.waterFx) + 1,
          );
      }
      this.glass && (this.glass.enabled = r),
        (U.algae.value = W[n.algae]),
        (U.crust.value = W[n.crust]),
        (U.scratch.value = W[n.scratch]),
        (U.mist.value = W[n.mist]);
    }
    buildLitter() {
      let e = this.env;
      this.litter &&= (e.scene.remove(this.litter), Dn(this.litter), null);
      let t = W[this.levels.litter];
      if (t > 0) {
        let n = t * (Pe.particles < 1 ? 0.45 : 1);
        (this.litter = mn({
          feces: Math.round(190 * n),
          scales: Math.round(380 * n),
        })),
          e.scene.add(this.litter);
      }
    }
    update(e, t, n, r) {
      this.debris?.update(e, t, n, r),
        this.air && (this.air.update(n), (this.surf.uTime.value = t));
    }
  },
  An = new Map();
async function jn(e, t, n, r, i, a = !1) {
  let o = [],
    c = await Promise.all(
      Ft.map((r) =>
        fetch(i ? i(r.name) : `${e}driftwood/lite/${t}_${r.name}${n}.avif`)
          .then((e) => (e.ok ? e.blob() : Promise.reject(Error(e.statusText))))
          .then((e) => createImageBitmap(e)),
      ),
    ),
    l = c[0].width,
    u = c[0].height,
    d = new Uint8Array(l * u * 4 * c.length),
    f = document.createElement(`canvas`);
  (f.width = l), (f.height = u);
  let p = f.getContext(`2d`, { willReadFrequently: !0 });
  c.forEach((e, t) => {
    p.clearRect(0, 0, l, u),
      p.save(),
      p.translate(0, u),
      p.scale(1, -1),
      p.drawImage(e, 0, 0, l, u),
      p.restore(),
      d.set(p.getImageData(0, 0, l, u).data, t * l * u * 4),
      a &&
        (p.clearRect(0, 0, l, u),
        p.drawImage(e, 0, 0, l, u),
        o.push(p.getImageData(0, 0, l, u)));
  });
  let h = new s(d, l, u, c.length);
  (h.colorSpace = r ? m : ``),
    (h.minFilter = ne),
    (h.magFilter = M),
    (h.generateMipmaps = !0),
    (h.anisotropy = 8),
    (h.needsUpdate = !0);
  let g = null;
  if (r) {
    let e = c[Ft.findIndex((e) => e.name === `f`)];
    (f.width = 128),
      (f.height = Math.round((128 * e.height) / e.width)),
      p.drawImage(e, 0, 0, f.width, f.height);
    let t = p.getImageData(0, 0, f.width, f.height).data,
      n = [0, 0, 0],
      r = 0;
    for (let e = 0; e < t.length; e += 4)
      if (!(t[e] + t[e + 1] + t[e + 2] < 30)) {
        for (let r = 0; r < 3; r++) n[r] += t[e + r];
        r++;
      }
    g = new E().setRGB(
      (n[0] / r / 255) * 0.75,
      (n[1] / r / 255) * 0.75,
      (n[2] / r / 255) * 0.75,
      m,
    );
  }
  return { tex: h, hidden: g, kept: o };
}
function Mn(e) {
  return Ft.map((t) => {
    let n = e.find((e) => e.name === t.name),
      r = new ve(n.l, n.r, n.t, n.b, 0.01, 4);
    return (
      r.position.copy(t.dir).multiplyScalar(2),
      r.up.copy(t.up),
      r.lookAt(0, 0, 0),
      r.updateMatrixWorld(!0),
      r.updateProjectionMatrix(),
      r
    );
  });
}
function Nn(e, t, n, r) {
  let i = An.get(n);
  return (
    i ||
    ((i = (async () => {
      let [i, a, o, s] = await Promise.all([
          fetch(`${e}driftwood/lite/${n}.stq`).then((e) => e.arrayBuffer()),
          fetch(`${e}driftwood/lite/${n}_cams.json`).then((e) => e.json()),
          jn(e, n, ``, !0),
          jn(e, n, `_n`, !1),
        ]),
        c = await Pt(i),
        l = Rt(c),
        u = Mn(a);
      return (
        Lt(t, l, u),
        Bt(
          l,
          u,
          u.map(() => null),
          0,
        ),
        {
          g: l,
          mat: It(u, o.tex, s.tex, {
            gain: r.gain,
            time: r.time,
            caustics: !0,
            aoAlbedo: 0.8,
            hidden: o.hidden ?? void 0,
          }),
        }
      );
    })()),
    An.set(n, i),
    i)
  );
}
var K = 96,
  q = 24,
  Pn = 0.04,
  Fn = new w({
    uniforms: { uLo: { value: 0 }, uRange: { value: 1 } },
    vertexShader: `
    varying float vY;
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.0);
      vY = w.y;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,
    fragmentShader: `
    uniform float uLo; uniform float uRange;
    varying float vY;
    void main() {
      float t = clamp((vY - uLo) / uRange, 0.0, 1.0) * 65535.0;
      float hi = floor(t / 256.0);
      gl_FragColor = vec4(hi / 255.0, (t - hi * 256.0) / 255.0, 0.0, 1.0);
    }`,
    side: 2,
  }),
  In = null,
  J = new ve(-1, 1, 1, -1, 0.001, 2),
  Ln = new f(),
  Rn = new Uint8Array(36864);
function zn() {
  let e = new d(1, 1, 23, 23);
  e.rotateX(-Math.PI / 2);
  let t = new i(new Uint8Array(36864), K, K, pe);
  t.magFilter = t.minFilter = M;
  let n = new o({
      color: 0,
      transparent: !0,
      alphaMap: t,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    }),
    r = new c(e, n);
  return (
    (r.matrixAutoUpdate = !1),
    (r.castShadow = r.receiveShadow = !1),
    (r.userData.noPick = !0),
    (r.raycast = () => {}),
    (r.renderOrder = 1),
    r
  );
}
function Bn(e, t, n, r) {
  r.updateMatrixWorld(!0),
    n.geometry.boundingBox ?? n.geometry.computeBoundingBox();
  let i = n.geometry.boundingBox.clone().applyMatrix4(n.matrixWorld),
    o = i.min.x - Pn,
    s = i.max.x + Pn,
    l = i.min.z - Pn,
    u = i.max.z + Pn,
    d = s - o,
    f = u - l,
    p = new Float32Array(576);
  for (let e = 0; e < q; e++)
    for (let t = 0; t < q; t++)
      p[e * q + t] = I(o + (t / 23) * d, l + (e / 23) * f);
  let m = (e, t) => {
      let n = Math.min(22.999, Math.max(0, e * 23)),
        r = Math.min(22.999, Math.max(0, t * 23)),
        i = Math.floor(n),
        a = Math.floor(r),
        o = n - i,
        s = r - a,
        c = a * q + i;
      return (
        (p[c] * (1 - o) + p[c + 1] * o) * (1 - s) +
        (p[c + q] * (1 - o) + p[c + q + 1] * o) * s
      );
    },
    h = i.min.y - 0.01,
    g = Math.max(0.05, i.max.y - h);
  (J.left = -d / 2),
    (J.right = d / 2),
    (J.bottom = -f / 2),
    (J.top = f / 2),
    (J.near = 0.001),
    (J.far = g + 0.1),
    J.position.set((o + s) / 2, h - 0.05, (l + u) / 2),
    J.up.set(0, 0, 1),
    J.lookAt(J.position.x, J.position.y + 1, J.position.z),
    J.updateProjectionMatrix(),
    J.updateMatrixWorld(!0),
    (Fn.uniforms.uLo.value = h),
    (Fn.uniforms.uRange.value = g),
    (In ??= new a(K, K, { depthBuffer: !0 }));
  let _ = new c(n.geometry, Fn);
  (_.matrixAutoUpdate = !1),
    _.matrix.copy(n.matrixWorld),
    _.matrixWorld.copy(n.matrixWorld),
    Ln.add(_);
  let v = e.getRenderTarget(),
    y = e.getClearColor(new E()),
    b = e.getClearAlpha();
  e.setRenderTarget(In),
    e.setClearColor(0, 0),
    e.clear(),
    e.render(Ln, J),
    e.readRenderTargetPixels(In, 0, 0, K, K, Rn),
    e.setRenderTarget(v),
    e.setClearColor(y, b),
    Ln.remove(_);
  let S = new Float32Array(9216);
  for (let e = 0; e < K; e++)
    for (let t = 0; t < K; t++) {
      let n = (e * K + t) * 4;
      if (Rn[n + 3] < 128) continue;
      let r = h + ((Rn[n] * 256 + Rn[n + 1]) / 65535) * g,
        i = Math.max(0, r - m((t + 0.5) / K, (e + 0.5) / K));
      S[e * K + t] = Math.exp(-i / 0.012);
    }
  let C = Math.max(1, Math.round((0.015 / d) * K)),
    w = new Float32Array(9216);
  for (let e = 0; e < 2; e++) {
    for (let e = 0; e < K; e++)
      for (let t = 0; t < K; t++) {
        let n = 0;
        for (let r = -C; r <= C; r++)
          n += S[e * K + Math.min(95, Math.max(0, t + r))];
        w[e * K + t] = n / (2 * C + 1);
      }
    for (let e = 0; e < K; e++)
      for (let t = 0; t < K; t++) {
        let n = 0;
        for (let r = -C; r <= C; r++)
          n += w[Math.min(95, Math.max(0, e + r)) * K + t];
        S[e * K + t] = n / (2 * C + 1);
      }
  }
  let T = t.material.alphaMap,
    D = T.image.data;
  for (let e = 0; e < K; e++)
    for (let t = 0; t < K; t++) {
      let n = Math.min(t, e, 95 - t, 95 - e) / 4,
        r = Math.min(1, S[e * K + t] * 1.6) * 0.6 * Math.min(1, n),
        i = (e * K + t) * 4;
      (D[i] = D[i + 1] = D[i + 2] = Math.round(r * 255)), (D[i + 3] = 255);
    }
  T.needsUpdate = !0;
  let O = t.geometry.attributes.position,
    k = t.geometry.attributes.uv;
  for (let e = 0; e < O.count; e++) {
    let t = e % q,
      n = Math.floor(e / q);
    O.setXYZ(e, o + (t / 23) * d, p[n * q + t] + 0.0015, l + (n / 23) * f),
      k.setXY(e, t / 23, n / 23);
  }
  (O.needsUpdate = !0),
    (k.needsUpdate = !0),
    t.geometry.computeBoundingSphere(),
    t.matrix.copy(t.parent ? t.parent.matrixWorld : new x()).invert(),
    (t.matrixWorldNeedsUpdate = !0);
}
var Vn = 3,
  Hn = 629 / 1024,
  Un = 2,
  Wn = 0.04;
function Gn() {
  let e = [],
    t = [],
    n = [];
  for (let [r, i] of [
    [Vn, 0],
    [2, 0.9],
    [1, 2.5],
  ]) {
    let a = t.length,
      o = e.length / 3;
    for (let t = 0; t <= r; t++) for (let n of [-1, 1]) e.push(n, t / r, r);
    for (let e = 0; e < r; e++) {
      let n = o + e * 2;
      t.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
    }
    n.push({ start: a, count: t.length - a, from: i });
  }
  return { position: new ge(e, 3), index: new k(t, 1), lods: n };
}
var Kn = `
attribute vec4 iA; // 付け根（x, y, z）・見える長さ（m）
attribute vec4 iB; // 伸びる向き・乱数の種
attribute vec4 iC; // かたまりの表面の向き・暗さ（0 = 奥 〜 1 = 外）
${wt(Un, Wn)}
vec3 mossDir(float tm, float curl, vec3 ax, vec3 bd) {
  float th = curl * pow(tm, 1.3);
  return ax * cos(th) + bd * sin(th);
}
`;
function qn(e) {
  return `
  float side = position.x; float t = position.y;
  // この型の節の数（遠くの型ほど少ない）
  float S = position.z;
  float sd0 = iB.w * 7919.0;
  float r0 = lh(sd0), r1 = lh(sd0 + 1.37), r2 = lh(sd0 + 2.91), r3 = lh(sd0 + 4.13), r4 = lh(sd0 + 5.71), r5 = lh(sd0 + 7.33), r6 = lh(sd0 + 8.97);
  vec3 ax = normalize(iB.xyz);
  // 写真のどこを使うか：6 割は上の方だけ（細い枝先）。2 割は茎のまわりの細い帯だけ（1 本だけの細い糸のような小枝）
  float v0 = r0 < 0.6 ? mix(0.25, 0.6, r1) : mix(0.0, 0.12, r1);
  float uw = r4 > 0.8 ? 0.32 : 1.0;
  // 遠くの区画で間引いた小枝の分、残りを少し大きくする（覆う面積を全部取り戻すと、重なりの塗る手間が減らないので控えめに）
  float L = iA.w * pow(liteThin(distance(uCam, iA.xyz)), -0.3);
  float W = L / (1.0 - v0) * ${Hn.toFixed(4)} * uw;
  // 曲がる向き：重さで下へ垂れる分と、ばらばらな巻き。横へ伸びる小枝ほど垂れる
  vec3 rnd = normalize(vec3(r2 - 0.5, r3 - 0.5, r4 - 0.5) + 1e-4);
  vec3 down = vec3(0.0, -1.0, 0.0);
  vec3 bd = (down - ax * dot(ax, down)) * 0.8 + (rnd - ax * dot(rnd, ax)) * 0.7;
  float bl = length(bd);
  bd = bl > 1e-4 ? bd / bl : normalize(cross(ax, vec3(0.31, 0.0, 0.95)));
  float curl = mix(0.15, 0.85, r5) * (0.6 + 0.6 * (1.0 - max(ax.y, 0.0)));
  float row = floor(t * S + 0.5);
  vec3 p = iA.xyz;
  for (int k = 0; k < ${Vn}; k++) {
    // 途中で抜けるループにすると、D3D の上の WebGL で頂点の計算が何十倍も遅くなったので、いつも同じ回数回して足す・足さないを掛け算で
    p += mossDir((float(k) + 0.5) / S, curl, ax, bd) * (L / S) * step(float(k) + 0.5, row);
  }
  vec3 tng = mossDir(t, curl, ax, bd);
  // 揺れ（先ほど大きく。小さく、ゆっくり）
  float ph = dot(iA.xyz, vec3(7.0, 3.0, 5.0)) + r6 * 3.0;
  liteSway = vec3(sin(uTime * 0.8 + ph), 0.25 * sin(uTime * 1.3 + ph * 1.7), cos(uTime * 0.6 + ph * 1.3)) * (L * 0.06 * pow(t, 1.5) * uSway);
  // 板は軸のまわりでカメラの方へ回る（3 割は小枝ごとの決まった向きへ寄せる）
  vec3 toC = normalize(uCam - p);
  vec3 sdv = cross(tng, toC);
  float sl = length(sdv);
  sdv = sl > 1e-4 ? sdv / sl : normalize(cross(tng, vec3(0.31, 0.0, 0.95)));
  vec3 rs = normalize(cross(tng, rnd) + 1e-4);
  if (dot(rs, sdv) < 0.0) rs = -rs;
  sdv = normalize(mix(sdv, rs, 0.3));
  liteP = p + sdv * (side * W * 0.5);
  // 写真の茎は横の 0.45 の所
  float u = r6 > 0.5 ? -side : side;
  vLiteUv = vec2(uw < 1.0 ? 0.45 + u * 0.5 * uw : 0.5 + u * 0.5, mix(v0, 1.0, t));
  // 光はかたまりの表面の向きで（板の向きは少しだけ）
  vec3 cn = normalize(cross(sdv, tng));
  liteN = normalize(cn * 0.35 + iC.xyz * 0.65);
  // 色：写真の明るい黄緑を水の中のモスの緑に。小枝ごとのむら、外の新しい先は明るく、1 割は古く茶色がかる
  vec3 c = vec3(0.4, 0.66, 0.24) * mix(0.4, 0.68, r2);
  if (r3 > 0.9) c *= vec3(1.1, 0.85, 0.55);
  c *= mix(0.72, 1.08, t) * mix(0.85, 1.12, iC.w);
  vCol = c * ${e.toFixed(3)};
  vAO = iC.w * mix(0.6, 1.0, t);
  vCov = 1.0;
  `;
}
var Jn = class {
  object;
  field;
  constructor(e, t, n = {}) {
    let r = Tt(
      e,
      { head: Kn, body: qn(n.bright ?? 1) },
      { key: `moss`, map: t, roughness: 0.65, trans: 0.6, specular: 0.25 },
    );
    (this.field = new Et(
      Gn(),
      [`iA`, `iB`, `iC`],
      r.material,
      { reach: 0.05, chunk: 0.35, thinFrom: Un, thinMin: Wn },
      r,
    )),
      (this.object = this.field.object),
      (this.object.name = `lite-moss`);
  }
  get count() {
    return this.field.count;
  }
  add(e) {
    let t = z(e.seed ?? 6),
      i = e.radius,
      a = e.thick ?? i * 0.32,
      o = (e.seed ?? 6) * 3.7,
      s = e.spots.filter((t) => t.p.distanceTo(e.center) < i * 1.35);
    if (!s.length) return 0;
    let c = e.count ?? Math.round(380 * (i / 0.04) ** 2 + (i / 0.04) * 220),
      l = new n(),
      u = new n(),
      d = new n(),
      f = new n(),
      p = 0;
    for (let n = 0; p < c && n < c * 20; n++) {
      let n = s[Math.floor(t() * s.length)],
        c = i * (0.75 + 0.45 * mt(n.p.x * 30 + o, n.p.y * 30, n.p.z * 30)),
        m = n.p.distanceTo(e.center) / c,
        h = m >= 1;
      if (h && (m > 1.3 || t() > 0.08)) continue;
      let g = h ? 0 : (1 - m * m) ** 0.6;
      if (!h && t() > 0.3 + 0.7 * g) continue;
      let _ =
          a * g * (0.45 + 1.1 * mt(n.p.x * 45 + o, n.p.y * 45 + 3, n.p.z * 45)),
        v = !h && t() < 0.22,
        y = h ? 0.001 : v ? _ * t.range(0.1, 0.6) : _ * t.range(0.62, 1);
      f.copy(n.p).addScaledVector(n.n, y),
        l.copy(n.p).sub(e.center),
        l.addScaledVector(n.n, -l.dot(n.n)),
        l.lengthSq() > 1e-10 && l.normalize(),
        u
          .copy(n.n)
          .addScaledVector(l, (a / i) * Math.min(m, 1.2) * 2.2)
          .normalize();
      let b = vt(u).applyAxisAngle(u, t() * Math.PI * 2),
        x = h ? t.range(0.05, 0.3) : v ? t.range(0.1, 0.8) : t.range(0.35, 1);
      d.copy(u).multiplyScalar(x).addScaledVector(b, t.range(0.45, 1.1)),
        m > 0.7 && (d.y -= t() * 0.35),
        d.normalize();
      let S = h
          ? t.range(0.007, 0.014)
          : v
            ? t.range(0.008, 0.016)
            : t.range(0.009, 0.022) * (0.75 + 0.35 * g),
        C = h
          ? 0.85
          : v
            ? t.range(0.3, 0.55)
            : r.lerp(0.55, 1, y / Math.max(_, 1e-5)) * (0.88 + 0.12 * g);
      this.field.push(f.x, f.y, f.z, S, d.x, d.y, d.z, t(), u.x, u.y, u.z, C),
        p++;
    }
    return p;
  }
  commit() {
    this.field.commit();
  }
  clear() {
    this.field.clear();
  }
};
function Yn(e, t, r, i, a = 1, o = -0.35) {
  let s = z(a);
  e.updateWorldMatrix(!0, !1);
  let c = e.geometry,
    l = c.getAttribute(`position`),
    u = c.index,
    d = u ? u.count / 3 : l.count / 3,
    f = new n(),
    p = new n(),
    m = new n(),
    h = new n(),
    g = [],
    _ = [],
    v = [],
    y = 0,
    b = (r * 1.4) ** 2,
    x = (e) => (u ? u.getX(e) : e);
  for (let n = 0; n < d; n++) {
    if (
      (f.fromBufferAttribute(l, x(n * 3)).applyMatrix4(e.matrixWorld),
      f.distanceToSquared(t) > b)
    )
      continue;
    p.fromBufferAttribute(l, x(n * 3 + 1)).applyMatrix4(e.matrixWorld),
      m.fromBufferAttribute(l, x(n * 3 + 2)).applyMatrix4(e.matrixWorld),
      h.subVectors(p, f).cross(m.clone().sub(f));
    let r = h.length() / 2;
    r <= 0 ||
      h.y / (r * 2) < o ||
      ((y += r), g.push(n), _.push(y), v.push(f.clone(), p.clone(), m.clone()));
  }
  let S = [];
  if (!g.length) return S;
  for (let e = 0; e < i; e++) {
    let e = s() * y,
      t = 0,
      n = _.length - 1;
    for (; t < n; ) {
      let r = (t + n) >> 1;
      _[r] < e ? (t = r + 1) : (n = r);
    }
    let [r, i, a] = [v[t * 3], v[t * 3 + 1], v[t * 3 + 2]],
      o = s(),
      c = s();
    o + c > 1 && ((o = 1 - o), (c = 1 - c));
    let l = r
        .clone()
        .addScaledVector(i.clone().sub(r), o)
        .addScaledVector(a.clone().sub(r), c),
      u = i.clone().sub(r).cross(a.clone().sub(r)).normalize();
    S.push({ p: l, n: u });
  }
  return S;
}
var Xn = {
    hc: {
      kind: `carpet`,
      leaf: `lf_carpet`,
      h: 0.012,
      color: [0.3, 0.62, 0.2],
    },
    montecarlo: {
      kind: `carpet`,
      leaf: `lf_carpet`,
      h: 0.022,
      color: [0.36, 0.64, 0.22],
      scale: 1.6,
    },
    hair: {
      kind: `hairgrass`,
      leaf: `blade`,
      h: 0.06,
      color: [0.34, 0.58, 0.18],
    },
    ludwigia: {
      kind: `stem`,
      leaf: `lf_ludwigia`,
      h: 0.16,
      color: [0.45, 0.12, 0.1],
      tip: [0.62, 0.12, 0.1],
      leafSize: 1.5,
    },
    hygro: {
      kind: `stem`,
      leaf: `lf_green`,
      h: 0.19,
      color: [0.4, 0.62, 0.2],
      tip: [0.55, 0.72, 0.3],
      leafSize: 1.4,
    },
    crypt: {
      kind: `rosette`,
      leaf: `lf_crypt`,
      h: 0.1,
      color: [0.24, 0.22, 0.12],
    },
  },
  Zn = `
attribute vec4 aLeaf;
varying vec4 vLeaf;
varying vec2 vLUv;
uniform float uTime;
uniform vec3 uTankMin;
uniform vec3 uTankMax;
`,
  Qn = `
vLeaf = aLeaf; vLUv = uv;
{
  float ph = aLeaf.w;
  vec3 wp0 = transformed;
  #ifdef USE_INSTANCING
  wp0 = (instanceMatrix * vec4(transformed, 1.0)).xyz;
  #endif
  float s = sin(uTime * 1.25 + ph + wp0.x * 9.0) * 0.6 + sin(uTime * 2.3 + ph * 1.7 + wp0.z * 7.0) * 0.3 + 0.35;
  float k = aLeaf.z * aLeaf.z;
  transformed.x += s * k * 0.035;
  transformed.z += sin(uTime * 0.9 + ph * 2.3) * k * 0.014;
  transformed.y -= abs(s) * k * 0.008;
  mat4 M = modelMatrix;
  #ifdef USE_INSTANCING
  M = modelMatrix * instanceMatrix;
  #endif
  vec3 w = (M * vec4(transformed, 1.0)).xyz;
  vec3 wc = vec3(clamp(w.x, uTankMin.x + 0.003, uTankMax.x - 0.003), w.y, clamp(w.z, uTankMin.z + 0.003, uTankMax.z - 0.003));
  transformed += inverse(mat3(M)) * (wc - w);
}`,
  $n = new n(-F.w / 2, 0, -F.d / 2),
  er = new n(F.w / 2, F.h, F.d / 2);
function tr(e, t, n, r, i) {
  let a = new g({
    vertexColors: !0,
    roughness: 0.55,
    metalness: 0,
    side: 2,
    alphaTest: 0.45,
    alphaToCoverage: !0,
  });
  (a.onBeforeCompile = (a) => {
    (a.uniforms.uTime = r),
      (a.uniforms.uTankMin = { value: $n }),
      (a.uniforms.uTankMax = { value: er }),
      (a.uniforms.tLA = { value: e }),
      (a.uniforms.tLAA = { value: t }),
      (a.uniforms.tLB = { value: n }),
      (a.uniforms.uGain = i),
      (a.vertexShader = a.vertexShader
        .replace(
          `#include <common>`,
          `#include <common>
` + Zn,
        )
        .replace(
          `#include <begin_vertex>`,
          `#include <begin_vertex>
` + Qn,
        )),
      (a.fragmentShader = a.fragmentShader
        .replace(
          `#include <common>`,
          `#include <common>
uniform sampler2D tLA; uniform sampler2D tLAA; uniform sampler2D tLB; uniform float uGain; varying vec4 vLeaf; varying vec2 vLUv;`,
        )
        .replace(
          `#include <map_fragment>`,
          `
        vec4 lc;
        if (vLeaf.x > 0.5) lc = texture2D(tLB, vLUv);
        else lc = vec4(texture2D(tLA, vLUv).rgb, texture2D(tLAA, vLUv).r);
        float llum = dot(lc.rgb, vec3(0.3, 0.59, 0.11));
        // 色を付け直す種類：写真の明るさだけを使い、色は点の色（種類の色）
        vec3 lcol = mix(lc.rgb, vec3(llum) * 2.1, vLeaf.y);
        lcol = mix(vec3(dot(lcol, vec3(0.3, 0.59, 0.11))), lcol, 0.85);
        diffuseColor.rgb *= lcol * uGain;
        // 透けたふちをくっきり（どの距離でも、ぼやけた点々にしない）
        diffuseColor.a = clamp((lc.a - 0.45) / max(fwidth(lc.a), 1e-4) + 0.5, 0.0, 1.0);`,
        )
        .replace(
          `#include <lights_physical_pars_fragment>`,
          `#include <lights_physical_pars_fragment>
        // 裏から当たる光は、葉を通って濃い緑で表へ出る（光の向きを見ているほど強い）
        void RE_Direct_AquaLeaf( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
          RE_Direct_Physical( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
          float back = saturate( -dot( geometryNormal, directLight.direction ) );
          float view = 0.4 + 0.6 * pow( saturate( dot( geometryViewDir, -directLight.direction ) ), 2.0 );
          vec3 tc = material.diffuseColor * material.diffuseColor * 2.2 + material.diffuseColor * 0.15;
          reflectedLight.directDiffuse += directLight.color * back * view * 0.35 * tc;
        }
        #undef RE_Direct
        #define RE_Direct RE_Direct_AquaLeaf`,
        ));
  }),
    (a.customProgramCacheKey = () => `aqua-leaf-2`);
  let s = new _({ depthPacking: ee, side: 2 });
  (s.onBeforeCompile = (e) => {
    (e.uniforms.tLAA = { value: t }),
      (e.uniforms.tLB = { value: n }),
      (e.vertexShader = e.vertexShader
        .replace(
          `#include <common>`,
          `#include <common>
attribute vec4 aLeaf; varying vec4 vLeaf; varying vec2 vLUv;`,
        )
        .replace(
          `#include <begin_vertex>`,
          `#include <begin_vertex>
vLeaf = aLeaf; vLUv = uv;`,
        )),
      (e.fragmentShader = e.fragmentShader
        .replace(
          `#include <common>`,
          `#include <common>
uniform sampler2D tLAA; uniform sampler2D tLB; varying vec4 vLeaf; varying vec2 vLUv;`,
        )
        .replace(
          `#include <alphatest_fragment>`,
          `{ float a = vLeaf.x > 0.5 ? texture2D(tLB, vLUv).a : texture2D(tLAA, vLUv).r; if (a < 0.45) discard; }`,
        ));
  }),
    (s.customProgramCacheKey = () => `aqua-leaf-depth-2`),
    Oe(a, r);
  let c = new o({ side: 2 });
  (c.colorWrite = !1),
    (c.onBeforeCompile = (e) => {
      (e.uniforms.uTime = r),
        (e.uniforms.uTankMin = { value: $n }),
        (e.uniforms.uTankMax = { value: er }),
        (e.uniforms.tLAA = { value: t }),
        (e.uniforms.tLB = { value: n }),
        (e.vertexShader = e.vertexShader
          .replace(
            `#include <common>`,
            `#include <common>
` + Zn,
          )
          .replace(
            `#include <begin_vertex>`,
            `#include <begin_vertex>
` + Qn,
          )),
        (e.fragmentShader = e.fragmentShader
          .replace(
            `#include <common>`,
            `#include <common>
uniform sampler2D tLAA; uniform sampler2D tLB; varying vec4 vLeaf; varying vec2 vLUv;`,
          )
          .replace(
            `#include <alphatest_fragment>`,
            `{ float a = vLeaf.x > 0.5 ? texture2D(tLB, vLUv).a : texture2D(tLAA, vLUv).r; if (a < 0.45) discard; }`,
          ));
    }),
    (c.customProgramCacheKey = () => `aqua-leaf-pre-1`);
  let l = a.clone();
  return (
    (l.onBeforeCompile = a.onBeforeCompile),
    (l.customProgramCacheKey = () => `aqua-leaf-2-after`),
    (l.depthWrite = !1),
    (l.depthFunc = 3),
    (l.alphaToCoverage = !1),
    { m: a, depth: s, pre: c, after: l }
  );
}
var nr = new n(0, 1, 0),
  rr = (e) =>
    new n()
      .crossVectors(e, Math.abs(e.y) < 0.9 ? nr : new n(1, 0, 0))
      .normalize(),
  ir = (e) => new E().setRGB(e[0], e[1], e[2], m),
  Y = 256,
  X = 512,
  ar = {
    u0: 16 / Y,
    v0: 16 / X,
    u1: 16 / Y,
    v1: 16 / X,
    bu: 16 / Y,
    bv: 16 / X,
    aspect: 1,
  };
function or() {
  let e = document.createElement(`canvas`);
  (e.width = Y), (e.height = X);
  let t = e.getContext(`2d`),
    n = z(5);
  (t.fillStyle = `#fff`), t.fillRect(4, 4, 24, 24);
  let r = [];
  for (let e = 0; e < 10; e++) {
    let i = 40 + e * 16,
      a = t.createLinearGradient(0, 336, 0, 36);
    a.addColorStop(0, `rgba(120,170,70,1)`),
      a.addColorStop(1, `rgba(175,220,110,1)`),
      (t.fillStyle = a),
      t.beginPath(),
      t.moveTo(i + 1, 336),
      t.quadraticCurveTo(i + 2, 126, i + 5 + (n() - 0.5) * 3, 38),
      t.quadraticCurveTo(i + 10 - 2, 126, i + 10 - 1, 336),
      t.fill(),
      r.push({
        u0: i / Y,
        v0: 36 / X,
        u1: (i + 10) / Y,
        v1: 336 / X,
        bu: (i + 5) / Y,
        bv: 336 / X,
        aspect: 10 / 300,
      });
  }
  let i = new O(e);
  return (i.colorSpace = m), (i.anisotropy = 4), { tex: i, blades: r };
}
var sr = class {
  maxY;
  p = [];
  n = [];
  uv = [];
  c = [];
  l = [];
  i = [];
  v = 0;
  constructor(e = 1) {
    this.maxY = e;
  }
  leaf(e, t, i, a, o, s, c, l, u, d, f = 0, p = 1, m = 3, h = 0) {
    let g = new n().crossVectors(i, t).normalize(),
      _ = s;
    if (c && o.col) {
      let e = 0.3 * o.col[0] + 0.59 * o.col[1] + 0.11 * o.col[2];
      _ = s
        .clone()
        .multiplyScalar(r.clamp(0.42 / Math.max(e * 2.1, 0.05), 0.6, 3.5));
    }
    let v = a * o.aspect * p,
      y = (o.bu - o.u0) / Math.max(1e-6, o.u1 - o.u0),
      b = this.v,
      x = t.clone(),
      S = e.clone(),
      C = new n(),
      w = a / m;
    for (let e = 0; e <= m; e++) {
      let t = e / m,
        n = o.bv + (o.v0 - o.bv) * t;
      for (let e = 0; e <= 1; e++) {
        C.copy(S).addScaledVector(i, (e - y) * v), this.p.push(C.x, C.y, C.z);
        let r = g
          .clone()
          .addScaledVector(i, (e - 0.5) * 0.5)
          .normalize();
        this.n.push(r.x, r.y, r.z),
          this.uv.push(o.u0 + (o.u1 - o.u0) * e, 1 - n),
          this.c.push(_.r, _.g, _.b),
          this.l.push(h, c, l + (u - l) * t, d);
      }
      e < m &&
        (S.addScaledVector(x, w),
        x.applyAxisAngle(i, f / m).normalize(),
        S.y > this.maxY &&
          ((S.y = this.maxY), (x.y = Math.min(x.y, 0) * 0.2), x.normalize()));
    }
    for (let e = 0; e < m; e++) {
      let t = b + e * 2;
      this.i.push(t, t + 1, t + 2, t + 1, t + 3, t + 2);
    }
    this.v += (m + 1) * 2;
  }
  stem(e, t, r, i, a) {
    for (let o of [0, Math.PI / 2]) {
      let s = this.v;
      for (let s = 0; s < e.length; s++) {
        let c = e[s],
          l = e[Math.min(s + 1, e.length - 1)],
          u = e[Math.max(s - 1, 0)],
          d = new n().subVectors(l, u).normalize(),
          f = new n(Math.cos(o), 0, Math.sin(o)).cross(d).normalize(),
          p = s / (e.length - 1),
          m = new n().crossVectors(f, d).normalize();
        for (let e = 0; e <= 1; e++) {
          let n = c.clone().addScaledVector(f, (e - 0.5) * t * (1 - p * 0.5));
          this.p.push(n.x, n.y, n.z),
            this.n.push(m.x, m.y, m.z),
            this.uv.push(ar.u0, ar.v0),
            this.c.push(r.r, r.g, r.b),
            this.l.push(1, 0, i[s], a);
        }
      }
      for (let t = 0; t < e.length - 1; t++) {
        let e = s + t * 2;
        this.i.push(e, e + 1, e + 2, e + 1, e + 3, e + 2);
      }
      this.v += e.length * 2;
    }
  }
  geometry() {
    let e = new re();
    return (
      e.setAttribute(`position`, new ge(this.p, 3)),
      e.setAttribute(`normal`, new ge(this.n, 3)),
      e.setAttribute(`uv`, new ge(this.uv, 2)),
      e.setAttribute(`color`, new ge(this.c, 3)),
      e.setAttribute(`aLeaf`, new ge(this.l, 4)),
      e.setIndex(this.i),
      e.computeBoundingSphere(),
      e
    );
  }
};
function cr(e, t) {
  let n = (e, t) => {
      let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
      return n - Math.floor(n);
    },
    r = Math.floor(e),
    i = Math.floor(t),
    a = e - r,
    o = t - i,
    s = a * a * (3 - 2 * a),
    c = o * o * (3 - 2 * o),
    l = n(r, i),
    u = n(r + 1, i),
    d = n(r, i + 1),
    f = n(r + 1, i + 1);
  return (l + (u - l) * s + (d - l) * c + (l - u - d + f) * s * c) * 2 - 1;
}
var lr = class {
  time;
  gain;
  meta = {};
  mat;
  depth;
  pre;
  after;
  tufts = new Map();
  blades = [];
  constructor(e, t) {
    (this.time = e), (this.gain = t);
  }
  async init(e) {
    let t = new fe(),
      n = (n, r) =>
        t.loadAsync(`${e}my-tank/${n}`).then(
          (e) => ((e.colorSpace = r ? m : ``), (e.anisotropy = 4), e),
          () => null,
        ),
      [r, i, a] = await Promise.all([
        n(`leaves.webp`, !0),
        n(`leaves_a.webp`, !1),
        fetch(`${e}my-tank/leaves.json`)
          .then((e) => e.json())
          .catch(() => ({})),
      ]);
    this.meta = a;
    let o = or();
    this.blades = o.blades;
    let {
      m: s,
      depth: c,
      pre: l,
      after: u,
    } = tr(r, i, o.tex, this.time, this.gain);
    (this.mat = s), (this.pre = l), (this.after = u), (this.depth = c);
  }
  regs(e) {
    return this.meta[e.leaf]?.length
      ? this.meta[e.leaf]
      : (this.meta.lf_green ?? [ar]);
  }
  mesh(e) {
    let t = new c(e, this.mat);
    return (
      (t.customDepthMaterial = this.depth),
      (t.castShadow = !0),
      (t.receiveShadow = !0),
      t
    );
  }
  clump(e, t, n, i) {
    let a = Xn[e],
      o = z(t * 7919 + 1),
      s = new sr(i),
      c = this.regs(a),
      l = ir(a.color),
      u = (e = 0) =>
        l
          .clone()
          .offsetHSL(
            (o() - 0.5) * 0.03,
            (o() - 0.5) * 0.1,
            (o() - 0.5) * 0.08 + e,
          ),
      d = o() * 6.28;
    a.kind === `stem` ? ur(s, o, a, c, n, i, u, d) : dr(s, o, a, c, n, d);
    let f = s.geometry(),
      p = f.attributes.position,
      m = f.attributes.color,
      h = 0.001,
      g = 0.001;
    for (let e = 0; e < p.count; e++)
      (h = Math.max(h, p.getY(e))),
        (g = Math.max(g, Math.hypot(p.getX(e), p.getZ(e))));
    let _ = 0.9 + o() * 0.18,
      v = (o() - 0.5) * 0.08;
    for (let e = 0; e < p.count; e++) {
      let t = Math.hypot(p.getX(e), p.getZ(e)) / g,
        n = Math.max(0, p.getY(e)) / h,
        i = 0.4 + 0.6 * r.clamp(0.4 * t + 0.75 * n, 0, 1) ** 0.75;
      m.setXYZ(
        e,
        m.getX(e) * i * _ * (1 + v),
        m.getY(e) * i * _,
        m.getZ(e) * i * _ * (1 - v),
      );
    }
    return this.mesh(f);
  }
  tuft(e) {
    let t = this.tufts.get(e);
    if (t) return t;
    let r = Xn[e],
      i = z(e.length * 131),
      a = new sr();
    if (r.kind === `hairgrass`) {
      let o = ir(r.color);
      for (let e = 0; e < 9; e++) {
        let t = i() * Math.PI * 2,
          s = new n(Math.cos(t) * 0.25, 1, Math.sin(t) * 0.25).normalize(),
          c = this.blades[e % this.blades.length];
        a.leaf(
          new n(Math.cos(t) * 0.002, 0, Math.sin(t) * 0.002),
          s,
          rr(s),
          r.h * (0.6 + 0.6 * i()),
          c,
          o.clone().offsetHSL(0, 0, (i() - 0.5) * 0.1),
          0,
          0,
          1,
          i() * 6,
          0.6 + i() * 0.5,
          1.6,
          4,
          1,
        );
      }
      return (t = a.geometry()), this.tufts.set(e, t), t;
    }
    let o = this.regs(r),
      s = r.scale ? 14 : 18;
    for (let e = 0; e < s; e++) {
      let e = i() * Math.PI * 2,
        t = Math.sqrt(i()) * 0.007 * (r.scale ?? 1),
        s = r.h * (0.3 + 0.7 * (1 - t / 0.012)) * i(),
        c = new n(Math.cos(e) * t, s, Math.sin(e) * t),
        l = new n(
          Math.cos(e) * 0.8,
          0.7 + i() * 0.4,
          Math.sin(e) * 0.8,
        ).normalize(),
        u = o[Math.floor(i() * o.length)],
        d = new E(1, 1, 1).multiplyScalar(0.9 + 0.2 * i());
      a.leaf(
        c,
        l,
        rr(l),
        0.0045 * (r.scale ?? 1) * (0.7 + 0.6 * i()),
        u,
        d,
        0,
        0,
        0.12,
        i() * 6,
        -0.3,
        1,
        1,
      );
    }
    return (t = a.geometry()), this.tufts.set(e, t), t;
  }
  carpet(t, r, i, a, o, s, c, l) {
    let d = z(t.length * 17 + 3),
      f = [],
      p = Xn[t],
      m = p.kind === `hairgrass` ? 2.2 : p.scale ? 1.6 : 2.8,
      h = 0.01 * Math.sqrt(2 / (Math.sqrt(3) * m)),
      g = (h * Math.sqrt(3)) / 2,
      _ = (e, t) =>
        e < 0 || e >= i || t < 0 || t >= a ? 0 : r[t * i + e] / 255,
      v = (e, t) => {
        let n = (e - o) / 0.01 - 0.5,
          r = (t - s) / 0.01 - 0.5,
          i = Math.floor(n),
          a = Math.floor(r),
          c = n - i,
          l = r - a;
        return (
          (_(i, a) * (1 - c) + _(i + 1, a) * c) * (1 - l) +
          (_(i, a + 1) * (1 - c) + _(i + 1, a + 1) * c) * l
        );
      },
      y = Math.ceil((a * 0.01) / g),
      b = Math.ceil((i * 0.01) / h) + 1;
    for (let e = 0; e < y; e++)
      for (let t = 0; t < b; t++) {
        let n = o + (t + (e % 2) * 0.5 + (d() - 0.5) * 0.7) * h,
          r = s + (e + 0.5 + (d() - 0.5) * 0.7) * g,
          i = v(n, r);
        if (
          i < 0.05 ||
          d() > i * 1.15 ||
          l(n, r) ||
          cr(n * 22 + 7, r * 22) < -1.05 + (1 - i) * 1.1
        )
          continue;
        let a =
            0.8 +
            0.4 * (cr(n * 14, r * 14) * 0.5 + 0.5) +
            0.18 * cr(n * 40 + 3, r * 40),
          c = 0.78 + 0.32 * (cr(n * 9 - 5, r * 9) * 0.5 + 0.5);
        f.push([
          n,
          r,
          d() * Math.PI * 2,
          (0.55 + 0.45 * i) * a * (0.85 + d() * 0.3),
          c,
        ]);
      }
    if (!f.length) return null;
    let S = new e(this.tuft(t), this.after, f.length),
      C = new x(),
      w = new N(),
      T = new N(),
      D = new n(),
      O = new n(),
      k = new n(),
      ee = new E(),
      A = 0.004;
    f.forEach(([e, t, n, r, i], a) => {
      k
        .set(c(e - A, t) - c(e + A, t), 2 * A, c(e, t - A) - c(e, t + A))
        .normalize()
        .lerp(nr, 0.5)
        .normalize(),
        w.setFromUnitVectors(nr, k).multiply(T.setFromAxisAngle(nr, n)),
        O.set(e, c(e, t) - 0.001, t),
        D.setScalar(r),
        S.setMatrixAt(a, C.compose(O, w, D)),
        S.setColorAt(a, ee.setScalar(i * (0.9 + 0.2 * d())));
    }),
      (S.customDepthMaterial = this.depth),
      (S.castShadow = !1),
      (S.receiveShadow = !0),
      S.computeBoundingSphere();
    let j = new e(S.geometry, this.pre, f.length);
    (j.instanceMatrix = S.instanceMatrix),
      (j.boundingSphere = S.boundingSphere),
      (j.renderOrder = -1),
      (j.castShadow = !1),
      (j.receiveShadow = !1);
    let te = new u();
    return te.add(j, S), te;
  }
};
function ur(e, t, i, a, o, s, c, l) {
  let u = Math.round((9 + t() * 5) * Math.sqrt(o)),
    d = [...a];
  for (let a = 0; a < u; a++) {
    let u = t() * Math.PI * 2,
      f = Math.sqrt(t()) * 0.022 * Math.sqrt(o),
      p = i.h * o * (0.62 + 0.5 * t()),
      m = new n(Math.cos(u), 0, Math.sin(u)).multiplyScalar(0.12 + t() * 0.15),
      h = [],
      g = [],
      _ = new n(Math.cos(u) * f, 0, Math.sin(u) * f),
      v = new n(0, 1, 0).add(m).normalize();
    for (let e = 0; e <= 8; e++)
      h.push(_.clone()),
        g.push(e / 8),
        (v.x += (t() - 0.5) * 0.12),
        (v.z += (t() - 0.5) * 0.12),
        (v.y += 0.05),
        v.normalize(),
        (_ = _.clone().addScaledVector(v, p / 8)),
        _.y > s &&
          ((_.y = s),
          (v.y = 0),
          (v.x += m.x * 3),
          (v.z += m.z * 3),
          v.normalize());
    let y = new le(h);
    e.stem(h, 0.0016, c(-0.12), g, l + a * 0.4);
    let b = (i.leafSize ?? 1) * 0.0062 * (0.8 + 0.4 * t()),
      x = Math.floor(p / b),
      S = t() * Math.PI,
      C = t();
    for (let o = 1; o <= x; o++) {
      let s = Math.min(1, (o - C * 0.9 + (t() - 0.5) * 0.3) / x);
      if (s <= 0.02) continue;
      let c = y.getPointAt(Math.min(s, 1)),
        u = y.getTangentAt(Math.min(s, 1));
      S += Math.PI / 2 + (t() - 0.5) * 0.3;
      let p =
          0.0185 *
          (i.leafSize ?? 1) *
          (0.55 + 0.45 * Math.min(1, (1 - s) * 3 + 0.2)) *
          (0.85 + 0.3 * t()),
        m = r.lerp(1, 0.35, s ** 1.5);
      for (let r of [0, Math.PI]) {
        let o = S + r,
          h = new n(Math.cos(o), 0, Math.sin(o)),
          g = h
            .clone()
            .multiplyScalar(Math.sin(m))
            .addScaledVector(u, Math.cos(m))
            .normalize(),
          _ = new n().crossVectors(g, h).normalize().negate(),
          v = d[Math.floor(t() * d.length)],
          y = new E(1, 1, 1);
        i.tip && y.lerp(ir(i.tip).multiplyScalar(1.4), s ** 3 * 0.5),
          (y = y.multiplyScalar(
            (0.5 + 0.5 * s ** 0.7) * (0.8 + 0.2 * Math.min(1, f / 0.015)),
          )),
          e.leaf(
            c,
            g,
            _,
            p,
            v,
            y,
            0,
            s * 0.9,
            s * 0.9 + 0.08,
            l + a * 0.4,
            -0.5,
            1,
            2,
          );
      }
    }
  }
}
function dr(e, t, i, a, o, s) {
  let c = Math.round((i.big ? 14 : 11) + t() * 5);
  for (let l = 0; l < c; l++) {
    let u = (l / c) * Math.PI * 2 * 2.4 + t() * 0.5,
      d = l / c,
      f = r.lerp(1.25, 0.55, d) + (t() - 0.5) * 0.25,
      p = new n(Math.cos(u), 0, Math.sin(u))
        .clone()
        .multiplyScalar(Math.cos(f))
        .add(new n(0, Math.sin(f), 0))
        .normalize(),
      m = i.h * o * (0.6 + 0.5 * t()) * (1.1 - d * 0.3),
      h = a[Math.floor(t() * a.length)];
    e.leaf(
      new n((t() - 0.5) * 0.006, 0, (t() - 0.5) * 0.006),
      p,
      rr(p),
      m,
      h,
      new E(1, 1, 1),
      0,
      0,
      0.6,
      s + l,
      0.9 + t() * 0.4,
      1,
      5,
    );
  }
}
var fr = (e) => ze.find((t) => t.id === e),
  pr = (e) => zt.find((t) => t.id === e),
  mr = [
    {
      id: `r0`,
      cat: `stone`,
      mode: `place`,
      ja: `黒い大岩`,
      en: `Large basalt`,
      s: 0.6,
      foot: fr(`r0`).rx,
    },
    {
      id: `r1`,
      cat: `stone`,
      mode: `place`,
      ja: `平たい岩`,
      en: `Flat slab`,
      s: 1,
      foot: fr(`r1`).rx,
    },
    {
      id: `r2`,
      cat: `stone`,
      mode: `place`,
      ja: `丸い岩`,
      en: `Round boulder`,
      s: 1,
      foot: fr(`r2`).rx,
    },
    {
      id: `r3`,
      cat: `stone`,
      mode: `place`,
      ja: `角ばった岩`,
      en: `Angular block`,
      s: 1,
      foot: fr(`r3`).rx,
    },
    ...[`k1`, `k2`, `k3`, `k4`, `k5`].map((e, t) => ({
      id: e,
      cat: `stone`,
      mode: `place`,
      ja: `風山石 ${t + 1}`,
      en: `Fuzan stone ${t + 1}`,
      s: 0.8,
      foot: pr(e).rx,
    })),
    {
      id: `w1`,
      cat: `wood`,
      mode: `place`,
      ja: `枝流木`,
      en: `Branch driftwood`,
      s: 1,
      foot: 0.25,
    },
    {
      id: `w2`,
      cat: `wood`,
      mode: `place`,
      ja: `太い流木（Y 字）`,
      en: `Thick driftwood, Y`,
      s: 1,
      foot: 0.18,
    },
    {
      id: `w3`,
      cat: `wood`,
      mode: `place`,
      ja: `太い流木（S 字）`,
      en: `Thick driftwood, S`,
      s: 1,
      foot: 0.2,
    },
    {
      id: `hair`,
      cat: `plant`,
      mode: `paint`,
      group: `carpet`,
      ja: `ショートヘアーグラス`,
      en: `Dwarf hairgrass`,
      s: 1,
      foot: 0.05,
    },
    {
      id: `hc`,
      cat: `plant`,
      mode: `paint`,
      group: `carpet`,
      ja: `キューバパールグラス`,
      en: `Cuba pearl grass`,
      s: 1,
      foot: 0.05,
    },
    {
      id: `montecarlo`,
      cat: `plant`,
      mode: `paint`,
      group: `carpet`,
      ja: `ニューラージパールグラス`,
      en: `Monte Carlo`,
      s: 1,
      foot: 0.05,
    },
    {
      id: `sword`,
      cat: `plant`,
      mode: `place`,
      group: `clump`,
      ja: `アマゾンソード`,
      en: `Amazon sword`,
      s: 1,
      foot: 0.16,
      h: 0.3,
    },
    {
      id: `swordUp`,
      cat: `plant`,
      mode: `place`,
      group: `clump`,
      ja: `アマゾンソード（立つ）`,
      en: `Amazon sword, upright`,
      s: 1,
      foot: 0.1,
      h: 0.38,
    },
    {
      id: `vallis`,
      cat: `plant`,
      mode: `place`,
      group: `clump`,
      ja: `バリスネリア`,
      en: `Vallisneria`,
      s: 1,
      foot: 0.15,
      h: 0.6,
    },
    {
      id: `rotala`,
      cat: `plant`,
      mode: `place`,
      group: `clump`,
      ja: `ロタラ`,
      en: `Rotala`,
      s: 1,
      foot: 0.08,
      h: 0.22,
    },
    {
      id: `ludwigia`,
      cat: `plant`,
      mode: `place`,
      group: `clump`,
      ja: `ルドウィジア・ルビン`,
      en: `Ludwigia rubin`,
      s: 1.4,
      foot: 0.04,
      h: 0.15,
    },
    {
      id: `hygro`,
      cat: `plant`,
      mode: `place`,
      group: `clump`,
      ja: `ハイグロフィラ`,
      en: `Hygrophila`,
      s: 1.4,
      foot: 0.04,
      h: 0.17,
    },
    {
      id: `crypt`,
      cat: `plant`,
      mode: `place`,
      group: `clump`,
      ja: `クリプトコリネ`,
      en: `Cryptocoryne`,
      s: 1.3,
      foot: 0.07,
      h: 0.1,
    },
    {
      id: `leaves`,
      cat: `plant`,
      mode: `place`,
      group: `clump`,
      ja: `落ち葉`,
      en: `Catappa leaves`,
      s: 1,
      foot: 0.1,
      h: 0.03,
    },
    {
      id: `anubias`,
      cat: `plant`,
      mode: `attach`,
      group: `epi`,
      ja: `アヌビアス・ナナ`,
      en: `Anubias nana`,
      s: 1,
      foot: 0.06,
      h: 0.07,
    },
    {
      id: `fern`,
      cat: `plant`,
      mode: `attach`,
      group: `epi`,
      ja: `ミクロソリウム`,
      en: `Java fern`,
      s: 1,
      foot: 0.07,
      h: 0.13,
    },
    {
      id: `moss`,
      cat: `plant`,
      mode: `attach`,
      group: `epi`,
      ja: `ウィローモス`,
      en: `Willow moss`,
      s: 1,
      foot: 0.045,
    },
  ],
  hr = (e) => mr.find((t) => t.id === e),
  Z = {
    c: 0.01,
    nx: Math.round(F.w / 0.01),
    nz: Math.round(F.d / 0.01),
    x0: -F.w / 2,
    z0: -F.d / 2,
  },
  gr = mr.filter((e) => e.mode === `paint`).map((e) => e.id),
  _r = class e {
    base;
    renderer;
    time;
    group = new u();
    objs = new Map();
    U;
    aqua;
    texSet;
    anubiasTex;
    swordTex;
    mossMap = null;
    river;
    rockMade = new Map();
    grids = new Map();
    carpetObjs = new Map();
    constructor(e, t, n) {
      (this.base = e),
        (this.renderer = t),
        (this.time = n),
        (this.U = {
          time: n,
          gain: { value: 1.2 },
          sway: { value: 1 },
          push: _t(),
        }),
        (this.aqua = new lr(n, { value: 1.05 })),
        (this.group.name = `things`);
      for (let e of gr) this.grids.set(e, new Uint8Array(Z.nx * Z.nz));
    }
    async init() {
      (this.river = await At(
        this.base,
        this.renderer,
        this.time,
        { value: 0.8 },
        [],
      )),
        this.group.add(this.river.group);
    }
    plantsLoaded = null;
    plantsReady = !1;
    onPlantsLoaded = null;
    plants() {
      return (
        (this.plantsLoaded ??= this.loadPlants().then(() => {
          this.plantsReady = !0;
        })),
        this.plantsLoaded
      );
    }
    static needsPlants(e, t) {
      return (
        e.some((e) => hr(e.kind)?.cat === `plant`) ||
        Object.values(t).some(Boolean)
      );
    }
    async loadPlants() {
      let e = new fe(),
        t = (t, n, r = !1) =>
          e.loadAsync(`${this.base}plants/${t}`).then(
            (e) => (
              (e.colorSpace = n ? m : ``),
              (e.anisotropy = 8),
              r && (e.wrapS = e.wrapT = _e),
              e
            ),
            () => null,
          ),
        n = await fetch(`${this.base}plants/leaves.json`).then((e) => e.json()),
        r = {};
      await Promise.all(
        [`leaf_fern`, `leaf_vallis`, `leaf_rotala`, `leaf_catappa`].map(
          async (e) => {
            let [i, a] = await Promise.all([
              t(`${e}.webp`, !0),
              t(`${e}_n.webp`, !1),
            ]);
            r[e] = { map: i, normal: a, shape: n[e] };
          },
        ),
      ),
        (this.texSet = r);
      let [i, a, o, s, c, l, u] = await Promise.all([
        t(`anubias_leaf.webp`, !0),
        t(`anubias_leaf_n.webp`, !1),
        t(`sword_leaf.webp`, !0),
        t(`sword_leaf_n.webp`, !1),
        t(`skin_sword_petiole.webp`, !0),
        t(`skin_sword_petiole_n.webp`, !1),
        t(`moss.webp`, !0),
        this.aqua.init(this.base),
      ]);
      (this.anubiasTex = { map: i, normal: a }),
        (this.swordTex = {
          map: o,
          normal: s,
          petiole: c,
          petioleN: l,
          flat: null,
        }),
        (this.mossMap = u);
    }
    rockOf(e) {
      let t = this.rockMade.get(e.id);
      return (
        t ||
        ((t = (async () => {
          let t = new fe(),
            n = new C(),
            r = (e, n) =>
              t.loadAsync(`${this.base}aquarium/${e}`).then(
                (e) => (
                  (e.colorSpace = n ? m : ``),
                  (e.wrapS = e.wrapT = te),
                  (e.anisotropy = 16),
                  e
                ),
                () => null,
              ),
            [i, a, o] = await Promise.all([
              Promise.all(Le.map((t) => r(`rock_${e.id}_${t.name}.webp`, !0))),
              Promise.all(
                Le.map((t) => r(`rock_${e.id}_${t.name}_n.webp`, !1)),
              ),
              Promise.all(
                Le.map((t) =>
                  n
                    .loadAsync(
                      `${this.base}aquarium/rock_${e.id}_${t.name}_h.webp`,
                    )
                    .catch(() => null),
                ),
              ),
            ]),
            s = Ie(e);
          Re(s, e, o);
          let c = Fe(e, i, a, 1.5, this.time);
          return we(c, this.time), { g: s, m: c };
        })()),
        this.rockMade.set(e.id, t),
        t)
      );
    }
    restStone(e, t, n, r, i) {
      e.position.set(0, 0, 0),
        e.scale.setScalar(t.s),
        jr(e, t),
        e.updateMatrixWorld(!0);
      let [a, o] = yr(e),
        s = 1 / 0,
        c = Math.cos(t.yaw),
        l = Math.sin(t.yaw);
      for (let e = 0; e < 32; e++) {
        let i = (e / 32) * Math.PI * 2,
          a = Math.cos(i) * n * t.s * 0.85,
          o = Math.sin(i) * r * t.s * 0.85;
        s = Math.min(s, I(t.x + c * a + l * o, t.z - l * a + c * o));
      }
      e.position.set(t.x, s - a - (o - a) * i + (t.lift ?? 0), t.z),
        e.updateMatrixWorld(!0);
    }
    placeRock(e, t, n) {
      this.restStone(e, n, t.rx, t.rz, Math.min(0.25, t.bury));
    }
    static WOOD_OF = { w1: `w_simple1`, w2: `w_thick3`, w3: `w_thick1` };
    woodGain = { value: 1.35 };
    gy(e, t) {
      let n = I(e, t);
      return (r, i) => I(e + r, t + i) - n;
    }
    attachPoint(e) {
      let t = e.on ? this.objs.get(e.on) : null;
      return !t || !e.lp || !e.ln
        ? null
        : (t.updateWorldMatrix(!0, !1),
          {
            parent: t,
            p: new n(...e.lp).applyMatrix4(t.matrixWorld),
            n: new n(...e.ln).transformDirection(t.matrixWorld).normalize(),
            mesh: Nr(t),
          });
    }
    async build(t) {
      let n = hr(t.kind);
      if (!n) return null;
      let r = null;
      if (/^r\d$/.test(t.kind)) {
        let e = ze.find((e) => e.id === t.kind),
          { g: n, m: i } = await this.rockOf(e),
          a = new c(n, i);
        (a.castShadow = !0),
          (a.receiveShadow = !0),
          this.placeRock(a, e, t),
          this.group.add(a),
          (r = a);
      } else if (/^k\d$/.test(t.kind)) {
        let e = await this.river.build({
          id: t.kind,
          x: t.x,
          z: t.z,
          yaw: t.yaw,
          bury: 0.12,
          s: t.s,
        });
        we(e.material, this.time);
        let n = zt.find((e) => e.id === t.kind);
        this.restStone(e, t, n.rx, n.rz, 0.12), (r = e);
      } else if (/^w\d$/.test(t.kind)) {
        let n = e.WOOD_OF[t.kind],
          { g: i, mat: a } = await Nn(this.base, this.renderer, n, {
            gain: this.woodGain,
            time: this.time,
          }),
          o = new c(i, a);
        (o.castShadow = !0), (o.receiveShadow = !0), (o.userData.surface = !0);
        let s = new u();
        s.add(o);
        let l = zn();
        s.add(l),
          (s.userData.wood = { mesh: o, contact: l }),
          we(a, this.time),
          this.group.add(s),
          this.placeWood(s, t),
          (r = s);
      } else if (n.mode === `place`) {
        await this.plants(), (r = this.buildClump(t));
        let e = r.userData.builtS ?? 1,
          i = (n.h ?? 0.1) * e,
          a = new c(
            new de(n.foot * 1.6 * e, i, n.foot * 1.6 * e),
            new o({ visible: !1 }),
          );
        (a.position.y = i / 2),
          (a.userData.noPick = !0),
          r.add(a),
          (r.userData.proxy = a),
          this.group.add(r),
          this.placeClump(r, t);
      } else
        n.mode === `attach` && (await this.plants(), (r = this.buildEpi(t)));
      return r
        ? ((r.userData.uid = t.uid),
          (r.userData.item = t),
          this.objs.set(t.uid, r),
          r)
        : null;
    }
    buildClump(e) {
      let t = new n(e.x, I(e.x, e.z), e.z),
        r = F.water - t.y - (e.lift ?? 0) - 0.01,
        i;
      switch (e.kind) {
        case `sword`:
        case `swordUp`:
          (i = br(
            () =>
              yt(
                this.U,
                this.swordTex,
                e.seed,
                e.s,
                e.kind === `swordUp` ? `upright` : `rosette`,
                `cg`,
              ),
            0.7 * e.s,
          )),
            (i.userData.builtS = e.s);
          break;
        case `vallis`:
          (i = bt(
            this.texSet,
            this.U,
            e.seed,
            { w: 0.24 * e.s, d: 0.06 * e.s },
            Math.min(r, 0.62 * e.s),
            this.gy(t.x, t.z),
          )),
            (i.userData.builtS = e.s),
            (i.userData.rebuildOnMove = !0);
          break;
        case `rotala`:
          (i = br(
            () =>
              St(
                this.texSet,
                this.U,
                e.seed,
                0.09 * e.s,
                Math.min(r, 0.22 * e.s),
                this.gy(t.x, t.z),
              ),
            0.55 * e.s,
          )),
            (i.userData.builtS = e.s),
            (i.userData.rebuildOnMove = !0);
          break;
        case `leaves`:
          (i = Ct(
            this.texSet,
            this.U,
            e.seed,
            Math.max(1, Math.round(3 * e.s)),
            0.02,
            this.gy(t.x, t.z),
          )),
            (i.userData.builtS = e.s),
            (i.userData.rebuildOnMove = !0);
          break;
        default:
          (i = this.aqua.clump(e.kind, e.seed, e.s, r)),
            (i.userData.builtS = e.s);
      }
      return (i.userData.builtAt = [e.x, e.z]), Mr(i, this.time), i;
    }
    buildEpi(e) {
      let t = this.attachPoint(e);
      if (!t) return null;
      let { parent: r, p: i, n: a, mesh: s } = t,
        l = z(e.seed),
        d = new n(Math.cos(e.yaw), 0, -Math.sin(e.yaw)).projectOnPlane(a);
      d.lengthSq() < 1e-6 && d.set(1, 0, 0).projectOnPlane(a), d.normalize();
      let f;
      if (e.kind === `anubias`)
        f = br(
          () => {
            let t = gt(this.U, this.anubiasTex, s, i, a, d);
            return e.s !== 1 && Fr(t, i, e.s), t;
          },
          0.45 * e.s,
          i,
        );
      else if (e.kind === `fern`) {
        let t = Yn(s, i, 0.035 * e.s, 2, e.seed).map((e) => ({
          p: e.p,
          n: e.n,
          t: Pr(e.n, l),
        }));
        (f = xt(this.texSet, this.U, [{ p: i, n: a, t: d }, ...t], e.seed)),
          e.s !== 1 && Fr(f, i, e.s);
      } else {
        let t = new Jn(this.U, this.mossMap),
          n = 0.045 * e.s;
        t.add({
          spots: Yn(s, i, n, Math.round(700 * e.s * e.s) + 80, e.seed),
          center: i,
          radius: n,
          seed: e.seed,
        }),
          t.commit(),
          t.object.traverse((e) => (e.raycast = () => {})),
          (f = new u());
        let r = new c(new A(n * 0.9, 12, 8), new o({ visible: !1 }));
        r.position.copy(i).addScaledVector(a, n * 0.25),
          f.add(t.object, r),
          (f.userData.proxy = r);
      }
      return Mr(f, this.time), r.attach(f), f;
    }
    placeWood(e, t) {
      e.position.set(0, 0, 0),
        e.scale.setScalar(t.s),
        jr(e, t),
        e.updateMatrixWorld(!0);
      let n = e.userData.wood;
      e.position.set(t.x, 0, t.z), e.updateMatrixWorld(!0);
      let r = n.mesh.geometry.attributes.position,
        i = Math.max(1, Math.floor(r.count / 1500)),
        a = 1 / 0;
      for (let e = 0; e < r.count; e += i)
        Sr.fromBufferAttribute(r, e).applyMatrix4(n.mesh.matrixWorld),
          (a = Math.min(a, Sr.y - I(Sr.x, Sr.z)));
      (e.position.y = -a - 0.02 * t.s + (t.lift ?? 0)),
        e.updateMatrixWorld(!0),
        Bn(this.renderer, n.contact, n.mesh, e);
    }
    placeClump(e, t) {
      e.position.set(t.x, I(t.x, t.z) + (t.lift ?? 0), t.z),
        jr(e, t),
        e.scale.setScalar(t.s / (e.userData.builtS ?? 1)),
        e.updateMatrixWorld(!0);
    }
    place(e, t) {
      if (/^r\d$/.test(e.kind))
        return (
          this.placeRock(
            t,
            ze.find((t) => t.id === e.kind),
            e,
          ),
          !1
        );
      if (/^k\d$/.test(e.kind)) {
        let n = zt.find((t) => t.id === e.kind);
        return this.restStone(t, e, n.rx, n.rz, 0.12), !1;
      }
      if (/^w\d$/.test(e.kind)) return this.placeWood(t, e), !1;
      if (hr(e.kind)?.mode === `place`) {
        this.placeClump(t, e);
        let n = t.userData.builtAt,
          r = !n || Math.abs(n[0] - e.x) > 1e-4 || Math.abs(n[1] - e.z) > 1e-4;
        return (
          (!!t.userData.rebuildOnMove && r) || (t.userData.builtS ?? 1) !== e.s
        );
      }
      return !0;
    }
    remove(e) {
      let t = e.userData.uid;
      t && this.objs.delete(t),
        e.parent?.remove(e),
        e.userData.item &&
          !e.userData.item.kind.match(/^[rk]\d/) &&
          e.traverse((t) => {
            if (t.userData.uid && t !== e) return;
            let n = t.geometry;
            n && !t.isInstancedMesh && n.dispose();
          });
    }
    refreshSolid() {
      let { c: e, nx: t, nz: r, x0: i, z0: a } = Z,
        o = new Float32Array(t * r).fill(1 / 0),
        s = new n();
      for (let n of this.solidMeshes()) {
        n.updateWorldMatrix(!0, !1);
        let c = n.geometry.attributes.position,
          l = c.count > 6e4 ? 3 : 1;
        for (let u = 0; u < c.count; u += l) {
          if (
            (s.fromBufferAttribute(c, u).applyMatrix4(n.matrixWorld),
            s.y < I(s.x, s.z) - 0.002)
          )
            continue;
          let l = Math.floor((s.x - i) / e),
            d = Math.floor((s.z - a) / e);
          l < 0 ||
            l >= t ||
            d < 0 ||
            d >= r ||
            (o[d * t + l] = Math.min(o[d * t + l], s.y - I(s.x, s.z)));
        }
      }
      let c = o.slice();
      for (let e = 0; e < r; e++)
        for (let n = 0; n < t; n++) {
          let i = o[e * t + n];
          for (let [a, s] of [
            [-1, 0],
            [1, 0],
            [0, -1],
            [0, 1],
          ]) {
            let c = n + a,
              l = e + s;
            c < 0 ||
              c >= t ||
              l < 0 ||
              l >= r ||
              (i = Math.min(i, o[l * t + c]));
          }
          c[e * t + n] = i;
        }
      this.low = c;
    }
    low = null;
    under = (e, t) => {
      if (!this.low) return !1;
      let n = Math.floor((e - Z.x0) / Z.c),
        r = Math.floor((t - Z.z0) / Z.c);
      return n < 0 || n >= Z.nx || r < 0 || r >= Z.nz
        ? !1
        : this.low[r * Z.nx + n] < 0.02;
    };
    gridAt(e, t, n) {
      let r = this.grids.get(e),
        i = (t - Z.x0) / Z.c - 0.5,
        a = (n - Z.z0) / Z.c - 0.5,
        o = Math.floor(i),
        s = Math.floor(a),
        c = i - o,
        l = a - s,
        u = (e, t) =>
          e < 0 || e >= Z.nx || t < 0 || t >= Z.nz ? 0 : r[t * Z.nx + e] / 255;
      return (
        (u(o, s) * (1 - c) + u(o + 1, s) * c) * (1 - l) +
        (u(o, s + 1) * (1 - c) + u(o + 1, s + 1) * c) * l
      );
    }
    paint(e, t, n, i, a) {
      let o = this.grids.get(e),
        { c: s, nx: c, nz: l, x0: u, z0: d } = Z,
        f = (t - u) / s,
        p = (n - d) / s,
        m = i / s;
      for (
        let e = Math.max(0, Math.floor(p - m));
        e <= Math.min(l - 1, Math.ceil(p + m));
        e++
      )
        for (
          let t = Math.max(0, Math.floor(f - m));
          t <= Math.min(c - 1, Math.ceil(f + m));
          t++
        ) {
          let n = Math.hypot(t + 0.5 - f, e + 0.5 - p) / m;
          if (n >= 1) continue;
          let i = e * c + t,
            s = Math.min(1, (1 - n) * 2.2);
          o[i] = Math.round(r.clamp(o[i] + (a * 255 - o[i]) * s, 0, 255));
        }
      if (a > 0)
        for (let t of gr) {
          if (t === e) continue;
          let n = this.grids.get(t);
          for (
            let e = Math.max(0, Math.floor(p - m));
            e <= Math.min(l - 1, Math.ceil(p + m));
            e++
          )
            for (
              let t = Math.max(0, Math.floor(f - m));
              t <= Math.min(c - 1, Math.ceil(f + m));
              t++
            )
              Math.hypot(t + 0.5 - f, e + 0.5 - p) / m < 0.85 &&
                (n[e * c + t] = 0);
        }
    }
    rebuildCarpets(e = gr) {
      if (!this.plantsReady)
        e.some((e) => this.grids.get(e).some((e) => e > 12)) &&
          this.plants().then(() => {
            this.rebuildCarpets(e), this.onPlantsLoaded?.();
          });
      else
        for (let t of e) {
          let e = this.carpetObjs.get(t);
          e &&
            (this.group.remove(e),
            e.traverse((e) => {
              let t = e;
              t.isInstancedMesh && t.dispose();
            }),
            this.carpetObjs.delete(t));
          let n = this.grids.get(t),
            r = Z.nx,
            i = -1,
            a = Z.nz,
            o = -1;
          for (let e = 0; e < Z.nz; e++)
            for (let t = 0; t < Z.nx; t++)
              n[e * Z.nx + t] > 12 &&
                ((r = Math.min(r, t)),
                (i = Math.max(i, t)),
                (a = Math.min(a, e)),
                (o = Math.max(o, e)));
          if (i < 0) continue;
          let s = this.aqua.carpet(
            t,
            n,
            Z.nx,
            Z.nz,
            Z.x0,
            Z.z0,
            I,
            (e, t) =>
              this.under(e, t) ||
              Math.abs(e) > F.w / 2 - 0.004 ||
              Math.abs(t) > F.d / 2 - 0.004,
          );
          s &&
            (Mr(s, this.time),
            (s.userData.carpet = t),
            this.carpetObjs.set(t, s),
            this.group.add(s));
        }
    }
    solidMeshes() {
      let e = [];
      for (let t of this.objs.values()) {
        let n = t.userData.item;
        /^[rk]\d/.test(n.kind)
          ? e.push(t)
          : /^w\d$/.test(n.kind) && e.push(t.userData.wood.mesh);
      }
      return e;
    }
    derive() {
      let e = [],
        t = [],
        r = new oe();
      for (let i of this.objs.values()) {
        let a = i.userData.item,
          o = hr(a.kind);
        if (o.cat === `stone` || o.cat === `wood`) {
          let t = Nr(i);
          t.updateWorldMatrix(!0, !1),
            t.geometry.boundingBox || t.geometry.computeBoundingBox(),
            r.copy(t.geometry.boundingBox).applyMatrix4(t.matrixWorld),
            e.push({
              c: r.getCenter(new n()),
              r: r.getSize(new n()).multiplyScalar(0.5),
            });
        } else if (o.mode === `place` && a.kind !== `leaves`) {
          r.setFromObject(i.userData.proxy ?? i);
          let o = r.getCenter(new n()),
            s = r.getSize(new n()).multiplyScalar(0.42);
          s.y > 0.05 && e.push({ c: o, r: s }),
            (a.kind === `sword` || a.kind === `swordUp`) && t.push(i);
        }
      }
      return { obstacles: e, solids: t };
    }
  },
  vr = new WeakMap();
function yr(e) {
  let t = vr.get(e.geometry);
  if (!t) {
    let n = e.geometry.attributes.position,
      r = Math.max(1, Math.floor(n.count / 3e3));
    t = new Float32Array(Math.ceil(n.count / r) * 3);
    let i = 0;
    for (let e = 0; e < n.count; e += r)
      (t[i++] = n.getX(e)), (t[i++] = n.getY(e)), (t[i++] = n.getZ(e));
    vr.set(e.geometry, t);
  }
  e.updateWorldMatrix(!0, !1);
  let n = e.matrixWorld.elements,
    r = 1 / 0,
    i = -1 / 0;
  for (let e = 0; e < t.length; e += 3) {
    let a = n[1] * t[e] + n[5] * t[e + 1] + n[9] * t[e + 2] + n[13];
    a < r && (r = a), a > i && (i = a);
  }
  return [r, i];
}
function br(e, t, n) {
  let r = e();
  ht.far = !0;
  let i;
  try {
    i = e();
  } finally {
    ht.far = !1;
  }
  let a = new ce();
  return (
    n && (a.position.copy(n), r.position.sub(n), i.position.sub(n)),
    a.addLevel(r, 0),
    a.addLevel(i, t, 0.1),
    (a.userData = { ...r.userData }),
    a
  );
}
var xr = new n(0, 1, 0),
  Sr = new n(),
  Cr = new N(),
  wr = new N(),
  Tr = new n(),
  Er = new n(1, 0, 0),
  Dr = new n(0, 0, 1),
  Or = new N(),
  kr = new N();
function Ar(e, t = new n()) {
  let [r, i] = e.tilt ?? [0, 0],
    a = r * r + i * i;
  return a >= 1 ? t.set(r, 0, i).normalize() : t.set(r, Math.sqrt(1 - a), i);
}
function jr(e, t) {
  Cr.setFromAxisAngle(xr, t.yaw),
    t.rot
      ? (Or.setFromAxisAngle(Er, t.rot[0]),
        kr.setFromAxisAngle(Dr, -t.rot[1]),
        e.quaternion.copy(kr).multiply(Or).multiply(Cr))
      : (wr.setFromUnitVectors(xr, Ar(t, Tr)),
        e.quaternion.copy(wr).multiply(Cr));
}
function Mr(e, t) {
  e.traverse((e) => {
    let n = e.material;
    if (n) for (let e of Array.isArray(n) ? n : [n]) Oe(e, t);
  });
}
function Nr(e) {
  return e.userData.wood?.mesh ?? e;
}
function Pr(e, t) {
  let r = new n(1, 0, 0).projectOnPlane(e);
  return (
    r.lengthSq() < 1e-6 && r.set(0, 0, 1).projectOnPlane(e),
    r.normalize().applyAxisAngle(e, (t() - 0.5) * 1.2)
  );
}
function Fr(e, t, n) {
  e.position.sub(t).multiplyScalar(n).add(t),
    e.scale.multiplyScalar(n),
    e.updateMatrixWorld(!0);
}
var Ir = 400,
  Lr = (() => {
    let e = null;
    return () => {
      if (e) return e;
      let t = document.createElement(`canvas`);
      (t.width = 256), (t.height = 64);
      let n = t.getContext(`2d`),
        r = n.createImageData(256, 64);
      for (let e = 0; e < 4; e++) {
        let t = 3.7 + e * 19.3,
          n = (e, n) =>
            0.5 * Math.sin(e * 5.1 + t) * Math.sin(n * 4.3 + t * 1.7) +
            0.3 * Math.sin(e * 9.7 - n * 7.9 + t * 2.3) +
            0.2 * Math.sin(e * 15.3 + n * 13.1 + t * 0.7);
        for (let t = 0; t < 64; t++)
          for (let i = 0; i < 64; i++) {
            let a = (i / 64) * 2 - 1,
              o = (t / 64) * 2 - 1,
              s = Math.hypot(a, o),
              c;
            if (e === 3) c = Math.max(0, 1 - s / 0.55) ** 1.5;
            else {
              let e = 0.75 + 0.18 * n(a, o);
              c =
                Math.max(0, 1 - s / e) ** 1.6 *
                (0.75 + 0.25 * n(a * 1.7, o * 1.7));
            }
            let l = (t * 64 * 4 + e * 64 + i) * 4;
            (r.data[l] = r.data[l + 1] = r.data[l + 2] = 255),
              (r.data[l + 3] = Math.round(Math.max(0, Math.min(1, c)) * 255));
          }
      }
      return n.putImageData(r, 0, 0), (e = new O(t)), (e.colorSpace = ``), e;
    };
  })(),
  Rr = `
attribute vec3 aPos;
attribute float aSize;
attribute float aRot;
attribute float aAlpha;
attribute float aTile;
attribute float aShade;
varying vec2 vUv;
varying float vAlpha;
varying float vShade;
#include <fog_pars_vertex>
void main() {
  vec4 mvPosition = modelViewMatrix * vec4(aPos, 1.0);
  float c = cos(aRot);
  float s = sin(aRot);
  vec2 q = position.xy;
  mvPosition.xy += vec2(c * q.x - s * q.y, s * q.x + c * q.y) * aSize;
  gl_Position = projectionMatrix * mvPosition;
  vUv = vec2((aTile + uv.x) / 4.0, uv.y);
  // カメラのすぐ前の粒は薄く
  vAlpha = aAlpha * smoothstep(0.04, 0.04 + aSize, -mvPosition.z);
  vShade = aShade;
  #include <fog_vertex>
}`,
  zr = `
uniform sampler2D map;
uniform vec3 tint;
varying vec2 vUv;
varying float vAlpha;
varying float vShade;
#include <common>
#include <fog_pars_fragment>
void main() {
  float a = texture2D(map, vUv).a * vAlpha;
  if (a < 0.003) discard;
  gl_FragColor = vec4(tint * vShade, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`,
  Br = class {
    group = new u();
    tint;
    floorAt = () => -1e9;
    ps = [];
    geo;
    at;
    view = new x();
    constructor(e = new E().setRGB(0.96, 0.93, 0.86, m)) {
      this.tint = e;
      let t = new y(),
        n = new d(1, 1);
      (t.index = n.index),
        t.setAttribute(`position`, n.attributes.position),
        t.setAttribute(`uv`, n.attributes.uv);
      let r = (e) => {
        let t = new T(new Float32Array(Ir * e), e);
        return t.setUsage(v), t;
      };
      this.at = {
        aPos: r(3),
        aSize: r(1),
        aRot: r(1),
        aAlpha: r(1),
        aTile: r(1),
        aShade: r(1),
      };
      for (let [e, n] of Object.entries(this.at)) t.setAttribute(e, n);
      (t.instanceCount = 0), (this.geo = t);
      let i = new w({
        uniforms: ue.merge([
          ye.fog,
          { map: { value: null }, tint: { value: new E() } },
        ]),
        vertexShader: Rr,
        fragmentShader: zr,
        transparent: !0,
        depthWrite: !1,
        fog: !0,
      });
      (i.uniforms.map.value = Lr()), (i.uniforms.tint.value = this.tint);
      let a = new c(t, i);
      (a.frustumCulled = !1),
        (a.renderOrder = 4),
        (a.onBeforeRender = (e, t, n) => this.view.copy(n.matrixWorldInverse)),
        this.group.add(a);
    }
    burst(e, t, r, i = 1) {
      let a = Math.random,
        o = this.floorAt(e.x, e.z),
        s = Math.round(8 * i);
      for (let c = 0; c < s; c++) {
        let s = r * (0.3 + a() * 0.7),
          c = new n(
            t.x * s + (a() - 0.5) * s * 1.1,
            t.y * s + a() * s * 0.5,
            t.z * s + (a() - 0.5) * s * 1.1,
          ),
          l = r * (0.04 + a() * 0.05);
        this.add({
          p: e.clone().addScaledVector(c, 0.03),
          v: c,
          life: 2 + a() * 2,
          s0: l,
          s1: l * (2.2 + a() * 1.5),
          a0: (0.16 + a() * 0.1) * Math.min(1, i + 0.4),
          sink: r * 0.035,
          drag: 3.2,
          tile: Math.floor(a() * 3),
          rot: a() * Math.PI * 2,
          spin: (a() - 0.5) * 0.6,
          shade: 0.8 + a() * 0.3,
          floor: o,
        });
      }
      let c = Math.round(6 * i);
      for (let i = 0; i < c; i++) {
        let i = r * (0.8 + a() * 1.4),
          s = new n(
            t.x * i + (a() - 0.5) * i * 1.2,
            t.y * i + a() * i * 0.9,
            t.z * i + (a() - 0.5) * i * 1.2,
          ),
          c = r * (0.008 + a() * 0.008);
        this.add({
          p: e.clone(),
          v: s,
          life: 1 + a() * 1.2,
          s0: c,
          s1: c,
          a0: 0.35 + a() * 0.25,
          sink: r * (0.25 + a() * 0.35),
          drag: 4.5,
          tile: 3,
          rot: 0,
          spin: 0,
          shade: 0.75 + a() * 0.45,
          floor: o,
        });
      }
    }
    add(e) {
      this.ps.length >= Ir && this.ps.shift(),
        this.ps.push({ ...e, age: 0, size: e.s0, a: 0, depth: 0 });
    }
    update(e) {
      for (let t = this.ps.length - 1; t >= 0; t--) {
        let n = this.ps[t];
        n.age += e;
        let i = n.age / n.life;
        if (i >= 1) {
          this.ps.splice(t, 1);
          continue;
        }
        n.v.multiplyScalar(Math.exp(-n.drag * e)),
          (n.v.y += (-n.sink - n.v.y) * Math.min(1, e * 1.5)),
          n.p.addScaledVector(n.v, e),
          n.p.y < n.floor &&
            ((n.p.y = n.floor),
            n.v.set(0, 0, 0),
            n.tile === 3 && (n.age = Math.max(n.age, n.life * 0.85))),
          (n.rot += n.spin * e),
          (n.size = n.s0 + (n.s1 - n.s0) * (1 - Math.exp(-3 * i)));
        let a = n.tile === 3 ? 1 : (n.s0 / n.size) ** 0.35;
        n.a =
          n.a0 * a * Math.min(1, n.age / 0.06) * (1 - r.smoothstep(i, 0.45, 1));
      }
      this.upload();
    }
    upload() {
      let e = this.view.elements,
        t = this.ps.filter((e) => e.a > 0.002);
      for (let n of t)
        n.depth = -(e[2] * n.p.x + e[6] * n.p.y + e[10] * n.p.z + e[14]);
      t.sort((e, t) => t.depth - e.depth);
      let n = this.at,
        r = n.aPos.array;
      if (
        (t.forEach((e, t) => {
          (r[t * 3] = e.p.x),
            (r[t * 3 + 1] = e.p.y),
            (r[t * 3 + 2] = e.p.z),
            (n.aSize.array[t] = e.size),
            (n.aRot.array[t] = e.rot),
            (n.aAlpha.array[t] = e.a),
            (n.aTile.array[t] = e.tile),
            (n.aShade.array[t] = e.shade);
        }),
        t.length > 0)
      )
        for (let e of Object.values(n))
          e.clearUpdateRanges(),
            e.addUpdateRange(0, t.length * e.itemSize),
            (e.needsUpdate = !0);
      this.geo.instanceCount = t.length;
    }
  },
  Vr = `./fish/`,
  Hr = (() => {
    let e = globalThis.__mtPreset;
    return !!e && !e.modern;
  })(),
  Q = Hr ? Vr : Qe(Vr),
  Ur = {
    katakuchi: { species: `katakuchi3d`, len: [0.07, 0.09] },
    maiwashi: {
      species: `maiwashi3d`,
      len: [0.1, 0.13],
      gait: `katakuchi`,
      ja: `マイワシ`,
      en: `Japanese sardine`,
      max: 30,
    },
    nishikigoi: {
      species: `nishikigoi3d`,
      len: [0.53, 0.57],
      gait: `tai`,
      group: `fresh`,
      ja: `錦鯉（大正三色）`,
      en: `Koi, Taisho Sanshoku`,
      max: 4,
    },
    nodoguro: {
      species: `nodoguro3d`,
      len: [0.2, 0.26],
      gait: `suzuki`,
      tweak: { structure: !0 },
      ja: `ノドグロ`,
      en: `Blackthroat seaperch`,
      max: 6,
    },
    kuromutsu: {
      species: `kuromutsu`,
      len: [0.25, 0.35],
      gait: `suzuki`,
      tweak: { structure: !0 },
      ja: `クロムツ`,
      en: `Japanese bluefish`,
      max: 6,
    },
    ginbuna: {
      species: `ginbuna3d`,
      len: [0.15, 0.25],
      gait: `tai`,
      group: `fresh`,
      ja: `ギンブナ`,
      en: `Silver crucian carp`,
      max: 8,
    },
    wakin: {
      species: `wakin3d`,
      len: [0.12, 0.2],
      gait: `tai`,
      group: `fresh`,
      ja: `金魚（和金）`,
      en: `Wakin goldfish`,
      max: 8,
    },
    yoshinobori: {
      species: `yoshinobori3d`,
      len: [0.05, 0.08],
      gait: `soko`,
      tweak: { restH: 0.06, restRock: 0.7 },
      group: `fresh`,
      ja: `ヨシノボリ`,
      en: `Yoshinobori goby`,
      max: 8,
    },
    blackbass: {
      species: `blackbass3d`,
      len: [0.3, 0.4],
      gait: `suzuki`,
      tweak: { structure: !0 },
      group: `fresh`,
      ja: `ブラックバス`,
      en: `Largemouth bass`,
      max: 3,
    },
    namazu: {
      species: `namazu3d`,
      len: [0.4, 0.6],
      gait: `soko`,
      tweak: { restH: 0.05, restRock: 0.15 },
      group: `fresh`,
      ja: `ナマズ`,
      en: `Japanese catfish`,
      max: 2,
    },
    dojou: {
      species: `dojou3d`,
      len: [0.1, 0.14],
      gait: `dojou`,
      group: `fresh`,
      ja: `ドジョウ`,
      en: `Oriental weatherfish`,
      max: 8,
    },
    kibinago: {
      species: `kibinago3d`,
      len: [0.08, 0.1],
      gait: `katakuchi`,
      ja: `キビナゴ`,
      en: `Silver-stripe round herring`,
      max: 30,
    },
    mahaze: {
      species: `mahaze3d`,
      len: [0.12, 0.18],
      gait: `soko`,
      tweak: { restH: 0.06, restRock: 0.2 },
      ja: `マハゼ`,
      en: `Yellowfin goby`,
      max: 8,
    },
    shirogisu: {
      species: `shirogisu3d`,
      len: [0.18, 0.25],
      gait: `soko`,
      tweak: { restH: 0.08, restRock: 0 },
      ja: `シロギス`,
      en: `Japanese whiting`,
      max: 8,
    },
    kawahagi: {
      species: `kawahagi3d`,
      len: [0.2, 0.25],
      gait: `tai`,
      ja: `カワハギ`,
      en: `Thread-sail filefish`,
      max: 6,
    },
    ishidai: {
      species: `ishidai3d`,
      len: [0.25, 0.35],
      gait: `tai`,
      ja: `イシダイ`,
      en: `Barred knifejaw`,
      max: 5,
    },
    kijihata: {
      species: `kijihata3d`,
      len: [0.25, 0.35],
      gait: `suzuki`,
      tweak: { structure: !0 },
      ja: `キジハタ（アコウ）`,
      en: `Red-spotted grouper`,
      max: 4,
    },
    ainame: {
      species: `ainame3d`,
      len: [0.25, 0.35],
      gait: `suzuki`,
      tweak: { structure: !0 },
      ja: `アイナメ`,
      en: `Fat greenling`,
      max: 4,
    },
    torafugu: {
      species: `torafugu3d`,
      len: [0.3, 0.4],
      gait: `tai`,
      ja: `トラフグ`,
      en: `Tiger puffer`,
      max: 3,
    },
    katsuo: {
      species: `katsuo3d`,
      len: [0.4, 0.55],
      gait: `saba`,
      ja: `カツオ`,
      en: `Skipjack tuna`,
      max: 3,
    },
    pandacory: {
      species: `pandacory3d`,
      len: [0.04, 0.05],
      gait: `soko`,
      tweak: { restH: 0.03, restRock: 0.1 },
      group: `tropical`,
      ja: `コリドラス・パンダ`,
      en: `Panda cory`,
      max: 10,
    },
    kakurekumanomi: {
      species: `kakurekumanomi`,
      len: [0.07, 0.09],
      gait: `tai`,
      group: `reef`,
      ja: `カクレクマノミ`,
      en: `Ocellaris clownfish`,
      max: 6,
    },
    aigo: {
      species: `aigo`,
      len: [0.2, 0.35],
      gait: `tai`,
      ja: `アイゴ`,
      en: `Mottled spinefoot`,
      max: 6,
    },
    shiroguchi: {
      species: `shiroguchi`,
      len: [0.25, 0.4],
      gait: `tai`,
      ja: `シログチ`,
      en: `White croaker`,
      max: 6,
    },
    akahata: {
      species: `akahata`,
      len: [0.25, 0.4],
      gait: `soko`,
      tweak: { restH: 0.05, restRock: 0.2 },
      ja: `アカハタ`,
      en: `Blacktip grouper`,
      max: 6,
    },
    budai: {
      species: `budai`,
      len: [0.3, 0.45],
      gait: `tai`,
      ja: `ブダイ`,
      en: `Japanese parrotfish`,
      max: 6,
    },
    managatsuo: {
      species: `managatsuo`,
      len: [0.25, 0.35],
      gait: `tai`,
      ja: `マナガツオ`,
      en: `Japanese silver pomfret`,
      max: 6,
    },
    azumanishiki: {
      species: `azumanishiki`,
      len: [0.13, 0.15],
      gait: `tai`,
      group: `fresh`,
      ja: `東錦`,
      en: `Azuma nishiki goldfish`,
      max: 6,
    },
    gonzui: {
      species: `gonzui`,
      len: [0.12, 0.15],
      gait: `dojou`,
      ja: `ゴンズイ`,
      en: `Striped eel catfish`,
      max: 20,
    },
    shiira: {
      species: `shiira`,
      len: [0.5, 0.6],
      gait: `saba`,
      ja: `シイラ`,
      en: `Common dolphinfish`,
      max: 4,
    },
    shubunkin: {
      species: `shubunkin`,
      len: [0.15, 0.2],
      gait: `tai`,
      group: `fresh`,
      ja: `朱文金`,
      en: `Shubunkin goldfish`,
      max: 8,
    },
    gar: {
      species: `gar`,
      len: [0.5, 0.6],
      gait: `suzuki`,
      group: `fresh`,
      ja: `アリゲーターガー`,
      en: `Alligator gar`,
      max: 3,
    },
    herabuna: {
      species: `herabuna`,
      len: [0.3, 0.4],
      gait: `tai`,
      group: `fresh`,
      ja: `ヘラブナ`,
      en: `Japanese white crucian carp`,
      max: 6,
    },
    kagokakidai: {
      species: `kagokakidai`,
      len: [0.12, 0.15],
      gait: `tai`,
      ja: `カゴカキダイ`,
      en: `Stripey`,
      max: 10,
    },
    umazurahagi: {
      species: `umazurahagi`,
      len: [0.25, 0.3],
      gait: `tai`,
      ja: `ウマヅラハギ`,
      en: `Black scraper`,
      max: 6,
    },
    matoudai: {
      species: `matoudai`,
      len: [0.3, 0.4],
      gait: `suzuki`,
      ja: `マトウダイ`,
      en: `John Dory`,
      max: 4,
    },
    kinki: {
      species: `kinki`,
      len: [0.25, 0.3],
      gait: `soko`,
      tweak: { restH: 0.05, restRock: 0.2 },
      ja: `キンキ（キチジ）`,
      en: `Broadbanded thornyhead`,
      max: 6,
    },
    itoyori: {
      species: `itoyori`,
      len: [0.25, 0.35],
      gait: `tai`,
      ja: `イトヨリダイ`,
      en: `Golden threadfin bream`,
      max: 6,
    },
    amadai: {
      species: `amadai`,
      len: [0.3, 0.4],
      gait: `soko`,
      tweak: { restH: 0.05, restRock: 0.2 },
      ja: `アマダイ`,
      en: `Red tilefish`,
      max: 4,
    },
    ikanago: {
      species: `ikanago`,
      len: [0.1, 0.15],
      gait: `katakuchi`,
      ja: `イカナゴ`,
      en: `Japanese sand lance`,
      max: 30,
    },
    urumeiwashi: {
      species: `urumeiwashi`,
      len: [0.2, 0.25],
      gait: `katakuchi`,
      ja: `ウルメイワシ`,
      en: `Round herring`,
      max: 20,
    },
    suketoudara: {
      species: `suketoudara`,
      len: [0.4, 0.5],
      gait: `aji`,
      ja: `スケトウダラ`,
      en: `Alaska pollock`,
      max: 6,
    },
    oranda: {
      species: `oranda`,
      len: [0.14, 0.18],
      gait: `tai`,
      group: `fresh`,
      ja: `オランダシシガシラ`,
      en: `Oranda goldfish`,
      max: 6,
    },
    bluegill: {
      species: `bluegill`,
      len: [0.15, 0.2],
      gait: `tai`,
      group: `fresh`,
      ja: `ブルーギル`,
      en: `Bluegill`,
      max: 6,
    },
    magoi: {
      species: `magoi`,
      len: [0.5, 0.6],
      gait: `tai`,
      group: `fresh`,
      ja: `コイ（真鯉）`,
      en: `Common carp`,
      max: 4,
    },
    kusafugu: {
      species: `kusafugu`,
      len: [0.1, 0.15],
      gait: `tai`,
      ja: `クサフグ`,
      en: `Grass puffer`,
      max: 10,
    },
    shirozake: {
      species: `shirozake`,
      len: [0.6, 0.7],
      gait: `aji`,
      ja: `シロザケ`,
      en: `Chum salmon`,
      max: 4,
    },
    shishamo: {
      species: `shishamo`,
      len: [0.12, 0.15],
      gait: `katakuchi`,
      ja: `シシャモ`,
      en: `Shishamo smelt`,
      max: 30,
    },
    hatahata: {
      species: `hatahata`,
      len: [0.15, 0.2],
      gait: `soko`,
      tweak: { restH: 0.05, restRock: 0.2 },
      ja: `ハタハタ`,
      en: `Japanese sandfish`,
      max: 12,
    },
    konoshiro: {
      species: `konoshiro`,
      len: [0.2, 0.25],
      gait: `katakuchi`,
      ja: `コノシロ`,
      en: `Dotted gizzard shad`,
      max: 20,
    },
    nishin: {
      species: `nishin`,
      len: [0.25, 0.3],
      gait: `katakuchi`,
      ja: `ニシン`,
      en: `Pacific herring`,
      max: 20,
    },
    madara: {
      species: `madara`,
      len: [0.6, 0.8],
      gait: `tai`,
      ja: `マダラ`,
      en: `Pacific cod`,
      max: 4,
    },
    bora: {
      species: `bora`,
      len: [0.4, 0.5],
      gait: `aji`,
      ja: `ボラ`,
      en: `Flathead grey mullet`,
      max: 6,
    },
    gamingchinanago: {
      species: `gamingchinanago`,
      len: [0.25, 0.4],
      gait: `chin`,
      group: `reef`,
      ja: `ゲーミングチンアナゴ`,
      en: `Gaming garden eel`,
      max: 12,
    },
    nishikianago: {
      species: `nishikianago`,
      len: [0.25, 0.4],
      gait: `chin`,
      group: `reef`,
      ja: `ニシキアナゴ`,
      en: `Splendid garden eel`,
      max: 12,
    },
    tatsunootoshigo: {
      species: `tatsunootoshigo`,
      len: [0.07, 0.1],
      gait: `hippo`,
      ja: `タツノオトシゴ`,
      en: `Crowned seahorse`,
      max: 6,
    },
    chinanago: {
      species: `chinanago`,
      len: [0.25, 0.4],
      gait: `chin`,
      group: `reef`,
      ja: `チンアナゴ`,
      en: `Spotted garden eel`,
      max: 12,
    },
    hakofugu: {
      species: `hakofugu`,
      len: [0.15, 0.25],
      gait: `hako`,
      group: `reef`,
      ja: `ハコフグ`,
      en: `Japanese boxfish`,
      max: 2,
    },
    akaei: {
      species: `akaei`,
      len: [0.5, 0.9],
      gait: `ei`,
      ja: `アカエイ`,
      en: `Red stingray`,
      max: 2,
    },
    makogarei: {
      species: `makogarei`,
      len: [0.25, 0.4],
      gait: `karei`,
      tweak: { mirror: !0 },
      ja: `マコガレイ`,
      en: `Marbled flounder`,
      max: 3,
    },
    hirame: {
      species: `hirame`,
      len: [0.4, 0.7],
      gait: `karei`,
      ja: `ヒラメ`,
      en: `Japanese flounder`,
      max: 2,
    },
    maanago: {
      species: `maanago`,
      len: [0.4, 0.6],
      gait: `unagi`,
      ja: `マアナゴ`,
      en: `Whitespotted conger`,
      max: 2,
    },
    unagi: {
      species: `unagi`,
      len: [0.4, 0.7],
      gait: `unagi`,
      group: `fresh`,
      ja: `ニホンウナギ`,
      en: `Japanese eel`,
      max: 2,
    },
    utsubo: {
      species: `utsubo`,
      len: [0.5, 0.8],
      gait: `unagi`,
      group: `reef`,
      ja: `ウツボ`,
      en: `Japanese moray eel`,
      max: 2,
    },
    comet: {
      species: `comet`,
      len: [0.15, 0.2],
      gait: `tai`,
      group: `fresh`,
      ja: `コメット`,
      en: `Comet goldfish`,
      max: 6,
    },
    sayori: {
      species: `sayori`,
      len: [0.25, 0.35],
      gait: `katakuchi`,
      ja: `サヨリ`,
      en: `Japanese halfbeak`,
      max: 20,
    },
    tsubameuo: {
      species: `tsubameuo`,
      len: [0.3, 0.45],
      gait: `tai`,
      group: `reef`,
      ja: `ナンヨウツバメウオ`,
      en: `Longfin batfish`,
      max: 2,
    },
    houbou: {
      species: `houbou`,
      len: [0.3, 0.4],
      gait: `soko`,
      tweak: { restH: 0.05, restRock: 0.2 },
      ja: `ホウボウ`,
      en: `Red gurnard`,
      max: 2,
    },
    kobudai: {
      species: `kobudai`,
      len: [0.5, 0.8],
      gait: `tai`,
      ja: `コブダイ`,
      en: `Asian sheepshead wrasse`,
      max: 2,
    },
    tobiuo: {
      species: `tobiuo`,
      len: [0.25, 0.35],
      gait: `aji`,
      ja: `トビウオ`,
      en: `Japanese flying fish`,
      max: 6,
    },
    mandarin: {
      species: `mandarin`,
      len: [0.05, 0.07],
      gait: `soko`,
      tweak: { restH: 0.05, restRock: 0.2 },
      group: `reef`,
      ja: `ニシキテグリ`,
      en: `Mandarinfish`,
      max: 2,
    },
    polypterus: {
      species: `polypterus`,
      len: [0.35, 0.45],
      gait: `dojou`,
      group: `tropical`,
      ja: `ポリプテルス・エンドリケリー`,
      en: `Saddled bichir`,
      max: 2,
    },
    asianarowana: {
      species: `asianarowana`,
      len: [0.5, 0.7],
      gait: `suzuki`,
      group: `tropical`,
      ja: `アジアアロワナ（紅龍）`,
      en: `Asian arowana, super red`,
      max: 1,
    },
    bristlenose: {
      species: `bristlenose`,
      len: [0.1, 0.13],
      gait: `soko`,
      tweak: { restH: 0.03, restRock: 0.1 },
      group: `tropical`,
      ja: `ブッシープレコ`,
      en: `Bristlenose pleco`,
      max: 2,
    },
    demekin: {
      species: `demekin`,
      len: [0.1, 0.15],
      gait: `tai`,
      group: `fresh`,
      ja: `出目金`,
      en: `Black telescope-eye goldfish`,
      max: 4,
    },
    ranchu: {
      species: `ranchu`,
      len: [0.1, 0.15],
      gait: `tai`,
      group: `fresh`,
      ja: `ランチュウ`,
      en: `Ranchu goldfish`,
      max: 4,
    },
    ryukin: {
      species: `ryukin`,
      len: [0.12, 0.18],
      gait: `tai`,
      group: `fresh`,
      ja: `琉金`,
      en: `Ryukin goldfish`,
      max: 4,
    },
    harisenbon: {
      species: `harisenbon`,
      len: [0.2, 0.3],
      gait: `tai`,
      group: `reef`,
      ja: `ハリセンボン`,
      en: `Long-spine porcupinefish`,
      max: 2,
    },
    minokasago: {
      species: `minokasago`,
      len: [0.25, 0.35],
      gait: `suzuki`,
      group: `reef`,
      ja: `ミノカサゴ`,
      en: `Lionfish`,
      max: 2,
    },
    tsunodashi: {
      species: `tsunodashi`,
      len: [0.15, 0.2],
      gait: `tai`,
      group: `reef`,
      ja: `ツノダシ`,
      en: `Moorish idol`,
      max: 4,
    },
    silverarowana: {
      species: `silverarowana`,
      len: [0.6, 0.9],
      gait: `suzuki`,
      group: `tropical`,
      ja: `シルバーアロワナ`,
      en: `Silver arowana`,
      max: 1,
    },
    kamuruchi: {
      species: `kamuruchi`,
      len: [0.5, 0.7],
      gait: `suzuki`,
      group: `fresh`,
      ja: `カムルチー（ライギョ）`,
      en: `Northern snakehead`,
      max: 2,
    },
    shimadojou: {
      species: `shimadojou`,
      len: [0.08, 0.11],
      gait: `dojou`,
      group: `fresh`,
      ja: `シマドジョウ`,
      en: `Striped spined loach`,
      max: 8,
    },
    kamatsuka: {
      species: `kamatsuka`,
      len: [0.15, 0.2],
      gait: `soko`,
      tweak: { restH: 0.05, restRock: 0.2 },
      group: `fresh`,
      ja: `カマツカ`,
      en: `Kamatsuka gudgeon`,
      max: 4,
    },
    donko: {
      species: `donko`,
      len: [0.12, 0.2],
      gait: `soko`,
      tweak: { restH: 0.05, restRock: 0.2 },
      group: `fresh`,
      ja: `ドンコ`,
      en: `Donko sleeper`,
      max: 4,
    },
    suzumedai: {
      species: `suzumedai`,
      len: [0.08, 0.12],
      gait: `tai`,
      ja: `スズメダイ`,
      en: `Pearl-spot chromis`,
      max: 20,
    },
    nenbutsu: {
      species: `nenbutsu`,
      len: [0.08, 0.11],
      gait: `tai`,
      ja: `ネンブツダイ`,
      en: `Half-lined cardinalfish`,
      max: 20,
    },
    kyusen: {
      species: `kyusen`,
      len: [0.15, 0.25],
      gait: `tai`,
      ja: `キュウセン`,
      en: `Multicolorfin rainbowfish wrasse`,
      max: 6,
    },
    mahata: {
      species: `mahata`,
      len: [0.4, 0.6],
      gait: `suzuki`,
      ja: `マハタ`,
      en: `Sevenband grouper`,
      max: 4,
    },
    akanehanagoi: {
      species: `akanehanagoi`,
      len: [0.08, 0.1],
      gait: `tai`,
      group: `reef`,
      ja: `アカネハナゴイ`,
      en: `Peach fairy basslet`,
      max: 12,
    },
    royalgramma: {
      species: `royalgramma`,
      len: [0.06, 0.08],
      gait: `suzuki`,
      group: `reef`,
      ja: `ロイヤルグラマ`,
      en: `Royal gramma`,
      max: 6,
    },
    honsomewake: {
      species: `honsomewake`,
      len: [0.08, 0.11],
      gait: `tai`,
      group: `reef`,
      ja: `ホンソメワケベラ`,
      en: `Bluestreak cleaner wrasse`,
      max: 4,
    },
    somewake: {
      species: `somewake`,
      len: [0.1, 0.13],
      gait: `tai`,
      group: `reef`,
      ja: `ソメワケヤッコ`,
      en: `Bicolor angelfish`,
      max: 4,
    },
    otocinclus: {
      species: `otocinclus`,
      len: [0.035, 0.045],
      gait: `soko`,
      tweak: { restH: 0.03, restRock: 0.1 },
      group: `tropical`,
      ja: `オトシンクルス`,
      en: `Otocinclus catfish`,
      max: 8,
    },
    koi_ogon: {
      species: `koi_ogon`,
      len: [0.5, 0.6],
      gait: `tai`,
      group: `fresh`,
      ja: `錦鯉（黄金）`,
      en: `Koi, Yamabuki Ogon`,
      max: 4,
    },
    koi_showa: {
      species: `koi_showa`,
      len: [0.5, 0.6],
      gait: `tai`,
      group: `fresh`,
      ja: `錦鯉（昭和三色）`,
      en: `Koi, Showa Sanshoku`,
      max: 4,
    },
    wakasagi: {
      species: `wakasagi`,
      len: [0.1, 0.13],
      gait: `katakuchi`,
      group: `fresh`,
      ja: `ワカサギ`,
      en: `Japanese smelt`,
      max: 30,
    },
    oyanirami: {
      species: `oyanirami`,
      len: [0.1, 0.13],
      gait: `suzuki`,
      group: `fresh`,
      ja: `オヤニラミ`,
      en: `Japanese aucha perch`,
      max: 4,
    },
    hokke: {
      species: `hokke`,
      len: [0.3, 0.4],
      gait: `suzuki`,
      ja: `ホッケ`,
      en: `Arabesque greenling`,
      max: 6,
    },
    ishigakidai: {
      species: `ishigakidai`,
      len: [0.3, 0.45],
      gait: `tai`,
      ja: `イシガキダイ`,
      en: `Spotted knifejaw`,
      max: 4,
    },
    kue: {
      species: `kue`,
      len: [0.5, 0.7],
      gait: `suzuki`,
      ja: `クエ`,
      en: `Longtooth grouper`,
      max: 4,
    },
    shimaaji: {
      species: `shimaaji`,
      len: [0.3, 0.5],
      gait: `aji`,
      ja: `シマアジ`,
      en: `White trevally`,
      max: 6,
    },
    napoleon: {
      species: `napoleon`,
      len: [0.6, 0.9],
      gait: `tai`,
      group: `reef`,
      ja: `メガネモチノウオ`,
      en: `Humphead wrasse`,
      max: 1,
    },
    mongara: {
      species: `mongara`,
      len: [0.25, 0.35],
      gait: `tai`,
      group: `reef`,
      ja: `モンガラカワハギ`,
      en: `Clown triggerfish`,
      max: 3,
    },
    hatatate: {
      species: `hatatate`,
      len: [0.06, 0.08],
      gait: `soko`,
      tweak: { restH: 0.05, restRock: 0.2 },
      group: `reef`,
      ja: `ハタタテハゼ`,
      en: `Fire goby`,
      max: 8,
    },
    debasuzume: {
      species: `debasuzume`,
      len: [0.06, 0.08],
      gait: `tai`,
      group: `reef`,
      ja: `デバスズメダイ`,
      en: `Blue green chromis`,
      max: 20,
    },
    fueyakko: {
      species: `fueyakko`,
      len: [0.15, 0.2],
      gait: `tai`,
      group: `reef`,
      ja: `フエヤッコダイ`,
      en: `Forcepsfish`,
      max: 6,
    },
    togecho: {
      species: `togecho`,
      len: [0.15, 0.2],
      gait: `tai`,
      group: `reef`,
      ja: `トゲチョウチョウウオ`,
      en: `Threadfin butterflyfish`,
      max: 6,
    },
    abeny: {
      species: `abeny`,
      len: [0.02, 0.03],
      gait: `tai`,
      group: `tropical`,
      ja: `アベニーパファー`,
      en: `Dwarf pufferfish`,
      max: 12,
    },
    clownloach: {
      species: `clownloach`,
      len: [0.1, 0.15],
      gait: `soko`,
      tweak: { restH: 0.05, restRock: 0.2 },
      group: `tropical`,
      ja: `クラウンローチ`,
      en: `Clown loach`,
      max: 8,
    },
    sterbai: {
      species: `sterbai`,
      len: [0.05, 0.06],
      gait: `soko`,
      tweak: { restH: 0.03, restRock: 0.1 },
      group: `tropical`,
      ja: `コリドラス・ステルバイ`,
      en: `Sterba's cory`,
      max: 12,
    },
    koi_kohaku: {
      species: `koi_kohaku`,
      len: [0.3, 0.6],
      gait: `tai`,
      group: `fresh`,
      ja: `錦鯉（紅白）`,
      en: `Nishikigoi koi, Kohaku`,
      max: 4,
    },
    kinmedai: {
      species: `kinmedai`,
      len: [0.25, 0.4],
      gait: `suzuki`,
      ja: `キンメダイ`,
      en: `Splendid alfonsino`,
      max: 6,
    },
    sanma: {
      species: `sanma`,
      len: [0.25, 0.35],
      gait: `katakuchi`,
      ja: `サンマ`,
      en: `Pacific saury`,
      max: 20,
    },
    kuromaguro: {
      species: `kuromaguro`,
      len: [0.7, 0.9],
      gait: `saba`,
      ja: `クロマグロ`,
      en: `Pacific bluefin tuna`,
      max: 2,
    },
    kanpachi: {
      species: `kanpachi`,
      len: [0.4, 0.7],
      gait: `aji`,
      ja: `カンパチ`,
      en: `Greater amberjack`,
      max: 4,
    },
    rurisuzume: {
      species: `rurisuzume`,
      len: [0.05, 0.08],
      gait: `tai`,
      group: `reef`,
      ja: `ルリスズメダイ`,
      en: `Sapphire devil damselfish`,
      max: 12,
    },
    tatejima: {
      species: `tatejima`,
      len: [0.25, 0.4],
      gait: `tai`,
      group: `reef`,
      ja: `タテジマキンチャクダイ`,
      en: `Emperor angelfish`,
      max: 4,
    },
    kiirohagi: {
      species: `kiirohagi`,
      len: [0.15, 0.2],
      gait: `aji`,
      group: `reef`,
      ja: `キイロハギ`,
      en: `Yellow tang`,
      max: 6,
    },
    nanyouhagi: {
      species: `nanyouhagi`,
      len: [0.2, 0.3],
      gait: `aji`,
      group: `reef`,
      ja: `ナンヨウハギ`,
      en: `Palette surgeonfish`,
      max: 6,
    },
    piranha: {
      species: `piranha`,
      len: [0.2, 0.3],
      gait: `tai`,
      group: `tropical`,
      ja: `ピラニア・ナッテリー`,
      en: `Red-bellied piranha`,
      max: 6,
    },
    aji: { species: `aji`, len: [0.13, 0.17], gait: `ajiTank` },
    buri: { species: `buri`, len: [0.4, 0.55], gait: `ajiTank` },
    hiramasa: { species: `hiramasa`, len: [0.45, 0.6], gait: `ajiTank` },
    saba: { species: `saba`, len: [0.22, 0.3], gait: `saba` },
    sawara: { species: `sawara`, len: [0.45, 0.6], gait: `saba` },
    kihada: { species: `kihada`, len: [0.55, 0.7], gait: `ajiTank` },
    madai: { species: `madai`, len: [0.25, 0.36], gait: `tai` },
    kurodai: { species: `kurodai`, len: [0.25, 0.35], gait: `tai` },
    isaki: { species: `isaki`, len: [0.2, 0.28], gait: `tai` },
    onagagure: { species: `onagagure`, len: [0.26, 0.36], gait: `tai` },
    kuchibuto: { species: `kuchibuto`, len: [0.24, 0.32], gait: `tai` },
    shibudai: { species: `shibudai`, len: [0.3, 0.4], gait: `tai` },
    seabass: {
      species: `seabass`,
      len: [0.4, 0.55],
      gait: `suzuki`,
      tweak: { headUp: 0.06, structure: !0 },
    },
    kamasu: { species: `kamasu`, len: [0.22, 0.32], gait: `suzuki` },
    mebaru: {
      species: `mebaru`,
      len: [0.15, 0.22],
      gait: `suzuki`,
      tweak: { headUp: 0.32, structure: !0 },
    },
    kasago: {
      species: `kasago`,
      len: [0.15, 0.22],
      gait: `soko`,
      tweak: { restH: 0.17, restRock: 0.6 },
    },
    magochi: {
      species: `magochi`,
      len: [0.32, 0.42],
      gait: `soko`,
      tweak: { restH: 0.06, restRock: 0 },
    },
    tachiuo: {
      species: `tachiuo`,
      len: [0.42, 0.55],
      gait: `tachiuo`,
      glint: !0,
      clearFin: !0,
    },
  };
if (!Hr)
  for (let [e, t] of Object.entries(Ur))
    Xe.has(e) && t.species === e + `3d` && (t.species = e + `glb`),
      Ye.has(e) && t.species === e + `3d` && (t.species = e);
var $ = {
  ayu: {
    pattern: `oikawa`,
    species: `ayu3d`,
    cm: [12, 16],
    role: `male`,
    group: `fresh`,
    ja: `鮎`,
    en: `Ayu sweetfish`,
    max: 8,
  },
  medaka: {
    pattern: `tetra`,
    species: `medaka3d`,
    cm: [3, 4],
    group: `fresh`,
    ja: `メダカ（ヒメダカ）`,
    en: `Himedaka`,
    max: 30,
  },
  motsugo: {
    pattern: `tetra`,
    species: `motsugo3d`,
    cm: [6, 9],
    group: `fresh`,
    ja: `モツゴ`,
    en: `Topmouth gudgeon`,
    max: 20,
  },
  yaritanago: {
    pattern: `oikawa`,
    species: `yaritanago3d`,
    cm: [7, 10],
    role: `male`,
    group: `fresh`,
    ja: `ヤリタナゴ`,
    en: `Yaritanago bitterling`,
    max: 10,
  },
  yamame: {
    pattern: `oikawa`,
    species: `yamame3d`,
    cm: [15, 22],
    role: `male`,
    group: `fresh`,
    ja: `ヤマメ`,
    en: `Yamame trout`,
    max: 6,
  },
  neontetra: {
    pattern: `tetra`,
    species: `neontetra3d`,
    cm: [3, 4],
    group: `tropical`,
    ja: `ネオンテトラ`,
    en: `Neon tetra`,
    max: 60,
  },
  ramynose: {
    pattern: `tetra`,
    species: `ramynose3d`,
    cm: [4, 5],
    group: `tropical`,
    ja: `ラミーノーズテトラ`,
    en: `Rummy-nose tetra`,
    max: 40,
  },
  platy: {
    pattern: `tetra`,
    species: `platy3d`,
    cm: [4, 6],
    group: `tropical`,
    ja: `プラティ`,
    en: `Southern platyfish`,
    max: 20,
  },
  miyuki: {
    pattern: `tetra`,
    species: `miyuki`,
    cm: [3, 4],
    group: `fresh`,
    ja: `幹之（みゆき）メダカ`,
    en: `Miyuki medaka`,
    max: 30,
  },
  garra: {
    pattern: `tetra`,
    species: `garra`,
    cm: [8, 10],
    group: `fresh`,
    ja: `ドクターフィッシュ`,
    en: `Doctor fish (Garra rufa)`,
    max: 20,
  },
  baratanago: {
    pattern: `oikawa`,
    species: `baratanago`,
    cm: [5, 7],
    role: `male`,
    group: `fresh`,
    ja: `タイリクバラタナゴ`,
    en: `Rosy bitterling`,
    max: 12,
  },
  itou: {
    pattern: `oikawa`,
    species: `itou`,
    cm: [50, 70],
    role: `male`,
    group: `fresh`,
    ja: `イトウ`,
    en: `Sakhalin taimen`,
    max: 3,
  },
  hatchet: {
    pattern: `tetra`,
    species: `hatchet`,
    cm: [3, 4],
    group: `tropical`,
    ja: `マーブルハチェット`,
    en: `Marbled hatchetfish`,
    max: 20,
  },
  apisto: {
    pattern: `discus`,
    species: `apisto`,
    cm: [6, 8],
    group: `tropical`,
    ja: `アピストグラマ・カカトゥオイデス`,
    en: `Cockatoo dwarf cichlid`,
    max: 4,
  },
  pearlgourami: {
    pattern: `discus`,
    species: `pearlgourami`,
    cm: [10, 12],
    group: `tropical`,
    ja: `パールグラミー`,
    en: `Pearl gourami`,
    max: 4,
  },
  swordtail: {
    pattern: `tetra`,
    species: `swordtail`,
    cm: [8, 12],
    group: `tropical`,
    ja: `ソードテール`,
    en: `Red swordtail`,
    max: 12,
  },
  congotetra: {
    pattern: `tetra`,
    species: `congotetra`,
    cm: [7, 8],
    group: `tropical`,
    ja: `コンゴテトラ`,
    en: `Congo tetra`,
    max: 20,
  },
  angelfish: {
    pattern: `discus`,
    species: `angelfish`,
    cm: [12, 15],
    group: `tropical`,
    ja: `エンゼルフィッシュ`,
    en: `Freshwater angelfish`,
    max: 4,
  },
  betta: {
    pattern: `discus`,
    species: `betta`,
    cm: [5, 7],
    group: `tropical`,
    ja: `ベタ（ハーフムーン）`,
    en: `Halfmoon betta`,
    max: 1,
  },
  guppy: {
    pattern: `tetra`,
    species: `guppy`,
    cm: [4, 6],
    group: `tropical`,
    ja: `グッピー`,
    en: `Fancy guppy`,
    max: 30,
  },
  kawamutsu: {
    pattern: `oikawa`,
    species: `kawamutsu`,
    cm: [10, 15],
    role: `male`,
    group: `fresh`,
    ja: `カワムツ`,
    en: `Dark chub`,
    max: 8,
  },
  ugui: {
    pattern: `oikawa`,
    species: `ugui`,
    cm: [20, 30],
    role: `male`,
    group: `fresh`,
    ja: `ウグイ`,
    en: `Japanese dace`,
    max: 6,
  },
  amago: {
    pattern: `oikawa`,
    species: `amago`,
    cm: [15, 25],
    role: `male`,
    group: `fresh`,
    ja: `アマゴ`,
    en: `Amago trout`,
    max: 6,
  },
  neonrainbow: {
    pattern: `tetra`,
    species: `neonrainbow`,
    cm: [5, 6],
    group: `tropical`,
    ja: `ネオンドワーフレインボー`,
    en: `Neon dwarf rainbowfish`,
    max: 20,
  },
  discus_pigeon: {
    pattern: `discus`,
    species: `discus_pigeon`,
    cm: [13, 17],
    group: `tropical`,
    ja: `ディスカス（ピジョンブラッド）`,
    en: `Discus, pigeon blood`,
    max: 4,
  },
  cherrybarb: {
    pattern: `tetra`,
    species: `cherrybarb`,
    cm: [4, 5],
    group: `tropical`,
    ja: `チェリーバルブ`,
    en: `Cherry barb`,
    max: 30,
  },
  akahire: {
    pattern: `tetra`,
    species: `akahire`,
    cm: [3, 4],
    group: `tropical`,
    ja: `アカヒレ`,
    en: `White cloud mountain minnow`,
    max: 30,
  },
  penguintetra: {
    pattern: `tetra`,
    species: `penguintetra`,
    cm: [5, 6],
    group: `tropical`,
    ja: `ペンギンテトラ`,
    en: `Penguin tetra`,
    max: 30,
  },
  youkihi: {
    pattern: `tetra`,
    species: `youkihi`,
    cm: [3, 4],
    group: `fresh`,
    ja: `楊貴妃メダカ`,
    en: `Youkihi medaka`,
    max: 30,
  },
  iwana: {
    pattern: `oikawa`,
    species: `iwana`,
    cm: [20, 35],
    role: `male`,
    group: `fresh`,
    ja: `イワナ`,
    en: `White-spotted char`,
    max: 6,
  },
  electricyellow: {
    pattern: `discus`,
    species: `electricyellow`,
    cm: [8, 10],
    group: `tropical`,
    ja: `エレクトリックイエロー`,
    en: `Electric yellow cichlid`,
    max: 10,
  },
  germanram: {
    pattern: `discus`,
    species: `germanram`,
    cm: [5, 7],
    group: `tropical`,
    ja: `ジャーマン・ブルー・ラム`,
    en: `German blue ram`,
    max: 12,
  },
  oscar: {
    pattern: `discus`,
    species: `oscar`,
    cm: [20, 30],
    group: `tropical`,
    ja: `オスカー`,
    en: `Oscar`,
    max: 3,
  },
  sumatra: {
    pattern: `tetra`,
    species: `sumatra`,
    cm: [5, 7],
    group: `tropical`,
    ja: `スマトラ`,
    en: `Tiger barb`,
    max: 20,
  },
  zebradanio: {
    pattern: `tetra`,
    species: `zebradanio`,
    cm: [4, 5],
    group: `tropical`,
    ja: `ゼブラダニオ`,
    en: `Zebra danio`,
    max: 30,
  },
  espei: {
    pattern: `tetra`,
    species: `espei`,
    cm: [3, 4],
    group: `tropical`,
    ja: `ラスボラ・エスパエ`,
    en: `Lambchop rasbora`,
    max: 40,
  },
  dwarfgourami: {
    pattern: `discus`,
    species: `dwarfgourami`,
    cm: [5, 7],
    group: `tropical`,
    ja: `ドワーフグラミー`,
    en: `Dwarf gourami`,
    max: 12,
  },
  blackmolly: {
    pattern: `tetra`,
    species: `blackmolly`,
    cm: [5, 8],
    group: `tropical`,
    ja: `ブラックモーリー`,
    en: `Black molly`,
    max: 20,
  },
  glowlight: {
    pattern: `tetra`,
    species: `glowlight`,
    cm: [3, 4],
    group: `tropical`,
    ja: `グローライトテトラ`,
    en: `Glowlight tetra`,
    max: 40,
  },
  nijimasu: {
    pattern: `oikawa`,
    species: `nijimasu`,
    cm: [20, 35],
    role: `male`,
    group: `fresh`,
    ja: `ニジマス`,
    en: `Rainbow trout`,
    max: 6,
  },
};
if (!Hr)
  for (let [e, t] of Object.entries($))
    Ye.has(e) && t.species === e + `3d` && (t.species = e);
Hr || (Ze(), (tt.on = !0));
var Wr = { plush_tetra: void 0, plush_turq: `turq`, plush_blue: `blue` };
function Gr(e) {
  let t = Je(e, 1);
  ai(t.root, !0);
  let n = new u(),
    r = new u();
  (r.rotation.y = Math.PI / 2),
    r.add(t.root),
    n.add(r),
    (n.userData.noSoftFins = !0);
  let i = Math.random() * 10;
  return {
    object: n,
    strain: Wr[e],
    pose(e, n) {
      t.swim(e, 0);
    },
    fins(e) {
      (i = e), t.flutter?.(i, 0, 0, 0);
    },
    setNear() {},
    syncMatrices() {},
  };
}
var Kr = {
    cardinal: [3, 5],
    discus_blue: [13, 17],
    discus_red: [13, 17],
    discus_turq: [13, 17],
    oikawa_male: [12, 15],
    oikawa_female: [9, 12],
  },
  qr = [
    {
      id: `tetra`,
      group: `tropical`,
      ja: `カージナルテトラ`,
      en: `Cardinal tetra`,
      max: 240,
    },
    {
      id: `discus_blue`,
      group: `tropical`,
      ja: `ディスカス（ブルーダイヤモンド）`,
      en: `Discus, blue diamond`,
      max: 4,
    },
    {
      id: `discus_red`,
      group: `tropical`,
      ja: `ディスカス（レッドメロン）`,
      en: `Discus, red melon`,
      max: 4,
    },
    {
      id: `discus_turq`,
      group: `tropical`,
      ja: `ディスカス（レッドターコイズ）`,
      en: `Discus, red turquoise`,
      max: 4,
    },
    {
      id: `oikawa_m`,
      group: `fresh`,
      ja: `オイカワ（オス・婚姻色）`,
      en: `Pale chub, male`,
      max: 10,
    },
    {
      id: `oikawa_f`,
      group: `fresh`,
      ja: `オイカワ（メス）`,
      en: `Pale chub, female`,
      max: 10,
    },
    { id: `aji`, group: `marine`, ja: `マアジ`, en: `Horse mackerel`, max: 12 },
    {
      id: `katakuchi`,
      group: `marine`,
      ja: `カタクチイワシ`,
      en: `Anchovy`,
      max: 40,
    },
    ...Object.entries(Ur)
      .filter(([e, t]) => t.ja && et(e))
      .map(([e, t]) => ({
        id: e,
        group: t.group ?? `marine`,
        ja: t.ja,
        en: t.en ?? t.ja,
        max: t.max ?? 10,
      })),
    { id: `saba`, group: `marine`, ja: `サバ`, en: `Mackerel`, max: 10 },
    { id: `mebaru`, group: `marine`, ja: `メバル`, en: `Rockfish`, max: 10 },
    { id: `kasago`, group: `marine`, ja: `カサゴ`, en: `Scorpionfish`, max: 6 },
    {
      id: `isaki`,
      group: `marine`,
      ja: `イサキ`,
      en: `Chicken grunt`,
      max: 10,
    },
    { id: `kamasu`, group: `marine`, ja: `カマス`, en: `Barracuda`, max: 8 },
    {
      id: `kurodai`,
      group: `marine`,
      ja: `クロダイ`,
      en: `Black sea bream`,
      max: 6,
    },
    { id: `madai`, group: `marine`, ja: `マダイ`, en: `Red sea bream`, max: 6 },
    {
      id: `onagagure`,
      group: `marine`,
      ja: `尾長グレ`,
      en: `Largescale blackfish`,
      max: 6,
    },
    { id: `kuchibuto`, group: `marine`, ja: `口太グレ`, en: `Opaleye`, max: 6 },
    {
      id: `shibudai`,
      group: `marine`,
      ja: `シブダイ`,
      en: `Star snapper`,
      max: 5,
    },
    { id: `magochi`, group: `marine`, ja: `マゴチ`, en: `Flathead`, max: 4 },
    {
      id: `seabass`,
      group: `marine`,
      ja: `シーバス（スズキ）`,
      en: `Seabass`,
      max: 4,
    },
    {
      id: `sawara`,
      group: `marine`,
      ja: `サワラ`,
      en: `Spanish mackerel`,
      max: 3,
    },
    { id: `buri`, group: `marine`, ja: `ブリ`, en: `Yellowtail`, max: 3 },
    { id: `hiramasa`, group: `marine`, ja: `ヒラマサ`, en: `Kingfish`, max: 3 },
    {
      id: `tachiuo`,
      group: `marine`,
      ja: `タチウオ`,
      en: `Cutlassfish`,
      max: 3,
    },
    {
      id: `kihada`,
      group: `marine`,
      ja: `キハダ`,
      en: `Yellowfin tuna`,
      max: 2,
    },
    {
      id: `redbee`,
      group: `shrimp`,
      ja: `レッドビーシュリンプ`,
      en: `Red bee shrimp`,
      max: 12,
    },
    {
      id: `tenaga`,
      group: `shrimp`,
      ja: `テナガエビ`,
      en: `Long-armed prawn`,
      max: 3,
    },
    {
      id: `aori_baby`,
      group: `other`,
      ja: `アオリイカ（子ども）`,
      en: `Bigfin reef squid, young`,
      max: 14,
    },
    {
      id: `aori_adult`,
      group: `other`,
      ja: `アオリイカ（大人）`,
      en: `Bigfin reef squid, adult`,
      max: 3,
    },
    {
      id: `kouika`,
      group: `other`,
      ja: `コウイカ`,
      en: `Golden cuttlefish`,
      max: 4,
    },
    {
      id: `plush_tetra`,
      group: `plush`,
      ja: `ぬいぐるみのカージナルテトラ`,
      en: `Plush cardinal tetra`,
      max: 100,
    },
    {
      id: `plush_turq`,
      group: `plush`,
      ja: `ぬいぐるみのディスカス・赤`,
      en: `Plush discus, red turquoise`,
      max: 4,
    },
    {
      id: `plush_blue`,
      group: `plush`,
      ja: `ぬいぐるみのディスカス・青`,
      en: `Plush discus, blue diamond`,
      max: 4,
    },
    ...Object.entries($)
      .filter(([e]) => et(e))
      .map(([e, t]) => ({
        id: e,
        group: t.group,
        ja: t.ja,
        en: t.en,
        max: t.max,
      })),
  ],
  Jr = [
    { id: `marine`, ja: `海水魚`, en: `Marine` },
    { id: `reef`, ja: `熱帯海水魚`, en: `Reef` },
    { id: `fresh`, ja: `淡水魚`, en: `Freshwater` },
    { id: `tropical`, ja: `熱帯淡水魚`, en: `Tropical` },
    { id: `shrimp`, ja: `エビ`, en: `Shrimp` },
    { id: `other`, ja: `その他`, en: `Others` },
    { id: `plush`, ja: `ぬいぐるみ`, en: `Plush toys` },
  ],
  Yr = {
    aori_baby: { species: `aori`, young: !0, size: [0.07, 0.1], k: 1, kv: 1 },
    aori_adult: {
      species: `aori`,
      young: !1,
      size: [0.22, 0.28],
      k: 2.8,
      kv: 1.9,
    },
    kouika: {
      species: `kouika`,
      young: !1,
      size: [0.13, 0.17],
      k: 1.8,
      kv: 1.4,
    },
  },
  Xr = {
    tetra: 0.045,
    discus_blue: 0.16,
    discus_red: 0.16,
    discus_turq: 0.16,
    oikawa_m: 0.15,
    oikawa_f: 0.13,
    redbee: 0.03,
    tenaga: 0.12,
    plush_tetra: 0.09,
  };
function Zr(e) {
  return Ur[e]
    ? Ur[e].len[1]
    : $[e]
      ? $[e].cm[1] / 100
      : Yr[e]
        ? Yr[e].size[1]
        : ti[e]
          ? ti[e].len
          : (Xr[e] ?? 0);
}
var Qr = (e) => Zr(e) <= F.w * 0.5 + 1e-6,
  $r = { tetra: 120, discus_blue: 1, discus_red: 1 },
  ei = { discus_blue: `blue`, discus_red: `red`, discus_turq: `turq` },
  ti = {
    plush_turq: { strain: `turq`, len: 0.19 },
    plush_blue: { strain: `blue`, len: 0.175 },
  },
  ni = (e, t) => e + Math.random() * (t - e);
function ri(e) {
  return (t) => {
    let n = Je(e, t);
    ai(n.root), si(n);
    for (let e of [
      `pectoral`,
      `pelvic`,
      `ribbon`,
      `finEvery`,
      `detail`,
      `lookAtViewer`,
    ])
      typeof n[e] != `function` && (n[e] = () => {});
    return n;
  };
}
var ii = new WeakSet();
function ai(e, t = !1) {
  e.traverse((e) => {
    let n = e.material;
    if (n)
      for (let e of Array.isArray(n) ? n : [n])
        ii.has(e) || (ii.add(e), He(e), t && oi(e));
  });
}
function oi(e) {
  let t = e;
  t.isMeshStandardMaterial &&
    ((t.roughness = 1), (t.metalness = 0), (t.envMapIntensity = 0));
  let n = e.onBeforeCompile;
  e.onBeforeCompile = (t, r) => {
    n.call(e, t, r),
      (t.fragmentShader = t.fragmentShader.replace(
        `#include <lights_fragment_end>`,
        `#include <lights_fragment_end>
reflectedLight.directSpecular = vec3(0.0);
reflectedLight.indirectSpecular = vec3(0.0);`,
      ));
  };
  let r = e.customProgramCacheKey.bind(e);
  (e.customProgramCacheKey = () => r() + `-matte`), (e.needsUpdate = !0);
}
function si(e) {
  let t = e.uniforms;
  if (!t?.uPectNew || !t.uPect2 || !t.uFin || typeof e.swim != `function`)
    return;
  let n = Math.PI * 2,
    i = r.clamp,
    a = [qe(), qe()],
    o = !1,
    s = e.swim.bind(e);
  (e.swim = (e, n, r, i) => {
    i === void 0 ? s(e, n, r ?? 0) : s(e, n, r ?? 0, i),
      o
        ? Ke(t, a[0], a[1])
        : (t.uPectNew.value.set(0.3, 0.75, 0.42, 0.35),
          t.uPectNew2.value.set(0.18, 0.09, 0.05, 0.5),
          t.uPectNew3.value.set(0.11, 0.1, 0, 0),
          t.uPectNew4.value.set(0, 0, 0, 0),
          t.uPectNew5?.value.set(0, 0, 0, 0),
          t.uPect2.value.set(0, 0, 0, 0.35));
  }),
    (e.pectoral = (...e) => {
      let t = e[0];
      if (t == null) o = !1;
      else {
        o = !0;
        for (let e of a) Object.assign(e, qe());
        if (e.length <= 3) {
          let r = i(e[1] ?? 0, 0, 1.3),
            o = e[2] ?? 0;
          a[0].ph = a[1].ph = t * n;
          for (let e of a) e.amp = 0.85 * r;
          (a[0].reach += Math.max(0, o)), (a[1].reach += Math.max(0, -o));
        } else {
          let [t, n = 0, r = 0.35, o = 0.75, s = 0, c = 0, l = 0] = e;
          (a[0].ph = t), (a[1].ph = n);
          let u = i(r / 0.35, 0, 1.5);
          for (let e of a)
            (e.amp = 0.85 * u),
              (e.spread = i(0.35 + 0.65 * o, 0, 1)),
              (e.reach = 0.5 * Math.max(0, o - 0.85));
          (a[0].reach += Math.max(0, s)),
            (a[1].reach += Math.max(0, -s)),
            (a[0].amp *= 1 + 0.35 * c),
            (a[1].amp *= 1 + 0.35 * l),
            (a[0].roll = 0.6 * c),
            (a[1].roll = 0.6 * l);
        }
      }
    }),
    (e.pectPose = (e, t) => {
      !e || !t
        ? (o = !1)
        : ((o = !0), Object.assign(a[0], e), Object.assign(a[1], t));
    });
}
var ci = (e) => Object.keys($).filter((t) => $[t].pattern === e);
function li(e, t) {
  let n = 0.01,
    i = Math.ceil(F.w / n) + 1,
    a = Math.ceil(F.d / n) + 1,
    o = new Float32Array(i * a);
  for (let r = 0; r < a; r++)
    for (let a = 0; a < i; a++) {
      let s = -F.w / 2 + a * n,
        c = -F.d / 2 + r * n,
        l = e(s, c);
      for (let n of [0.5, 1])
        for (let r = 0; r < 8; r++)
          l = Math.max(
            l,
            e(
              s + t * n * Math.cos(r * 0.785 + n),
              c + t * n * Math.sin(r * 0.785 + n),
            ),
          );
      o[r * i + a] = l;
    }
  return (e, t) => {
    let s = r.clamp((e + F.w / 2) / n, 0, i - 1.001),
      c = r.clamp((t + F.d / 2) / n, 0, a - 1.001),
      l = Math.floor(s),
      u = Math.floor(c),
      d = s - l,
      f = c - u,
      p = u * i + l;
    return (
      (o[p] * (1 - d) + o[p + 1] * d) * (1 - f) +
      (o[p + i] * (1 - d) + o[p + i + 1] * d) * f
    );
  };
}
var ui = !Hr && !0,
  di = class {
    scene;
    time;
    food;
    softTick = 0;
    school = null;
    flowT = 0;
    discus;
    oikawa = null;
    shrimps = null;
    prawns = [];
    schools = new Map();
    squids = new Map();
    plushTetras = [];
    plushDiscus = [];
    freshTetra = new Map();
    freshPlush = new Map();
    plushAll = [];
    plushBatch = null;
    plushCap = 0;
    schoolCap = 0;
    plushFloors = null;
    floorSmall = (e, t) => this.plushFloor().small(e, t);
    floorBig = (e, t) => this.plushFloor().big(e, t);
    plushSchool = new Wt(this.floorSmall);
    loaded = new Map();
    obstacles = [];
    counts = {};
    ground = null;
    rocks = [];
    leaves = null;
    oikawaLoaded = null;
    onChange = null;
    instant = !1;
    light;
    puff = new Br();
    busy = Promise.resolve();
    constructor(e, t, r, i) {
      (this.scene = e),
        (this.time = t),
        (this.food = r),
        (this.discus = this.newDiscus([])),
        (this.puff.floorAt = (e, t) =>
          this.ground ? this.ground.at(e, t) : I(e, t)),
        e.add(this.puff.group),
        We.tint.setRGB(1, 1, 1),
        We.ambient.setRGB(0, 0, 0),
        (We.rim.value = 0),
        (We.warm.value = 0),
        (We.lift.value = 0.05),
        (We.roughness = 0.6);
      let a = i.color.clone().multiplyScalar(i.intensity);
      this.light = {
        keyPos: { value: i.position.clone() },
        keyCol: { value: a },
        bounce: { value: ut(new E().setRGB(0.3, 0.29, 0.26), a) },
        up: { value: new n(0, 1, 0) },
      };
    }
    shade(e) {
      e.traverse((e) => {
        let t = e.material;
        if (t) for (let e of Array.isArray(t) ? t : [t]) Oe(e, this.time, !0);
      });
    }
    newDiscus(e) {
      let t = new dt(e.length, e);
      return (
        (t.flow = (e, t) => this.flow(e, t)),
        (t.onDash = (e, t) => this.school?.startle(e, t)),
        (t.ground = this.ground),
        (t.leaves = this.leaves?.stiff ?? null),
        (t.leavesAll = this.leaves?.all ?? null),
        this.shade(t.group),
        this.scene.add(t.group),
        t
      );
    }
    get(e) {
      return this.counts[e] ?? 0;
    }
    flow(e, t) {
      return pt(e, this.flowT, t);
    }
    set(e) {
      return (
        (this.busy = this.busy
          .then(() => this.apply(e))
          .catch((e) => console.error(e))),
        this.busy
      );
    }
    changed(e, t) {
      return t.some((t) => (e[t] ?? 0) !== (this.counts[t] ?? 0));
    }
    async apply(e) {
      let t = (t) => {
          if (!Qr(t)) return 0;
          let n = Math.round(e[t] ?? 0);
          return isFinite(n) ? Math.max(0, n) : 0;
        },
        n = this.counts,
        r = t(`tetra`);
      if (
        (this.school &&
          r > this.schoolCap &&
          (this.scene.remove(this.school.group), (this.school = null)),
        r > 0 && !this.school)
      ) {
        await this.once(`fish:cardinal`, () => ct(Q, [`cardinal`])),
          (this.schoolCap = Math.max(240, Math.ceil(r / 60) * 60));
        let e = L(`cardinal`)
          ? new lt(this.schoolCap, { build: ri(`cardinal`), cm: Kr.cardinal })
          : new lt(this.schoolCap);
        (e.time = this.flowT),
          (e.food = this.food),
          (e.obstacles = this.obstacles),
          (e.space = this.ground),
          this.scene.add(e.group);
        for (let t of [e.group, e.batch?.group]) t && this.shade(t);
        this.school = e;
      }
      this.school &&
        r !== (n.tetra ?? -1) &&
        this.school.thin(
          r >= this.schoolCap ? 1 : (r - 0.001) / this.schoolCap,
        );
      for (let n of ci(`tetra`)) {
        if (!this.changed(e, [n])) continue;
        let r = this.freshTetra.get(n);
        r && this.scene.remove(r.group), this.freshTetra.delete(n);
        let i = t(n);
        if (!i) continue;
        let a = $[n];
        await this.loadFresh(a);
        let o = new lt(i, { build: ri(a.species), cm: a.cm });
        (o.time = this.flowT),
          (o.food = this.food),
          (o.obstacles = this.obstacles),
          (o.space = this.ground),
          this.shade(o.group),
          this.scene.add(o.group),
          this.freshTetra.set(n, o);
      }
      let i = [`discus_blue`, `discus_red`, `discus_turq`],
        a = ci(`discus`);
      if (this.changed(e, [...i, ...a])) {
        let e = [];
        for (let n of i)
          for (let r = 0; r < t(n); r++)
            e.push(L(n) ? { id: n, build: ri(n), cm: Kr[n] } : ei[n]);
        let n = i.filter((e) => t(e) > 0);
        n.length &&
          (await Promise.all(
            n.map((e) => this.once(`fish:` + e, () => ct(Q, [e]))),
          ));
        for (let n of a) {
          let r = $[n];
          t(n) && (await this.loadFresh(r));
          for (let i = 0; i < t(n); i++)
            e.push({ id: n, build: ri(r.species), cm: r.cm });
        }
        this.scene.remove(this.discus.group), (this.discus = this.newDiscus(e));
      }
      let o = ci(`oikawa`);
      if (this.changed(e, [`oikawa_m`, `oikawa_f`, ...o])) {
        this.oikawa && this.scene.remove(this.oikawa.group),
          (this.oikawa = null);
        let e = L(`oikawa_male`),
          n = L(`oikawa_female`),
          r = e ? 0 : t(`oikawa_m`),
          i = n ? 0 : t(`oikawa_f`),
          a = [];
        if (
          (((e && t(`oikawa_m`)) || (n && t(`oikawa_f`))) &&
            (await this.once(`fish:oikawa_v2`, () =>
              ct(Q, [`oikawa_male`, `oikawa_female`]),
            )),
          e)
        )
          for (let e = 0; e < t(`oikawa_m`); e++)
            a.push({
              id: `oikawa_male`,
              build: ri(`oikawa_male`),
              cm: Kr.oikawa_male,
              role: `male`,
            });
        if (n)
          for (let e = 0; e < t(`oikawa_f`); e++)
            a.push({
              id: `oikawa_female`,
              build: ri(`oikawa_female`),
              cm: Kr.oikawa_female,
              role: `female`,
            });
        for (let e of o) {
          let n = $[e];
          t(e) && (await this.loadFresh(n));
          for (let r = 0; r < t(e); r++)
            a.push({
              id: e,
              build: ri(n.species),
              cm: n.cm,
              role: n.role ?? `female`,
            });
        }
        if (r + i + a.length > 0) {
          r + i > 0 &&
            ((this.oikawaLoaded ??= ct(Q, [`oikawa_male`, `oikawa_female`])),
            await this.oikawaLoaded);
          let e = new Ot(r, i, a);
          (e.food = this.food),
            (e.ground = this.ground),
            this.ground && e.resetStations(),
            this.shade(e.group),
            this.scene.add(e.group),
            (this.oikawa = e);
        }
      }
      if (this.changed(e, [`redbee`])) {
        if (this.shrimps)
          for (let e of this.shrimps.group) e.parent?.remove(e), Te.delete(e);
        this.shrimps = null;
        let e = t(`redbee`);
        if (e > 0) {
          let t = [];
          for (let n = 0; n < e; n++) {
            let e = 0,
              n = 0;
            for (
              let t = 0;
              t < 30 &&
              ((e =
                (Math.random() - 0.5) * (F.w - 0.3 * Math.min(1, F.w / 0.9))),
              (n = 0.02 + Math.random() * (F.d / 2 - 0.08)),
              this.onSandBlocked(e, n));
              t++
            );
            t.push({
              x: e,
              z: n,
              heading: Math.random() * Math.PI * 2,
              range: 0.12,
            });
          }
          let n = (e, t) =>
            Math.abs(e) > F.w / 2 - 0.025 || Math.abs(t) > F.d / 2 - 0.025;
          this.shrimps = await ft(this.scene, {
            places: t,
            groundAt: (e, t) => I(e, t),
            blocked: (e, t) => n(e, t) || this.onSandBlocked(e, t),
            time: this.time,
            light: this.light,
          });
          for (let e of this.shrimps.group) Te.add(e);
        }
      }
      if (this.changed(e, [`tenaga`])) {
        for (let e of this.prawns)
          e.object.parent?.remove(e.object),
            e.shade.parent?.remove(e.shade),
            Te.delete(e.object),
            Te.delete(e.shade);
        this.prawns = [];
        let e = t(`tenaga`),
          n = [...this.rocks].sort((e, t) => fi(t) - fi(e));
        for (let t = 0; t < e; t++) {
          let r = n[t],
            i,
            a;
          if (r) {
            let e = new oe().setFromObject(r);
            (i = (e.min.x + e.max.x) / 2 + (Math.random() - 0.5) * 0.1),
              (a = Math.min(F.d / 2 - 0.1, e.max.z - 0.02));
          } else {
            let r = e - Math.min(e, n.length),
              o = t - (e - r),
              s = F.d / 0.62,
              c = Math.min(
                0.4,
                (F.w - 0.3 * Math.min(1, F.w / 0.9)) / Math.max(1, r),
              );
            (i = (o - (r - 1) / 2) * c), (a = (-0.15 - (o % 2) * 0.05) * s);
          }
          let o = await Dt(this.scene, {
            inside: new b(i, a),
            outside: new b(
              i + (Math.random() - 0.5) * 0.04,
              Math.min(F.d / 2 - 0.05, a + 0.07),
            ),
            groundAt: (e, t) => I(e, t),
            rocks: this.rocks,
            time: this.time,
            light: this.light,
          });
          this.prawns.push(o), Te.add(o.object), Te.add(o.shade);
        }
      }
      for (let [e, n] of Object.entries(Ur)) {
        let r = t(e),
          i = this.schools.get(e),
          a = i ? i.count : 0;
        if (r !== a) {
          if ((i && r > i.max && (i.max = r), !i)) {
            await this.once(`fish:` + n.species, () =>
              $e(Q, { only: [n.species], fixed: !1 }),
            );
            let t = Math.min(3, Math.max(1, (n.len[0] + n.len[1]) / 2 / 0.08));
            (i = new nt(Math.max(r, qr.find((t) => t.id === e).max), {
              species: n.species,
              len: n.len,
              k: t,
              gait: n.gait,
              tweak: n.tweak,
              glint: n.glint,
              clearFin: n.clearFin,
              batch: !0,
            })),
              (i.obstacles = this.obstacles),
              (i.postFins = B),
              (i.postHaze = this.haze),
              (i.ground = this.ground),
              (i.puff = this.puff),
              (i.food = this.food),
              this.scene.add(i.group),
              this.schools.set(e, i);
          }
          if (r > a) i.release(r - a, this.instant);
          else {
            let e = i.fish
              .filter((e) => e.mode !== `gone`)
              .sort((e, t) => t.i - e.i);
            for (let t of e.slice(0, a - r)) t.mode = `gone`;
            i.sync();
          }
        }
      }
      let s = [...ci(`plushTetra`), ...ci(`plushDiscus`)];
      if (this.changed(e, [`plush_tetra`, ...Object.keys(ti), ...s])) {
        await this.once(`plush`, async () => {
          await Ht(`./`),
            Gt.dir.value.set(0.25, 0.85, 0.6).normalize(),
            Gt.color.value.setRGB(1, 0.9, 0.78).multiplyScalar(0.62),
            Gt.fill.value.setRGB(0.07, 0.07, 0.085),
            Gt.rim.value.setRGB(0.16, 0.19, 0.28);
        });
        let e = (e) => {
            this.scene.remove(e.toy.object), e.claim(null);
          },
          n = Object.keys(Wr).filter((e) => L(e) && t(e) > 0);
        n.length &&
          (await Promise.all(
            n.map((e) => this.once(`fish:` + e, () => ct(Q, [e]))),
          ));
        let r = t(`plush_tetra`),
          i = L(`plush_tetra`);
        for (; this.plushTetras.length > r; ) e(this.plushTetras.pop());
        for (; this.plushTetras.length < r; ) {
          let e = new Kt(
            ni(0.065, 0.08),
            this.floorSmall,
            this.food,
            this.plushSchool,
            i ? Gr(`plush_tetra`) : void 0,
          );
          this.scene.add(e.toy.object), this.plushTetras.push(e);
        }
        i &&
          this.plushBatch &&
          (this.scene.remove(this.plushBatch.mesh),
          this.plushBatch.mesh.dispose(),
          (this.plushBatch = null)),
          this.plushBatch &&
            r > this.plushCap &&
            (this.scene.remove(this.plushBatch.mesh),
            this.plushBatch.mesh.dispose(),
            (this.plushBatch = null)),
          r > 0 &&
            !this.plushBatch &&
            !i &&
            ((this.plushCap = Math.max(
              qr.find((e) => e.id === `plush_tetra`).max,
              Math.ceil(r / 50) * 50,
            )),
            (this.plushBatch = new qt(this.plushTetras[0].toy, this.plushCap)),
            this.scene.add(this.plushBatch.mesh));
        for (let [n, r] of Object.entries(ti)) {
          let i = this.plushDiscus.filter((e) => e.toy.strain === r.strain),
            a = t(n);
          for (let t of i.slice(a))
            e(t), this.plushDiscus.splice(this.plushDiscus.indexOf(t), 1);
          for (let e = i.length; e < a; e++) {
            let e = new Jt(
              r.strain,
              r.len * ni(0.95, 1.05),
              ni(-0.33, 0.33) * F.w,
              this.floorBig,
              this.food,
              L(n) ? Gr(n) : void 0,
            );
            this.scene.add(e.toy.object), this.plushDiscus.push(e);
          }
        }
        for (let n of s) {
          let r = $[n],
            i = this.freshPlush.get(n);
          i ||
            this.freshPlush.set(
              n,
              (i = {
                list: [],
                school: new Wt(this.floorSmall),
                batch: null,
                cap: 0,
              }),
            );
          let a = t(n);
          for (; i.list.length > a; ) e(i.list.pop());
          for (; i.list.length < a; ) {
            let e = ni(r.cm[0], r.cm[1]) / 100,
              t =
                r.pattern === `plushTetra`
                  ? new Kt(e, this.floorSmall, this.food, i.school, r.toy())
                  : new Jt(
                      `blue`,
                      e,
                      ni(-0.33, 0.33) * F.w,
                      this.floorBig,
                      this.food,
                      r.toy(),
                    );
            this.scene.add(t.toy.object), i.list.push(t);
          }
          r.pattern === `plushTetra` &&
            (i.batch &&
              a > i.cap &&
              (this.scene.remove(i.batch.mesh),
              i.batch.mesh.dispose(),
              (i.batch = null)),
            a > 0 &&
              !i.batch &&
              ((i.cap = Math.max(r.max, Math.ceil(a / 50) * 50)),
              (i.batch = new qt(i.list[0].toy, i.cap)),
              this.scene.add(i.batch.mesh)));
        }
        this.plushAll = [
          ...this.plushTetras,
          ...this.plushDiscus,
          ...[...this.freshPlush.values()].flatMap((e) => e.list),
        ];
        for (let e of this.plushAll) e.others = this.plushAll;
      }
      for (let [e, n] of Object.entries(Yr)) {
        let r = t(e),
          i = this.squids.get(e);
        if (
          r === (i?.agents.length ?? 0) ||
          (i && this.scene.remove(i.group), this.squids.delete(e), !r)
        )
          continue;
        let a = await this.once(`squid:` + n.species, () => Se(n.species)),
          o = a ? (n.young ? Ue(a) : a) : null,
          s = Array.from(
            { length: r },
            () => n.size[0] + Math.random() * (n.size[1] - n.size[0]),
          ),
          c = new rt(o, r, {
            sizes: n.young ? void 0 : s,
            k: n.k,
            kv: n.kv,
            skin: n.young,
            calm: !n.young,
            species: n.species,
          });
        if ((n.young && c.agents.length > r && (c.agents.length = r), !n.young))
          for (let e of c.agents) Be(e.sq);
        (c.obstacles = this.obstacles),
          (c.space = this.ground),
          this.scene.add(c.group),
          this.squids.set(e, c);
      }
      (this.counts = Object.fromEntries(qr.map((e) => [e.id, t(e.id)]))),
        this.onChange?.();
    }
    plushOf(e) {
      if (e === `plush_tetra`) return this.plushTetras;
      let t = this.freshPlush.get(e);
      if (t) return t.list;
      let n = ti[e];
      return n ? this.plushDiscus.filter((e) => e.toy.strain === n.strain) : [];
    }
    plushFloor() {
      if (!this.plushFloors) {
        let e = this.ground,
          t = e ? (t, n) => e.at(t, n) : I;
        this.plushFloors = { small: li(t, 0.06), big: li(t, 0.12) };
      }
      return this.plushFloors;
    }
    loadFresh(e) {
      return e.species
        ? this.once(`fish:` + e.species, () =>
            $e(Q, { only: [e.species], fixed: !1 }),
          )
        : Promise.resolve();
    }
    once(e, t) {
      let n = this.loaded.get(e);
      return n || ((n = t()), this.loaded.set(e, n)), n;
    }
    blocked = () => !1;
    onSandBlocked(e, t) {
      return this.ground ? this.ground.onSand(e, t) : this.blocked(e, t);
    }
    settle(e, t, n, r) {
      (this.rocks = e),
        (this.ground = t),
        (this.plushFloors = null),
        (this.leaves = n.length
          ? { stiff: new Ge(n, !0), all: new Ge(n) }
          : null),
        this.school && ((this.school.obstacles = r), (this.school.space = t)),
        (this.obstacles = r);
      for (let e of this.freshTetra.values()) (e.obstacles = r), (e.space = t);
      for (let e of this.schools.values()) (e.obstacles = r), (e.ground = t);
      for (let e of this.squids.values()) (e.obstacles = r), (e.space = t);
      (this.discus.ground = t),
        (this.discus.leaves = this.leaves?.stiff ?? null),
        (this.discus.leavesAll = this.leaves?.all ?? null),
        this.oikawa && (this.oikawa.ground = t);
      for (let t of this.prawns) t.setRocks(e);
      if (this.instant) for (let e of this.schools.values()) e.unstick();
    }
    reseat() {
      this.oikawa?.resetStations();
    }
    update(e, t, n, r) {
      ui && (++this.softTick % 30 == 1 && ot(this.scene, !1), st(n, r)),
        this.discus.update(e),
        e > 0 && (this.flowT += e),
        this.school &&
          ((this.school.movers = this.discus.movers()),
          this.school.update(e, t));
      for (let n of this.freshTetra.values())
        (n.movers = this.discus.movers()), n.update(e, t);
      this.oikawa?.update(e, t), this.shrimps?.update(e, n, r);
      let i = [
        ...(this.school?.agents ?? []),
        ...[...this.freshTetra.values()].flatMap((e) => e.agents),
        ...(this.oikawa?.agents ?? []),
      ];
      for (let t of this.prawns) t.update(e, n, r, i);
      Ve.time.value = t;
      for (let n of this.squids.values()) n.update(e, t);
      if ((this.collectBodies(), this.plushAll.length)) {
        this.plushSchool.update(e);
        for (let t of this.freshPlush.values())
          t.list.length && t.school.update(e);
        for (let n of this.plushAll) n.update(e, t);
        Vt(this.plushAll, e);
      }
      for (let t of this.schools.values())
        (t.bodies = this.bodies),
          (t.viewer = n.position),
          t.update(e, []),
          t.sync();
      this.puff.update(e);
    }
    bodies = [];
    extraBodies = new Map();
    collectBodies() {
      let e = this.bodies;
      e.length = 0;
      for (let t of this.schools.values())
        for (let n of t.fish) n.mode === `free` && e.push(t.bodyOf(n));
      let t = (t, r, i, a, o) => {
        let s = this.extraBodies.get(t);
        s ||
          this.extraBodies.set(
            t,
            (s = { a: new n(), b: new n(), r: 0, owner: t }),
          );
        let c = Math.sin(i) * a * 0.45,
          l = Math.cos(i) * a * 0.45;
        s.a.set(r.x + c, r.y, r.z + l),
          s.b.set(r.x - c, r.y, r.z - l),
          (s.r = o),
          e.push(s);
      };
      for (let e of this.discus.agents)
        t(e, e.center, e.yaw, e.len * 0.6, e.len * 0.3);
      for (let e of this.oikawa?.agents ?? [])
        t(e, e.center, e.yaw, e.len, e.len * 0.09);
      for (let e of this.plushAll)
        t(
          e,
          e.pos,
          Math.atan2(e.dir.x, e.dir.z),
          e.len,
          e.len * (e instanceof Jt ? 0.3 : 0.14),
        );
    }
    preloadSkin(e) {
      return this.once(`fish:` + e, () => $e(Q, { only: [e], fixed: !1 }));
    }
    skinned = [];
    reskin(e, t) {
      for (let e of this.skinned) e.t && clearTimeout(e.t);
      let n = (e, t) => e.mesh?.skin?.(t);
      if (!t) {
        for (let e of this.skinned)
          e.t = setTimeout(() => n(e.f, null), Math.random() * 600);
        this.skinned = [];
        return;
      }
      let r = e.flatMap(
        (e) => this.schools.get(e)?.fish.filter((e) => e.mode !== `gone`) ?? [],
      );
      this.skinned = r.map((e) => ({
        f: e,
        t: setTimeout(() => n(e, t), Math.random() * 600),
      }));
    }
    startleSea(e, t) {
      for (let n of this.schools.values())
        for (let r of n.fish) {
          if (r.mode !== `free`) continue;
          let i = r.pos.distanceTo(e);
          i < t + r.len * 0.5 && n.escape(r, e, i * 0.35);
        }
    }
    lod(e, t, n) {
      this.school?.lod(e, t, n);
      for (let r of this.freshTetra.values()) r.lod(e, t, n);
      this.discus.lod(e, t, n), this.oikawa?.lod(e, t, n);
      for (let r of this.squids.values()) r.lod(e, t, n);
      for (let r of this.schools.values()) r.finLod(e, t, n);
      this.plushTetras.length + this.plushDiscus.length
        ? Ut([...this.plushTetras, ...this.plushDiscus], this.plushBatch, e, t)
        : this.plushBatch && (this.plushBatch.mesh.count = 0);
      for (let n of this.freshPlush.values())
        n.list.length
          ? Ut(n.list, n.batch, e, t)
          : n.batch && (n.batch.mesh.count = 0);
    }
    haze = null;
    finsAfter(e, t, n, r) {
      let i =
        (this.oikawa?.agents.some((e) => e.finsAfter) ?? !1) ||
        [...this.schools.values()].some((e) => e.finsAfter);
      return (
        i &&
          ((B.tSceneDepth.value = e.depthTexture),
          B.uSceneRes.value.set(e.width, e.height),
          (B.uFpNear.value = t.near),
          (B.uFpFar.value = t.far),
          (B.uFpFocus.value = n.dist.value),
          (B.uFpAperture.value = n.aperture.value),
          (B.uFpMaxR.value = n.aperture.value > 5e-4 ? r : 0)),
        i ||
          (this.school?.agents.some((e) => e.finsAfter) ?? !1) ||
          [...this.freshTetra.values()].some((e) =>
            e.agents.some((e) => e.finsAfter),
          ) ||
          this.discus.agents.some((e) => e.finsAfter)
      );
    }
    dir = new n();
    at = new n();
    tmpV = new n();
    castShadows() {
      let e = this.dir;
      for (let t of this.discus.agents)
        e.set(
          Math.sin(t.yaw) * Math.cos(t.pitch),
          Math.sin(t.pitch),
          Math.cos(t.yaw) * Math.cos(t.pitch),
        ),
          P(t.pos, e, 0.5 * t.len, 0.5 * t.len, 0.4 * t.len, 0.075 * t.len);
      for (let t of this.oikawa?.agents ?? [])
        e.set(
          Math.sin(t.yaw) * Math.cos(t.pitch),
          Math.sin(t.pitch),
          Math.cos(t.yaw) * Math.cos(t.pitch),
        ),
          je(t.pos, e, t.len);
      for (let t of this.shrimps?.list ?? [])
        t.B.getWorldPosition(this.at),
          e.set(1, 0, 0).transformDirection(t.object.matrixWorld),
          this.at.addScaledVector(e, -0.004),
          P(this.at, e, 0.013, 0.012, 0.0023, 0.002);
      for (let t of this.prawns) {
        let n = t.prawn;
        n.B.getWorldPosition(this.at),
          e.set(Math.cos(n.heading), 0, -Math.sin(n.heading)),
          this.at.addScaledVector(e, -0.012),
          P(this.at, e, 0.035, 0.035, 0.005, 0.006);
      }
      for (let t of this.schools.values())
        for (let n of Me(
          t.fish.filter((e) => e.mode === `free`),
          8,
          (e) => (e.bur ? 0 : e.pos.y - I(e.pos.x, e.pos.z)),
        ))
          if (
            (e.set(
              Math.sin(n.yaw) * Math.cos(n.pitch),
              -Math.sin(n.pitch),
              Math.cos(n.yaw) * Math.cos(n.pitch),
            ),
            n.bur)
          ) {
            if (n.bur.out > 0.02) {
              let t = 0.024 * n.len;
              this.at.set(n.bur.x, n.bur.y, n.bur.z);
              let r = n.bur,
                i = 0.5 * Math.max(0.06, r.out - 0.02) * n.len,
                a = Math.hypot(r.kF, r.kL),
                o = Math.hypot(r.arcF, r.arcL),
                s = a < 0.001 ? 0 : (i * (1 - Math.cos(a))) / a,
                c = a < 0.001 ? i : (i * Math.sin(a)) / a,
                l =
                  s +
                  (o < 0.001
                    ? i * Math.sin(a)
                    : (i * (Math.cos(a) - Math.cos(a + o))) / o),
                u =
                  c +
                  (o < 0.001
                    ? i * Math.cos(a)
                    : (i * (Math.sin(a + o) - Math.sin(a))) / o),
                d = r.kF + r.arcF,
                f = r.kL + r.arcL,
                p = Math.hypot(d, f) || 1,
                m = Math.sin(n.yaw),
                h = Math.cos(n.yaw);
              e.set(
                ((m * d) / p - (h * f) / p) * l,
                u,
                ((h * d) / p + (m * f) / p) * l,
              ),
                De(this.at, this.tmpV.copy(this.at).add(e), t);
            }
          } else
            t.gait.stand
              ? P(
                  n.pos,
                  e.set(0, 1, 0),
                  0.5 * n.len,
                  0.5 * n.len,
                  0.12 * n.len,
                  0.12 * n.len,
                )
              : je(n.pos, e, n.len);
      for (let t of this.squids.values())
        for (let n of t.agents)
          e.set(
            Math.sin(n.yaw) * Math.cos(n.pitch),
            -Math.sin(n.pitch),
            Math.cos(n.yaw) * Math.cos(n.pitch),
          ),
            P(n.pos, e, 0.9 * n.ml, 0.9 * n.ml, 0.22 * n.ml, 0.28 * n.ml);
      for (let t of this.plushDiscus)
        P(
          t.toy.object.position,
          e.copy(t.dir),
          0.45 * t.len,
          0.33 * t.len,
          0.3 * t.len,
          0.09 * t.len,
        );
      for (let t of Me(
        this.plushTetras,
        12,
        (e) => e.pos.y - e.floor(e.pos.x, e.pos.z),
      ))
        P(
          t.toy.object.position,
          e.copy(t.dir),
          0.4 * t.len,
          0.42 * t.len,
          0.15 * t.len,
          0.11 * t.len,
        );
      for (let t of this.freshPlush.values())
        for (let n of t.list)
          P(
            n.toy.object.position,
            e.copy(n.dir),
            0.4 * n.len,
            0.42 * n.len,
            0.15 * n.len,
            0.11 * n.len,
          );
      for (let t of Me(
        [
          ...(this.school?.agents ?? []),
          ...[...this.freshTetra.values()].flatMap((e) => e.agents),
        ],
        24,
        (e) => e.pos.y - I(e.pos.x, e.pos.z),
      ))
        e.set(
          Math.sin(t.yaw) * Math.cos(t.pitch),
          Math.sin(t.pitch),
          Math.cos(t.yaw) * Math.cos(t.pitch),
        ),
          je(t.pos, e, t.len);
    }
    any() {
      return qr.some((e) => this.get(e.id) > 0);
    }
  },
  fi = (e) => (
    e.geometry.boundingSphere || e.geometry.computeBoundingSphere(),
    e.geometry.boundingSphere.radius * e.scale.x
  ),
  pi = (e) => Math.min(1, Math.max(0, 0.5 - e / F.d)),
  mi = (e) => Math.max(-1, Math.min(1, e / (F.w / 2))),
  hi = (e, t, n) => {
    let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
    return r * r * (3 - 2 * r);
  },
  gi = [
    {
      id: `flat`,
      ja: `平ら`,
      en: `Flat`,
      f: (e) => 0.065 + 0.02 * e,
      near: 0.45,
    },
    {
      id: `gentle`,
      ja: `ゆるやかに上がる`,
      en: `Gentle rise`,
      f: (e) => 0.045 + 0.09 * e ** 1.3,
      near: 0.38,
    },
    {
      id: `standard`,
      ja: `手前を下げて奥へ`,
      en: `Low front, high back`,
      f: (e) => 0.032 + 0.17 * e ** 1.45,
      near: 0.3,
    },
    {
      id: `steep`,
      ja: `奥へ急に上がる`,
      en: `Steep rise`,
      f: (e) => 0.028 + 0.26 * e ** 1.7,
      near: 0.16,
    },
    {
      id: `terrace`,
      ja: `奥に段`,
      en: `Back terrace`,
      f: (e) => 0.04 + 0.035 * e + 0.14 * hi(0.4, 0.66, e),
      near: 0.25,
    },
  ],
  _i = [
    { id: `none`, ja: `なし`, en: `None`, f: () => 0 },
    {
      id: `both`,
      ja: `左右に盛る`,
      en: `Mound both sides`,
      f: (e) => hi(0.18, 0.92, Math.abs(e)),
    },
    {
      id: `center`,
      ja: `真ん中に盛る`,
      en: `Mound the center`,
      f: (e) => Math.exp(-((e / 0.42) ** 2)),
    },
    {
      id: `left`,
      ja: `左に盛る`,
      en: `Mound the left`,
      f: (e) => hi(0.05, -0.9, e),
    },
    {
      id: `right`,
      ja: `右に盛る`,
      en: `Mound the right`,
      f: (e) => hi(-0.05, 0.9, e),
    },
    {
      id: `twin`,
      ja: `二つの山`,
      en: `Two hills`,
      f: (e) => Math.exp(-(((Math.abs(e) - 0.52) / 0.26) ** 2)),
    },
  ],
  vi = 0.22,
  yi = (e) => (e > 0.38 ? 0.38 + (e - 0.38) * 0.35 : e),
  bi = `standard+both`,
  xi = {
    slope: `standard+none`,
    flat: `flat+none`,
    valley: `gentle+both`,
    mound: `gentle+center`,
    left: `gentle+left`,
    right: `gentle+right`,
    terrace: `terrace+none`,
    steep: `steep+none`,
  };
function Si(e) {
  if (typeof e != `string`) return null;
  if (xi[e]) return xi[e];
  let [t, n] = e.split(`+`);
  return gi.some((e) => e.id === t) && _i.some((e) => e.id === n) ? e : null;
}
var Ci = (e) => {
  let [t, n] = e.split(`+`);
  return {
    fb: gi.find((e) => e.id === t) ?? gi[2],
    side: _i.find((e) => e.id === n) ?? _i[0],
  };
};
function wi(e) {
  let { fb: t, side: n } = Ci(e),
    r = t.f(0),
    i = t.f(1) - r;
  return (e, a) => {
    let o = pi(a),
      s = (t.f(o) - r) / i;
    return ke.hs * yi(t.f(o) + vi * n.f(mi(e)) * (t.near + (1 - t.near) * s));
  };
}
var Ti = 104,
  Ei = 78,
  Di = (
    e,
    t,
  ) => `<svg viewBox="0 0 ${Ti} ${Ei}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs><linearGradient id="${t}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2a5c"/><stop offset="1" stop-color="#0b1030"/></linearGradient></defs>
  <rect x="8" y="8" width="88" height="60" fill="url(#${t})"/>
  ${e}
  <rect x="8" y="8" width="88" height="60" fill="none" stroke="#a9c4ff" stroke-opacity=".35"/>
</svg>`,
  Oi = (e, t) => {
    let n = e.map(
      (n, r) =>
        `${(8 + (r / (e.length - 1)) * 88).toFixed(1)},${(68 - n * t).toFixed(1)}`,
    );
    return {
      fill: `M8,68 L${n.join(` L`)} L96,68 Z`,
      line: `M${n.join(` L`)}`,
    };
  };
function ki(e, t = `手前`, n = `奥`) {
  let r = gi.find((t) => t.id === e).f,
    i = Oi(
      Array.from({ length: 41 }, (e, t) => r(t / 40)),
      46 / 0.3,
    );
  return Di(
    `<path d="${i.fill}" fill="#d9d3c2"/><path d="${i.line}" fill="none" stroke="#fff" stroke-opacity=".6"/>
  <text x="11" y="18" font-size="8" fill="#a9b6e6" font-family="system-ui,sans-serif">${t}</text><text x="93" y="18" font-size="8" fill="#a9b6e6" text-anchor="end" font-family="system-ui,sans-serif">${n}</text>`,
    `tf-` + e,
  );
}
function Ai(e) {
  let t = wi(`standard+${e}`),
    n = (e) =>
      Array.from({ length: 41 }, (n, r) => t(-F.w / 2 + (r / 40) * F.w, e)),
    r = Oi(n(-F.d / 2 + 0.03), 46 / 0.36 / ke.hs),
    i = Oi(n(F.d / 2 - 0.03), 46 / 0.36 / ke.hs);
  return Di(
    `<path d="${r.fill}" fill="#8d8a7c"/><path d="${i.fill}" fill="#d9d3c2"/><path d="${i.line}" fill="none" stroke="#fff" stroke-opacity=".55"/>`,
    `ts-` + e,
  );
}
function ji(e) {
  if (!e || typeof e != `object`) return;
  let t = {};
  for (let n of _n) {
    let r = bn(e[n.id], n.id);
    r > 0 && (t[n.id] = r);
  }
  return Object.keys(t).length ? t : void 0;
}
var Mi = () => ({
    v: 1,
    sand: `white`,
    terrain: bi,
    items: [],
    carpets: {},
    fish: { ...$r },
    ...(Zt === `180` ? {} : { size: Zt }),
  }),
  Ni = `nachat.mytank.v1`;
function Pi(e) {
  let t = [];
  for (let n = 0; n < e.length; ) {
    let r = e[n],
      i = 1;
    for (; n + i < e.length && e[n + i] === r && i < 255; ) i++;
    t.push(r, i), (n += i);
  }
  let n = ``;
  for (let e of t) n += String.fromCharCode(e);
  return btoa(n);
}
function Fi(e) {
  let t = new Uint8Array(Z.nx * Z.nz);
  try {
    let n = atob(e),
      r = 0;
    for (let e = 0; e + 1 < n.length; e += 2) {
      let i = n.charCodeAt(e),
        a = n.charCodeAt(e + 1);
      t.fill(i, r, Math.min(t.length, r + a)), (r += a);
    }
  } catch {}
  return t;
}
var Ii = (e) => !e.some((e) => e > 0);
function Li(e) {
  if (!e || typeof e != `object`) return null;
  let t = e,
    n = Mi();
  if (
    ((t.sand === `white` || t.sand === `river` || t.sand === `soil`) &&
      (n.sand = t.sand),
    Array.isArray(t.items) &&
      (n.items = t.items
        .filter(
          (e) =>
            !!e &&
            typeof e.uid == `string` &&
            typeof e.kind == `string` &&
            [e.x, e.z, e.yaw, e.s].every(
              (e) => typeof e == `number` && isFinite(e),
            ),
        )
        .map((e) => {
          let t = { ...e, seed: typeof e.seed == `number` ? e.seed : 1 };
          return (
            (typeof t.lift == `number` && isFinite(t.lift)) || delete t.lift,
            (Array.isArray(t.tilt) &&
              t.tilt.length === 2 &&
              t.tilt.every((e) => typeof e == `number` && isFinite(e))) ||
              delete t.tilt,
            (Array.isArray(t.rot) &&
              t.rot.length === 2 &&
              t.rot.every((e) => typeof e == `number` && isFinite(e))) ||
              delete t.rot,
            t
          );
        })),
    t.carpets && typeof t.carpets == `object`)
  )
    for (let e of gr)
      typeof t.carpets[e] == `string` && (n.carpets[e] = t.carpets[e]);
  n.terrain = Si(t.terrain) ?? (t.items ? `standard+none` : `standard+both`);
  let r = ji(t.fx);
  r && (n.fx = r);
  let i = Yt(t.size);
  i && i !== `180` ? (n.size = i) : delete n.size;
  let a = t;
  if (t.fish && typeof t.fish == `object`) {
    n.fish = {};
    for (let e of qr) {
      let r = t.fish[e.id];
      typeof r == `number` &&
        isFinite(r) &&
        (n.fish[e.id] = Math.max(0, Math.round(r)));
    }
  } else if (typeof a.tetra == `number` || typeof a.discus == `number`) {
    let e = typeof a.discus == `number` ? Math.round(a.discus) : 0;
    n.fish = {
      tetra: typeof a.tetra == `number` ? Math.max(0, Math.round(a.tetra)) : 0,
      discus_blue: +(e > 0),
      discus_red: +(e > 1),
      discus_turq: +(e > 2),
    };
  }
  return n;
}
function Ri(e) {
  try {
    return localStorage.setItem(Ni, JSON.stringify(e)), !0;
  } catch {
    return !1;
  }
}
function zi() {
  try {
    let e = localStorage.getItem(Ni);
    return e ? Li(JSON.parse(e)) : null;
  } catch {
    return null;
  }
}
var Bi = (e) => {
    let t = ``;
    for (let n = 0; n < e.length; n += 32768)
      t += String.fromCharCode(...e.subarray(n, n + 32768));
    return btoa(t).replace(/\+/g, `-`).replace(/\//g, `_`).replace(/=+$/, ``);
  },
  Vi = (e) => {
    let t = atob(e.replace(/-/g, `+`).replace(/_/g, `/`)),
      n = new Uint8Array(t.length);
    for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
    return n;
  };
async function Hi(e, t) {
  let n = new Blob([e]).stream().pipeThrough(t);
  return new Uint8Array(await new Response(n).arrayBuffer());
}
async function Ui(e) {
  let t = {
      ...e,
      items: e.items.map((e) => ({
        ...e,
        x: +e.x.toFixed(3),
        z: +e.z.toFixed(3),
        yaw: +e.yaw.toFixed(3),
        s: +e.s.toFixed(3),
        ...(e.lift ? { lift: +e.lift.toFixed(3) } : {}),
        ...(e.tilt ? { tilt: e.tilt.map((e) => +e.toFixed(3)) } : {}),
        ...(e.rot ? { rot: e.rot.map((e) => +e.toFixed(3)) } : {}),
        ...(e.lp ? { lp: e.lp.map((e) => +e.toFixed(4)) } : {}),
        ...(e.ln ? { ln: e.ln.map((e) => +e.toFixed(3)) } : {}),
      })),
    },
    n = await Hi(
      new TextEncoder().encode(JSON.stringify(t)),
      new CompressionStream(`deflate-raw`),
    ),
    r = new URL(location.href);
  return (r.hash = `t=` + Bi(n) + (e.size ? `&s=` + e.size : ``)), r.toString();
}
async function Wi() {
  let e = /[#&]t=([\w-]+)/.exec(location.hash);
  if (!e) return null;
  try {
    let t = await Hi(Vi(e[1]), new DecompressionStream(`deflate-raw`));
    return Li(JSON.parse(new TextDecoder().decode(t)));
  } catch {
    return null;
  }
}
var Gi = `
#shots button .fcount { display: inline-block; margin-left: 6px; vertical-align: 1px; font-size: 10px; line-height: 1; letter-spacing: 0.02em; font-variant-numeric: tabular-nums; padding: 2px 6px; border-radius: 999px; background: rgba(140, 155, 220, 0.24); color: inherit; }
`;
function Ki(e, t) {
  return e < 2 || t < 0
    ? ``
    : `<span class="fcount" aria-hidden="true">${t + 1}/${e}</span>`;
}
export {
  kn as A,
  gr as C,
  hr as D,
  _r as E,
  _n as M,
  vn as N,
  Nr as O,
  Qr as S,
  Z as T,
  wi as _,
  Mi as a,
  $ as b,
  Pi as c,
  Fi as d,
  gi as f,
  Ai as g,
  Ci as h,
  Ii as i,
  hn as j,
  Ar as k,
  Ri as l,
  ki as m,
  Ki as n,
  Wi as o,
  _i as p,
  ji as r,
  zi as s,
  Gi as t,
  Ui as u,
  qr as v,
  mr as w,
  di as x,
  Jr as y,
};
