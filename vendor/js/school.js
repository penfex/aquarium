import {
  $n as e,
  Cr as t,
  Ct as n,
  Et as r,
  F as i,
  G as a,
  H as o,
  Tt as s,
  Vt as c,
  qt as l,
  wt as u,
} from "./three.core.js";
import { i as d, t as f } from "./squid.js";
import { c as p, d as m, l as h, n as g, o as _ } from "./skin.js";
import { l as v, p as y, y as b } from "./fish-shadow.js";
import { a as x, o as S, r as C } from "./space.js";
import { a as w, c as T, o as ee, r as E, t as te } from "./swim-style.js";
import { n as D } from "./quality.js";
import { i as O, n as k, r as A } from "./pect-shader.js";
var j = { on: !1 },
  M = 0.47,
  N = 0.09,
  P = { tail: 3.4, pect: 1, sway: 1.4, lag: 5, from: 0.5 },
  F = new t(),
  I = new t(),
  L = new t();
function ne(e, t, r, i, a, o) {
  let s = F.subVectors(t, e),
    c = I.subVectors(i, r),
    l = L.subVectors(e, r),
    u = s.dot(s),
    d = c.dot(c),
    f = c.dot(l),
    p = s.dot(l),
    m = s.dot(c),
    h = u * d - m * m,
    g = h > 1e-12 ? n.clamp((m * f - p * d) / h, 0, 1) : 0,
    _ = d > 1e-12 ? (m * g + f) / d : 0;
  return (
    _ < 0
      ? ((_ = 0), (g = u > 1e-12 ? n.clamp(-p / u, 0, 1) : 0))
      : _ > 1 && ((_ = 1), (g = u > 1e-12 ? n.clamp((m - p) / u, 0, 1) : 0)),
    a.copy(e).addScaledVector(s, g),
    o.copy(r).addScaledVector(c, _),
    a.distanceTo(o)
  );
}
var R = {
  katakuchi: {
    cruise: [1.3, 1.7],
    hz: [1.3, 2.4],
    pace: [0.3, 0.75, 0.9],
    coast: [0.6, 1.4],
    glide: [0.8, 2],
    bendMax: 1.4,
    roll: [0.07, 0.45],
    head: 0.7,
  },
  aji: {
    cruise: [0.75, 1.05],
    hz: [1.2, 1.5],
    pace: [0.18, 0.86, 0.95],
    coast: [0.3, 0.6],
    glide: [0.4, 0.9],
    bendMax: 1.25,
    roll: [0.09, 0.5],
    env: [0.01, -0.112, 0.207],
    head: 0.5,
  },
  saba: {
    cruise: [1, 1.35],
    hz: [1, 1.45],
    pace: [0, 0.86, 0.97],
    coast: [0.25, 0.45],
    glide: [0.25, 0.45],
    bendMax: 0.75,
    roll: [0.16, 0.6],
    env: [0.008, -0.1, 0.2],
    head: 0.25,
    acts: { slow: 0, cruise: 0.86, run: 0.11, glide: 0.03 },
    school: { sep: 0.7, ali: 1.3, coh: 1, range: 7 },
    ram: !0,
    pectTuck: !0,
    turn: 0.45,
    depth: [0.35, 0.9],
    fold: [0.95, 0.95],
    girth: 0.1,
  },
  tai: {
    cruise: [0.35, 0.65],
    hz: [0.9, 1.7],
    pace: [0.4, 0.88, 0.95],
    coast: [0.4, 0.8],
    glide: [0.5, 1.2],
    bendMax: 1.1,
    roll: [0.05, 0.25],
    head: 0.6,
    acts: {
      slow: 0.3,
      cruise: 0.25,
      run: 0.05,
      glide: 0.04,
      hover: 0.22,
      peck: 0.031,
    },
    hoverT: [2, 6],
    school: { sep: 1.1, ali: 0.35, coh: 0.45, range: 9 },
    labri: 0.9,
    scull: 2.4,
    turn: 1.4,
    depth: [0.08, 0.6],
    fold: [0.6, 0.3],
    girth: 0.17,
  },
  suzuki: {
    cruise: [0.45, 0.75],
    hz: [0.9, 1.6],
    pace: [0.35, 0.85, 0.95],
    coast: [0.6, 1.2],
    glide: [0.8, 1.6],
    bendMax: 1,
    roll: [0.07, 0.35],
    env: [0.012, -0.065, 0.158],
    head: 0.55,
    acts: { slow: 0.22, cruise: 0.18, run: 0.1, glide: 0.06, hover: 0.44 },
    hoverT: [3, 9],
    school: { sep: 1.2, ali: 0.9, coh: 0.35, range: 8 },
    scull: 1.6,
    turn: 0.9,
    depth: [0.1, 0.6],
    fold: [0.75, 0.5],
  },
  soko: {
    cruise: [0.45, 0.7],
    hz: [0.9, 1.7],
    pace: [0.25, 0.85, 0.95],
    coast: [0.5, 1],
    glide: [0.5, 1],
    bendMax: 1.1,
    roll: [0.05, 0.3],
    env: [0.018, -0.06, 0.15],
    head: 0.6,
    acts: { slow: 0.12, cruise: 0.1, run: 0.03, glide: 0, rest: 0.75 },
    restT: [12, 40],
    school: { sep: 1.6, ali: 0, coh: 0, range: 0 },
    turn: 1.1,
    depth: [0, 0.25],
    restH: 0.12,
    restRock: 0.5,
    fold: [0.6, 0.3],
  },
  dojou: {
    cruise: [0.4, 0.7],
    hz: [1.8, 3],
    pace: [0.25, 0.85, 0.95],
    coast: [0.3, 0.6],
    glide: [0.3, 0.6],
    bendMax: 1.8,
    roll: [0.02, 0.1],
    env: [0.04, -0.02, 0.08],
    head: 1,
    acts: { slow: 0.15, cruise: 0.08, run: 0.03, glide: 0, rest: 0.7 },
    restT: [8, 30],
    school: { sep: 1.2, ali: 0, coh: 0, range: 0 },
    turn: 1.4,
    depth: [0, 0.12],
    restH: 0.05,
    restRock: 0.15,
    fold: [0.4, 0.2],
    girth: 0.07,
    flex: { tail: 2, pect: 1, sway: 2, lag: 3, from: 0.15 },
  },
  unagi: {
    cruise: [0.22, 0.4],
    hz: [0.7, 1.1],
    pace: [0.45, 0.95, 0.99],
    coast: [0.4, 0.8],
    glide: [0.3, 0.6],
    bendMax: 2.2,
    roll: [0.01, 0.05],
    env: [0.05, -0.01, 0.075],
    head: 1,
    acts: { slow: 0.22, cruise: 0.1, run: 0.01, glide: 0, rest: 0.67 },
    restT: [20, 60],
    school: { sep: 1, ali: 0, coh: 0, range: 0 },
    turn: 0.9,
    depth: [0, 0.03],
    restH: 0.035,
    restRock: 0.45,
    fold: [0.25, 0.15],
    pitchMax: 0.35,
    girth: 0.045,
    flex: { tail: 1.4, pect: 1, sway: 1, lag: 2.5, from: 0.05 },
    eel: { restAmp: 0.7, restHz: 0.035, mouth: 0.35, gill: 0.05 },
  },
  karei: {
    cruise: [0.35, 0.6],
    hz: [0.9, 1.3],
    pace: [0.3, 0.9, 0.97],
    coast: [0.8, 1.6],
    glide: [0.8, 1.5],
    bendMax: 0.12,
    roll: [0.02, 0.08],
    env: [0.025, -0.03, 0.105],
    head: 0.8,
    acts: { slow: 0.08, cruise: 0.1, run: 0.02, glide: 0.04, rest: 0.76 },
    restT: [25, 70],
    school: { sep: 1.1, ali: 0, coh: 0, range: 0 },
    turn: 0.8,
    depth: [0, 0.04],
    restH: 0.03,
    restRock: 0,
    fold: [0.35, 0.3],
    pitchMax: 0.3,
    girth: 0.05,
    flex: { tail: 1.2, pect: 1, sway: 0.6, lag: 4, from: 0.3 },
    flat: !0,
  },
  ei: {
    cruise: [0.3, 0.5],
    hz: [0.8, 0.8],
    pace: [0.35, 0.92, 0.98],
    coast: [1.2, 2.2],
    glide: [1.2, 2.2],
    bendMax: 0.05,
    roll: [0.12, 0.3],
    env: [0, 0, 0.02],
    head: 0.2,
    acts: { slow: 0.14, cruise: 0.18, run: 0.02, glide: 0.06, rest: 0.6 },
    restT: [20, 60],
    school: { sep: 1, ali: 0, coh: 0, range: 0 },
    turn: 0.7,
    depth: [0.02, 0.12],
    restH: 0.02,
    restRock: 0,
    fold: [0.3, 0.3],
    pitchMax: 0.3,
    girth: 0.06,
    flex: { tail: 0.3, pect: 1, sway: 0.2, lag: 6, from: 0.6 },
    flat: !0,
    ray: [0.05, 1.15, 0.9],
  },
  hako: {
    cruise: [0.3, 0.5],
    hz: [1.6, 2],
    pace: [0.45, 0.92, 0.97],
    coast: [0.4, 0.8],
    glide: [0.4, 0.8],
    bendMax: 0.15,
    roll: [0.02, 0.08],
    env: [0, 0, 0.035],
    head: 0.15,
    acts: {
      slow: 0.3,
      cruise: 0.14,
      run: 0.03,
      glide: 0.02,
      hover: 0.36,
      peck: 0.05,
    },
    hoverT: [3, 8],
    school: { sep: 1.3, ali: 0.2, coh: 0.25, range: 8 },
    labri: 1.3,
    scull: 3.2,
    turn: 1.6,
    depth: [0.06, 0.5],
    fold: [0.35, 0.25],
    girth: 0.2,
    flex: { tail: 2.6, pect: 0.4, sway: 0.5, lag: 6, from: 0.78 },
  },
  chin: {
    cruise: [0.1, 0.2],
    hz: [0.3, 0.5],
    pace: [1, 1, 1],
    coast: [1, 2],
    glide: [1, 2],
    bendMax: 0.6,
    roll: [0, 0],
    env: [0.05, -0.01, 0.075],
    head: 1,
    turn: 0.5,
    depth: [0, 0.1],
    fold: [0.25, 0.15],
    girth: 0.03,
    flex: { tail: 1, pect: 1, sway: 1, lag: 2.5, from: 0.05 },
    eel: { restAmp: 0, restHz: 0, mouth: 0.25, gill: 0.03, bucc: 0.2 },
    burrow: { out: [0.35, 0.55], lean: 0.2, bend: 0.38, sway: 0.18 },
    pectTuck: !0,
  },
  hippo: {
    cruise: [0.05, 0.1],
    hz: [0.3, 0.4],
    pace: [0.6, 0.97, 0.99],
    coast: [0.5, 1],
    glide: [0.5, 1],
    bendMax: 0.02,
    roll: [0, 0.03],
    env: [0, 0, 0.02],
    head: 0,
    acts: { slow: 0.3, cruise: 0.05, run: 0, glide: 0, hover: 0.35, rest: 0.3 },
    hoverT: [4, 10],
    restT: [15, 40],
    school: { sep: 1, ali: 0, coh: 0.1, range: 5 },
    turn: 0.5,
    depth: [0.1, 0.6],
    restH: 0.5,
    restRock: 0.5,
    fold: [0, 0],
    pitchMax: 0.2,
    girth: 0.12,
    flex: { tail: 0, pect: 0, sway: 0, lag: 2.5, from: 0.9 },
    labri: 9,
    scull: 0.8,
    ribbon: [0.02, 1.5, 9, 14],
    stand: !0,
  },
  tachiuo: {
    cruise: [0.25, 0.45],
    hz: [0.6, 1.2],
    pace: [0.5, 0.9, 0.96],
    coast: [0.6, 1.2],
    glide: [1, 2],
    bendMax: 0.6,
    roll: [0.03, 0.15],
    env: [0.025, -0.02, 0.105],
    head: 0.8,
    acts: { slow: 0, cruise: 0, run: 0, glide: 0, hover: 1 },
    hoverT: [6, 16],
    school: { sep: 1, ali: 1.1, coh: 0.4, range: 5 },
    scull: 1.4,
    turn: 0.7,
    depth: [0.2, 0.85],
    headUp: 1.35,
    pitchMax: 1.45,
    fold: [0.25, 0.15],
    upright: !0,
    girth: 0.07,
    ribbon: [0.026, 3, 4.2, 6.5],
  },
};
R.ajiTank = {
  ...R.aji,
  acts: { slow: 0.16, cruise: 0.7, run: 0.09, glide: 0.05 },
  school: { sep: 0.7, ali: 1.15, coh: 1, range: 7 },
  depth: [0.25, 0.85],
};
var z = n.clamp,
  re = 0.3,
  ie = 0.25,
  ae = 0.8,
  oe = 3,
  B = (e) => Math.min(re * e * e + ie * e, ae * e),
  se = (e) => 0.45 + 0.5 * Math.min(1, e / 1.3),
  ce = (e) => e * (0.35 + 0.65 * Math.min(1, e)),
  le = (e) => (e >= 1 ? e : (-0.35 + Math.sqrt(0.1225 + 2.6 * e)) / 1.3),
  V = (e, t) => e + Math.random() * (t - e),
  H = (e, t, r) => n.smoothstep(r, e, t),
  U = (e) => Math.atan2(Math.sin(e), Math.cos(e)),
  W = Math.PI * 2,
  G = (e, t, n, r) =>
    e <= t || e >= r ? 0 : e < n ? H(t, n, e) : 1 - H(n, r, e),
  ue = (e, t, n) =>
    n.set(Math.sin(e) * Math.cos(t), -Math.sin(t), Math.cos(e) * Math.cos(t)),
  de = (e) =>
    e.mode === `caught` || e.mode === `held`
      ? n.smoothstep(e.struggle, 0.1, 0.7)
      : 0,
  K = {
    S: [0, 0, 0, 0],
    K: [new t(), new t(), new t()],
    O: [new t(), new t(), new t(), new t()],
    R: [new u(), new u(), new u(), new u()],
    twEnd: 0.3,
  },
  fe = new s(),
  pe = new u(),
  me = new t(),
  he = new t();
function q(e) {
  let t = 0.5 * Math.max(0.06, e.out - 0.02),
    n = Math.max(0.02, e.out),
    r = Math.max(0.03, e.out - t),
    i = Math.min(0.14, r),
    a = K.S;
  (a[0] = n), (a[1] = r), (a[2] = i), (a[3] = 0);
  let o = n - r,
    s = r - 0,
    c = i - 0;
  K.K[0].set(0, -e.kF, e.kL).multiplyScalar(o > 1e-4 ? 1 / o : 0),
    K.K[1].set(0, -e.arcF, e.arcL).multiplyScalar(s > 1e-4 ? 1 / s : 0);
  let l = Math.cos(e.tw),
    u = Math.sin(e.tw),
    d = -e.nkF,
    f = e.nkL,
    p = c > 0.02 ? 1 / c : 0;
  K.K[2].set(0, (d * l - f * u) * p, (d * u + f * l) * p).add(K.K[1]),
    K.O[0].set(0, 0, 0),
    K.R[0].identity();
  for (let e = 0; e < 3; e++) {
    let t = a[e] - a[e + 1],
      n = K.K[e],
      r = Math.hypot(n.y, n.z),
      i = he;
    if (r * t < 1e-5) i.set(t, 0, 0), pe.identity();
    else {
      let e = n.y / r,
        a = n.z / r,
        o = r * t;
      i.set(
        Math.sin(o) / r,
        ((1 - Math.cos(o)) / r) * e,
        ((1 - Math.cos(o)) / r) * a,
      ),
        pe.setFromMatrix4(fe.makeRotationAxis(me.set(0, -a, e), o));
    }
    K.O[e + 1].copy(i).applyMatrix3(K.R[e]).add(K.O[e]),
      K.R[e + 1].multiplyMatrices(K.R[e], pe);
  }
  return (K.twEnd = Math.max(0.1, Math.min(0.28, r))), K;
}
var ge = new Set(),
  J = { clock: 0, next: 35 + Math.random() * 50, owner: null, seen: 0 },
  Y = {
    on: !1,
    clock: 0,
    bpm: 118,
    chorusAt: 20,
    chorusFrom: -1,
    chorusTo: -1,
  },
  _e = (e) => {
    Y.on = e;
  },
  ve = (e) => {
    let t = e + 0.15 - Math.floor(e + 0.15);
    return t < 0.2 ? H(0, 0.2, t) : 1 - H(0.2, 1, t);
  },
  ye = (e) => {
    let t = Math.sin(Math.PI * e);
    return t * (1.5 - 0.5 * t * t);
  },
  be = (e, t) => {
    if (e === 0) {
      let e = 1.2 * ve(t) - 0.2;
      return [0.08 * e, 0, 0.32 * e, 0, 0.8 * e, 0];
    }
    if (e === 1) {
      let e = 1.2 * ve(t / 2) - 0.2;
      return [0.3 * e, 0, 0.5 * e, 0, 0.6 * e, 0];
    }
    if (e === 2) {
      let e = ve(t);
      return [
        0,
        0.3 * ye(t),
        0.1 * e,
        0.4 * ye(t - 0.15),
        0.25 * e,
        0.25 * ye(t - 0.25),
      ];
    }
    if (e === 3) {
      let e = ve(t);
      return [0, 0, 0.08 * e, 0, 0.35 * e, 0.75 * ye(t - 0.1)];
    }
    let n = Math.PI * t;
    return [
      0.05 + 0.17 * Math.cos(n),
      0.17 * Math.sin(n),
      0.3 * Math.cos(n - 0.6),
      0.3 * Math.sin(n - 0.6),
      0.15 + 0.2 * Math.cos(n - 1.1),
      0,
    ];
  },
  xe = () => {
    let e = Math.random();
    return e < 0.32 ? 0 : e < 0.47 ? 1 : e < 0.67 ? 2 : e < 0.84 ? 3 : 4;
  },
  Se = class {
    max;
    fish = [];
    group = new a();
    e = new i();
    obstacles = [];
    tmp = new t();
    tmp2 = new t();
    tmp3 = new t();
    tmp3b = new t();
    tip = new t();
    rodQ = new l();
    fwd = new t();
    D = new t();
    sep = new t();
    ali = new t();
    coh = new t();
    flee = new t();
    wall = new t();
    center = new t();
    t = 0;
    species;
    lenRange;
    k;
    gait;
    crafted;
    wantBatch;
    cBatch = null;
    structure;
    mirror;
    pectNew;
    glint;
    clearFin;
    ground = null;
    ceilY = 1 / 0;
    bodies = null;
    viewer = null;
    puff = null;
    food = null;
    pkV = new t();
    pkW = new t();
    pkD = new t();
    myBodies = new Map();
    postFins = null;
    postHaze = null;
    frustum = new o();
    pv = new s();
    sph = new e();
    addPostFins(e, t) {
      let n = this.postFins;
      if (!n || !(this.crafted || this.clearFin)) return;
      let i = t.root.children.find((e) => e.isLOD),
        a = i?.levels[0]?.object;
      if (i && a) {
        e.finsFar = i.levels[1]?.distance ?? 1 / 0;
        for (let t of [...a.children]) {
          let a = t,
            o = a.material;
          if (
            !a.isMesh ||
            !o ||
            !o.transparent ||
            (!this.crafted && !a.userData.clearFin)
          )
            continue;
          let s = o.clone();
          (s.clippingPlanes = [e.clip]), (s.depthWrite = !1);
          let c = o.onBeforeCompile,
            l = this.postHaze;
          (s.onBeforeCompile = (e, t) => {
            c.call(o, e, t),
              Object.assign(e.uniforms, n),
              l &&
                Object.assign(e.uniforms, {
                  uFpAbsorb: l.uAbsorb,
                  uFpScatter: l.uScatter,
                  uFpBoxMin: l.uBoxMin,
                  uFpBoxMax: l.uBoxMax,
                });
            let r = l
              ? `  {
    vec3 fpRd = transpose(mat3(viewMatrix)) * (-vViewPosition);
    float fpT = length(fpRd);
    fpRd /= fpT;
    vec3 fpInv = 1.0 / fpRd;
    vec3 fpT0 = (uFpBoxMin - cameraPosition) * fpInv, fpT1 = (uFpBoxMax - cameraPosition) * fpInv;
    vec3 fpMn = min(fpT0, fpT1), fpMx = max(fpT0, fpT1);
    float fpIn = max(max(fpMn.x, fpMn.y), max(fpMn.z, 0.0));
    float fpOut = min(min(fpMx.x, fpMx.y), min(fpMx.z, fpT));
    vec3 fpTr = exp(-uFpAbsorb * max(0.0, fpOut - fpIn));
    gl_FragColor.rgb = gl_FragColor.rgb * fpTr + uFpScatter * (1.0 - fpTr.b);
  }
`
              : ``;
            e.fragmentShader =
              `uniform sampler2D tSceneDepth;
uniform vec2 uSceneRes;
uniform float uFpNear, uFpFar, uFpFocus, uFpAperture, uFpMaxR;
float fpVis = 1.0;
` +
              (l
                ? `uniform vec3 uFpAbsorb, uFpScatter, uFpBoxMin, uFpBoxMax;
`
                : ``) +
              `float fpZ(float d) { return uFpNear * uFpFar / (uFpFar - d * (uFpFar - uFpNear)); }
` +
              e.fragmentShader
                .replace(
                  `void main() {`,
                  `void main() {
  vec2 fpUv = gl_FragCoord.xy / uSceneRes;
  if (gl_FragCoord.z > texture2D(tSceneDepth, fpUv).x + 2e-5) discard;
  {
    float R = uFpMaxR * uSceneRes.y;
    if (R > 0.5) {
      float zf = fpZ(gl_FragCoord.z);
      float rf = abs(zf - uFpFocus) / zf * uFpAperture * uSceneRes.y;
      float cover = 0.0;
      const int FN = 16;
      for (int i = 1; i < FN; i++) {
        float fi = float(i);
        float rr = sqrt((fi - 0.5) / float(FN)) * R;
        vec2 uv = fpUv + vec2(cos(fi * 2.39996323), sin(fi * 2.39996323)) * rr / uSceneRes;
        float z = fpZ(texture2D(tSceneDepth, uv).x);
        float r = min(R, abs(z - uFpFocus) / z * uFpAperture * uSceneRes.y);
        if (z < zf - 0.01 && r > rf + 1.5) cover += smoothstep(rr - 1.0, rr + 1.0, r);
      }
      fpVis = 1.0 - clamp(cover / float(FN - 1) * 1.5, 0.0, 1.0);
    }
  }`,
                )
                .replace(
                  /\}\s*$/,
                  r +
                    `  gl_FragColor.a *= fpVis;
}
`,
                );
          }),
            (s.customProgramCacheKey = () =>
              o.customProgramCacheKey() + (l ? `-post-haze` : `-post`));
          let u = new r(a.geometry, s);
          (u.renderOrder = a.renderOrder),
            (u.onBeforeRender = a.onBeforeRender),
            (u.frustumCulled = !1),
            u.layers.set(1),
            (u.visible = !1),
            i.add(u),
            e.finsMain.push(a),
            e.finsPost.push(u);
        }
      }
    }
    get finsAfter() {
      return this.fish.some((e) => e.finsSharp > 0);
    }
    finLod(e, t, r) {
      if ((this.cBatch?.update(e), !this.postFins)) return;
      e.updateMatrixWorld(),
        this.frustum.setFromProjectionMatrix(
          this.pv.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse),
        );
      let i = e.position,
        a = t / (2 * Math.tan((e.fov * Math.PI) / 360)),
        o = D.fishDetail && r.aperture.value > 5e-4;
      for (let e of this.fish) {
        if (!e.finsPost.length) continue;
        let s = 0;
        if (o && e.mode !== `gone` && e.fade >= 1 && e.mesh?.root.visible) {
          let o = Math.max(0.03, e.pos.distanceTo(i)),
            c = (e.len / o) * a,
            l = (Math.abs(o - r.dist.value) / o) * r.aperture.value * t;
          this.sph.set(e.pos, e.len * 0.7),
            c > 60 &&
              o < e.finsFar &&
              this.frustum.intersectsSphere(this.sph) &&
              (s = 1 - n.smoothstep(l, 0.004 * t, 0.012 * t));
        }
        if (
          (s < 0.02 ? (s = 0) : s > 0.98 && (s = 1),
          Math.abs(s - e.finsSharp) > 0.01 ||
            (s !== e.finsSharp && (s === 0 || s === 1)))
        ) {
          e.finsSharp = s;
          for (let t of e.finsMain)
            (t.visible = s < 1), (t.material.opacity = 1 - s);
          for (let t of e.finsPost)
            (t.visible = s > 0), (t.material.opacity = s);
        }
      }
    }
    cA = new t();
    sA = new t();
    sB = new t();
    avoid = new t();
    bodyOf(e) {
      let n = this.myBodies.get(e);
      n ||
        this.myBodies.set(e, (n = { a: new t(), b: new t(), r: 0, owner: e }));
      let r = ue(e.yaw, e.pitch, this.tmp);
      return (
        n.a.copy(e.pos).addScaledVector(r, M * e.len),
        n.b.copy(e.pos).addScaledVector(r, -0.53 * e.len),
        (n.r = (this.gait.girth ?? 0.12) * e.len),
        n
      );
    }
    constructor(e, t = {}) {
      (this.max = e),
        (this.species = t.species ?? `katakuchi`),
        (this.lenRange = t.len ?? [0.054, 0.066]),
        (this.k = t.k ?? 1);
      let n = R[t.gait ?? this.species] ?? R[this.species] ?? R.katakuchi,
        r = t.tweak ?? {};
      (this.gait = {
        ...n,
        headUp: r.headUp ?? n.headUp,
        restH: r.restH ?? n.restH,
        restRock: r.restRock ?? n.restRock,
        flex: n.flex ?? P,
      }),
        (this.structure = !!r.structure),
        (this.mirror = !!r.mirror),
        (this.glint = !!t.glint),
        (this.clearFin = !!t.clearFin),
        (this.crafted = T(this.species)),
        (this.wantBatch = !!t.batch && this.crafted),
        (this.pectNew = !0);
    }
    focusPoint(e, t) {
      let n = e.bur;
      return n
        ? (this.headDir(e, this.tmp3b, t),
          t.lerp(this.tmp3b.set(n.x, n.y, n.z), 0.2))
        : t.copy(e.pos);
    }
    headDir(e, t, n) {
      let r = e.bur,
        i = q(r),
        a = (e) => {
          let t = e >= i.S[1] ? 0 : e >= i.S[2] ? 1 : e >= i.S[3] ? 2 : 3,
            n = i.S[t] - e,
            r = t < 3 ? i.K[t] : null,
            a = r ? Math.hypot(r.y, r.z) : 0;
          if (r && a * n > 1e-5) {
            let e = (1 - Math.cos(a * n)) / a;
            this.tmp3.set(Math.sin(a * n) / a, (e * r.y) / a, (e * r.z) / a);
          } else this.tmp3.set(n, 0, 0);
          return (
            this.tmp3.applyMatrix3(i.R[t]).add(i.O[t]),
            [this.tmp3.x - i.S[0], this.tmp3.y, this.tmp3.z]
          );
        },
        o = a(0),
        s = a(0.02);
      return (
        n &&
          n
            .set(-o[2], o[1], o[0] + i.S[0])
            .applyQuaternion(e.quat)
            .multiplyScalar(e.len)
            .add(this.tmp3.set(r.x, r.y, r.z)),
        t
          .set(-(o[2] - s[2]), o[1] - s[1], o[0] - s[0])
          .applyQuaternion(e.quat)
          .normalize()
      );
    }
    quat(e, t, n, r) {
      return r.setFromEuler(this.e.set(t, e, n, `YXZ`));
    }
    free() {
      return this.fish.filter((e) => e.mode === `free`);
    }
    get count() {
      return this.fish.filter(
        (e) =>
          e.mode === `wait` ||
          e.mode === `free` ||
          e.mode === `caught` ||
          e.mode === `held`,
      ).length;
    }
    batchNow() {
      if (!this.wantBatch) return null;
      if (!this.cBatch) {
        let e = ee(this.species, Math.max(64, this.max * 2));
        if (!e) return null;
        for (let t of e.materials) _(t), this.glint && m(t);
        this.group.add(e.group), (this.cBatch = e);
      }
      return this.cBatch;
    }
    sample() {
      let e = w(this.species, this.lenRange[0]);
      if (!e) return null;
      D.fishDetail || e.detail(!1);
      let n = new c(new t(0, 1, 0), 1e3),
        r = new Set();
      return (
        e.root.traverse((e) => {
          let t = e.material;
          t &&
            !r.has(t) &&
            ((t.clippingPlanes = [n]), _(t), this.glint && m(t), r.add(t));
        }),
        this.clearFin && h(e.root),
        e.root
      );
    }
    release(e, n = !1) {
      let { w: r, d: i, water: a } = y,
        o = this.k,
        s = (this.gait.school?.coh ?? 1) >= 0.8,
        u = n ? this.placeSpot(this.lenRange[1], null) : null,
        d = V(-Math.PI, Math.PI),
        f = V(-r * 0.25, r * 0.25),
        p = V(-i * 0.15, i * 0.2),
        g = 0;
      for (let r = 0; r < this.max && g < e; r++) {
        let i = this.fish.find((e) => e.i === r);
        if (i && i.mode !== `gone`) continue;
        let v = V(this.lenRange[0], this.lenRange[1]),
          y = V(-Math.PI, Math.PI),
          b = {
            i: r,
            len: v,
            mode: `wait`,
            pos: new t(
              f + V(-0.03, 0.03) * o,
              a - 0.015 * o,
              p + V(-0.03, 0.03) * o,
            ),
            yaw: y,
            pitch: V(0.5, 1.1),
            roll: 0,
            quat: new l(),
            speed: v * V(2, 4),
            vel: new t(),
            cruise: V(this.gait.cruise[0], this.gait.cruise[1]),
            yawRate: 0,
            pitchV: 0,
            phase: Math.random() * 6.28,
            amp: 1,
            bend: 0,
            bendV: 0,
            eat: 0,
            fin: 1,
            fade: 1,
            alarm: 1,
            escT: -1,
            escSign: 1,
            escYaw: 0,
            escWait: -1,
            escDepth: 0,
            escFrom: new t(),
            lastEsc: -10,
            age: 0,
            wait: (g / Math.max(1, e - 1)) * 1.5 + V(0, 0.15),
            hunter: null,
            mesh: null,
            clip: new c(new t(0, 1, 0), 1e3),
            mats: [],
            struggle: 0,
            restT: 0,
            seed: Math.random() * 100,
            pace: 1,
            paceT: V(1, 3),
            veer: 0,
            finClock: Math.random() * 10,
            gillPhase: Math.random() * 10,
            pect: 0,
            fold: 0.4,
            power: 0,
            decel: 0,
            prevSpeed: 0,
            yawW: 0,
            ve: 3,
            ampT: 1,
            breathK: V(0.85, 1.2),
            exert: 0,
            act: `swim`,
            actStage: 0,
            goal: new t(),
            bite: -1,
            biteT: 0,
            notice: 0,
            spit: -1,
            spitT: 0,
            srch0: 0,
            srch: 0,
            srchP: 0,
            srchT: 0,
            pkPitch: 0.5,
            chewPh: 0,
            liftYaw: 0,
            dropV: 0,
            riseV: 0,
            drift: new t(),
            approachT: 0,
            blockT: 0,
            blockN: new t(),
            eyes: [
              { f: 0.1, u: 0, tf: 0.1, tu: 0 },
              { f: 0.1, u: 0, tf: 0.1, tu: 0 },
            ],
            sacT: V(0.2, 1),
            lookT: V(0.5, 2),
            lookRef: null,
            lookKind: 0,
            look: new t(),
            breathAmp: 1,
            yawnT: V(12, 140),
            yawn: -1,
            coughT: V(10, 70),
            cough: -1,
            bGill: 0,
            bMouth: 0,
            bBucc: 0,
            pectPh: Math.random(),
            pectAmp: 0,
            pectRun: 3,
            pectHold: 0,
            pectA: 0,
            pectB: 0,
            pectAlt: 0,
            pectSkew: 0,
            pWide: [0, 0],
            pBig: [
              { t: 0, dur: 1, k: 0 },
              { t: 0, dur: 1, k: 0 },
            ],
            pBigIn: V(4, 10),
            pRoll: [0, 0],
            lastCyc: 0,
            flick: -1,
            flickT: V(3, 20),
            nearT: 0,
            flk: 0,
            neck: 0,
            coil: 0,
            coilSign: 1,
            glideSide: Math.random() < 0.5 ? -1 : 1,
            hov: 0,
            wobP: 0,
            wobR: 0,
            bob: 0,
            shufT: V(6, 25),
            shuf: -1,
            shufDir: 0,
            uTurn: 0,
            avS: new t(),
            tbend: 0,
            ribPh: Math.random() * 10,
            ribV: 0.6,
            ribAmp: 0,
            lift: 0,
            finsMain: [],
            finsPost: [],
            finsSharp: 0,
            finsFar: 1 / 0,
          };
        i
          ? (i.mesh && (i.mesh.leaveBatch?.(), this.group.remove(i.mesh.root)),
            Object.assign(i, b))
          : this.fish.push((i = b)),
          n && this.settle(i, s && u ? u : null, d);
        let x = w(this.species, v, null, this.batchNow());
        if (x) {
          (i.mesh = x),
            D.fishDetail || x.detail(!1),
            this.crafted && x.finEvery?.(D.fishDetail ? 2 : 3);
          let e = x.uniforms;
          e && this.gait.env && e.uEnv.value.set(...this.gait.env),
            (i.mats = []),
            x.root.traverse((e) => {
              let t = e.material;
              t &&
                !i.mats.includes(t) &&
                ((t.clippingPlanes = [i.clip]),
                _(t),
                this.glint && m(t),
                i.mats.push(t));
            }),
            this.clearFin && i.mats.push(...h(x.root)),
            this.addPostFins(i, x),
            (x.root.visible = !1),
            this.group.add(x.root);
        }
        g++;
      }
      return g;
    }
    placeSpot(e, n) {
      let { w: r, d: i, water: a } = y,
        o = this.gait.depth ?? [0.2, 0.8],
        s = r / 2 - 0.08 - 0.5 * e,
        c = i / 2 - 0.05 - 0.3 * e,
        l = new t();
      for (let t = 0; t < 40; t++) {
        let r = n ? z(n.x + V(-2.5, 2.5) * e, -s, s) : V(-s, s),
          i = n ? z(n.z + V(-1.2, 1.2) * e, -c, c) : V(-c, c),
          u = b(r, i),
          d = a - u,
          f = n ? n.y + V(-0.6, 0.6) * e : u + d * V(o[0], o[1]),
          p = this.groundAt(r, i, 0.3 * e) + 0.03 + 0.25 * e,
          m = a - 0.04 - 0.1 * e;
        if (
          !((f < p || f > m) && t < 39) &&
          !(
            t < 39 &&
            this.fish.some(
              (t) =>
                t.mode !== `gone` &&
                t.pos.distanceTo(l.set(r, f, i)) < 0.9 * (t.len + e) * 0.5,
            )
          )
        ) {
          l.set(r, z(f, Math.min(p, m), m), i);
          break;
        }
      }
      return l;
    }
    unstick() {
      for (let e of this.fish) {
        if (e.mode !== `free`) continue;
        let t = e.len;
        this.groundAt(e.pos.x, e.pos.z, 0.3 * t) + 0.02 + 0.2 * t <= e.pos.y ||
          (e.act === `rest` && this.findGround(e, `rest`)
            ? e.pos.copy(e.goal)
            : ((e.act = `swim`),
              (e.actStage = 0),
              e.pos.copy(this.placeSpot(t, null))));
      }
    }
    settle(e, t, n) {
      let r = this.gait,
        i = e.len;
      e.pos.copy(this.placeSpot(i, t)),
        (e.yaw = t ? n + V(-0.35, 0.35) : V(-Math.PI, Math.PI)),
        (e.pitch = 0),
        (e.alarm = 0),
        (e.age = 30),
        (e.wait = 0),
        (e.mode = `free`),
        (e.speed = e.cruise * i * V(0.6, 1)),
        (e.ve = e.speed / i),
        (e.ampT = se(e.ve)),
        (e.amp = e.ampT),
        (e.pace = V(0.85, 1.2)),
        (e.paceT = V(0.5, 4));
      let a = r.acts;
      if (!a) return;
      let o =
          a.slow +
          a.cruise +
          a.run +
          a.glide +
          (a.hover ?? 0) +
          (a.rest ?? 0) +
          (a.peck ?? 0),
        s = Math.random() * o;
      if (r.upright || (a.hover && s < a.hover)) {
        if (
          ((e.act = `hover`),
          (e.pace = 0.05),
          (e.speed = 0.02 * i),
          (e.paceT = V(r.hoverT?.[0] ?? 3, r.hoverT?.[1] ?? 8)),
          r.headUp)
        ) {
          let t = b(e.pos.x, e.pos.z) + 0.02 * this.k,
            n = y.water - 0.02 * this.k - t;
          e.pitch = -Math.min(r.headUp, Math.asin(z((n * 0.9) / i, 0, 1)));
        }
      } else
        a.rest &&
          s < (a.hover ?? 0) + a.rest &&
          this.findGround(e, `rest`) &&
          ((e.act = `rest`),
          (e.actStage = 1),
          e.pos.copy(e.goal),
          (e.pitch = -0.05),
          (e.speed = 0),
          (e.pace = 0.5),
          (e.paceT = V(r.restT?.[0] ?? 10, r.restT?.[1] ?? 30)));
    }
    escape(e, t, n = 0, r = 0) {
      if (e.mode !== `free`) return;
      if (this.gait.burrow) {
        e.alarm = 1;
        return;
      }
      if (this.gait.upright) {
        let n = this.tmp2.subVectors(e.pos, t).setY(0);
        n.lengthSq() < 1e-8 && n.set(Math.cos(e.yaw), 0, -Math.sin(e.yaw)),
          e.drift.addScaledVector(n.normalize(), 0.35 * e.len),
          (e.alarm = Math.max(e.alarm, 0.8));
        return;
      }
      if (r > 0 && this.t - e.lastEsc < 3) return;
      if (n > 0) {
        (e.escDepth = r),
          e.escWait < 0 && e.escT < 0 && ((e.escWait = n), e.escFrom.copy(t));
        return;
      }
      if (e.escT >= 0 && e.escT < 0.25) return;
      let i = ue(e.yaw, e.pitch, this.tmp),
        a = this.tmp2.subVectors(e.pos, t);
      a.y *= 0.4;
      let o = Math.cos(e.yaw),
        s = -Math.sin(e.yaw),
        c = a.x * o + a.z * s,
        l = a.dot(i);
      e.escSign = c >= 0 ? 1 : -1;
      let u = l < 0 ? V(1.9, 2.5) : V(1.1, 1.7);
      if (
        ((e.escYaw = e.yaw + e.escSign * u),
        (e.escT = 0),
        (e.escWait = -1),
        (e.lastEsc = this.t),
        (e.act = `swim`),
        (e.actStage = 0),
        (e.coil = 0),
        (e.lift = 0),
        (e.yawn = -1),
        e.look.copy(t),
        (e.lookRef = e.look),
        (e.lookKind = 3),
        (e.lookT = V(0.8, 1.6)),
        (e.alarm = Math.max(e.alarm, r > 0 ? 0.7 : 1)),
        (e.pitch = z(
          e.pitch + (a.y > 0 ? -0.25 : 0.25) * Math.random(),
          -0.6,
          0.6,
        )),
        r < 2)
      )
        for (let n of this.fish) {
          if (n === e || n.mode !== `free`) continue;
          let i = n.pos.distanceTo(e.pos);
          i < 0.12 * this.k &&
            ((n.alarm = Math.max(n.alarm, 0.6)),
            Math.random() < 0.7 - (i / this.k) * 3 &&
              this.escape(n, t, 0.03 + i * 0.6 + V(0, 0.05), r + 1));
        }
    }
    update(e, t) {
      if (e <= 0) return;
      this.t += e;
      let { w: r, d: i, water: a } = y,
        o = this.k,
        s = this.fish.filter((e) => e.mode === `free`);
      this.center.set(0, 0, 0);
      for (let e of s) this.center.add(e.pos);
      s.length && this.center.divideScalar(s.length);
      for (let c of this.fish) {
        if (c.mode === `gone`) continue;
        if (c.mode === `wait`) {
          if (((c.wait -= e), c.wait <= 0)) c.mode = `free`;
          else continue;
        }
        if (c.mode === `caught` || c.mode === `held`) {
          this.struggle(c, e);
          continue;
        }
        if (c.mode === `scrap`) {
          this.sink(c, e);
          continue;
        }
        if (((c.age += e), this.gait.burrow)) {
          this.burrowStep(c, e);
          continue;
        }
        let l = c.len,
          u = ue(c.yaw, c.pitch, this.fwd),
          d = this.gait,
          f = d.school?.sep ?? 0.6,
          p = d.school?.ali ?? 1,
          m = d.school?.coh ?? 1,
          h = d.school?.range ?? 6;
        this.sep.set(0, 0, 0), this.ali.set(0, 0, 0), this.coh.set(0, 0, 0);
        let g = 0,
          _ = 0,
          v = 0,
          y = 1;
        for (let e of s) {
          if (e === c) continue;
          let t = this.tmp.subVectors(e.pos, c.pos),
            n = t.length();
          if (n > Math.max(6, h) * l || n < 1e-5) continue;
          y = Math.min(y, n);
          let r = H(-0.95, -0.78, t.dot(u) / n);
          if (r <= 0) continue;
          n < f * l &&
            this.sep.addScaledVector(t, (-(f * l - n) / (f * l) / n) * r);
          let i = H(2.2 * l, 2.8 * l, n),
            a = H(0.5 * l, 0.8 * l, n) * (1 - i) * r,
            o = h > 0 ? i * (1 - H((h - 0.6) * l, h * l, n)) * r : 0;
          a > 0 &&
            (this.ali.addScaledVector(ue(e.yaw, e.pitch, this.tmp2), a),
            (_ += a),
            g++),
            o > 0 && (this.coh.addScaledVector(t, o / n), (v += o));
        }
        let x = n.smoothstep(c.age, 1.5, 6),
          S = this.D.copy(u).multiplyScalar(1.2);
        S.addScaledVector(this.sep, 2.8),
          _ > 0 && S.addScaledVector(this.ali, (1.1 * p * x) / Math.max(1, _)),
          v > 0 &&
            S.addScaledVector(
              this.coh,
              ((0.55 + 0.6 * c.alarm) * m * x) / Math.max(1, v),
            );
        let C = Math.max(0, 1 - _ - v);
        if (
          (C > 0 &&
            s.length > 1 &&
            m > 0 &&
            S.addScaledVector(
              this.tmp.subVectors(this.center, c.pos).normalize(),
              0.9 * m * x * C,
            ),
          (c.paceT -= e),
          c.paceT <= 0 && d.acts)
        )
          this.nextAct(c);
        else if (c.paceT <= 0) {
          let e = Math.random(),
            t = this.gait.pace;
          c.pace > 1.8
            ? ((c.pace = 0.05),
              (c.paceT = V(this.gait.coast[0], this.gait.coast[1])))
            : e < t[0]
              ? ((c.pace = V(0.3, 0.6)), (c.paceT = V(2, 6)))
              : e < t[1]
                ? ((c.pace = V(0.85, 1.4)), (c.paceT = V(2, 6)))
                : e < t[2]
                  ? ((c.pace = V(2, 3)), (c.paceT = V(0.3, 0.9)))
                  : ((c.pace = 0.05),
                    (c.paceT = V(this.gait.glide[0], this.gait.glide[1]))),
            (c.veer = V(-1, 1) * (c.pace > 1.8 ? 0.9 : 0.6)),
            (c.glideSide = Math.random() < 0.5 ? -1 : 1);
        }
        c.veer *= 1 - Math.min(1, e * 0.7);
        let w =
          Math.sin(this.t * 0.31 + c.seed) * 0.7 +
          Math.sin(this.t * 0.77 + c.seed * 2.3) * 0.3;
        if (
          ((S.x += Math.cos(c.yaw) * (w * 0.25 + c.veer)),
          (S.z -= Math.sin(c.yaw) * (w * 0.25 + c.veer)),
          c.act === `hover` && d.upright)
        ) {
          let t =
              Math.sin(this.t * 0.11 + c.seed) * 0.6 +
              this.sep.x * 2.5 +
              (v > 0 ? (this.coh.x / Math.max(1, v)) * 0.4 : 0),
            n =
              Math.cos(this.t * 0.09 + c.seed * 1.7) * 0.6 +
              this.sep.z * 2.5 +
              (v > 0 ? (this.coh.z / Math.max(1, v)) * 0.4 : 0),
            a = r / 2 - 0.12,
            o = i / 2 - 0.08,
            s =
              (c.pos.x > a ? a - c.pos.x : c.pos.x < -a ? -a - c.pos.x : 0) *
              12,
            u =
              (c.pos.z > o ? o - c.pos.z : c.pos.z < -o ? -o - c.pos.z : 0) *
              12,
            d = this.tmp2.set(t + s, 0, n + u),
            f = d.length();
          f > 1 && d.divideScalar(f),
            d.multiplyScalar(0.12 * l),
            c.drift.lerp(d, Math.min(1, e * 0.6)),
            S.set(Math.sin(c.yaw), 0, Math.cos(c.yaw)).multiplyScalar(1.5),
            _ > 0 &&
              S.addScaledVector(
                this.ali.setY(0),
                (0.8 * p * x) / Math.max(1, _),
              );
        } else
          c.act === `hover` &&
            (S.set(Math.sin(c.yaw), 0, Math.cos(c.yaw)).multiplyScalar(1.5),
            S.addScaledVector(this.sep, 2.8),
            _ > 0 &&
              S.addScaledVector(
                this.ali.setY(0),
                (0.8 * p * x) / Math.max(1, _),
              ),
            (S.x += Math.cos(c.yaw) * w * 0.15),
            (S.z -= Math.sin(c.yaw) * w * 0.15));
        if (d.depth && (c.act === `swim` || c.act === `hover`)) {
          let e = b(c.pos.x, c.pos.z),
            t = (c.pos.y - e) / Math.max(0.05, a - e);
          (S.y += ((d.depth[0] + d.depth[1]) / 2 - t) * 0.7),
            t < d.depth[0]
              ? (S.y += (d.depth[0] - t) * 4)
              : t > d.depth[1] && (S.y -= (t - d.depth[1]) * 4);
        }
        if (
          this.structure &&
          this.obstacles.length &&
          (c.act === `swim` || c.act === `hover`)
        ) {
          let e = 1 / 0,
            t = null;
          for (let n of this.obstacles) {
            let r = c.pos.distanceTo(n.c) - Math.max(n.r.x, n.r.z);
            r < e && ((e = r), (t = n));
          }
          t &&
            e > 0.1 * o &&
            S.addScaledVector(
              this.tmp.subVectors(t.c, c.pos).setY(0).normalize(),
              Math.min(1.2, (e - 0.1 * o) * 5),
            );
        }
        let T = 1 / 0,
          ee = 0,
          E = 1 / 0;
        if (c.act === `rest` || c.act === `peck`) {
          let t =
              c.act === `peck`
                ? this.tmp
                    .copy(u)
                    .multiplyScalar(M * l)
                    .add(c.pos)
                : this.tmp.copy(c.pos),
            n = this.tmp2.subVectors(c.goal, t);
          if (
            ((T = n.length()),
            (ee = n.y),
            (E = Math.hypot(n.x, n.z)),
            c.actStage === 0 && c.act === `peck`)
          )
            (c.approachT += e),
              (c.notice -= e),
              c.notice > 0 && E > 0.3 * l && (c.srch0 = Math.atan2(n.x, n.z)),
              S.set(Math.sin(c.srch0), 0, Math.cos(c.srch0)).multiplyScalar(2),
              S.addScaledVector(this.sep, 1.5),
              t.y - this.groundAt(t.x, t.z) < 0.14 * l
                ? this.searchStart(c)
                : (c.approachT > 10 || c.blockT > 0.6) && (c.paceT = 0);
          else if (c.actStage === 0) {
            (c.approachT += e),
              S.copy(n).normalize().multiplyScalar(2),
              S.addScaledVector(this.sep, 1.5);
            let t = Math.hypot(n.x, n.z),
              r = d.stand ? this.groundAt(c.pos.x, c.pos.z) : 0,
              i = !!d.stand && c.pos.y - 0.5 * l - r < 0.015 * o + 0.15 * l;
            i && c.goal.set(c.pos.x, r + (d.restH ?? 0.5) * l, c.pos.z),
              !i && (c.approachT > 12 || c.blockT > 0.6) && (c.paceT = 0),
              (i || (t < 0.5 * l && Math.abs(n.y) < 0.4 * l)) &&
                ((c.actStage = 1),
                (c.paceT = V(d.restT?.[0] ?? 10, d.restT?.[1] ?? 30)),
                d.flat && this.flatPuff(c));
          } else if (c.act === `peck`) {
            let e = c.srch0 + c.srch;
            S.set(Math.sin(e), 0, Math.cos(e));
          } else S.set(Math.sin(c.yaw), 0, Math.cos(c.yaw));
        }
        this.flee.set(0, 0, 0);
        let te = !1,
          D = null;
        for (let n of t) {
          let t = this.tmp.subVectors(c.pos, n.head),
            r = t.length();
          if (r > 0.5 * o) continue;
          let i = t.divideScalar(Math.max(r, 1e-4)),
            a = n.vel.dot(i),
            s = u.dot(i) < 0.95 || r < 0.035 * o,
            l =
              (0.025 * o + 0.35 * n.len + 0.9 * Math.max(0, a)) *
              (1 - 0.5 * n.stealth);
          if (s && r < l) {
            let t = 1 - r / l;
            this.flee.addScaledVector(i, 2.4 * t),
              (c.alarm = Math.min(1, c.alarm + e * 2.5 * t));
          }
          let d = this.tmp2.subVectors(c.pos, n.body),
            f = d.length();
          f < 0.06 * o &&
            this.flee.addScaledVector(
              d.divideScalar(Math.max(f, 1e-4)),
              2 * (1 - f / (0.06 * o)),
            ),
            ((n.strike && r < 0.22 * o) ||
              (s && a > 0.12 * o && r < l * 1.5) ||
              (s && r < l * 0.35 && n.stealth < 0.5)) &&
              ((te = !0), (D = n.head));
        }
        if ((S.addScaledVector(this.flee, 3), this.bodies)) {
          let t = this.bodyOf(c),
            n = this.avoid.set(0, 0, 0);
          for (let e of this.bodies) {
            if (e.owner === c || this.myBodies.has(e.owner)) continue;
            let r = (t.r + e.r) * 1.5 + 0.15 * l,
              i = (e.a.x + e.b.x) / 2 - c.pos.x,
              a = (e.a.z + e.b.z) / 2 - c.pos.z;
            if (i * i + a * a > (r + l + 0.5) ** 2) continue;
            let o = ne(t.a, t.b, e.a, e.b, this.sA, this.sB);
            if (o >= r) continue;
            let s = this.cA.subVectors(this.sA, this.sB);
            s.lengthSq() < 1e-10 && s.set(Math.cos(c.yaw), 0, -Math.sin(c.yaw)),
              s.normalize();
            let d = H(-0.3, 0.3, -s.dot(u));
            n.addScaledVector(s, (1 - o / r) * 1.2 * d),
              c.nearT <= 0 &&
                o < r * 0.75 &&
                ((c.nearT = V(3, 7)),
                c.flick < 0 && (c.flick = 0),
                c.lookKind !== 3 &&
                  ((c.lookRef = e.a),
                  (c.lookKind = 1),
                  (c.lookT = V(0.7, 1.6))));
          }
          c.avS.lerp(n, Math.min(1, e / 0.3)),
            S.addScaledVector(c.avS, 1),
            d.upright && c.drift.addScaledVector(n.setY(0), 0.3 * l * e);
        }
        d.upright
          ? c.drift.addScaledVector(this.flee.setY(0), 0.05 * e)
          : c.act !== `swim` &&
            this.flee.lengthSq() > 0.25 &&
            ((c.act = `swim`),
            (c.actStage = 0),
            (c.pace = V(2, 2.6)),
            (c.paceT = V(0.4, 0.8)));
        let O = d.acts ? Math.min(o, 1.4) : o,
          k = Math.max(0.1 * O, c.speed * 1.1),
          A = c.pos.x + u.x * k,
          j = c.pos.y + u.y * k,
          N = c.pos.z + u.z * k,
          P = r / 2 - 0.05 * O,
          F = i / 2 - 0.04 * O,
          I = b(c.pos.x, c.pos.z) + (d.eel || d.flat ? 0.012 : 0.045) * O,
          L = a - 0.045 * O,
          R = this.wall.set(0, 0, 0),
          re = 0.06 * O,
          ie = 0.05 * O,
          W = 0.04 * O;
        A > P - re && (R.x -= ((A - P + re) * 14) / O),
          A < -P + re && (R.x += ((-P + re - A) * 14) / O),
          N > F - ie && (R.z -= ((N - F + ie) * 16) / O),
          N < -F + ie && (R.z += ((-F + ie - N) * 16) / O);
        let de = (c.act === `rest` && T < 1.5 * l) || c.act === `peck`,
          K = d.eel || d.flat ? 0.012 * O : ie;
        if (
          (j < I + K && !de && (R.y += ((I + K - j) * 14) / O),
          j > L - W && (R.y -= ((j - L + W) * 14) / O),
          this.ground && !de)
        ) {
          let e = this.roomOf(c),
            t = this.under(A, N, j, e),
            n = this.ceilY,
            r = W + (d.girth ?? 0.12) * l;
          if (
            (j > n - r && (R.y -= Math.min(2, ((j - n + r) * 14) / O)),
            t > b(A, N) + 0.01 && j < t + r)
          ) {
            let n = Math.min(2, ((t + r - j) * 14) / O),
              i = 0.04,
              a = this.under(A + i, N, j, e) - this.under(A - i, N, j, e),
              o = this.under(A, N + i, j, e) - this.under(A, N - i, j, e),
              s = Math.hypot(a, o) || 1;
            (R.x -= (a / s) * n), (R.z -= (o / s) * n), (R.y += n * 0.5);
          }
        }
        for (let e of de || this.ground ? [] : this.obstacles) {
          let t = (A - e.c.x) / (e.r.x + W),
            n = (j - e.c.y) / (e.r.y + W),
            r = (N - e.c.z) / (e.r.z + W),
            i = Math.sqrt(t * t + n * n + r * r);
          if (i < 1.25) {
            let e = (1.25 - i) * 4;
            (R.x += (t / (i || 1)) * e),
              (R.y += (n / (i || 1)) * e + e * 0.3),
              (R.z += (r / (i || 1)) * e);
          }
        }
        c.blockT > 0 && R.addScaledVector(c.blockN, 2), S.addScaledVector(R, 1);
        let fe =
          c.act === `rest` && c.actStage === 0 && ee < -0.15 * l && E < 2.5 * l;
        !de && !fe && ((S.y *= 0.55), (S.y -= Math.sin(c.pitch) * 0.15)),
          c.age < 1.2 && (S.y -= 1.2 * (1 - c.age / 1.2)),
          S.lengthSq() < 1e-8 && S.copy(u),
          S.normalize(),
          te && D && this.escape(c, D),
          c.escWait >= 0 &&
            ((c.escWait -= e),
            c.escWait < 0 && this.escape(c, c.escFrom, 0, c.escDepth));
        let pe = c.yaw,
          me,
          he = Math.max(
            c.pace * (1 + 0.12 * Math.sin(this.t * 1.3 + c.seed)),
            0.9 * c.alarm,
          ),
          q = c.cruise * l * he * (1 + 0.9 * c.alarm) * (c.age < 3 ? 1.6 : 1);
        if (c.act === `hover` && d.upright) {
          let e = b(c.pos.x, c.pos.z),
            t = (c.pos.y - e) / Math.max(0.05, a - e),
            n = d.depth ? (d.depth[0] + d.depth[1]) / 2 : 0.5;
          q =
            l *
            (0.07 * Math.sin(this.t * 0.35 + c.seed) +
              z((n - t) * 0.5, -0.12, 0.12));
        } else
          c.act === `hover`
            ? (q =
                l *
                (0.018 +
                  0.035 * Math.sin(this.t * 0.27 + c.seed) +
                  0.018 * Math.sin(this.t * 0.71 + c.seed * 2.1)))
            : c.act === `rest`
              ? (q = c.actStage
                  ? 0
                  : c.cruise * l * 0.8 * z(T / (1.5 * l), 0.35, 1))
              : c.act === `peck` &&
                (q = c.actStage
                  ? this.peckStep(c, e, T)
                  : c.notice > 0
                    ? l * 0.3
                    : l *
                      (0.3 +
                        0.15 *
                          z(
                            (c.pos.y - this.groundAt(c.pos.x, c.pos.z)) / l -
                              0.3,
                            0,
                            1,
                          )));
        let ge = c.coil > 0 && c.escT < 0;
        if (
          (ge &&
            ((c.coil -= e),
            (q = l * 0.03),
            c.coil <= 0 && (c.bendV -= c.coilSign * 9)),
          g && c.act === `swim` && c.pace > 0.2 && c.pace <= 1.8)
        ) {
          let e = 0,
            t = 0;
          for (let n of s)
            n === c ||
              n.pace <= 0.2 ||
              n.pace > 1.8 ||
              n.pos.distanceTo(c.pos) > 2.5 * l ||
              ((e += n.speed), t++);
          t && (q = (q + e / t) / 2);
        }
        let J =
          c.lift > 0 &&
          c.escT < 0 &&
          c.alarm < 0.4 &&
          (c.act === `swim` || c.act === `hover`);
        if (
          (c.lift > 0 && (c.lift -= e),
          J && (q = l * 0.32 * (1 - 0.75 * H(0.15, 0.45, c.pitch))),
          c.escT >= 0)
        ) {
          c.escT += e;
          let t = c.escT;
          t < 0.05
            ? ((c.yaw = U(c.yaw + z(U(c.escYaw - c.yaw), -28 * e, 28 * e))),
              (me = 1.7 * c.escSign),
              (c.speed *= 1 - Math.min(1, e * 6)),
              (c.phase += e * 10))
            : t < 0.13
              ? ((c.yaw = U(c.yaw + z(U(c.escYaw - c.yaw), -10 * e, 10 * e))),
                (me = -0.9 * c.escSign),
                (c.speed = Math.max(c.speed, l * ((12 * (t - 0.05)) / 0.08))),
                (c.phase += Math.PI * 2 * 14 * e))
              : ((me = 0), t > 0.6 && (c.escT = -1)),
            (c.amp += ((t < 0.13 ? 1.8 : 1.3) - c.amp) * Math.min(1, e * 10)),
            (c.ve = c.speed / l),
            (c.ampT = Math.min(c.amp, 1.8)),
            (c.yawW = 0);
        } else {
          let t = J ? c.liftYaw : Math.atan2(S.x, S.z),
            n = (c.act === `rest` || c.act === `peck`) && c.actStage === 1,
            a =
              n ||
              ge ||
              J ||
              c.act === `hover` ||
              c.act === `peck` ||
              (!!d.labri && q / l < d.labri && c.pace <= 1.8),
            o = fe ? z((E - 0.4 * l) / (1.6 * l), 0.08, 1) : 1,
            s = c.act === `peck` && c.alarm < 0.3 ? 0.35 : 1,
            u =
              (n
                ? c.act === `peck`
                  ? 0.4
                  : 0.05
                : (3.2 + 5 * c.alarm) *
                  (d.turn ?? 1) *
                  (c.act === `hover` || J ? 0.25 : 1) *
                  s) * o,
            f = U(t - c.yaw);
          if (Math.abs(f) > 2.3) {
            if (!c.uTurn) {
              let e =
                (c.pos.x / (r / 2)) * Math.cos(c.yaw) -
                (c.pos.z / (i / 2)) * Math.sin(c.yaw);
              c.uTurn =
                Math.abs(c.yawW) > 0.3 ? Math.sign(c.yawW) : e > 0 ? -1 : 1;
            }
            f = c.uTurn * Math.abs(f);
          } else Math.abs(f) < 1.2 && (c.uTurn = 0);
          let p = 1 - Math.min(1, c.alarm * 2),
            m = d.acts
              ? 5 - (2.4 + 0.8 * Math.min(1, R.length() * 2.5)) * p
              : 5;
          (c.yawW += (z(f * m, -u, u) - c.yawW) * Math.min(1, e / 0.08)),
            (c.yaw = U(c.yaw + c.yawW * e));
          let h = this.gait.bendMax;
          (me =
            z((0.55 * c.yawRate * l) / Math.max(c.speed, 0.6 * l), -h, h) *
            (a ? (d.flex?.pect ?? 0.75) : 1)),
            ge
              ? (me = c.coilSign * 0.5)
              : c.act === `swim` &&
                c.pace <= 0.2 &&
                (me +=
                  c.glideSide * 0.07 * (1 - Math.min(1, Math.abs(c.yawRate)))),
            n && c.act === `rest`
              ? ((c.shufT -= e),
                c.shufT <= 0 &&
                  c.shuf < 0 &&
                  c.yawn < 0 &&
                  ((c.shuf = 0),
                  (c.shufDir = (Math.random() < 0.5 ? -1 : 1) * V(0.1, 0.38)),
                  (c.shufT = V(9, 30))),
                c.shuf >= 0 &&
                  ((c.shuf += e / 0.9),
                  (c.yaw = U(
                    c.yaw +
                      ((c.shufDir *
                        (Math.PI / 2) *
                        Math.sin(Math.PI * Math.min(1, c.shuf))) /
                        0.9) *
                        e,
                  )),
                  c.shuf >= 1 && (c.shuf = -1)))
              : (c.shuf = -1),
            (q *= 1 - 0.25 * Math.min(1, Math.abs(f)));
          let g = c.speed / l,
            _ = q / l;
          if (((c.ve += (_ - c.ve) * Math.min(1, e / 0.12)), a)) {
            c.speed += (q - c.speed) * Math.min(1, e * 1.6);
            let t = n ? (c.act === `rest` ? 0 : 0.4) : 1,
              r = ge
                ? 0
                : t *
                  (d.flex?.sway ?? 1) *
                  (0.3 +
                    0.12 * Math.sin(this.t * 0.37 + c.seed * 2) +
                    0.06 * Math.sin(this.t * 0.83 + c.seed * 5)),
              i = !!d.eel && n && c.act === `rest`;
            i &&
              (r =
                d.eel.restAmp *
                (0.8 +
                  0.25 * Math.sin(c.seed * 7) +
                  0.1 * Math.sin(this.t * 0.11 + c.seed * 3))),
              (c.ampT += (r - c.ampT) * Math.min(1, e * (i ? 0.8 : 3)));
            let a =
              Math.min(0.9, Math.abs(c.yawRate) * 0.45) *
              H(0.1, 0.6, Math.abs(c.yawRate));
            c.amp += (Math.max(c.ampT, a) - c.amp) * Math.min(1, e * 6);
            let o = i
              ? d.eel.restHz * (1 + 0.5 * Math.sin(this.t * 0.07 + c.seed * 2))
              : n && c.act === `rest`
                ? 0
                : (0.7 +
                    0.6 * Math.abs(c.speed / l) +
                    0.5 * Math.min(1, Math.abs(c.yawRate))) *
                  (1 + 0.1 * Math.sin(this.t * 0.5 + c.seed * 4));
            (c.phase += Math.PI * 2 * o * e),
              (c.exert += (0 - c.exert) * Math.min(1, e / 6));
          } else {
            let t = se(c.ve),
              n = g - _,
              r =
                n < 0
                  ? B(_) - oe * n
                  : Math.max(0, B(g) - ae * n) * (1 - H(0.4, 0.9, n)),
              i = z(
                le(ce(t) * Math.sqrt(r / Math.max(B(c.ve), 1e-4))),
                0.15,
                1.8,
              );
            c.ampT += (i - c.ampT) * Math.min(1, e * 5);
            let a = B(c.ve) * (ce(c.ampT) / ce(t)) ** 2;
            c.speed = Math.max(0, c.speed + (a - B(g)) * l * e);
            let o =
                Math.min(1.5, 0.35 + Math.abs(c.yawRate) * 0.28) *
                H(0.15, 0.8, Math.abs(c.yawRate)),
              s = Math.max(
                c.ampT * (0.92 + 0.08 * Math.sin(this.t * 0.9 + c.seed)),
                o,
              );
            d.eel &&
              (s = Math.max(s, 0.85 + 0.1 * Math.sin(this.t * 0.4 + c.seed))),
              (c.amp += (s - c.amp) * Math.min(1, e * 12));
            let u =
                1 +
                0.06 * Math.sin(this.t * 0.63 + c.seed * 3.1) +
                0.04 * Math.sin(this.t * 1.7 + c.seed * 1.3),
              f =
                (this.gait.hz[0] + this.gait.hz[1] * c.ve) *
                (0.35 + 0.65 * Math.min(1, c.amp)) *
                u;
            c.phase += Math.PI * 2 * f * e;
            let p = z((c.ampT - 1) / 0.5, 0, 1);
            c.exert += (p - c.exert) * Math.min(1, e / (p > c.exert ? 1 : 6));
          }
        }
        let Y = z(-Math.asin(z(S.y, -1, 1)), -0.6, 0.6);
        if (c.act === `hover` && d.headUp) {
          let e = b(c.pos.x, c.pos.z) + 0.02 * o,
            t = a - 0.02 * o - e;
          Y = -Math.min(d.headUp, Math.asin(z((t * 0.9) / l, 0, 1)));
        } else
          c.act === `rest` && c.actStage === 1
            ? (Y = -0.05)
            : c.act === `hover`
              ? (Y *= z(Math.abs(c.speed) / (0.3 * l), 0.3, 1))
              : c.act === `peck` &&
                (Y = c.actStage ? c.pkPitch + c.srchP : c.pkPitch * 0.85);
        J && (Y = -0.03),
          d.eel && (Y = z(Y, -0.16, 0.16)),
          d.flat && (Y = z(Y, -0.12, 0.12)),
          d.stand && (Y = z(Y, -0.08, 0.15));
        let _e =
          J || (c.act === `peck` && c.alarm < 0.3)
            ? 1.5
            : 2.5 +
              5 * c.alarm +
              (d.acts ? 1.5 + 2.5 * Math.min(1, c.alarm * 2) : 4) *
                Math.min(1, Math.abs(R.y));
        (c.pitchV +=
          (_e * _e * (Y - c.pitch) - 2 * _e * c.pitchV) * Math.min(e, 0.05)),
          (c.pitchV = z(c.pitchV, -2, 2)),
          (c.pitch += c.pitchV * e),
          (c.yawRate += (U(c.yaw - pe) / e - c.yawRate) * Math.min(1, e * 8));
        let [ve, ye] = this.gait.roll,
          be = d.flat ? (this.mirror ? -1 : 1) * (Math.PI / 2) : 0;
        (c.roll +=
          (be + z(-c.yawRate * ve, -ye, ye) - c.roll) * Math.min(1, e * 6)),
          this.fins(c, e),
          (c.nearT -= e),
          this.gaze(c, e);
        let xe = c.escT >= 0 && c.escT < 0.13 ? 45 : 14;
        if (
          ((c.bendV +=
            (-xe * xe * (c.bend - me) - 1.4 * xe * c.bendV) *
            Math.min(e, 0.02)),
          (c.tbend += (c.bend - c.tbend) * Math.min(1, e * (d.flex?.lag ?? 8))),
          (c.bend += c.bendV * Math.min(e, 0.02)),
          (c.fin +=
            (z(1.3 - c.speed / l / 3, 0.2, 1) - c.fin) * Math.min(1, e * 3)),
          (c.alarm = Math.max(0, c.alarm - e * 0.22)),
          ue(c.yaw, c.pitch, u),
          c.vel.copy(u).multiplyScalar(c.speed),
          d.upright && c.vel.add(c.drift),
          c.pos.addScaledVector(c.vel, e),
          d.stand)
        ) {
          let t =
            c.act === `rest` && c.actStage === 0
              ? c.goal.y - c.pos.y
              : S.y * 0.3 * l;
          (c.drift.y +=
            (z(t * 0.6, -0.15 * l, 0.15 * l) - c.drift.y) *
            Math.min(1, e * 1.5)),
            (c.pos.y += c.drift.y * e);
        }
        if (c.act === `peck` && c.actStage) {
          let t = c.pos.x + u.x * M * l,
            n = c.pos.z + u.z * M * l,
            r = this.groundAt(t, n),
            i = 0.06 + 0.03 * (0.5 + 0.5 * Math.sin(this.t * 1.3 + c.seed * 2)),
            a =
              r +
              (c.bite >= 0 ? i - (i - 0.02) * G(c.bite, 0, 0.4, 0.9) : i) * l -
              (c.pos.y + u.y * M * l);
          (c.dropV +=
            (z(a * 4, -0.15 * l, 0.15 * l) - c.dropV) * Math.min(1, e * 5)),
            (c.pos.y += c.dropV * e),
            c.goal.set(t, r + 0.002, n);
        } else
          c.dropV !== 0 &&
            ((c.dropV *= Math.exp(-5 * e)),
            (c.pos.y += c.dropV * e),
            Math.abs(c.dropV) < 1e-5 && (c.dropV = 0));
        if (J) {
          let t = this.groundAt(c.pos.x, c.pos.z) + 0.11 * O - c.pos.y;
          c.riseV +=
            ((t > 0 ? Math.min(t * 1.5, 0.14 * l) : 0) - c.riseV) *
            Math.min(1, e * 3);
        } else c.riseV *= Math.exp(-3 * e);
        Math.abs(c.riseV) > 1e-5 && (c.pos.y += c.riseV * e);
        {
          let e = Math.cos(c.pitch),
            t = Math.sin(c.yaw) * e * l,
            n = Math.cos(c.yaw) * e * l,
            a = 0.006 * o;
          (c.pos.x = z(
            c.pos.x,
            -r / 2 + Math.max(0.02 * o, a + Math.max(-t * M, t * 0.53)),
            r / 2 - Math.max(0.02 * o, a + Math.max(t * M, -t * 0.53)),
          )),
            (c.pos.z = z(
              c.pos.z,
              -i / 2 + Math.max(0.02 * o, a + Math.max(-n * M, n * 0.53)),
              i / 2 - Math.max(0.02 * o, a + Math.max(n * M, -n * 0.53)),
            ));
        }
        {
          let t = -Math.sin(c.pitch) * l,
            n = 0.006 * o,
            r = b(c.pos.x, c.pos.z);
          if (c.act === `rest` && c.actStage === 1)
            (c.pos.x += (c.goal.x - c.pos.x) * Math.min(1, e * 0.8)),
              (c.pos.z += (c.goal.z - c.pos.z) * Math.min(1, e * 0.8)),
              (c.pos.y += (c.goal.y - c.pos.y) * Math.min(1, e * 1.5)),
              (c.pos.y = Math.max(c.pos.y, r + (d.restH ?? 0.12) * l * 0.8));
          else {
            let e = Math.max(t * M, -t * 0.53),
              i = Math.min(t * M, -t * 0.53),
              s = c.act === `peck` || J,
              u = d.stand ? 0.5 * l : 0,
              f =
                r +
                Math.max(s ? 0.004 * o : 0.015 * o, (s ? 0.002 : n) - i) +
                u;
            c.pos.y = z(
              c.pos.y,
              f,
              Math.max(f, a - Math.max(0.012 * o, n + e) - u),
            );
          }
        }
        let Se = 0.01 * o,
          X = (c.act === `rest` && c.actStage === 1) || de;
        X &&
          this.ground &&
          this.keepOffSolid(
            c,
            c.act === `rest` ? (d.restH ?? 0.12) * l * 0.8 : 0.01,
            !1,
            e,
          ),
          this.ground &&
            !X &&
            this.keepOffSolid(c, 0.01 + (d.girth ?? 0.12) * l * 0.5, !0, e);
        for (let e of this.ground || (c.act === `rest` && c.actStage === 1)
          ? []
          : this.obstacles) {
          let t = (c.pos.x - e.c.x) / (e.r.x + Se),
            n = (c.pos.y - e.c.y) / (e.r.y + Se),
            r = (c.pos.z - e.c.z) / (e.r.z + Se),
            i = Math.sqrt(t * t + n * n + r * r);
          i < 1 &&
            c.pos.set(
              e.c.x + (t / (i || 1)) * (e.r.x + Se),
              e.c.y + (n / (i || 1)) * (e.r.y + Se),
              e.c.z + (r / (i || 1)) * (e.r.z + Se),
            );
        }
        this.quat(c.yaw, c.pitch + c.wobP, c.roll + c.wobR, c.quat);
      }
    }
    upstreamYaw = -Math.PI / 2;
    bH = new t();
    chinFightAt = V(30, 90);
    chinLookT = -1;
    grooveArcs(e, t) {
      let n = e.bur;
      n.gD = Y.on ? (n.gD < 0 ? V(0.2, 2.5) : Math.max(0, n.gD - t)) : -1;
      let r =
        Y.on && n.gD === 0 && !n.foe && n.want >= 0 && e.mode === `free`
          ? n.eatB
            ? 0.3
            : 1
          : 0;
      if (((n.gL += (r - n.gL) * Math.min(1, t * 1.5)), n.gL < 0.001))
        return [0, 0, 0, 0, 0, 0];
      let i = (Y.clock * Y.bpm) / 60 + n.gPh;
      i >= n.gNext &&
        (n.gNext > 0 && (n.gS = xe()),
        (n.gNext =
          Math.floor(i / 4) * 4 + 4 * (2 + Math.floor(Math.random() * 3))));
      let a = i >= Y.chorusFrom && i < Y.chorusTo,
        o = a ? 1 : n.gS;
      o !== n.gCur && ((n.gPrev = n.gCur), (n.gCur = o), (n.gX = 0)),
        (n.gX = Math.min(1, n.gX + (t * Y.bpm) / 60));
      let s = be(n.gCur, i),
        c = H(0, 1, n.gX);
      if (c < 1) {
        let e = be(n.gPrev, i);
        for (let t = 0; t < 6; t++) s[t] = e[t] + (s[t] - e[t]) * c;
      }
      let l = n.gL * (a ? 1.1 : n.gA);
      for (let e = 0; e < 6; e++) s[e] *= l;
      return s;
    }
    burrowStep(e, t) {
      let n = this.gait.burrow,
        r = e.len,
        i = this.k,
        a = this.t;
      if (!e.bur) {
        ge.add(this);
        let t = [];
        for (let n of ge)
          if (n === this || n.group.parent)
            for (let r of n.fish)
              r !== e && r.bur && r.mode !== `gone` && t.push(r);
        let a = t.length
            ? t.reduce((e, t) => e + t.bur.x, 0) / t.length
            : V(-y.w * 0.25, y.w * 0.25),
          o = t.length
            ? t.reduce((e, t) => e + t.bur.z, 0) / t.length
            : V(-y.d * 0.2, y.d * 0.2),
          s = a,
          c = o,
          l = a,
          u = o,
          d = -1;
        for (let e = 0; e < 80; e++) {
          let n =
              (t.length ? (0.5 + 1.3 * Math.sqrt(Math.random())) * r : 0) +
              (e > 20 ? (e - 20) * 0.2 * r : 0),
            f = Math.random() * Math.PI * 2;
          (s = z(a + Math.cos(f) * n, -y.w / 2 + 0.06 * i, y.w / 2 - 0.06 * i)),
            (c = z(
              o + Math.sin(f) * n,
              -y.d / 2 + 0.05 * i,
              y.d / 2 - 0.05 * i,
            ));
          let p = b(s, c),
            m = this.groundAt(s, c) > p + 0.004,
            h = t.reduce(
              (e, t) => Math.min(e, Math.hypot(t.bur.x - s, t.bur.z - c)),
              1 / 0,
            );
          if (!m && h >= 0.5 * r) break;
          !m && h > d && ((d = h), (l = s), (u = c)),
            e === 79 && ((s = l), (c = u));
        }
        (e.bur = {
          x: s,
          z: c,
          y: b(s, c),
          out: 0,
          want: V(n.out[0], n.out[1]),
          hideT: 0,
          nextT: V(8, 20),
          snap: -1,
          snapT: V(3, 10),
          look: 0,
          arch: 0,
          base: 0,
          outV: 0,
          yawV: 0,
          foe: null,
          ft: 0,
          fdur: 0,
          fph: 0,
          gape: 0,
          reach: 0,
          reachV: 0,
          reachW: 0,
          reachT: V(2, 8),
          lookT: V(4, 12),
          archS: 0.2,
          bAct: 0,
          bActT: 0,
          bPause: V(0.5, 4),
          bHold: 0,
          bReach: !1,
          bW: 3,
          bF: 0,
          bFV: 0,
          bFW: 0,
          bL: 0,
          bLV: 0,
          bLW: 0,
          relF: 0,
          relL: 0,
          jab: 0,
          jabV: 0,
          hY: 0,
          hYV: 0,
          hYW: 0,
          hT: V(0.5, 3),
          hLag: 0,
          arcF: 0,
          arcL: 0,
          nkF: 0,
          nkL: 0,
          kF: 0,
          kL: 0,
          yawB: 0,
          hP: 0,
          hPV: 0,
          hPW: 0,
          hN: 0,
          hNV: 0,
          hNW: 0,
          hTot: 0,
          fDelay: 0,
          fNext: 0,
          fJt: 0,
          fShake: 0,
          fLinger: 0,
          tw: 0,
          uF: 0,
          uFV: 0,
          uL: 0,
          uLV: 0,
          fB: 0,
          fJ: 0,
          fFirst: !1,
          fWin: !1,
          vlD: -1,
          vlT: 0,
          eatB: null,
          eatT: 0,
          eatCool: V(0, 1),
          eatSnap: 0,
          eatR: V(0, 0.5),
          sacT: 0,
          sacA: 9,
          sacE: 0,
          gL: 0,
          gD: -1,
          gS: xe(),
          gNext: 0,
          gCur: 0,
          gPrev: 0,
          gX: 1,
          gA: V(0.75, 1.2),
          gPh: V(-0.04, 0.04),
        }),
          (e.bur.base =
            Math.random() < 0.2
              ? (Math.random() < 0.5 ? -1 : 1) * V(0.6, 1.4)
              : (Math.random() + Math.random() - 1) * 0.4),
          (e.bur.look = V(-0.12, 0.12)),
          (e.yaw = this.upstreamYaw + e.bur.base + e.bur.look),
          (e.bur.yawB = e.yaw);
      }
      let o = e.bur,
        s = performance.now();
      if (
        ((J.owner === null || (J.owner !== this && s - J.seen > 500)) &&
          (J.owner = this),
        J.owner === this && this.chinLookT !== a)
      ) {
        if (
          ((this.chinLookT = a),
          (J.seen = s),
          (J.clock += t),
          (Y.clock += t),
          Y.on)
        ) {
          if (((Y.chorusAt -= t), Y.chorusAt <= 0)) {
            Y.chorusAt = V(25, 45);
            let e = (Y.clock * Y.bpm) / 60;
            (Y.chorusFrom = Math.ceil(e / 4) * 4),
              (Y.chorusTo = Y.chorusFrom + 16);
          }
        } else Y.chorusAt = V(12, 20);
        if (J.clock >= J.next) {
          J.next = J.clock + V(35, 85);
          for (let e of ge)
            if (e.viewer)
              for (let t of e.fish) {
                let e = t.bur;
                !e ||
                  t.mode !== `free` ||
                  e.foe ||
                  e.want < 0 ||
                  e.out < 0.15 ||
                  ((e.vlD = V(0, 0.3)), (e.vlT = V(2, 3.2)));
              }
        }
      }
      (o.y = b(o.x, o.z)), this.bH.set(o.x, o.y + o.out * r, o.z);
      let c = e.alarm > 0.4;
      for (let e of this.bodies ?? []) {
        if (c) break;
        if (e.owner?.bur) continue;
        let t = this.tmp.subVectors(e.b, e.a),
          n = z(
            this.tmp2.subVectors(this.bH, e.a).dot(t) /
              Math.max(1e-9, t.lengthSq()),
            0,
            1,
          );
        this.tmp2.copy(e.a).addScaledVector(t, n).distanceTo(this.bH) <
          0.35 * r + e.r && (c = !0);
      }
      c && ((o.want = -0.03), (o.hideT = V(4, 10)), (o.snap = -1)),
        (e.alarm = Math.max(0, e.alarm - t * 0.5)),
        o.want < 0 &&
          o.out < 0.01 &&
          ((o.hideT -= t),
          o.hideT <= 0 && !c && (o.want = V(n.out[0], n.out[1]))),
        c && o.foe && ((o.foe.bur.foe = null), (o.foe = null));
      let l = (e) =>
          !Y.on &&
          !!e.bur &&
          !e.bur.foe &&
          e.bur.want > 0.2 &&
          e.bur.out > 0.22 &&
          e.mode === `free` &&
          (e.bur.bAct === 0 || e.bur.bAct === 4),
        u = (e, t) => {
          let n = V(0.3, 0.8),
            r = n + V(0.8, 1.8),
            i = Math.random() < 0.3,
            a = Math.random() < 0.5,
            o = i ? 0 : 1 + Math.floor(Math.random() * 2),
            s = i ? 0 : Math.floor(Math.random() * 3),
            c = r + (i ? V(0.8, 1.6) : Math.max(o, s) * 1 + V(0.6, 1.2));
          for (let [i, l, u, d, f] of [
            [e, t, a, 0, o],
            [t, e, !a, n, s],
          ]) {
            let e = i.bur;
            (e.foe = l),
              (e.ft = 0),
              (e.fB = r),
              (e.fJ = f),
              (e.fFirst = d === 0),
              (e.fWin = u),
              (e.fdur = c),
              (e.fDelay = d),
              (e.fNext = r + V(0, 0.6)),
              (e.fJt = 0),
              (e.fShake = 0),
              (e.bAct = 0),
              (e.relF = e.bFW),
              (e.relL = e.bLW);
          }
        };
      if (a > this.chinFightAt) {
        this.chinFightAt = a + V(20, 45);
        let e = this.fish.filter(l).sort(() => Math.random() - 0.5);
        for (let t of e) {
          let n = e.find(
            (e) =>
              e !== t &&
              Math.hypot(e.bur.x - t.bur.x, e.bur.z - t.bur.z) < 1.1 * t.len,
          );
          if (n) {
            u(t, n);
            break;
          }
        }
      }
      let d = o.fLinger > 0 ? 0.35 * o.fLinger : 0;
      o.fLinger = Math.max(0, o.fLinger - t);
      let f = 0,
        p = 0,
        m = 0;
      if (o.foe) {
        let e = o.foe.bur;
        (o.ft += t),
          (f = Math.atan2(e.x - o.x, e.z - o.z)),
          (m = H(o.fDelay, o.fDelay + 0.4, o.ft));
        let n =
          0.55 +
          0.35 *
            Math.sin(o.ft * 6.3 + o.fph) *
            Math.sin(o.ft * 2.3 + 1.7 * o.fph);
        (d = o.ft > o.fDelay + 0.2 ? n : 0),
          o.ft >= o.fNext &&
            o.fJ > 0 &&
            o.ft < o.fdur - 0.5 &&
            ((o.fJt = 0.22), o.fJ--, (o.fNext = o.ft + V(0.5, 1.4))),
          o.fJt > 0
            ? ((o.fJt -= t),
              (p = 1),
              (d = 1),
              o.fJt <= 0 && Math.random() < 0.4 && (o.fShake = 0.35))
            : e.fJt > 0 && (p = -0.3),
          o.ft >= o.fdur &&
            ((o.foe = null),
            o.fWin
              ? ((o.fLinger = V(0.8, 1.5)), (o.bPause = V(1.5, 3)))
              : ((o.want = Math.random() < 0.5 ? V(0.03, 0.12) : V(0.18, 0.3)),
                (o.bPause = V(3, 9))),
            (o.bAct = 5),
            (o.bActT = 1.2),
            (o.bW = 2.6),
            (o.bFW = o.relF),
            (o.bLW = o.relL));
      }
      if (!o.foe && o.want >= 0) {
        if (o.bAct === 0) {
          if (((o.bPause -= t), o.bPause <= 0)) {
            let e = o.out < 0.15 ? 0 : Math.random();
            if (e < 0.28) {
              (o.bAct = 3), (o.bActT = 1.4);
              let e = [0.35, 0.45, 0.55, 0.6, 0.7, 0.85, 0.95][
                Math.floor(Math.random() * 7)
              ];
              (o.want =
                o.out >= 0.15 && Math.random() < 0.05
                  ? V(0.04, 0.1)
                  : z(0.65 * e + V(-0.03, 0.03), 0.14, 0.66)),
                (o.bPause = o.want < 0.12 ? V(1.5, 3) : V(1.2, 5));
            } else
              e < 0.4
                ? ((o.bAct = 1),
                  (o.bActT = 1.3),
                  (o.bW = 3.2),
                  (o.bFW = V(0, 0.12)),
                  (o.bLW = V(-0.15, 0.15)),
                  (o.bPause = V(1, 3)))
                : ((o.relF = o.bFW),
                  (o.relL = o.bLW),
                  (o.bAct = 2),
                  (o.bReach = !1),
                  o.bReach
                    ? ((o.bActT = 1.7),
                      (o.bW = 2.4),
                      (o.bFW = V(1.1, 1.6)),
                      (o.bLW = V(-0.35, 0.35)),
                      (o.bHold = V(1.5, 3.2)))
                    : ((o.bActT = 1.3),
                      (o.bW = 3.2),
                      (o.bFW = V(0, 0.1)),
                      (o.bLW = (Math.random() < 0.5 ? -1 : 1) * V(0.12, 0.35)),
                      (o.bHold = V(1.2, 3))));
          }
        } else if (((o.bActT -= t), o.bActT <= 0)) {
          if (o.bAct === 2) {
            (o.bAct = 4), (o.bActT = o.bHold);
            for (let t of o.bReach ? this.fish : []) {
              if (t === e || !l(t)) continue;
              let i = Math.hypot(t.bur.x - o.x, t.bur.z - o.z);
              if (
                i < 1.1 * r &&
                i <
                  2 *
                    (o.out * r * Math.sin(Math.min(1.4, o.bF + n.lean)) +
                      0.02) &&
                Math.random() < 0.6
              ) {
                u(e, t);
                break;
              }
            }
          } else
            o.bAct === 4
              ? ((o.bAct = 5),
                (o.bActT = o.bReach ? 1 : 0.9),
                (o.bW = o.bReach ? 4 : 4.5),
                (o.bFW = o.relF),
                (o.bLW = o.relL))
              : (o.bAct === 5 && o.bPause <= 0 && (o.bPause = V(0.6, 2.5)),
                (o.bAct = 0));
        }
      }
      if (
        (o.foe &&
          (m > 0 &&
            (o.want = Math.max(o.want, Math.min(0.68, o.out + 0.1 * m))),
          (o.bFW = 0.35 * m),
          (o.bLW = 0),
          (o.bW = 3.5)),
        o.gL > 0.2 &&
          o.want >= 0 &&
          !o.eatB &&
          !o.foe &&
          (o.want = Math.max(o.want, 0.5)),
        o.want < 0)
      )
        (o.outV = 0), (o.out = Math.max(o.want, o.out - 2.2 * t));
      else {
        let e = 3.5;
        (o.outV +=
          (e * e * (o.want - o.out) - 2 * e * o.outV) * Math.min(t, 0.03)),
          (o.outV = z(o.outV, o.foe ? -0.6 : -0.32, 0.25)),
          (o.out += o.outV * t);
      }
      let h = o.bW;
      if (
        ((o.bFV +=
          (h * h * (o.bFW - o.bF) - 2 * h * o.bFV) * Math.min(t, 0.03)),
        (o.bLV += (h * h * (o.bLW - o.bL) - 2 * h * o.bLV) * Math.min(t, 0.03)),
        (o.bF += o.bFV * t),
        (o.bL += o.bLV * t),
        this.food)
      ) {
        let n = (e) => {
            o.eatB &&
              !o.eatB.gone &&
              (o.eatB.claims = Math.max(0, o.eatB.claims - 1)),
              (o.eatB = null),
              (o.eatCool = e),
              (o.bFW = 0),
              (o.bLW = 0),
              (o.bW = 2.2),
              (o.hTot = o.hY + o.hN),
              (o.hYW = o.hY),
              (o.hT = V(0.6, 1.5));
          },
          i = (e) => {
            let t = e.pos.y - o.y;
            return (
              t >= 0.1 * r &&
              t <= 0.95 * r &&
              Math.hypot(e.pos.x - o.x, e.pos.z - o.z) <= 0.85 * t + 0.2 * r
            );
          },
          a = o.y + o.out * r,
          s = (e, t) =>
            Math.hypot(e.pos.x - o.x, e.pos.y - a, e.pos.z - o.z) *
              (i(e) ? 1 : 1.3) +
            (e.claims - +!!t) * 0.02;
        (o.eatCool = Math.max(0, o.eatCool - t)), (o.eatT -= t), (o.eatR -= t);
        let c = o.eatB;
        if (
          (c &&
            (c.gone ||
              o.foe ||
              o.want < 0 ||
              o.eatT <= 0 ||
              c.state === 2 ||
              o.vlT > 0) &&
            n(V(0.3, 1)),
          o.eatCool <= 0 &&
            o.eatR <= 0 &&
            !o.foe &&
            o.want >= 0 &&
            o.out > 0.15 &&
            o.vlT <= 0 &&
            e.mode === `free`)
        ) {
          o.eatR = V(0.35, 0.9);
          let e = null,
            t = 1 / 0;
          for (let n of this.food.bits) {
            if (
              n.state === 2 ||
              n.gone ||
              (n !== o.eatB && n.claims >= 2) ||
              Math.abs(n.pos.x - o.x) > 1.1 * r ||
              Math.abs(n.pos.z - o.z) > 1.1 * r ||
              Math.hypot(n.pos.x - o.x, n.pos.y - a, n.pos.z - o.z) > 1.1 * r
            )
              continue;
            let i = s(n, n === o.eatB) * V(0.85, 1.15);
            i < t && ((t = i), (e = n));
          }
          let i = o.eatB;
          e && e !== i && (!i || t < 0.85 * s(i, !0))
            ? (i && (i.claims = Math.max(0, i.claims - 1)),
              (o.eatB = e),
              e.claims++,
              (o.eatT = V(3, 5)),
              (o.bAct = 0))
            : !e && i && n(0.3);
        }
        if (o.eatB) {
          let t = o.eatB.pos;
          if (i(o.eatB)) {
            let n = t.x - o.x,
              i = t.z - o.z,
              a = Math.max(0.05 * r, t.y - o.y),
              s = Math.hypot(n, i);
            o.want = z(Math.hypot(s, a) / r + 0.06, 0.25, 0.95);
            let c = Math.atan2(s, a) * 0.8,
              l = Math.sin(e.yaw),
              u = Math.cos(e.yaw),
              d = s > 1e-6 ? (n * l + i * u) / s : 0,
              f = s > 1e-6 ? (-n * u + i * l) / s : 0;
            (o.bFW = z(c * d, -0.9, 0.9)),
              (o.bLW = z(c * f, -0.9, 0.9)),
              (o.bW = 3);
          } else (o.bFW = 0), (o.bLW = 0), (o.bW = 2.2);
          if (
            ((o.bPause = Math.max(o.bPause, 0.6)),
            this.headDir(e, this.tmp2, this.tip),
            o.eatSnap <= 0 && this.tip.distanceTo(t) < 0.06 * r + o.eatB.r)
          ) {
            o.eatSnap = 0.28;
            let e = o.eatB;
            this.food.bite(e), n(V(0.5, 2));
          }
        }
        o.eatSnap > 0 &&
          ((o.eatSnap -= t), (p = Math.max(p, 0.8)), (d = Math.max(d, 1)));
      }
      (o.jabV += (196 * (p - o.jab) - 28 * o.jabV) * Math.min(t, 0.02)),
        (o.jab += o.jabV * t);
      let g = o.bAct === 0 || o.bAct === 4;
      if (((o.hT -= t), o.foe))
        (o.hYW = 0),
          (o.hNW = o.ft > o.fDelay ? z(-U(f - e.yaw), -1, 1) : o.hNW),
          (o.hPW = o.ft > o.fDelay ? -0.25 + 0.15 * Math.max(0, p) : o.hPW);
      else if (g && o.hT <= 0 && o.want >= 0) {
        let e = 0,
          t = 0;
        for (let n = 0; n < 6; n++) {
          let n = Math.random(),
            r = Math.random() < 0.5 ? -1 : 1;
          if (
            (n < 0.55
              ? ((e = r * V(0.35, 0.9)), (t = V(0, 0.35)))
              : n < 0.7
                ? ((e = r * V(1.2, 1.6)), (t = V(-0.1, 0.25)))
                : n < 0.85
                  ? ((e = r * V(0, 0.7)), (t = V(0.5, 0.85)))
                  : n < 0.95
                    ? ((e = V(-0.15, 0.15)), (t = V(-0.05, 0.15)))
                    : ((e = r * V(0, 0.5)), (t = V(-0.35, -0.15))),
            Math.abs(e - o.hTot) > 0.25 || Math.abs(t - o.hP) > 0.25)
          )
            break;
        }
        (o.hPW = t),
          (o.hTot = e),
          Math.abs(e - o.hYW) > 1.2
            ? (o.hYW = e - Math.sign(e - o.hYW) * 1)
            : Math.random() < 0.05 && (o.hYW = 0.6 * e),
          (o.hT = V(0.6, 3));
      }
      o.foe ||
        (o.hNW = z(o.hTot - o.hY, o.eatB ? -1.65 : -1.2, o.eatB ? 1.65 : 1.2)),
        o.vlT > 0 && (o.foe || o.want < 0 || !this.viewer) && (o.vlT = 0);
      let _ = (t, n, i, a = !1) => {
        let s = this.headDir(e, this.tmp, this.tip),
          c = t - this.tip.x,
          l = i - this.tip.z,
          u = n - this.tip.y,
          d = Math.atan2(s.x, s.z),
          f = Math.asin(z(s.y, -1, 1)),
          p = Math.atan2(u, Math.hypot(c, l)),
          m = U(Math.atan2(c, l) - d) * Math.min(Math.cos(f), Math.cos(p)),
          h = p - f;
        if (a) {
          let e = Math.max(Math.abs(m), Math.abs(h)),
            t =
              !(Math.hypot(c, u, l) < 0.12 * r) &&
              o.sacA >= 0.15 &&
              e > 0.45 &&
              e > o.sacE + 0.25;
          if (o.sacA < o.sacT && !t) {
            o.hT = Math.max(o.hT, 0.4);
            return;
          }
          (o.sacT = V(0.25, 0.6)), (o.sacA = 0), (o.sacE = e);
        }
        let g = a ? 0.95 : 0.8,
          _ = o.tw;
        o.tw = _ + 0.05;
        let v =
          U(Math.atan2(this.headDir(e, this.tmp2).x, this.tmp2.z) - d) / 0.05;
        o.tw = _;
        let y = o.nkF;
        o.nkF = y + 0.05;
        let b = (Math.asin(z(this.headDir(e, this.tmp2).y, -1, 1)) - f) / 0.05;
        o.nkF = y;
        let x = Math.max(0.2, H(0.06, 0.25, o.out)),
          S = (Math.abs(v) < 0.2 ? (v < 0 ? -0.2 : 0.2) : v) * x,
          C = o.hN + (g * m) / S;
        (o.hNW = z(C, -1.65, 1.65)),
          (o.hYW = z(o.hY - (C - o.hNW) * S, -1.6, 1.6));
        let w = (Math.abs(b) < 0.2 ? (b < 0 ? -0.2 : 0.2) : b) * x;
        (o.hPW = z(o.hP + (g * h) / w, -0.6, 1.3)),
          a && (o.hTot = o.hYW + o.hNW),
          (o.hT = Math.max(o.hT, 0.4));
      };
      (o.sacA += t),
        o.eatB
          ? _(o.eatB.pos.x, o.eatB.pos.y, o.eatB.pos.z, !0)
          : o.vlT > 0 &&
            this.viewer &&
            (o.vlD > 0
              ? (o.vlD -= t)
              : ((o.vlT -= t),
                _(this.viewer.x, this.viewer.y, this.viewer.z),
                o.vlT <= 0 &&
                  ((o.hTot = o.hY + o.hN),
                  (o.hYW = o.hY),
                  (o.hT = V(0.5, 1.5)),
                  (o.hPW = V(0, 0.3)))));
      let v = (o.vlT > 0 && o.vlD <= 0) || o.eatB ? 2.2 : 1.4;
      (o.hYV += (v * v * (o.hYW - o.hY) - 2 * v * o.hYV) * Math.min(t, 0.02)),
        (o.hY += o.hYV * t);
      let x = o.eatB ? 4 : 1,
        S = t / x,
        C = o.eatB ? 45 : 14,
        w = o.eatB ? 40 : 10;
      for (let e = 0; e < x; e++)
        (o.hNV += (C * C * (o.hNW - o.hN) - 2 * C * o.hNV) * Math.min(S, 0.02)),
          (o.hN += o.hNV * S),
          (o.hPV +=
            (w * w * (o.hPW - o.hP) - 2 * w * o.hPV) * Math.min(S, 0.02)),
          (o.hP += o.hPV * S);
      o.hLag += (o.hY + o.hN - o.hLag) * Math.min(1, t * 1.6);
      let T = e.yaw,
        ee = this.upstreamYaw + o.base;
      o.foe && o.ft > o.fDelay + 0.15 && (ee = f);
      let E = o.foe ? 1.8 : 1.1;
      (o.yawV += (E * E * U(ee - o.yawB) - 2 * E * o.yawV) * Math.min(t, 0.03)),
        (o.yawB += o.yawV * t),
        (e.yaw = o.yawB - o.hY),
        (e.yawRate = U(e.yaw - T) / t);
      let te = (t) =>
          0.55 +
          0.3 * Math.sin(t * 0.42 - o.x * 5) +
          0.15 * Math.sin(t * 1.07 + e.seed * 3),
        D = (t) =>
          Math.sin(t * 0.29 + e.seed * 4.1) * 0.6 +
          Math.sin(t * 0.71 + e.seed * 1.3) * 0.4,
        O = n.sway * H(0.05, 0.4, o.out) * (1 - 0.7 * !!o.foe),
        k = Math.sin(e.yaw),
        A = Math.cos(e.yaw),
        j = (t) => {
          let n = t - o.x * 6;
          return (
            0.5 *
              Math.sin(n * 1.3 + e.seed) *
              (0.6 + 0.4 * Math.sin(n * 0.37 + 2)) +
            0.3 * Math.sin(n * 2.3 + 1.7 * e.seed) +
            0.2 * Math.sin(n * 3.7 + 4.1 + e.seed)
          );
        },
        N = (t) => {
          let n = t - o.x * 6;
          return (
            0.55 * Math.sin(n * 1.7 + 2.3 * e.seed) +
            0.45 * Math.sin(n * 2.9 + 0.7 + e.seed)
          );
        },
        P = (t) =>
          Math.sin(t * 4.4 + e.seed * 7) *
          (0.55 + 0.45 * Math.sin(t * 0.53 + e.seed * 2)),
        F = (e, t, n, r) => {
          let i = t * O * (te(e) - 0.55 + 0.35 * j(e)),
            a = n * O * (D(e) + 0.3 * N(e)) + r * H(0.05, 0.4, o.out) * P(e);
          return [i * k + a * A, -i * A + a * k];
        },
        [I, L] = F(a, 1, 0.6, 0),
        [ne, R] = F(a - 0.5, 1.4, 0.8, 0.022),
        [re, ie] = F(a - 0.9, 0.6, 0.6, 0.035),
        ae = 2.2;
      (o.uFV += (ae * ae * (o.bF - o.uF) - 2 * ae * o.uFV) * Math.min(t, 0.03)),
        (o.uLV +=
          (ae * ae * (o.bL - o.uL) - 2 * ae * o.uLV) * Math.min(t, 0.03)),
        (o.uF += o.uFV * t),
        (o.uL += o.uLV * t),
        (e.pitch = -Math.PI / 2),
        (o.gape += (d - o.gape) * Math.min(1, t * (d > o.gape ? 10 : 5))),
        (e.roll = 0),
        (e.wobP = 0),
        (e.wobR = 0),
        (e.bob = 0);
      let oe = H(0.06, 0.25, o.out),
        B = this.grooveArcs(e, t),
        se = 1 - 0.6 * o.gL,
        ce = se * 0.6 * o.bF + I + n.lean + B[0],
        le = se * 0.6 * o.bL + L + B[1],
        W = se * 0.4 * o.uF + 0.3 * o.jab + ne + 0.1 + B[2],
        G = se * (0.4 * o.uL + 0.15 * o.hLag) + R + B[3];
      if (o.foe) {
        let e = Math.hypot(o.foe.bur.x - o.x, o.foe.bur.z - o.z),
          t = 0.5 * Math.max(0.06, o.out - 0.02) * r,
          n = (e) => {
            let n = ce * e,
              r = W * e;
            return (
              (Math.abs(n) < 0.001 ? 0 : (t * (1 - Math.cos(n))) / n) +
              (Math.abs(r) < 0.001
                ? t * Math.sin(n)
                : (t * (Math.cos(n) - Math.cos(n + r))) / r)
            );
          };
        if (ce + W > 0 && n(1) > 0.42 * e) {
          let t = 0,
            r = 1;
          for (let i = 0; i < 12; i++) {
            let i = (t + r) / 2;
            n(i) > 0.42 * e ? (r = i) : (t = i);
          }
          (ce *= t), (W *= t);
        }
      }
      (o.kF = ce * oe),
        (o.kL = le * oe),
        (o.arcF = W * oe),
        (o.arcL = G * oe),
        (o.nkF = (n.bend + se * o.hP + 0.25 * o.jab + re + B[4]) * oe);
      let de =
        o.fShake > 0 ? 0.22 * (o.fShake / 0.35) * Math.sin(o.fShake * 57) : 0;
      (o.fShake = Math.max(0, o.fShake - t)),
        (o.nkL = ie * oe),
        (o.tw = (se * o.hN + de + B[5]) * oe),
        (o.arch = o.kF + o.arcF + o.nkF),
        (e.bend = 0),
        (e.tbend = 0),
        (e.speed = 0),
        (e.amp +=
          (0.12 + 0.06 * Math.sin(a * 0.3 + e.seed) - e.amp) *
          Math.min(1, t * 2)),
        (e.phase += Math.PI * 2 * 0.35 * t);
      let K = ue(e.yaw, e.pitch, this.fwd);
      e.pos.set(o.x, o.y, o.z).addScaledVector(K, -(M - o.out) * r),
        e.vel.set(0, 0, 0),
        (e.act = `hover`),
        this.fins(e, t),
        (e.bMouth = Math.max(e.bMouth, o.gape)),
        (e.pectAmp = Math.min(e.pectAmp, 0.05)),
        (e.pectA = 0),
        (e.pectB = 0),
        (e.pWide[0] = 0),
        (e.pWide[1] = 0);
      {
        let n = e.pitch,
          i = e.yaw,
          a = e.pos.x,
          s = e.pos.y,
          c = e.pos.z;
        (e.pitch = n + o.arch), (e.yaw = i - o.tw);
        let l = ue(e.yaw, e.pitch, this.tmp);
        e.pos.set(o.x, o.y + o.out * r, o.z).addScaledVector(l, -0.33 * r),
          o.vlT > 0 &&
            o.vlD <= 0 &&
            this.viewer &&
            ((e.lookRef = this.viewer),
            (e.lookKind = 2),
            (e.lookT = Math.max(e.lookT, 0.3))),
          this.gaze(e, t),
          (e.pitch = n),
          (e.yaw = i),
          e.pos.set(a, s, c);
      }
      this.quat(e.yaw, e.pitch, e.roll, e.quat);
    }
    nextAct(e) {
      let t = this.gait,
        n = t.acts,
        r = e.act;
      if (
        (r === `peck` &&
          ((e.lift = V(2.2, 3.2)),
          (e.liftYaw = this.awayYaw(e)),
          (e.bite = -1)),
        (e.act = `swim`),
        (e.actStage = 0),
        (e.approachT = 0),
        r === `swim` && e.pace > 1.8 && n.glide > 0)
      ) {
        (e.pace = 0.05), (e.paceT = V(t.coast[0], t.coast[1]));
        return;
      }
      let i = [
          [`slow`, n.slow],
          [`cruise`, n.cruise],
          [`run`, n.run],
          [`glide`, n.glide],
          [`hover`, r === `hover` && !t.upright ? 0 : (n.hover ?? 0)],
          [`rest`, r === `rest` ? 0 : (n.rest ?? 0)],
          [`peck`, r === `peck` ? 0 : (n.peck ?? 0)],
        ],
        a = Math.random() * i.reduce((e, [, t]) => e + t, 0),
        o = `cruise`;
      for (let [e, t] of i)
        if ((a -= t) < 0) {
          o = e;
          break;
        }
      (o !== `rest` && o !== `peck`) || this.findGround(e, o) || (o = `slow`),
        o === `slow`
          ? ((e.pace = V(0.3, 0.6)), (e.paceT = V(2, 6)))
          : o === `cruise`
            ? ((e.pace = V(0.85, 1.4)), (e.paceT = V(2, 6)))
            : o === `run`
              ? ((e.pace = V(2, 3)),
                (e.paceT = V(0.3, 0.9)),
                r === `hover` &&
                  !t.upright &&
                  ((e.coil = V(0.22, 0.4)),
                  (e.coilSign = Math.random() < 0.5 ? -1 : 1),
                  (e.paceT += e.coil)))
              : o === `glide`
                ? ((e.pace = 0.05), (e.paceT = V(t.glide[0], t.glide[1])))
                : o === `hover`
                  ? ((e.act = `hover`),
                    e.flick < 0 && Math.random() < 0.5 && (e.flick = 0),
                    (e.pace = 0.05),
                    (e.paceT = V(t.hoverT?.[0] ?? 3, t.hoverT?.[1] ?? 8)))
                  : ((e.act = o),
                    o === `peck` &&
                      ((e.notice = V(0.35, 0.7)),
                      (e.pkPitch = V(0.42, 0.55)),
                      e.flick < 0 && Math.random() < 0.6 && (e.flick = 0)),
                    (e.pace = 0.5),
                    (e.paceT = 12)),
        (e.veer = e.act === `swim` ? V(-1, 1) * (e.pace > 1.8 ? 0.9 : 0.6) : 0),
        (e.glideSide = Math.random() < 0.5 ? -1 : 1);
    }
    searchStart(e) {
      (e.actStage = 1),
        (e.paceT = V(3, 8)),
        (e.bite = -1),
        (e.biteT = V(0.3, 0.9)),
        (e.spit = -1),
        (e.spitT = 0),
        (e.srch0 = e.yaw),
        (e.srch = 0),
        (e.srchP = 0),
        (e.srchT = V(0.4, 1));
    }
    peckStep(e, t, n) {
      let r = e.len;
      if (
        ((e.srchT -= t),
        e.srchT <= 0 &&
          ((e.srchT = V(0.8, 2)),
          (e.srch = z(e.srch + V(-0.3, 0.3), -0.35, 0.35)),
          (e.srchP = V(-0.05, 0.05))),
        e.bite >= 0)
      ) {
        let n = e.bite;
        (e.bite += t / 0.32),
          n < 0.55 && e.bite >= 0.55 && this.sandPuff(e, !1),
          e.bite >= 1 &&
            ((e.bite = -1),
            (e.spitT = V(0.25, 0.55)),
            (e.biteT = Math.random() < 0.3 ? V(0.2, 0.35) : V(0.4, 1.4)));
      } else (e.biteT -= t), e.biteT <= 0 && n < 0.12 * r && (e.bite = 0);
      return (
        e.spitT > 0 &&
          ((e.spitT -= t),
          e.spitT <= 0 && ((e.spit = 0), this.sandPuff(e, !0))),
        r * 0.05 * Math.max(0, Math.sin(this.t * 0.9 + e.seed * 3) + 0.3) +
          (e.bite >= 0 ? r * 0.2 * G(e.bite, 0, 0.3, 0.7) : 0)
      );
    }
    flatPuff(e) {
      if (!this.puff) return;
      let t = e.len,
        n = Math.sin(e.yaw),
        r = Math.cos(e.yaw);
      for (let i of [-0.2, 0.05, 0.3])
        for (let a of [-1, 1]) {
          let o = e.pos.x + n * i * t + r * a * 0.2 * t,
            s = e.pos.z + r * i * t - n * a * 0.2 * t,
            c = b(o, s);
          this.groundAt(o, s) > c + 0.005 ||
            (this.pkW.set(o, c + 0.005 * t, s),
            this.pkD.set(r * a * 0.9, 0.45, -n * a * 0.9).normalize(),
            this.puff.burst(this.pkW, this.pkD, t * 0.6, 0.35));
        }
    }
    sandPuff(e, t) {
      if (!this.puff) return;
      let n = e.len,
        r = ue(e.yaw, e.pitch, this.pkV),
        i = e.pos.x + r.x * M * n,
        a = e.pos.z + r.z * M * n,
        o = b(i, a);
      if (this.groundAt(i, a) > o + 0.005) return;
      if (!t) {
        if (e.pos.y + r.y * 0.47 * n - o > 0.12 * n) return;
        this.pkW.set(i, o + 0.01 * n, a),
          this.pkD.set(-r.x * 0.5, 1, -r.z * 0.5).normalize(),
          this.puff.burst(this.pkW, this.pkD, n, 1);
        return;
      }
      let s = 0.16999999999999998,
        c = e.pos.x + r.x * s * n,
        l = e.pos.y + r.y * s * n,
        u = e.pos.z + r.z * s * n;
      if (l - b(c, u) > 0.45 * n) return;
      let d = Math.cos(e.yaw),
        f = -Math.sin(e.yaw);
      for (let e of [-1, 1])
        this.pkW.set(c + d * e * 0.07 * n, l, u + f * e * 0.07 * n),
          this.pkD
            .set(d * e * 0.8 - r.x * 0.6, 0.15, f * e * 0.8 - r.z * 0.6)
            .normalize(),
          this.puff.burst(this.pkW, this.pkD, n, 0.3);
    }
    awayYaw(e) {
      let { w: t, d: n } = y,
        r = (r) => {
          let i = Math.sin(r),
            a = Math.cos(r),
            o =
              i > 0.001
                ? (t / 2 - e.pos.x) / i
                : i < -0.001
                  ? (-t / 2 - e.pos.x) / i
                  : 1 / 0,
            s =
              a > 0.001
                ? (n / 2 - e.pos.z) / a
                : a < -0.001
                  ? (-n / 2 - e.pos.z) / a
                  : 1 / 0;
          return Math.min(o, s);
        },
        i = Math.random() < 0.5 ? -1 : 1,
        a = V(0.15, 0.6),
        o = e.yaw + i * a,
        s = e.yaw - i * a;
      return U(r(o) >= Math.min(0.25, r(s)) ? o : s);
    }
    roomOf(e) {
      return 0.03 + (this.gait.girth ?? 0.12) * e.len;
    }
    under(e, t, n, r) {
      let i = this.ground,
        a = Math.max(b(e, t), i.at3(e, n, t, r));
      return (this.ceilY = i.ceil), a;
    }
    keepOffSolid(e, t, n, r) {
      let i = this.roomOf(e);
      if (
        !(
          S(
            this.ground,
            e.pos,
            e.vel.x * r,
            e.vel.z * r,
            {
              clear: t,
              room: i,
              stopAt: (e) => Math.max(0.004, 0.7 * e),
              solidOnly: n,
            },
            r,
          ) & 1
        )
      ) {
        e.blockT = Math.max(0, e.blockT - r);
        return;
      }
      e.blockT += r;
      let a = e.blockN,
        o = this.ground.solid();
      o
        ? o.away(e.pos.x, e.pos.y, e.pos.z, a)
        : a.set(-e.vel.x, 0, -e.vel.z).normalize().setY(0.5).normalize();
      let s = e.vel.dot(a);
      s < 0 && e.vel.addScaledVector(a, -s);
    }
    groundAt(e, t, n = 0) {
      let r = this.ground;
      if (r) {
        let i = (e, t) => Math.max(b(e, t), r.at(e, t)) - b(e, t),
          a = i(e, t);
        if (n > 0)
          for (let [r, o] of [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
            [0.7, 0.7],
            [-0.7, 0.7],
            [0.7, -0.7],
            [-0.7, -0.7],
          ])
            a = Math.max(a, i(e + r * n, t + o * n));
        return b(e, t) + a;
      }
      let i = b(e, t);
      for (let r of this.obstacles) {
        let a = (e - r.c.x) / (r.r.x + n),
          o = (t - r.c.z) / (r.r.z + n),
          s = a * a + o * o;
        s < 1 && (i = Math.max(i, r.c.y + r.r.y * Math.sqrt(1 - s)));
      }
      return i;
    }
    findGround(e, t) {
      let { w: n, d: r } = y,
        i = this.gait,
        a = e.len,
        o = n / 2 - 0.06 - a * 0.6,
        s = r / 2 - 0.05 - a * 0.5,
        c = this.obstacles.filter(
          (e) => Math.abs(e.c.x) < o && Math.abs(e.c.z) < s,
        ),
        l =
          c.length > 0 &&
          Math.random() < (t === `rest` ? (i.restRock ?? 0) : 0.65);
      if (l) {
        let n = c.sort((t, n) => t.c.distanceTo(e.pos) - n.c.distanceTo(e.pos))[
          Math.floor(Math.random() ** 2 * c.length)
        ];
        if (this.ground)
          for (let r = 0; r < 12; r++) {
            let r = Math.random() * Math.PI * 2,
              c = Math.sqrt(Math.random()) * (t === `rest` ? 0.55 : 0.8),
              l = z(n.c.x + Math.cos(r) * n.r.x * c, -o, o),
              u = z(n.c.z + Math.sin(r) * n.r.z * c, -s, s),
              d = this.groundAt(l, u);
            if (
              !(d < b(l, u) + 0.03) &&
              (t !== `rest` || this.restFree(e, l, d, u))
            )
              return (
                e.goal.set(
                  l,
                  d + (t === `rest` ? (i.restH ?? 0.12) * a : 0.002),
                  u,
                ),
                !0
              );
          }
        else if (t === `rest`) {
          let t = Math.random() * Math.PI * 2,
            r = Math.sqrt(Math.random()) * 0.45,
            o = n.c.x + Math.cos(t) * n.r.x * r,
            s = n.c.z + Math.sin(t) * n.r.z * r;
          e.goal.set(o, this.groundAt(o, s) + (i.restH ?? 0.12) * a, s);
        } else {
          let t = V(-Math.PI * 0.85, -Math.PI * 0.15),
            r = V(0.05, 0.75),
            i = Math.sqrt(1 - r * r);
          e.goal.set(
            n.c.x + Math.cos(t) * i * n.r.x,
            n.c.y + r * n.r.y,
            n.c.z - Math.sin(t) * i * n.r.z,
          );
        }
        if (!this.ground) return e.goal.y > b(e.goal.x, e.goal.z) - 0.01;
      }
      for (let n = 0; n < 24; n++) {
        let r = e.yaw + V(-1.2, 1.2) * (1 + n / 8),
          c = V(0.08, 0.3) * Math.min(2, this.k) * (1 + n / 6),
          l = z(e.pos.x + Math.sin(r) * c, -o, o),
          u = z(e.pos.z + Math.cos(r) * c, -s, s);
        if (
          !(this.groundAt(l, u, 0.01 + a * 0.25) > b(l, u) + 0.005) &&
          (t !== `rest` || this.restFree(e, l, b(l, u), u))
        )
          return (
            e.goal.set(
              l,
              b(l, u) + (t === `rest` ? (i.restH ?? 0.12) * a : 0.002),
              u,
            ),
            !0
          );
      }
      if (t === `rest` && !l && c.length && this.ground)
        for (let t = 0; t < 16; t++) {
          let t = c[Math.floor(Math.random() * c.length)],
            n = z(t.c.x + V(-0.5, 0.5) * t.r.x, -o, o),
            r = z(t.c.z + V(-0.5, 0.5) * t.r.z, -s, s),
            l = this.groundAt(n, r);
          if (!(l < b(n, r) + 0.03) && this.restFree(e, n, l, r))
            return e.goal.set(n, l + (i.restH ?? 0.12) * a, r), !0;
        }
      return !1;
    }
    restFree(e, t, n, r) {
      let i = e.len;
      for (let a of this.fish) {
        if (a === e || a.mode !== `free`) continue;
        let o = 0.65 * (i + a.len);
        if (
          (Math.hypot(a.pos.x - t, a.pos.z - r) < o &&
            a.pos.y - n < 0.6 * (i + a.len)) ||
          (a.act === `rest` && Math.hypot(a.goal.x - t, a.goal.z - r) < o)
        )
          return !1;
      }
      if (this.bodies)
        for (let e of this.bodies) {
          if (this.myBodies.has(e.owner)) continue;
          let a = (e.a.x + e.b.x) / 2,
            o = (e.a.z + e.b.z) / 2,
            s = Math.hypot(e.a.x - e.b.x, e.a.z - e.b.z) / 2;
          if (
            !(Math.min(e.a.y, e.b.y) - n > 0.5 * i + e.r) &&
            Math.hypot(a - t, o - r) < 0.6 * i + s
          )
            return !1;
        }
      return !0;
    }
    pp = [A(), A()];
    sharedPect(e, t, r) {
      let i = this.pp,
        a = Math.abs(e.speed / e.len),
        o = e.act === `rest` && e.actStage === 1,
        s = e.escT >= 0 && e.escT < 0.4,
        c = {
          brake: n.clamp(e.decel * 0.25, 0, 1),
          back: 0,
          spread: o && !r.eel ? 1 : 0,
          fold:
            s || e.coil > 0
              ? 0.8
              : r.burrow
                ? 0.95
                : r.pectTuck
                  ? 0.7
                  : r.eel && o
                    ? 0.5
                    : 0,
          turn: 0,
          hz: 0,
        };
      O(i, Math.min(a, 1), a, c, [0, 0]),
        (i[0].ph = W * e.pectPh),
        (i[1].ph = W * (e.pectPh + e.pectAlt));
      let l = n.clamp(e.pectAmp / 0.3, 0, 1.3);
      for (let t = 0; t < 2; t++) {
        let n = i[t];
        (n.amp *= l * (1 + 0.35 * e.pWide[t]) * (r.burrow ? 0.4 : 1)),
          (n.reach += t === 0 ? e.pectA : e.pectB),
          (n.roll = Math.max(n.roll, e.pRoll[t]));
      }
      k(t, i[0], i[1]);
    }
    fins(e, t) {
      let r = e.len,
        i = e.speed / r,
        a = Math.max(0, (e.prevSpeed - e.speed) / t) / r;
      (e.prevSpeed = e.speed), (e.decel += (a - e.decel) * Math.min(1, t * 6));
      let o = Math.abs(e.yawRate),
        s = e.escT >= 0 && e.escT < 0.4,
        c = n.smoothstep(i, 1.2, 3),
        l = Math.min(0.75, o * 0.22) + Math.min(0.5, e.decel * 0.25) - 0.12 * c,
        u =
          0.7 +
          0.25 * c -
          Math.min(0.45, o * 0.16) -
          Math.min(0.35, e.decel * 0.2),
        d = this.gait,
        f = (e.act === `rest` || e.act === `peck`) && e.actStage === 1,
        p = e.act !== `swim` || (!!d.labri && i < d.labri);
      d.pectTuck
        ? (l = -0.28 + Math.min(0.3, o * 0.12))
        : e.act === `rest` && f
          ? (l = d.eel ? 0.12 : 0.7)
          : p && (l = Math.max(l, e.act === `peck` ? 0.5 : 0.32)),
        d.fold &&
          (u =
            (p ? d.fold[1] : d.fold[0]) -
            Math.min(0.35, o * 0.12) -
            Math.min(0.3, e.decel * 0.2) +
            0.15 * c);
      let m = this.t,
        h = e.act === `rest` && f,
        g = e.coil > 0,
        _ = p || g;
      (e.flickT -= t),
        e.flickT <= 0 &&
          (e.flick < 0 && !s && (e.flick = 0), (e.flickT = V(10, 30))),
        e.flick >= 0 && ((e.flick += t / 0.55), e.flick >= 1 && (e.flick = -1)),
        d.ram ||
          (e.yawn < 0
            ? ((e.yawnT -= t),
              e.yawnT <= 0 &&
                e.alarm < 0.1 &&
                !s &&
                i < 0.8 &&
                !g &&
                !(e.act === `peck` && f) &&
                ((e.yawn = 0), (e.yawnT = V(50, 170))))
            : ((e.yawn += t / 1.7),
              (e.yawn >= 1 || e.alarm > 0.4) &&
                ((e.yawn = -1),
                (e.gillPhase = Math.ceil(e.gillPhase / W) * W))),
          (e.coughT -= t),
          e.coughT <= 0 &&
            (e.yawn < 0 &&
              !s &&
              ((e.cough = 0),
              (e.bendV += (Math.random() < 0.5 ? -1 : 1) * 1.6)),
            (e.coughT = V(22, 75))),
          e.cough >= 0 &&
            ((e.cough += t / 0.34), e.cough >= 1 && (e.cough = -1)));
      let v = e.yawn >= 0 ? G(e.yawn, 0, 0.42, 1) : 0,
        y = e.flick >= 0 ? G(e.flick, 0, 0.25, 1) : 0;
      (e.flk = Math.max(y, v)),
        (u -=
          (d.pectTuck ? 0.3 : 0.5) * y +
          0.55 * v +
          (d.fold && !d.pectTuck ? 0.3 * e.alarm : 0)),
        (l += 0.25 * v),
        (s || g) && ((l = -0.3), (u = 0.9)),
        (e.pect += (l - e.pect) * Math.min(1, t * 10)),
        (e.fold += (z(u, 0, 1) - e.fold) * Math.min(1, t * 8));
      let b = e.phase / W,
        x = 0;
      if (h) e.shuf >= 0 && ((e.pectPh += 2.2 * t), (x = 0.3));
      else if (_ && !g) {
        if (e.pectHold > 0) e.pectHold -= t;
        else {
          let n =
              (this.pectNew
                ? 1.1 + 1 * Math.min(1, Math.abs(i))
                : (d.scull ?? 1.6) + 2.2 * Math.abs(i)) *
              (0.9 + 0.2 * Math.sin(m * 0.4 + e.seed * 5)),
            r = Math.floor(e.pectPh);
          (e.pectPh += n * t),
            Math.floor(e.pectPh) !== r &&
              e.act === `hover` &&
              Math.abs(i) < 0.12 &&
              --e.pectRun <= 0 &&
              ((e.pectRun = 2 + Math.floor(Math.random() * 5)),
              (e.pectHold = V(0.35, 1.5)));
        }
        x = 0.3 + 0.06 * Math.min(1, Math.abs(i));
      } else
        d.pectTuck ||
          ((e.pectPh += Math.max(0, b - e.lastCyc) * 0.8),
          (x = 0.3 * z(1 - (e.amp * N - 0.04) / 0.06, 0, 1)));
      (e.lastCyc = b), (e.pectAmp += (x - e.pectAmp) * Math.min(1, t * 6));
      let S =
          z(e.yawW * (_ ? 0.22 : 0.14), -0.45, 0.45) *
          (d.pectTuck ? 0.5 : 1) *
          !s,
        C = Math.min(1, t * 4);
      (e.pectB += ((S > 0 ? S : 0.25 * S) - e.pectB) * C),
        (e.pectA += ((S < 0 ? -S : -0.25 * S) - e.pectA) * C);
      let w =
        0.5 +
        0.22 * Math.sin(0.13 * m + e.seed) +
        0.1 * Math.sin(0.31 * m + 1.3 + e.seed);
      if (
        ((e.pectAlt +=
          ((_ && !h && e.act === `hover`
            ? w * (1 - H(0.05, 0.2, Math.abs(i)))
            : 0) -
            e.pectAlt) *
          Math.min(1, t * 1.5)),
        this.pectNew)
      ) {
        let n = _ && !h && !g && !s && Math.abs(i) < 0.35;
        if (((e.pBigIn -= t), e.pBigIn <= 0 && ((e.pBigIn = V(4, 10)), n))) {
          let t = Math.random(),
            n = (1.2 + Math.random()) / (1.1 + Math.abs(i)),
            r = 0.6 + 0.4 * Math.random();
          for (let i of t < 0.4 ? [0, 1] : t < 0.7 ? [0] : [1])
            e.pBig[i] = { t: n, dur: n, k: r };
        }
        for (let n = 0; n < 2; n++) {
          let r = e.pBig[n],
            a = 0;
          r.t > 0 &&
            ((r.t -= t),
            (a = Math.sin(Math.PI * z(1 - r.t / r.dur, 0, 1)) ** 2 * r.k));
          let o = s || d.pectTuck ? 0 : z((n === 0 ? -S : S) / 0.45, 0, 1);
          e.pWide[n] = Math.max(a, 0.5 * o);
          let c =
              _ && e.act === `hover`
                ? 0.9 *
                  H(
                    0.55,
                    1.4,
                    Math.sin(0.21 * m + n * 2.4 + e.seed) +
                      0.5 * Math.sin(0.53 * m + n * 4.1 + e.seed),
                  )
                : 0,
            l =
              s || d.pectTuck || h
                ? 0
                : c * (1 - H(0.2, 0.5, Math.abs(i))) + 0.95 * o + 0.6 * a;
          e.pRoll[n] += (l - e.pRoll[n]) * Math.min(1, t * 4);
        }
      }
      (e.pectSkew += ((_ ? 0.35 : 0.25) - e.pectSkew) * Math.min(1, t * 2)),
        (e.hov += ((_ && !h ? 1 : 0) - e.hov) * Math.min(1, t * 1.5)),
        (e.wobP = 0),
        (e.wobR = 0),
        (e.neck +=
          (z(e.yawW * (_ ? 0.04 : 0.025), -0.12, 0.12) - e.neck) *
          Math.min(1, t * 3));
      let T = s ? 1 : z((e.amp - 1) * 1.5, 0, 0.8);
      e.power += (T - e.power) * Math.min(1, t * 6);
      let ee = h ? 0.75 : 1,
        E = z((0.2 / r) ** 0.3, 0.75, 1.3),
        D = Math.floor(e.gillPhase / W);
      (e.gillPhase +=
        t * W * te * e.breathK * ee * E * (1 + 0.7 * e.alarm + 0.35 * e.exert)),
        Math.floor(e.gillPhase / W) !== D &&
          (e.breathAmp = Math.random() < 0.07 ? V(1.35, 1.6) : V(0.82, 1.1));
      let O = Math.min(
          1,
          (e.gillPhase / W - Math.floor(e.gillPhase / W)) / (h ? 0.74 : 0.9),
        ),
        k = G(O, 0, 0.26, 0.56),
        A = G(O, 0.04, 0.38, 0.8),
        j = G(O, 0.24, 0.6, 0.96),
        M = e.breathAmp,
        P = Math.max(e.alarm, 0.7 * e.exert),
        F,
        I,
        L;
      if (d.ram)
        (F = 0.18 + 0.04 * Math.sin(m * 0.9 + e.seed * 3)),
          (I =
            0.28 +
            0.14 * Math.min(1, i / 2) +
            0.03 * Math.sin(m * 0.6 + e.seed)),
          (L = 0);
      else if (e.act === `peck` && f) {
        e.chewPh += t * W * 2.2 * (1 + 0.3 * Math.sin(m * 1.9 + e.seed * 5));
        let n = Math.max(0, Math.sin(e.chewPh)),
          r = e.bite >= 0 ? G(e.bite, 0, 0.35, 0.75) : 0;
        (F = 0.35 + 0.25 * j),
          (I = 0.08 + 0.18 * n * n * (1 - r) + 0.85 * r),
          (L = 0.004 * n + 0.012 * r);
      } else if (d.eel) {
        let e = G(O, 0, 0.35, 0.8);
        (I = d.eel.mouth * (0.25 + 0.75 * e) * M * (h ? 1 : 0.7)),
          (F = d.eel.gill * j * M),
          (L = 0.014 * (d.eel.bucc ?? 1) * A * M);
      } else
        h
          ? ((F = 0.95 * j * M), (I = 0.45 * k * M), (L = 0.011 * A * M))
          : ((F = j * M * (0.55 + 0.45 * P) * (1 - 0.35 * H(1, 2.5, i))),
            (I = k * M * (0.25 + 0.25 * e.alarm)),
            (L = 0.007 * A * M * (0.7 + 0.6 * P)));
      if (
        (v > 0 &&
          ((I = Math.max(I, v)),
          (F = Math.max(F, 1.2 * G(e.yawn, 0.18, 0.55, 1))),
          (L = Math.max(L, 0.016 * v))),
        e.spit >= 0)
      ) {
        e.spit += t / 0.5;
        let n = G(e.spit, 0, 0.25, 1);
        (F = Math.max(F, 1.15 * n)),
          (L = Math.max(L, 0.008 * n)),
          (I *= 1 - 0.7 * n),
          e.spit >= 1 && (e.spit = -1);
      }
      if (e.cough >= 0) {
        let t = G(e.cough, 0, 0.3, 1);
        (F = Math.max(F, 1.05 * t)), (I *= 1 - t), (L = Math.max(L, 0.006 * t));
      }
      if (
        ((e.bGill = F),
        (e.bMouth = I),
        (e.bBucc = L),
        (e.bob =
          h && e.shuf >= 0
            ? r * 0.012 * Math.sin(Math.PI * Math.min(1, e.shuf))
            : 0),
        d.ray)
      ) {
        let n = Math.min(1.5, Math.abs(i) / 0.4);
        (e.ribAmp +=
          ((h ? 0.12 : 0.35 + 0.65 * Math.min(1, n)) - e.ribAmp) *
          Math.min(1, t * 2)),
          (e.ribPh += (h ? 0.15 : d.ray[2] * (0.6 + 0.6 * n)) * t);
      }
      if (d.ribbon) {
        let [n, , r, a] = d.ribbon,
          o = i > 0.03 ? 1 : i < -0.03 || e.ribV < 0 ? -1 : 1,
          c =
            (r + (a - r) * Math.min(1, Math.abs(i) / 0.15)) *
            (1 + 0.08 * Math.sin(m * 0.7 + e.seed * 3));
        (e.ribV += (o * c - e.ribV) * Math.min(1, t * 6)),
          (e.ribPh += e.ribV * t),
          (e.ribAmp +=
            (n * (s ? 0.35 : 0.75 + 0.25 * Math.min(1, Math.abs(e.ribV) / r)) -
              e.ribAmp) *
            Math.min(1, t * 4));
      }
      e.finClock += t * (1 + 0.6 * Math.min(1, i / 3));
    }
    gaze(e, t) {
      let n = e.len,
        r = ue(e.yaw, e.pitch, this.gF),
        i = Math.cos(e.yaw),
        a = -Math.sin(e.yaw),
        o = this.gH.copy(e.pos).addScaledVector(r, 0.33 * n),
        s = e.act !== `swim`;
      if (((e.lookT -= t), e.act === `peck`))
        (e.lookRef = e.goal), (e.lookKind = 3), (e.lookT = 0.3);
      else if (e.lookT <= 0) {
        (e.lookRef = null), (e.lookKind = 0), (e.lookT = V(0.8, 3));
        let t = Math.random();
        if (
          this.viewer &&
          e.alarm < 0.3 &&
          t < (s ? 0.3 : 0.14) &&
          o.distanceTo(this.viewer) < 2
        )
          (e.lookRef = this.viewer), (e.lookKind = 2), (e.lookT = V(1.2, 3.2));
        else if (t < (s ? 0.68 : 0.5)) {
          let t = 4 * n + 0.2;
          if (this.bodies)
            for (let n of this.bodies) {
              if (n.owner === e) continue;
              let r = n.a.distanceTo(o);
              r < t && ((t = r), (e.lookRef = n.a));
            }
          else
            for (let n of this.fish) {
              if (n === e || n.mode !== `free`) continue;
              let r = n.pos.distanceTo(o);
              r < t && ((t = r), (e.lookRef = n.pos));
            }
          e.lookRef && ((e.lookKind = 1), (e.lookT = V(0.7, 2.4)));
        }
      }
      let c = !1,
        l = 0,
        u = 0,
        d = 0;
      (e.sacT -= t),
        e.sacT <= 0 &&
          ((c = !0),
          (e.sacT =
            e.alarm > 0.4 ? V(0.12, 0.4) : s ? V(0.5, 2.2) : V(0.3, 1.3)),
          (l = V(-0.3, 0.3)),
          (u = V(-0.02, 0.24)),
          (d = V(-0.24, 0.12)));
      let f = z(e.yawW * 0.1, -0.25, 0.25),
        p = e.lookRef,
        m = 0,
        h = 0,
        g = 0;
      if (p) {
        let e = p.x - o.x,
          t = p.y - o.y,
          n = p.z - o.z;
        (m = e * r.x + t * r.y + n * r.z),
          (h = e * i + n * a),
          (g = e * (r.y * a) + t * (r.z * i - r.x * a) + n * (-r.y * i));
      }
      for (let n = 0; n < 2; n++) {
        let r = e.eyes[n],
          i = n ? 1 : -1,
          a = i * h;
        p && (a > -0.3 * Math.hypot(m, h) || (m > 0 && Math.abs(h) < 0.6 * m))
          ? ((r.tf = z(Math.atan2(m, Math.max(a, 1e-5)), -0.6, 0.62)),
            (r.tu = z(Math.atan2(g, Math.hypot(m, a)), -0.4, 0.4)))
          : ((r.tf += i * e.yawRate * t * 0.9),
            c && Math.random() < (e.act === `rest` ? 0.55 : 0.8)
              ? ((r.tf = u - i * (l + f)), (r.tu = d))
              : Math.abs(r.tf) > 0.5 && (r.tf = 0.08 - i * f * 1.6));
        let o = Math.min(1, t * 28);
        (r.f += (r.tf - r.f) * o), (r.u += (r.tu - r.u) * o);
      }
    }
    gF = new t();
    gH = new t();
    struggle(e, t) {
      e.struggle += t;
      let r = e.struggle,
        i = 1 - n.smoothstep(r, 2.5, 6),
        a = (r + e.seed) % 2.3,
        o = 0.36 * (1 - n.smoothstep(e.eat, 0.2, 0.55)),
        s =
          (a < 0.35 ? Math.sin((a / 0.35) * Math.PI) : 0) *
          Math.max(1 - r / 12, o),
        c = Math.max(i, s * 0.8);
      (e.amp += (2.3 * c - e.amp) * Math.min(1, t * 8)),
        (e.phase += Math.PI * 2 * (4 + 8 * c) * t);
      let l = c * 0.9 * Math.sin(r * 5.3 + e.seed) * Math.sin(r * 1.7);
      (e.bendV += (-200 * (e.bend - l) - 14 * e.bendV) * Math.min(t, 0.02)),
        (e.bend += e.bendV * Math.min(t, 0.02)),
        (e.fin += (c * 0.8 - e.fin) * Math.min(1, t * 3));
      let u = de(e);
      (e.pect +=
        (n.lerp(0.15 + 0.55 * c, -0.5, u) - e.pect) * Math.min(1, t * 8)),
        (e.fold +=
          (n.lerp(0.1 + 0.3 * (1 - c), 1, u) - e.fold) * Math.min(1, t * 4)),
        (e.power += (c - e.power) * Math.min(1, t * 6)),
        (e.gillPhase += t * Math.PI * 2 * te * (1 + 1.2 * c)),
        (e.finClock += t * (1 + 1.5 * c)),
        e.vel.set(0, 0, 0),
        (e.speed = 0);
    }
    sink(e, t) {
      let n = b(e.pos.x, e.pos.z) + 0.004 * this.k;
      e.pos.y > n
        ? ((e.vel.y += (-0.03 - e.vel.y) * Math.min(1, t * 2)),
          (e.vel.x *= 1 - Math.min(1, t)),
          (e.vel.z *= 1 - Math.min(1, t)),
          e.pos.addScaledVector(e.vel, t),
          (e.roll +=
            ((Math.PI / 2) * e.escSign - e.roll) * Math.min(1, t * 0.8)),
          (e.pitch += (0.15 - e.pitch) * Math.min(1, t * 0.5)),
          (e.yaw += t * 0.4 * e.escSign))
        : ((e.pos.y = n),
          e.vel.set(0, 0, 0),
          (e.restT += t),
          e.restT > 15 && (e.fade = Math.max(0, 1 - (e.restT - 15) / 4)),
          e.fade <= 0 && (e.mode = `gone`)),
        (e.amp += (0 - e.amp) * Math.min(1, t * 3)),
        (e.bend += (0.25 * e.escSign - e.bend) * Math.min(1, t)),
        (e.fin = 0.1),
        this.quat(e.yaw, e.pitch, e.roll, e.quat);
    }
    drop(e, t) {
      (e.mode = `scrap`),
        (e.hunter = null),
        e.vel.copy(t),
        (e.restT = 0),
        (e.escSign = Math.random() < 0.5 ? -1 : 1);
      let n = new i().setFromQuaternion(e.quat, `YXZ`);
      (e.pitch = n.x), (e.yaw = n.y), (e.roll = n.z);
    }
    finsSync(e, t) {
      let r = e.mode === `free` || e.mode === `caught` || e.mode === `held`,
        i = Math.min(1, e.speed / e.len / 3),
        a = e.mode === `free` ? 0 : z(e.amp / 2.3, 0, 1),
        o = this.gait.ribbon ? 0.2 : 1;
      t.flutter(
        e.finClock,
        0.008 * (1 + 0.4 * i + a) * o,
        (r ? 0.035 * (0.6 + 0.7 * i + a) : 0.01) * o,
        e.seed % 1,
      );
      let s = e.mode === `free` ? z(-e.yawRate * 0.05, -0.3, 0.3) : 0,
        c = e.mode === `free` ? 1 : 1 - de(e),
        l = r
          ? this.crafted
            ? z(
                (e.fold - 0.5) * 2 - (e.mode === `free` ? 0.5 * e.flk : 0),
                0,
                1,
              )
            : e.fold
          : this.crafted
            ? 0.8
            : 0.6;
      t.finMove(
        e.finClock,
        r ? (0.12 + 0.3 * a) * c : 0,
        l,
        s,
        r ? 0.3 * c : 0,
        r ? e.pect : -0.2,
        r ? 0.3 * c : 0,
      );
      let u = this.crafted ? void 0 : t.uniforms;
      if (u?.uEyeAim) {
        if (e.mode === `free`) {
          (u.uFin.value.x = e.pectPh),
            (u.uFin.value.y = e.pectAmp),
            (u.uFin.value.z = Math.min(1, u.uFin.value.z + 0.35 * e.flk)),
            (u.uFin.value.w = Math.min(
              1,
              u.uFin.value.w +
                0.45 * e.flk +
                (e.act === `rest` && e.actStage === 1 ? 0.4 : 0),
            )),
            u.uPect2.value.set(e.pectA, e.pectB, e.pectAlt, e.pectSkew);
          let t = e.eyes[0],
            n = e.eyes[1];
          if (
            (u.uEyeAim.value.set(
              t.f,
              z(t.u + 0.8 * e.roll, -0.45, 0.45),
              n.f,
              z(n.u - 0.8 * e.roll, -0.45, 0.45),
            ),
            (u.uEyeMix.value = 1),
            u.uBreathe.value.set(e.bBucc, 0.22 + 0.25 * e.power),
            this.gait.ribbon &&
              u.uRibbon.value.set(e.ribAmp, e.ribPh, this.gait.ribbon[1], 0),
            j.on && u.uPectNew)
          )
            this.sharedPect(e, u, this.gait);
          else if (this.pectNew && u.uPectNew) {
            let t = Math.min(1, Math.abs(e.speed / e.len) / 0.5);
            u.uPectNew.value.set(
              e.act === `rest` && e.actStage === 1 ? 1 : 0.3,
              0.6 + 0.25 * t,
              0.42,
              0.35,
            ),
              u.uPectNew2.value.set(0.18, 0.09, 0.05, 0.5),
              u.uPectNew3.value.set(0.11, 0.1, e.pRoll[0], e.pRoll[1]),
              u.uPectNew4.value.set(e.pWide[0], e.pWide[1], 0, 0);
          }
        } else
          u.uPect2.value.set(0, 0, 0, 0),
            u.uPectNew && (u.uPectNew.value.x = 0),
            u.uPectNew4 && u.uPectNew4.value.set(0, 0, 0, 0),
            u.uEyeAim.value.set(0, 0, 0, 0),
            (u.uEyeMix.value = 0),
            u.uBreathe.value.set(
              r ? 0.009 * (0.5 - 0.5 * Math.cos(e.gillPhase + 0.7)) : 0,
              r ? 0.4 : 0,
            );
      }
      if (this.crafted) {
        let i = t,
          a = z(1 - (e.amp * N - 0.04) / 0.06, 0, 1),
          o =
            e.mode === `free`
              ? Math.min(
                  1,
                  a * 0.5 +
                    0.45 * e.flk +
                    (e.act === `rest` && e.actStage === 1 ? 0.4 : 0),
                )
              : 0.5 * a * c;
        if ((i.pelvicTank?.(-0.12 + 0.67 * o), e.mode === `free`)) {
          let t = Math.max(
              n.smoothstep(e.speed / e.len, 0.8, 1.4),
              +(e.escT >= 0 && e.escT < 0.6),
            ),
            r =
              0.6 *
              (0.5 * (e.flick >= 0 ? G(e.flick, 0, 0.25, 1) : 0) +
                0.55 * (e.yawn >= 0 ? G(e.yawn, 0, 0.42, 1) : 0));
          i.rimTank?.(Math.max((e.fold + r - 0.3) / 0.65, t));
        } else i.rimTank?.(0.9 * c + (1 - c));
        if (e.mode === `free`) {
          let t = e.eyes[0],
            n = e.eyes[1];
          i.gaze?.(
            t.f,
            z(t.u + 0.8 * e.roll, -0.45, 0.45),
            n.f,
            z(n.u - 0.8 * e.roll, -0.45, 0.45),
            1,
          ),
            i.pectSide?.(z(e.pectA - e.pectB, -0.3, 0.3));
          let r = Math.min(1, Math.abs(e.speed / e.len) / 0.5),
            a = 0.3 * (e.pectAmp / 0.3) * (0.85 + 0.35 * r),
            o = e.act === `rest` && e.actStage === 1 ? 1 : 0.3;
          i.pectTank?.(
            W * e.pectPh,
            W * (e.pectPh + e.pectAlt),
            a,
            e.pect > 0 ? o * e.pect : e.pect,
            e.pWide[0],
            e.pWide[1],
            e.pRoll[0],
            e.pRoll[1],
          ),
            i.breathe?.(e.bBucc);
        } else
          i.gaze?.(0, 0, 0, 0, 0),
            i.pectSide?.(0),
            i.pectTank?.(null),
            i.breathe?.(
              r ? 0.009 * (0.5 - 0.5 * Math.cos(e.gillPhase + 0.7)) : 0,
            );
      }
      if (c < 1 && !this.crafted) {
        let e = t.uniforms;
        e &&
          (e.uFin.value.set(
            e.uFin.value.x,
            e.uFin.value.y * c,
            e.uFin.value.z * c,
            e.uFin.value.w * c,
          ),
          (e.uFinMove2.value.w = n.lerp(e.uFinMove2.value.w, 1.5, 1 - c)));
      }
      let d = 0.5 - 0.5 * Math.cos(e.gillPhase),
        f = 0.5 - 0.5 * Math.cos(e.gillPhase + 1.4);
      r
        ? e.mode === `free`
          ? (t.gill(E * e.bGill), t.mouth(t.mouthMax * e.bMouth))
          : (t.gill(E * (0.3 + 0.7 * d)), t.mouth(t.mouthMax * (0.3 + 0.6 * f)))
        : (t.gill(0), t.mouth(0.3 * t.mouthMax)),
        t.flex(
          e.mode === `free` ? -e.neck : 0,
          0.23,
          0.43,
          0,
          this.gait.head,
          r ? e.power : 0,
        );
    }
    sync() {
      let e = this.fwd;
      for (let t of this.fish) {
        let n = t.mesh;
        if (!n) continue;
        let r = t.mode !== `gone` && t.mode !== `wait`;
        if (((n.root.visible = r), !r)) continue;
        n.root.position.copy(t.pos),
          t.mode === `free` && (n.root.position.y += t.bob),
          n.root.quaternion.copy(t.quat),
          this.mirror && (n.root.scale.x = -1),
          this.gait.flat &&
            n.lieOnFloor(t.act === `rest` && t.actStage === 1 ? -1 : 0);
        let i = this.gait.ray,
          a = i && n.uniforms?.uRay;
        i && a && a.value.set(i[0] * t.ribAmp, a.value.y, i[1], t.ribPh),
          n.swim(t.phase, t.amp * N, 0);
        let o = n.uniforms;
        o &&
          (o.uSwim.value.z = o.uLen
            ? z((-1.1 * t.bend) / t.len, -40, 40) * (t.len / o.uLen.value)
            : z(-1.1 * t.bend, -2.4, 2.4));
        let s = n.uniforms,
          c = this.gait.flex,
          l = n.uniforms;
        if (t.bur && l?.uRodS && l.uLen) {
          let e = t.bur,
            n = l.uLen.value,
            r = q(e);
          l.uRodS.value.set(r.S[0], r.S[1], r.S[2], r.S[3]);
          for (let e = 0; e < 3; e++)
            l.uRodK.value[e].copy(r.K[e]).divideScalar(n);
          for (let e = 1; e < 4; e++) {
            l.uRodO.value[e - 1].copy(r.O[e]).multiplyScalar(n);
            let t = this.rodQ.setFromRotationMatrix(fe.setFromMatrix3(r.R[e]));
            l.uRodQ.value[e - 1].set(t.x, t.y, t.z, t.w);
          }
          l.uTwist?.value.set(e.tw, 0.06, r.twEnd, 0);
        }
        if (
          (s?.uBend2 &&
            s.uLen &&
            s.uBend2.value.set(
              t.mode === `free`
                ? (-1.1 * (c?.tail ?? 2.2) * z(t.tbend, -0.55, 0.55)) /
                    s.uLen.value
                : 0,
              c?.from ?? 0.55,
            ),
          this.finsSync(t, n),
          t.eat > 0.001)
        ) {
          e.set(0, 0, 1).applyQuaternion(t.quat);
          let n = this.tmp.copy(t.pos).addScaledVector(e, (M - t.eat) * t.len);
          t.clip.setFromNormalAndCoplanarPoint(e.negate(), n);
        } else
          t.bur
            ? t.clip.setFromNormalAndCoplanarPoint(
                this.tmp.set(0, 1, 0),
                this.tmp2.set(t.bur.x, t.bur.y - 0.001, t.bur.z),
              )
            : t.clip.set(this.tmp.set(0, 1, 0), 1e3);
        if (
          (this.cBatch &&
            n.keepDetail?.(t.eat > 0.001 || t.fade < 1 || !!t.bur),
          t.fade < 1)
        )
          for (let e of t.mats)
            e.transparent || ((e.transparent = !0), (e.needsUpdate = !0)),
              (e.opacity = t.fade);
      }
    }
  },
  X = n.clamp,
  Z = (e, t) => e + Math.random() * (t - e),
  Ce = (e, t, r) => n.smoothstep(r, e, t),
  we = 3,
  Te = 50,
  Ee = 0.8,
  De = 0.035,
  Oe = 0.06,
  ke = 0.4,
  Ae = [`aim`, `strike`, `grab`, `pull`, `miss`],
  je = class {
    prey;
    k;
    tmp = new t();
    tmp2 = new t();
    head = new t();
    flip = new l().setFromAxisAngle(new t(0, 1, 0), Math.PI);
    threats = [];
    constructor(e, t = 1) {
      (this.prey = e), (this.k = t);
    }
    arrived(e) {
      for (let t of e) t.hunt || (t.interest = Math.max(t.interest, Z(4, 30)));
    }
    fast(e) {
      let t = e.hunt;
      return t
        ? t.phase === `eat`
          ? t.fish.amp > 0.05 || Math.abs(t.tug.ox) + Math.abs(t.tug.oy) > 0.004
          : Ae.includes(t.phase)
        : !1;
    }
    tugStep(e, t) {
      let n = e.fish,
        r = e.tug,
        i = n.mode === `caught` || n.mode === `held`,
        a = i ? X(n.amp / 2.3, 0, 1) : 0,
        o = n.struggle,
        s = i
          ? -(0.3 * n.bend + 0.02 * n.bendV) - 0.04 * a * Math.sin(n.phase)
          : 0,
        c = i
          ? a *
              0.13 *
              Math.sin(o * 3.7 + n.seed * 2) *
              Math.sin(o * 1.1 + 0.5) +
            0.006 * n.bendV * Math.sin(o * 0.9 + n.seed)
          : 0;
      (r.bx += (r.x - r.bx) * Math.min(1, t * 2.5)),
        (r.by += (r.y - r.by) * Math.min(1, t * 2.5));
      let l = s - 0.7 * r.bx,
        u = c - 0.7 * r.by,
        d = 0.3;
      for (let e = Math.min(t, 0.1); e > 1e-6; ) {
        let t = Math.min(e, 1 / 120);
        (r.vx += (-121 * (r.x - l) - 2 * d * 11 * r.vx) * t),
          (r.vy += (-121 * (r.y - u) - 2 * d * 11 * r.vy) * t),
          (r.x += r.vx * t),
          (r.y += r.vy * t),
          (e -= t);
      }
      (r.ox = 0.4 * Math.tanh((r.x + 0.012 * a * Math.sin(n.phase)) / 0.4)),
        (r.oy =
          0.3 *
          Math.tanh((r.y + 0.006 * a * Math.sin(n.phase * 0.5 + 0.7)) / 0.3));
    }
    hunters(e) {
      let t = 0;
      for (let n of e) n.hunt && n.hunt.phase !== `eat` && t++;
      return t;
    }
    headOf(e, t, n = this.head) {
      let r = e.ml / e.sq.ml;
      return n.copy(e.pos).addScaledVector(t, e.sq.armBaseZ * r);
    }
    think(e, n, r) {
      if (
        e.hunt ||
        ((e.full -= r),
        (e.interest -= r),
        e.full > 0 || e.interest > 0 || e.state === `jet`) ||
        ((e.interest = Z(2, 6)), this.hunters(n) >= we)
      )
        return !1;
      let i = null,
        a = 1 / 0;
      for (let t of this.prey.fish) {
        if (t.mode !== `free` || t.hunter || t.age < 3) continue;
        let n = t.pos.distanceTo(e.pos);
        if (n > 0.75 * this.k) continue;
        let r = 0;
        for (let e of this.prey.fish)
          e !== t &&
            e.mode === `free` &&
            e.pos.distanceTo(t.pos) < 0.1 * this.k &&
            r++;
        let o = n + (r * 0.03 + Math.random() * 0.1) * this.k;
        o < a && ((a = o), (i = t));
      }
      return i
        ? ((i.hunter = e),
          (e.hunt = {
            phase: `notice`,
            pt: 0,
            t: 0,
            fish: i,
            dur: Z(1, 2.5),
            at: new t(),
            success: !1,
            tries: 0,
            biteT: 0,
            eatTo: 0,
            q0: new l(),
            tug: { x: 0, y: 0, vx: 0, vy: 0, bx: 0, by: 0, ox: 0, oy: 0 },
          }),
          (e.state = `hunt`),
          !0)
        : !1;
    }
    end(e, t) {
      let n = e.hunt;
      n &&
        n.fish.hunter === e &&
        (n.fish.mode === `free` || n.fish.mode === `wait`) &&
        (n.fish.hunter = null),
        (e.hunt = null),
        (e.sq.hold = null),
        (e.sq.jolt.yaw = e.sq.jolt.pitch = 0),
        (e.full = t),
        (e.interest = Z(5, 14)),
        (e.state = `hover`),
        (e.left = Z(3, 8));
    }
    next(e, t) {
      (e.phase = t), (e.pt = 0);
    }
    strikeD(e) {
      let t = e.ml / e.sq.ml;
      return e.sq.armMax * t * 0.85 + 0.5 * e.ml;
    }
    steer(e, t, n, r) {
      let i = e.hunt,
        a = this.k;
      (i.pt += t), (i.t += t);
      let o = i.fish,
        s = this.headOf(e, n),
        c = this.tmp.subVectors(o.pos, s),
        l = c.length(),
        u = c.clone().divideScalar(Math.max(l, 1e-4)),
        d = this.strikeD(e),
        f = e.sq.tentReach * (e.ml / e.sq.ml) * 0.9,
        p = Math.acos(X(n.dot(u), -1, 1));
      if (
        ((i.phase === `pull` || i.phase === `eat`) && this.tugStep(i, t),
        (i.phase === `notice` || i.phase === `stalk` || i.phase === `aim`) &&
          o.mode !== `free`)
      )
        return (
          this.end(e, 0),
          r.set(0, 0, 0),
          { headTo: null, back: !1, turn: 0.5, velK: 1.4 }
        );
      switch (i.phase) {
        case `notice`:
          return (
            r.copy(e.vel).multiplyScalar(0.3),
            i.pt > i.dur && this.next(i, `stalk`),
            { headTo: u, back: !1, turn: 1.2, velK: 2 }
          );
        case `stalk`: {
          let t = l - d,
            n = t > 0.25 * a ? 0.15 * a : (0.028 + t * 0.5) * a;
          return (
            r.copy(o.vel).multiplyScalar(t < 0.25 * a ? 0.9 : 0.5),
            r.addScaledVector(u, X(t * 1.2, -0.03 * a, n)),
            r.clampLength(0, 0.17 * a),
            l < d * 1.15 &&
              p < 0.35 &&
              (this.next(i, `aim`), (i.dur = Z(0.35, 0.9))),
            (i.t > 35 || l > 0.85 * a) && this.end(e, 0),
            { headTo: u, back: !1, turn: 1.6, velK: 2.2 }
          );
        }
        case `aim`:
          return (
            r.copy(o.vel).addScaledVector(u, (l - d) * 1.5),
            l > d * 1.7
              ? this.next(i, `stalk`)
              : i.pt > i.dur &&
                ((i.success =
                  l < f &&
                  p < 0.55 &&
                  Math.random() < 0.88 - 0.55 * o.alarm - (p > 0.3 ? 0.15 : 0)),
                i.at.copy(o.pos).addScaledVector(o.vel, De),
                !i.success && o.mode === `free` && this.prey.escape(o, s),
                e.vel.addScaledVector(n, 0.1 * a),
                this.next(i, `strike`)),
            { headTo: u, back: !1, turn: 3, velK: 2.5 }
          );
        case `strike`:
        case `grab`:
          if ((r.copy(e.vel), i.phase === `strike` && i.pt > De)) {
            if (i.success && o.mode === `free`) {
              (o.mode = `caught`),
                (o.struggle = 0),
                (o.hunter = e),
                i.q0.copy(o.quat);
              for (let e of this.prey.fish)
                e !== o &&
                  e.mode === `free` &&
                  e.pos.distanceTo(o.pos) < 0.15 * a &&
                  this.prey.escape(e, o.pos, Z(0, 0.06));
              this.next(i, `grab`);
            } else (i.success = !1), this.next(i, `miss`);
          } else i.phase === `grab` && i.pt > Oe && this.next(i, `pull`);
          return { headTo: null, back: !1, turn: 0, velK: 3 };
        case `pull`:
          return (
            r.set(0, 0, 0),
            i.pt > ke &&
              ((o.mode = `held`),
              (i.biteT = Z(2.5, 4)),
              (i.eatTo = 0),
              this.next(i, `eat`)),
            { headTo: null, back: !1, turn: 0, velK: 3 }
          );
        case `miss`:
          return (
            r.copy(n).multiplyScalar(i.pt < 1 ? -0.02 * a : 0),
            i.pt > 1.6 &&
              (i.tries++,
              o.mode === `free` &&
              i.tries < 3 &&
              o.pos.distanceTo(e.pos) < 0.6 * a
                ? (this.next(i, `stalk`), (i.t = 0))
                : this.end(e, 0)),
            {
              headTo: i.pt > 0.8 ? u : null,
              back: i.pt < 1,
              turn: 0.8,
              velK: 2,
            }
          );
        case `eat`: {
          if (
            (r.set(
              Math.sin(i.t * 0.13 + e.phase) * 0.006 * a,
              -0.004 * a,
              Math.cos(i.t * 0.11 + e.phase) * 0.006 * a,
            ),
            (i.biteT -= t),
            i.biteT <= 0 &&
              i.pt > 3 &&
              ((i.biteT = Z(2.5, 4.5)),
              (i.eatTo = Math.min(Ee, i.eatTo + Ee / (47 / 3.5)))),
            (o.eat += (i.eatTo - o.eat) * Math.min(1, t * 2.5)),
            o.eat > 0.79 && i.pt > Te * 0.6)
          )
            return (
              this.prey.drop(o, this.tmp2.copy(n).multiplyScalar(0.02 * a)),
              (o.eat = Ee),
              this.end(e, Z(90, 180)),
              r.set(0, 0, 0),
              { headTo: null, back: !1, turn: 0.4, velK: 1.4 }
            );
          let s = this.tmp2.set(n.x, 0, n.z).normalize();
          return (
            (s.y = -0.25),
            { headTo: s.normalize(), back: !1, turn: 0.3, velK: 1.2 }
          );
        }
      }
    }
    pose(e, t, n) {
      let r = e.hunt,
        i = r.fish,
        a = e.sq,
        o = this.tmp.copy(i.pos);
      a.root.worldToLocal(o),
        (o.z -= a.armBaseZ * 0.4),
        o.normalize(),
        r.phase !== `eat` &&
          ((t.eyeYaw = X(Math.atan2(o.z, Math.abs(o.x) + 1e-4), -0.4, 0.7)),
          (t.eyePitch = X(Math.asin(o.y), -0.4, 0.4)),
          (t.headYaw = X(
            Math.atan2(o.x, Math.max(0.05, o.z)) * 0.3,
            -0.2,
            0.2,
          )),
          (t.headPitch = X(Math.asin(o.y) * 0.3, -0.2, 0.2)),
          (t.pupil = 1));
      let s = () => {
        (t.armBendDown = 0),
          (t.armBendSide = 0),
          (t.armSplay = 0),
          (t.armWiggle = 0.05),
          (t.armDroop = 0);
      };
      switch (r.phase) {
        case `notice`:
          (t.dark = Math.max(t.dark, 0.45)),
            (t.armBundle = 0.6),
            (t.armPinch = 0.4),
            (t.armBendDown *= 0.4),
            (t.armBendSide *= 0.4);
          break;
        case `stalk`: {
          let r = e.vel.length();
          (t.armBundle = 0.6),
            (t.armGather = 0.7),
            (t.armPinch = 0.3),
            (t.armPitch = 0),
            (t.armBendDown = 0.04 + 0.03 * Math.sin(n * 0.7 + e.phase)),
            (t.armBendSide = 0),
            (t.armSplay = 0.1),
            (t.armWiggle = 0.15),
            (t.armDroop = 0),
            (t.dark = 0.55),
            (t.pale = 0),
            (t.cloud = 0.35),
            (t.finAmp = 1.3 + Math.min(1, r / (0.1 * this.k)) * 0.9),
            (t.finFreq = 1 + Math.min(1, r / (0.1 * this.k)) * 0.6),
            (t.finDir = 1);
          break;
        }
        case `aim`:
          s(),
            (t.armBundle = 0.6),
            (t.armGather = 0.75),
            (t.armPinch = 0.35),
            (t.armWave = 0.3),
            (t.armPitch = -0.02),
            (t.dark = 0.75),
            (t.flicker = 0.4),
            (t.cloud = 0.4),
            (t.finAmp = 1.2);
          break;
        case `strike`:
        case `grab`:
        case `pull`: {
          s();
          let e = r.phase === `pull` ? Ce(0, ke * 0.95, r.pt) : 0;
          (t.tentOut = r.phase === `strike` ? Ce(0, De, r.pt) : 1 - e),
            (t.armBundle = 0),
            (t.armPinch = 0),
            (t.armGather = 0),
            (t.armSpread = 0.4 * (1 - e) + 0.25 * e),
            (t.armCurl = -0.25),
            (t.armPitch = -0.05),
            (t.armWave = 0),
            (t.dark = 0.85),
            (t.flicker = 0.5),
            (t.finAmp = 1);
          break;
        }
        case `miss`:
          s(),
            (t.tentOut = 1 - Ce(0, 0.3, r.pt)),
            (t.armBundle = 0.3),
            (t.armSpread = 0.3 * (1 - Ce(0, 0.5, r.pt))),
            (t.pale = 0.6 * (1 - Ce(0.2, 1.4, r.pt))),
            (t.dark = 0.3);
          break;
        case `eat`:
          s(),
            (t.wrap = 1),
            (t.armBundle = 0),
            (t.armPinch = 0),
            (t.armGather = 0),
            (t.armSpread = 0.2),
            (t.armPitch = 0.05),
            (t.dark = 0.65 + 0.15 * Math.sin(n * 1.3 + e.phase)),
            (t.flicker = 0.7),
            (t.cloud = 0.3),
            (t.pale = 0),
            (t.finAmp = 1.2),
            (t.finFreq = 1),
            (t.eyeYaw = 0.5),
            (t.eyePitch = -0.15);
      }
      if (r.phase === `pull` || r.phase === `eat`) {
        let e = r.tug,
          n = Math.min(1, Math.hypot(e.vx, e.vy) * 0.6),
          i = Math.min(1, Math.hypot(e.ox, e.oy) * 5);
        (t.finAmp += 1.4 * n),
          (t.finFreq += 0.5 * n),
          (t.finTurn = X(-e.ox * 3, -0.9, 0.9)),
          (t.mantle = Math.min(t.mantle, -0.07 * i)),
          (t.flicker = Math.max(t.flicker, 0.5 + 0.5 * i)),
          (t.dark = Math.max(t.dark, 0.6 + 0.3 * i)),
          (t.armDragX = X(-e.vx * 0.02, -0.06, 0.06)),
          (t.armDragY = X(-e.vy * 0.02, -0.06, 0.06));
      }
    }
    beforeUpdate(e) {
      let t = e.hunt;
      if (!t) return;
      let n = e.sq,
        r = t.phase === `pull` || t.phase === `eat`;
      if (
        ((n.jolt.yaw = r ? t.tug.ox * 0.6 : 0),
        (n.jolt.pitch = r ? t.tug.oy * 0.6 : 0),
        r && Math.abs(t.tug.ox) + Math.abs(t.tug.oy) > 1e-5)
      ) {
        let e = n.root;
        e.updateMatrix();
        let r = this.tmp.set(0, 0, -0.75 * n.mantleLen),
          i = this.tmp2.copy(r).applyMatrix4(e.matrix);
        (e.rotation.y += t.tug.ox * 0.3),
          (e.rotation.x -= t.tug.oy * 0.3),
          e.updateMatrix(),
          e.position.add(i.sub(r.applyMatrix4(e.matrix)));
      }
      if (t.phase === `strike` || t.phase === `grab` || t.phase === `miss`) {
        n.root.updateMatrixWorld();
        let e = this.tmp.copy(
          t.success && t.fish.mode !== `free` ? t.fish.pos : t.at,
        );
        t.success && t.phase === `strike` && e.copy(t.fish.pos),
          n.tentTarget.copy(e),
          n.root.worldToLocal(n.tentTarget);
      } else if (t.phase === `pull`) {
        let r = e.ml / n.ml;
        n.tentTarget.lerp(
          this.tmp.set(0, 0, n.armBaseZ + (t.fish.len * 0.5) / r),
          0.2,
        );
      }
    }
    afterUpdate(e) {
      let n = e.hunt;
      if (!n) return;
      let r = n.fish,
        i = e.sq,
        a = e.ml / i.ml;
      i.root.updateWorldMatrix(!0, !1);
      let o = i.root.matrixWorld,
        s = i.head.matrix,
        c = i.armBaseZ + 0.004 / a,
        u = new l().copy(i.root.quaternion).multiply(i.head.quaternion),
        d = u.clone().multiply(this.flip),
        f = new t(0, 0, 1).applyQuaternion(u),
        p = new t(0, 0, c)
          .applyMatrix4(s)
          .applyMatrix4(o)
          .clone()
          .addScaledVector(f, (M - r.eat) * r.len);
      if (n.phase === `grab`) i.clubCenter(r.pos).applyMatrix4(o);
      else if (n.phase === `pull`) {
        let e = Ce(0, ke, n.pt),
          a = i.clubCenter(new t()).applyMatrix4(o);
        r.pos.copy(a).lerp(p, e * e), r.quat.copy(n.q0).slerp(d, Ce(0, 0.8, e));
      } else if (n.phase === `eat` && r.mode === `held`) {
        r.pos.copy(p), r.quat.copy(d);
        let e = (1 - r.eat) * r.len;
        i.hold = {
          a: new t(0, 0, c).applyMatrix4(s),
          b: new t(0, 0, c + Math.min(e, i.armMax * a * 1.05) / a).applyMatrix4(
            s,
          ),
          r: (0.05 * r.len) / a,
        };
      }
    }
    updateThreats(e, n) {
      for (; this.threats.length < e.length; )
        this.threats.push({
          head: new t(),
          body: new t(),
          vel: new t(),
          len: 0,
          stealth: 0,
          strike: !1,
        });
      e.forEach((e, t) => {
        let r = this.threats[t],
          i = n(e, this.tmp2),
          a = e.ml / e.sq.ml;
        r.head.copy(e.pos).addScaledVector(i, e.sq.armBaseZ * a),
          r.body.copy(e.pos).addScaledVector(i, -e.sq.mantleLen * 0.5 * a),
          r.vel.copy(e.vel),
          (r.len = e.ml);
        let o = e.hunt?.phase;
        (r.stealth =
          o === `stalk` || o === `aim` ? 0.6 : o === `eat` ? 0.3 : 0),
          (r.strike = o === `strike` || o === `grab`);
      });
    }
  },
  Q = n.clamp,
  $ = (e, t) => e + Math.random() * (t - e),
  Me = (e, t, r) => n.smoothstep(r, e, t),
  Ne = (e) => Math.atan2(Math.sin(e), Math.cos(e)),
  Pe = (e, t, n) =>
    n.set(Math.sin(e) * Math.cos(t), -Math.sin(t), Math.cos(e) * Math.cos(t)),
  Fe = class {
    agents = [];
    group = new a();
    tmp = new t();
    tmp2 = new t();
    fwd = new t();
    des = new t();
    sep = new t();
    ali = new t();
    coh = new t();
    hub = new t(0, 0.41, 0);
    obstacles = [];
    space = null;
    sp = new t();
    hubT = 0;
    spread = 1;
    prey = null;
    hunting = null;
    setPrey(e) {
      (this.prey = e), (this.hunting = new je(e, this.k));
    }
    k;
    kv;
    calm;
    constructor(e, n, r = {}) {
      let { w: i, d: a } = y;
      (this.k = r.k ?? 1),
        (this.kv = r.kv ?? this.k),
        (this.calm = !!r.calm),
        r.sizes && (n = r.sizes.length);
      for (let o = 0; o < n; o++) {
        let n = new d(r.species ?? `aori`, e);
        r.skin === !1 ? v(n.bodyMaterial, g.time, !0) : p(n);
        for (let e of [
          `bendX`,
          `bendY`,
          `armDragX`,
          `armDragY`,
          `tailFlex`,
          `armBendDown`,
          `armBendSide`,
          `armBendWave`,
          `armWiggle`,
          `armSplay`,
          `tentOut`,
        ])
          n.direct.add(e);
        let s = r.sizes?.[o] ?? $(0.07, 0.1);
        n.root.scale.setScalar(s / n.ml);
        for (let e of n.meshes) e.frustumCulled = !0;
        r.calm && (n.finWavesMul = 2.3), this.group.add(n.root);
        let c =
            Math.random() < 0.6
              ? $(1.2, 1.9) * (Math.random() < 0.5 ? 1 : -1)
              : $(-3.1, 3.1),
          l = {
            sq: n,
            ml: s,
            pos: new t(
              $(-i * 0.3, i * 0.3),
              $(0.3, 0.55),
              $(-a * 0.25, a * 0.25),
            ),
            vel: new t(),
            yaw: c,
            pitch: $(-0.3, 0.3),
            roll: 0,
            yawRate: 0,
            pitchRate: 0,
            bend: { x: 0, y: 0, vx: 0, vy: 0 },
            drag: { x: 0, y: 0, vx: 0, vy: 0 },
            armB: { x: 0.2, y: 0, vx: 0, vy: 0 },
            state: Math.random() < 0.5 ? `hover` : `cruise`,
            left: $(2, 10),
            wander: new t(),
            wanderT: 0,
            speed: $(0.045, 0.09) * this.k,
            phase: Math.random() * 40,
            jetT: -1,
            lookT: 0,
            eyeYaw: 0.15,
            eyePitch: 0,
            pale: $(0, 0.3),
            spotty: Math.random() < 0.45 ? $(0.5, 1) : $(0, 0.25),
            flickT: -$(2, 20),
            flickLen: 3,
            center: new t(),
            hunt: null,
            full: 0,
            interest: $(4, 30),
            hangS: 0,
            faceYaw: null,
            faceFront: !1,
            facePitch: 0,
          };
        Pe(l.yaw, l.pitch, l.wander),
          this.agents.push(l),
          this.calm && this.setState(l, `hover`);
      }
    }
    startle(e, t = 0.3) {
      for (let n of this.agents)
        n.pos.distanceTo(e) < t && this.setState(n, `jet`);
    }
    setState(e, t) {
      (e.state = t),
        t === `hover`
          ? ((e.left = this.calm ? $(15, 40) : $(3, 11)),
            this.calm
              ? this.pickHoverPose(e)
              : ((e.faceFront = !1), (e.faceYaw = null)))
          : t === `cruise`
            ? (e.left = this.calm ? $(3, 7) : $(4, 14))
            : t === `back`
              ? (e.left = $(1.5, 3.5))
              : ((e.left = $(1.2, 1.8)), (e.jetT = 0));
    }
    pickHoverPose(e) {
      let t = this.agents
          .filter((t) => t !== e)
          .map((e) =>
            e.state === `hover` && e.faceYaw !== null ? e.faceYaw : e.yaw,
          ),
        n = (e) => t.every((t) => Math.abs(Ne(e - t)) > 0.5);
      for (let t = 0; t < 12; t++) {
        let r = Math.random(),
          i = r < 0.3,
          a = i
            ? $(-0.2, 0.2)
            : r < 0.75
              ? (Math.random() < 0.5 ? -1 : 1) * $(0.55, 0.95)
              : null;
        if (!(t < 11 && !n(a ?? e.yaw))) {
          (e.faceFront = i), (e.faceYaw = a);
          break;
        }
      }
      e.facePitch = $(-0.08, 0.08);
    }
    frustum = new o();
    pv = new s();
    sph = new e();
    lod(e, t, n) {
      e.updateMatrixWorld(),
        this.frustum.setFromProjectionMatrix(
          this.pv.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse),
        );
      let r = e.position,
        i = t / (2 * Math.tan((e.fov * Math.PI) / 360));
      for (let e of this.agents) {
        let a = e.ml * 2.6,
          o = Math.max(0.05, e.center.distanceTo(r)),
          s = (a / o) * i;
        this.sph.set(e.center, a * 0.6);
        let c = e.sq,
          l = this.frustum.intersectsSphere(this.sph)
            ? s > 160
              ? 1
              : s > 80
                ? 2
                : 3
            : 4,
          u = n ? (Math.abs(o - n.dist.value) / o) * n.aperture.value * t : 0;
        u > 8 && (l = Math.max(l, 2)),
          this.hunting?.fast(e) && (l = 1),
          (c.every = l);
        let d = s > 140 && u < 6;
        for (let e of c.organs) e.mesh.visible = d;
      }
    }
    update(e, t) {
      let { w: n, d: r, water: i } = y,
        a = this.k;
      (this.hubT += e),
        this.hub.set(
          0.2 +
            Math.sin(this.hubT * 0.045) * n * 0.2 +
            Math.sin(this.hubT * 0.11) * 0.08,
          0.43 + Math.sin(this.hubT * 0.07) * 0.05,
          Math.sin(this.hubT * 0.05 + 1) * r * 0.12,
        );
      for (let o of this.agents) {
        let s = o.sq,
          c = s.target,
          l = Pe(o.yaw, o.pitch, this.fwd);
        if (
          ((o.left -= e),
          this.hunting && this.hunting.think(o, this.agents, e),
          o.state !== `hunt` && o.left <= 0)
        ) {
          let e = Math.random();
          this.calm
            ? o.state === `hover`
              ? this.setState(o, e < 0.75 ? `cruise` : `back`)
              : this.setState(o, `hover`)
            : o.state === `jet` || o.state === `back`
              ? this.setState(o, e < 0.6 ? `hover` : `cruise`)
              : o.state === `hover`
                ? this.setState(
                    o,
                    e < 0.72 ? `cruise` : e < 0.95 ? `back` : `jet`,
                  )
                : this.setState(
                    o,
                    e < 0.65 ? `hover` : e < 0.93 ? `cruise` : `back`,
                  );
        }
        this.sep.set(0, 0, 0), this.ali.set(0, 0, 0), this.coh.set(0, 0, 0);
        let u = 0;
        for (let e of this.agents) {
          if (e === o) continue;
          let t = this.tmp.subVectors(o.pos, e.pos);
          this.calm && (t.subVectors(o.center, e.center), (t.z *= 0.25));
          let n = t.length();
          if (n < 0.4 * a * Math.max(1, this.spread)) {
            let r = (o.ml + e.ml) * (this.calm ? 1.5 : 1.6) * this.spread;
            n < r &&
              this.sep.addScaledVector(t, (r - n) / r / Math.max(n, 0.01)),
              this.ali.add(Pe(e.yaw, e.pitch, this.tmp2)),
              this.coh.add(e.pos),
              u++;
          }
        }
        if (
          (u &&
            (this.coh
              .divideScalar(u)
              .sub(o.pos)
              .multiplyScalar(1 / this.spread),
            this.calm && this.coh.multiplyScalar(0.2),
            this.ali.normalize()),
          (o.wanderT -= e),
          o.wanderT <= 0)
        ) {
          o.wanderT = $(2.5, 7);
          let e = this.tmp.subVectors(this.hub, o.pos);
          this.calm && (e.x += (this.agents.indexOf(o) % 2 ? 1 : -1) * 0.32),
            Pe(
              Math.atan2(e.x, e.z) + $(-1.4, 1.4),
              Q(-e.y * 2 + $(-0.75, 0.75), -0.95, 0.95),
              o.wander,
            );
        }
        let d = this.des.set(0, 0, 0),
          p = null,
          m = !1,
          h = 0,
          g = 0;
        switch (o.state) {
          case `hunt`: {
            let t = this.hunting.steer(o, e, l, d);
            (p = t.headTo ? this.tmp2.copy(t.headTo) : null),
              (m = t.back),
              (h = t.turn),
              (g = t.velK);
            break;
          }
          case `cruise`: {
            let e = this.tmp2
              .copy(o.wander)
              .multiplyScalar(1)
              .addScaledVector(this.ali, u && !this.calm ? 0.6 : 0)
              .addScaledVector(this.coh, 1.2)
              .normalize();
            d.copy(e).multiplyScalar(o.speed), (p = e);
            break;
          }
          case `hover`:
            if (this.calm) {
              if (
                (d
                  .copy(l)
                  .multiplyScalar(
                    (0.002 + 0.002 * Math.sin(t * 0.5 + o.phase)) * a,
                  ),
                d.addScaledVector(this.coh, 0.01),
                (d.y += (this.hub.y - o.pos.y) * 0.08),
                (d.x +=
                  0.03 * Math.sin(t * 0.45 + o.phase) +
                  0.012 * Math.sin(t * 1.1 + o.phase * 2.3)),
                (d.y +=
                  0.02 * Math.sin(t * 0.37 + o.phase * 1.7) +
                  0.008 * Math.sin(t * 0.95 + o.phase * 0.8)),
                (d.z += 0.008 * Math.sin(t * 0.29 + o.phase * 0.6)),
                o.faceYaw !== null)
              ) {
                let e = (o.faceFront ? 0.52 : 0.45) + o.facePitch;
                p = Pe(
                  o.faceYaw +
                    0.08 * Math.sin(t * 0.07 + o.phase) +
                    0.05 * Math.sin(t * 0.33 + o.phase * 1.3),
                  e +
                    0.05 * Math.sin(t * 0.13 + o.phase * 1.7) +
                    0.04 * Math.sin(t * 0.41 + o.phase * 0.9),
                  this.tmp2,
                );
                break;
              }
              p = Pe(
                o.yaw +
                  0.08 * Math.sin(t * 0.07 + o.phase) +
                  0.05 * Math.sin(t * 0.33 + o.phase * 1.3),
                0.26 +
                  o.facePitch +
                  0.05 * Math.sin(t * 0.13 + o.phase * 1.7) +
                  0.04 * Math.sin(t * 0.41 + o.phase * 0.9),
                this.tmp2,
              );
              break;
            }
            d
              .copy(l)
              .multiplyScalar(
                (0.006 + 0.006 * Math.sin(t * 0.7 + o.phase)) * a,
              ),
              d.addScaledVector(this.coh, 0.05),
              (p = this.tmp2
                .copy(l)
                .multiplyScalar(2)
                .addScaledVector(this.ali, u ? 0.5 : 0)
                .addScaledVector(o.wander, 0.35)
                .normalize());
            break;
          case `back`:
            d.copy(l).multiplyScalar(-o.speed * 1.1), (m = !0);
            break;
          case `jet`:
            (o.jetT += e),
              o.jetT > 0.18 &&
                o.jetT - e <= 0.18 &&
                (o.vel.addScaledVector(l, -0.55 * (o.ml / 0.1)),
                (o.drag.vy += $(-0.6, 0.6)),
                (o.drag.vx += $(-0.6, 0.6))),
              (m = !0),
              d.copy(o.vel);
        }
        let _ = 0.06 + o.ml * 1.1,
          v = b(o.pos.x, o.pos.z) + 0.1 * this.kv,
          y = this.tmp.set(0, 0, 0),
          S = n / 2 - _,
          w = this.calm ? 0.04 + o.ml * (0.35 + 0.55 * Math.abs(l.z)) : _,
          T = r / 2 - w * 0.8;
        if (
          (o.pos.x > S - 0.1 && (y.x -= (o.pos.x - S + 0.1) * 2.2),
          o.pos.x < -S + 0.1 && (y.x += (-S + 0.1 - o.pos.x) * 2.2),
          o.pos.z > T - 0.06 && (y.z -= (o.pos.z - T + 0.06) * 2.5),
          o.pos.z < -T + 0.06 && (y.z += (-T + 0.06 - o.pos.z) * 2.5),
          o.pos.y < v + 0.08 && (y.y += (v + 0.08 - o.pos.y) * 2.5),
          o.pos.y > i - 0.1 * this.kv &&
            (y.y -= (o.pos.y - i + 0.1 * this.kv) * 2.5),
          this.space)
        ) {
          let e = (this.calm ? 0.04 + o.ml * 0.45 : 0.05 + o.ml) * 1.3,
            t = x(this.space, o.pos.x, o.pos.y, o.pos.z, e, this.sp);
          t > 0 &&
            y.addScaledVector(this.sp.normalize(), Math.min(1, t / e) * 0.25);
        }
        for (let e of this.space ? [] : this.obstacles) {
          let t = this.calm ? 0.04 + o.ml * 0.45 : 0.05 + o.ml,
            n = (o.pos.x - e.c.x) / (e.r.x + t),
            r = (o.pos.y - e.c.y) / (e.r.y + t),
            i = (o.pos.z - e.c.z) / (e.r.z + t),
            a = Math.sqrt(n * n + r * r + i * i);
          if (a < 1.3) {
            let e = ((1.3 - a) / 1.3) * 0.25;
            (y.x += (n / (a || 1)) * e),
              (y.y += (r / (a || 1)) * e + e * 0.5),
              (y.z += (i / (a || 1)) * e);
          }
        }
        d.add(y), d.addScaledVector(this.sep, 0.012 * a * (this.calm ? 3 : 1));
        let ee = this.calm && o.state === `hover` ? 0.15 : 1;
        y.lengthSq() > 1e-5 &&
          p &&
          p
            .addScaledVector(
              y.clone().normalize(),
              Math.min(2, y.length() * 12) * ee,
            )
            .normalize();
        let E = o.state === `jet` ? 0.6 : o.state === `hunt` ? g : 1.4;
        if (
          (o.vel.lerp(d, 1 - Math.exp(-E * e)),
          o.pos.addScaledVector(o.vel, e),
          (o.pos.x = Q(o.pos.x, -n / 2 + _ * 0.6, n / 2 - _ * 0.6)),
          (o.pos.z = Q(o.pos.z, -r / 2 + w * 0.5, r / 2 - w * 0.5)),
          (o.pos.y = Q(o.pos.y, v, i - 0.05 * this.kv)),
          this.space)
        ) {
          let t = this.calm ? 0.02 + o.ml * 0.3 : 0.02 + o.ml * 0.6;
          x(this.space, o.pos.x, o.pos.y, o.pos.z, t, this.sp) > 0 &&
            o.pos.add(C(this.sp, e));
        }
        for (let e of this.space ? [] : this.obstacles) {
          let t = this.calm ? 0.02 + o.ml * 0.3 : 0.02 + o.ml * 0.6,
            n = (o.pos.x - e.c.x) / (e.r.x + t),
            r = (o.pos.y - e.c.y) / (e.r.y + t),
            i = (o.pos.z - e.c.z) / (e.r.z + t),
            a = Math.sqrt(n * n + r * r + i * i);
          a < 1 &&
            o.pos.set(
              e.c.x + (n / (a || 1)) * (e.r.x + t),
              e.c.y + (r / (a || 1)) * (e.r.y + t),
              e.c.z + (i / (a || 1)) * (e.r.z + t),
            );
        }
        m &&
          o.vel.lengthSq() > 1e-6 &&
          (p = this.tmp2
            .copy(o.vel)
            .negate()
            .normalize()
            .multiplyScalar(0.3)
            .add(l)
            .normalize());
        let te = o.yaw,
          D = o.pitch;
        if (p) {
          let t = Math.atan2(p.x, p.z),
            n = Q(-Math.asin(Q(p.y, -1, 1)), -1, 1),
            r = o.state === `hover` ? 0.35 : o.state === `hunt` ? h : 0.7,
            i = Q(Ne(t - o.yaw), -1, 1);
          (o.yaw = Ne(o.yaw + i * Math.min(1, r * 1.6 * e))),
            (o.pitch += (n - o.pitch) * Math.min(1, r * e));
        }
        (o.yawRate +=
          (Ne(o.yaw - te) / Math.max(e, 1e-4) - o.yawRate) *
          Math.min(1, e * 4)),
          (o.pitchRate +=
            ((o.pitch - D) / Math.max(e, 1e-4) - o.pitchRate) *
            Math.min(1, e * 4)),
          (o.roll +=
            (Q(-o.yawRate * 0.6, -0.35, 0.35) - o.roll) * Math.min(1, e * 2));
        let O = (t, n, r, i, a) => {
          let o = Math.min(e, 0.05);
          (t.vx += (-i * i * (t.x - n) - 2 * a * i * t.vx) * o),
            (t.vy += (-i * i * (t.y - r) - 2 * a * i * t.vy) * o),
            (t.x += t.vx * o),
            (t.y += t.vy * o);
        };
        O(
          o.bend,
          Q(o.yawRate * 0.45, -0.3, 0.3),
          Q(-o.pitchRate * 0.45, -0.3, 0.3),
          6.5,
          0.28,
        ),
          O(
            o.drag,
            Q(-o.yawRate * 0.22, -0.18, 0.18),
            Q(o.pitchRate * 0.22, -0.18, 0.18) - 0.03,
            4.5,
            0.22,
          ),
          Object.assign(c, f, { mantle: c.mantle, tentOut: 0 });
        let k = o.vel.dot(l),
          A = Math.abs(k);
        (c.finDir = k >= -0.004 ? 1 : -1),
          (c.finAmp =
            1.15 +
            Math.min(1, A / (0.08 * a)) * 0.75 +
            Math.min(0.4, Math.abs(o.yawRate) * 0.6)),
          (c.finFreq = 0.95 + Math.min(1, A / (0.08 * a)) * 0.35),
          (c.finTurn = Q(o.yawRate * 1.6, -0.9, 0.9)),
          (c.headYaw = Q(o.yawRate * 0.25, -0.2, 0.2)),
          (c.headPitch = 0.04 * Math.sin(t * 0.5 + o.phase));
        let j = (t + o.phase) % 22,
          M = Me(3, 5, j) * (1 - Me(11, 13, j)),
          N = o.state === `hover` ? Me(14, 16, j) * (1 - Me(19, 21, j)) : 0;
        (c.armPinch = 0.6 * (1 - M)),
          (c.armGather = 0.6 + 0.2 * M),
          (c.armBundle = 0.45 + 0.4 * M),
          (c.armDroop = 0.45 * N),
          (c.armPitch = 0.06 * (1 - M)),
          (c.armWave = 0.12),
          (c.bendX = o.bend.x),
          (c.bendY = o.bend.y),
          (c.tailFlex = 1);
        let P =
            0.5 * Math.sin(t * 0.37 + o.phase) +
            0.3 * Math.sin(t * 0.83 + o.phase * 2.1) +
            0.2 * Math.sin(t * 1.7 + o.phase * 0.7),
          F =
            0.6 * Math.sin(t * 0.29 + o.phase * 1.3) +
            0.4 * Math.sin(t * 0.71 + o.phase * 0.4),
          I = o.state === `hover` ? Me(0.35, 0.85, o.pitch) : 0;
        if (this.calm) {
          let t =
            o.state === `hover`
              ? o.faceYaw !== null && !o.faceFront
                ? 0.2
                : 1
              : 0.15;
          (o.hangS += (t - o.hangS) * Math.min(1, e * 0.6)), (I = o.hangS);
        }
        O(
          o.armB,
          0.16 + 0.42 * Math.max(0, P) - 0.08 * Math.max(0, -P),
          0.3 * F,
          3.2,
          0.28,
        ),
          (c.armBendDown = o.armB.x + o.drag.y * 2.4),
          (c.armBendSide = o.armB.y + o.drag.x * 2.4),
          (c.armDragX = 0),
          (c.armDragY = 0),
          (c.armBendWave = 0.07 + 0.1 * Math.abs(P)),
          (c.armWiggle = 0.35 + 0.65 * I + 0.2 * N),
          (c.armSplay = Q(0.2 + 0.7 * Math.max(0, P) + 0.8 * I, 0, 1.2)),
          (c.armBundle *= 1 - 0.6 * I),
          (c.armDroop = Math.max(c.armDroop, 0.55 * I)),
          this.calm &&
            ((c.armWiggle = 0.3 + 0.25 * I),
            (c.armSplay = Q(0.2 + 0.4 * Math.max(0, P) + 0.35 * I, 0, 0.8)),
            (c.armDroop = Math.max(c.armDroop, 0.75 * I)),
            (c.armPinch *= 1 - 0.7 * I),
            (c.armPitch += 0.08 * I)),
          (c.tentShow = 0),
          (c.funnelAim = m ? 0.05 : 0.15),
          (c.funnelOpen = 0.2);
        let L = Q(o.spotty + 0.35 * Math.sin(t * 0.05 + o.phase), 0, 1);
        if (
          ((c.dark = 0.15 + 0.4 * L),
          (c.pale = o.pale * (1 - L)),
          (c.breathe = 1),
          (o.flickT += e),
          o.flickT > o.flickLen &&
            ((o.flickT = -$(10, 30)), (o.flickLen = $(2, 5))),
          o.flickT > 0)
        ) {
          let e =
            Me(0, 0.6, o.flickT) *
            (1 - Me(o.flickLen - 0.8, o.flickLen, o.flickT));
          (c.flicker = 0.9 * e), (c.dark = Math.max(c.dark, 0.25 + 0.3 * e));
        }
        if (
          ((o.lookT -= e),
          o.lookT <= 0 &&
            ((o.lookT = $(1.5, 5)),
            (o.eyeYaw = $(-0.1, 0.45)),
            (o.eyePitch = $(-0.2, 0.2))),
          (c.eyeYaw = o.eyeYaw),
          (c.eyePitch = o.eyePitch),
          (c.pupil = 0.85),
          o.state === `jet`)
        ) {
          let e = o.jetT;
          (c.mantle =
            e < 0.18 ? 0.09 : e < 0.4 ? -0.22 : -0.22 * (1 - Me(0.4, 1.1, e))),
            (c.finFold = +(e > 0.12 && e < 0.9)),
            (c.finAmp = 0.2),
            (c.armGather = 1),
            (c.armPinch = 0),
            (c.armBundle = 0),
            (c.armWave = 0),
            (c.armPitch = 0),
            (c.armBendDown = c.armBendSide = 0),
            (c.armSplay = 0),
            (c.armWiggle = 0.1),
            (c.funnelAim = 0),
            (c.funnelOpen = 1),
            (c.pale = 0.9),
            (c.pupil = 1);
        } else c.mantle = 0;
        o.state === `hunt` && o.hunt && this.hunting.pose(o, c, t),
          this.calm &&
            ((c.finAmp *= 0.45), (c.finFreq *= 1.3), (c.tailFlex = 0.15));
        let ne = s.finPh,
          R = o.state === `jet` || this.calm ? 0 : 1;
        s.root.position.copy(o.pos),
          (s.root.position.y += Math.sin(ne - 0.6) * 0.0012 * (o.ml / 0.1) * R),
          s.root.rotation.set(
            o.pitch + Math.sin(ne - 1.1) * 0.018 * R,
            o.yaw,
            o.roll,
            `YXZ`,
          ),
          o.hunt && this.hunting.beforeUpdate(o),
          s.update(e),
          o.hunt && this.hunting.afterUpdate(o);
        let z = o.ml / s.ml,
          re = ((s.armBaseZ + s.armMax - s.mantleLen) / 2) * z;
        o.center.copy(o.pos).addScaledVector(l, re);
      }
      this.hunting?.updateThreats(this.agents, (e, t) => Pe(e.yaw, e.pitch, t));
    }
  };
export { _e as a, j as i, Se as n, Y as r, Fe as t };
