const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./water-tune-CyayZtMN.js",
      "./fish-shadow.js",
      "./three.core.js",
      "./rocks.js",
      "./buffer-geometry-utils.js",
      "./quality.js",
      "./shaft.js",
      "./tune-panel-BjcHuk0F.js",
      "./white-tune-Dj8ZejiP.js",
      "./squid.js",
      "./skin.js",
      "./squid-light-tune-4SV-Ga5e.js",
    ]),
) => i.map((i) => d[i]);
import {
  Bt as e,
  Cr as t,
  Ct as n,
  Dr as r,
  Et as i,
  Jn as a,
  K as o,
  Kn as s,
  Mt as c,
  N as l,
  Sr as u,
  _ as d,
  nr as f,
  o as p,
  q as m,
} from "./three.core.js";
import { i as h, t as ee } from "./three.module.js";
import { n as te, t as ne } from "./room-environment.js";
import { i as re, n as ie, r as ae, t as oe } from "./output-pass.js";
import { a as se } from "./squid.js";
import { f as ce, n as le, r as ue, s as de, t as fe } from "./skin.js";
import { n as pe, t as me } from "./school.js";
import { u as he } from "./swim-style.js";
import {
  _ as ge,
  a as _e,
  c as ve,
  g as ye,
  o as be,
  p as xe,
  s as Se,
  y as Ce,
} from "./fish-shadow.js";
import { n as we, o as Te, t as Ee } from "./rocks.js";
import { t as De } from "./particles.js";
import {
  a as Oe,
  i as ke,
  n as Ae,
  o as je,
  r as Me,
  t as Ne,
} from "./vr-entry.js";
import { a as Pe, n as Fe, o as Ie, r as Le, t as Re } from "./tank-ui.js";
import { i as g, n as _, r as ze } from "./quality.js";
import { t as v } from "./preload-helper.js";
var Be = {
    wide: `水槽の全体 / The whole tank`,
    close: `1 匹に寄る / Close-up`,
    group: `群れを追う / Following the school`,
    low: `砂の高さから見上げる / From the sand`,
    pan: `水槽の前を横へ / Panning`,
    surface: `水面の鏡 / Water surface`,
  },
  y = [
    [`wide`, 18],
    [`close`, 14],
    [`group`, 12],
    [`close`, 12],
    [`low`, 12],
    [`pan`, 16],
    [`close`, 13],
    [`surface`, 10],
    [`group`, 11],
  ],
  Ve = n.clamp,
  He = (e, t) => 1 - Math.exp(-e * t),
  Ue = class {
    camera;
    school;
    focus;
    setFade;
    shot = `wide`;
    caption = ``;
    captions = {};
    exposure = 1;
    lookAt = new t(0, 0.35, 0);
    auto = !0;
    step = 0;
    t = 0;
    dur = 18;
    fade = 0;
    pending = null;
    target = null;
    pos = new t();
    look = new t();
    wantPos = new t();
    wantLook = new t();
    fov = 36;
    wantFov = 36;
    seed = 0;
    side = 1;
    orbitTurn = 0;
    orbitCenter = null;
    vfov = null;
    oPos = new t();
    oLook = new t();
    constructor(e, t, n, r) {
      (this.camera = e),
        (this.school = t),
        (this.focus = n),
        (this.setFade = r);
    }
    play(e) {
      (this.auto = e === null),
        e === null
          ? ((this.step = 0), this.cut(y[0][0], y[0][1], !0))
          : this.cut(e, 1e9, !0);
    }
    cut(e, t, n = !1) {
      n
        ? ((this.shot = e),
          (this.dur = t),
          (this.t = 0),
          (this.seed = Math.random() * 100),
          (this.side = Math.random() < 0.5 ? -1 : 1),
          (this.target = e === `close` ? this.pickClose() : null),
          (this.rack = null),
          (this.rackT = 5 + Math.random() * 3),
          (this.focusD = 0),
          (this.caption = this.captions[e] ?? Be[e]),
          this.compute(0),
          this.pos.copy(this.wantPos),
          this.look.copy(this.wantLook),
          (this.fov = this.wantFov))
        : ((this.pending = e), (this.dur = t));
    }
    pickClose(e = null) {
      let t = null,
        n = -1e9;
      for (let r of this.school.agents) {
        if (r === e) continue;
        let i = Math.abs(Math.sin(r.yaw)),
          a =
            r.pos.z * 3 -
            Math.abs(r.pos.y - 0.4) * 3 -
            Math.abs(r.pos.x) * 0.6 +
            i * 1.5 -
            Math.abs(r.pitch) * 0.5 +
            Math.random() * 0.4;
        a > n && ((n = a), (t = r));
      }
      return t;
    }
    groupCenter(e, t = null) {
      e.set(0, 0, 0);
      let n = 0,
        r = [...this.school.agents].sort((e, n) =>
          t ? e.pos.distanceTo(t) - n.pos.distanceTo(t) : n.pos.z - e.pos.z,
        );
      for (let t of r.slice(0, 5)) e.add(t.center), n++;
      return e.divideScalar(Math.max(1, n));
    }
    compute(e) {
      let { d: t, water: n } = xe,
        r = t / 2,
        i = this.t,
        a = this.seed;
      switch (this.shot) {
        case `wide`:
          this.wantPos
            .copy(ye.pos)
            .add(
              this.tmpV.set(
                Math.sin(i * 0.05 + a) * 0.012,
                0,
                (Math.cos(i * 0.03) - 1) * 0.025,
              ),
            ),
            this.wantLook.copy(ye.look),
            (this.wantFov = ye.fov),
            (this.exposure = 0.72),
            (this.focusTo = 1.8),
            (this.focus.aperture.value = 0);
          break;
        case `close`: {
          let t = this.target;
          if (t) {
            let n = Math.abs(Math.sin(t.yaw));
            this.endOn = n < 0.4 ? this.endOn + e : Math.max(0, this.endOn - e);
          }
          if (
            ((!t || t.pos.z < -0.12 || this.endOn > 3.5) &&
              ((t = this.target = this.pickClose(t)), (this.endOn = 0)),
            !t)
          )
            break;
          let i = t.center,
            a = Math.cos(t.yaw),
            o = -Math.sin(t.yaw),
            s = o >= 0 ? 1 : -1,
            c = this.tmpD
              .set(a * s, 0, o * s)
              .add(this.tmpE.set(0, 0, 0.6))
              .normalize(),
            l = 0.24 + (t.ml - 0.07) * 1.5;
          if (
            (this.wantPos.copy(i).addScaledVector(c, l),
            (this.wantPos.y = i.y - 0.04),
            this.wantPos.z < r + 0.04)
          ) {
            let e = r + 0.04 - this.wantPos.z;
            (this.wantPos.z = r + 0.04),
              (this.wantPos.x += Math.sign(c.x || 1) * e * 0.5);
          }
          (this.wantPos.y = Math.min(this.wantPos.y, n - 0.17)),
            this.wantLook.copy(i),
            (this.wantFov = Math.min(36, 24 + (8 * (t.ml - 0.085)) / 0.04)),
            (this.exposure = 1),
            (this.rackT -= e),
            this.rackT <= 0 &&
              (this.rack
                ? (this.rack = null)
                : Math.random() < 0.3 && (this.rack = this.pickRack(t)),
              (this.rackT = this.rack
                ? 2.5 + Math.random() * 1.5
                : 5 + Math.random() * 4));
          let u = this.rack
            ? this.camera.position.distanceTo(this.rack.center)
            : this.pos.distanceTo(i);
          (this.focusTo = u), (this.focus.aperture.value = 0.045);
          break;
        }
        case `group`: {
          let e = this.groupCenter(this.wantLook);
          this.wantPos.set(
            e.x + this.side * 0.08 + Math.sin(i * 0.07) * 0.05,
            e.y - 0.03,
            r + 0.5 + 0.12 * (this.school.k - 1),
          ),
            (this.wantFov = 30),
            (this.exposure = 0.95),
            (this.focusTo = this.pos.distanceTo(e)),
            (this.focus.aperture.value = 0.035);
          break;
        }
        case `low`: {
          let e = this.groupCenter(this.tmpV),
            t = Ve(e.x, -0.5, 0.5) + this.side * 0.1;
          this.wantPos.set(t, Ce(t, r) + 0.07, r + 0.2),
            this.wantLook.set(
              e.x * 0.8 + t * 0.2,
              e.y * 0.45 + 0.07,
              Math.min(e.z, 0),
            ),
            (this.wantFov = 42),
            (this.exposure = 0.85),
            (this.focusTo = this.pos.distanceTo(e)),
            (this.focus.aperture.value = 0.05);
          break;
        }
        case `pan`: {
          let e = this.side * (-0.55 + i * 0.06);
          this.wantPos.set(e, 0.42, r + 0.62),
            this.wantLook.set(e + this.side * 0.05, 0.4, 0),
            (this.wantFov = 30),
            (this.exposure = 0.85),
            (this.focusTo = 0.72),
            (this.focus.aperture.value = 0.03);
          break;
        }
        case `surface`: {
          let e = null;
          for (let t of this.school.agents)
            (!e || t.pos.y > e.pos.y) && (e = t);
          let t = Ve(e ? e.center.x : 0, -0.5, 0.5);
          this.wantPos.set(t + this.side * 0.05, n - 0.16, r + 0.17),
            this.wantLook.set(t, n - 0.09, -0.25),
            (this.wantFov = 42),
            (this.exposure = 1),
            (this.focusTo = e ? this.pos.distanceTo(e.center) : 0.6),
            (this.focus.aperture.value = 0.025);
          break;
        }
      }
    }
    tmpV = new t();
    tmpD = new t();
    tmpE = new t();
    endOn = 0;
    rack = null;
    rackT = 6;
    focusD = 0;
    focusTo = 1;
    focusV = 0;
    pickRack(e) {
      let t = this.camera,
        n = this.tmpV,
        r = t.position.distanceTo(e.center),
        i = null,
        a = -1;
      for (let o of this.school.agents) {
        if (
          o === e ||
          (n.copy(o.center).project(t),
          Math.abs(n.x) > 0.75 || Math.abs(n.y) > 0.75 || n.z > 1)
        )
          continue;
        let s = Math.abs(t.position.distanceTo(o.center) - r);
        if (s < 0.06) continue;
        let c = 1 - Math.hypot(n.x, n.y) + Math.min(s, 0.3);
        c > a && ((a = c), (i = o));
      }
      return i;
    }
    update(e) {
      if (
        ((this.t += e),
        this.auto &&
          !this.pending &&
          this.t > this.dur &&
          ((this.step = (this.step + 1) % y.length),
          this.cut(y[this.step][0], y[this.step][1])),
        this.pending)
      ) {
        if (((this.fade = Math.min(1, this.fade + e / 0.25)), this.fade >= 1)) {
          let e = this.pending;
          (this.pending = null), this.cut(e, this.dur, !0);
        }
      } else this.fade = Math.max(0, this.fade - e / 0.4);
      this.setFade(this.fade * this.fade), this.compute(e);
      let t = this.shot === `close` ? 1.6 : 0.8;
      this.pos.lerp(this.wantPos, He(t, e)),
        this.look.lerp(this.wantLook, He(t * 1.4, e)),
        (this.fov += (this.wantFov - this.fov) * He(1, e));
      let n = this.oPos.copy(this.pos),
        r = this.oLook.copy(this.look);
      if (this.orbitTurn !== 0 && this.orbitCenter) {
        let e = this.orbitCenter,
          t = this.orbitTurn * Math.PI * 2,
          i = (n, r) => {
            let i = n.x - e.x,
              a = n.z - e.z,
              o = Math.hypot(i, a),
              s = i * Math.cos(t) + a * Math.sin(t),
              c = -i * Math.sin(t) + a * Math.cos(t);
            r !== null && o > 1e-4 && ((s *= r / o), (c *= r / o)),
              (n.x = e.x + s),
              (n.z = e.z + c);
          },
          { w: a, d: o } = xe,
          s = Math.hypot(n.x - e.x, n.z - e.z),
          c = n.x - e.x,
          l = n.z - e.z,
          u = (c * Math.cos(t) + l * Math.sin(t)) / Math.max(s, 1e-4),
          d = (-c * Math.sin(t) + l * Math.cos(t)) / Math.max(s, 1e-4),
          f = s;
        d < 0 && (f = Math.min(f, (e.z - (-o / 2 + 0.08)) / -d)),
          Math.abs(u) > 1e-4 &&
            (f = Math.min(f, (a / 2 - 0.1 - Math.sign(u) * e.x) / Math.abs(u)));
        let p = (1 - Math.cos(t)) / 2;
        i(n, Math.max(0.2, s + (f - s) * Math.min(1, p * 1.6))),
          i(r, null),
          (n.y += 0.06 * p),
          (this.focusTo = n.distanceTo(this.wantLook));
      }
      this.focusD === 0 &&
        ((this.focusD = this.focusTo * 0.72), (this.focusV = 0));
      {
        let t = Math.min(e, 0.05);
        (this.focusV +=
          (-49 * (this.focusD - this.focusTo) - 1.1 * 7 * this.focusV) * t),
          (this.focusD += this.focusV * t),
          (this.focus.dist.value = Math.max(0.05, this.focusD));
      }
      let i = this.shot === `wide` ? 0.15 : this.shot === `close` ? 1 : 0.6,
        a = this.t + this.seed,
        o =
          (Math.sin(a * 0.9) * 0.6 +
            Math.sin(a * 2.3 + 1) * 0.3 +
            Math.sin(a * 5.1) * 0.1) *
          0.004 *
          i,
        s =
          (Math.sin(a * 0.7 + 2) * 0.6 +
            Math.sin(a * 1.9) * 0.3 +
            Math.sin(a * 4.3 + 3) * 0.1) *
          0.003 *
          i;
      this.camera.position.set(n.x + o, n.y + s, n.z),
        this.camera.lookAt(r.x + o * 0.4, r.y + s * 0.4, r.z),
        this.camera.rotateZ(Math.sin(a * 0.5) * 0.004 * i);
      let c = this.camera.aspect;
      (this.camera.fov =
        this.vfov !== null && c < 1 ? this.vfov : Ie(this.fov, c)),
        this.camera.updateProjectionMatrix(),
        this.lookAt.copy(this.look);
    }
  },
  We = `./`,
  b = new URLSearchParams(location.search),
  x = document.body.dataset.tank === `adult`,
  S = x
    ? {
        sizes: [0.284, 0.24],
        k: 2.8,
        kv: 1.9,
        fishK: 1.8,
        skin: !1,
        calm: !0,
        prey: `aji`,
        preyLen: [0.1425, 0.1725],
        feed: [`アジを入れる`, `Add a horse mackerel`],
      }
    : {
        sizes: void 0,
        k: 1,
        kv: 1,
        fishK: 1,
        skin: !0,
        calm: !1,
        prey: `katakuchi3d`,
        preyLen: [0.054, 0.066],
        feed: [`イワシを入れる`, `Add an anchovy`],
      };
ze();
var C = Ae(
  x
    ? [`イカの親水槽`, `Adult Squid Tank`]
    : [`イカの赤ちゃん水槽`, `Baby Squid Tank`],
);
if (b.has(`seed`)) {
  let e = Number(b.get(`seed`)) >>> 0 || 1;
  Math.random = () => {
    e = (e + 1831565813) >>> 0;
    let t = Math.imul(e ^ (e >>> 15), 1 | e);
    return (
      (t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t),
      ((t ^ (t >>> 14)) >>> 0) / 4294967296
    );
  };
}
var w = new h({ antialias: !1, powerPreference: `high-performance` });
w.setPixelRatio(g()),
  w.setSize(innerWidth, innerHeight),
  (w.toneMapping = 4),
  (w.toneMappingExposure = 1),
  document.body.appendChild(w.domElement);
var T = new a();
(T.background = new d().setRGB(0.002, 0.003, 0.016)),
  (T.environment = new ee(w).fromScene(new ne(), 0.04).texture),
  (T.environmentIntensity = 0.12);
var E = new e(36, innerWidth / innerHeight, 0.02, 20);
E.position.set(0, 0.36, 1.75);
var D = new f(new d().setRGB(0.86, 0.9, 1), 4.2, 0, 0.62, 1, 0);
D.position.set(-0.45, 1.55, -0.2),
  D.target.position.set(0.05, 0, 0.1),
  (D.castShadow = !0),
  D.shadow.mapSize.set(_.shadowMap, _.shadowMap),
  (D.shadow.camera.near = 0.9),
  (D.shadow.camera.far = 2),
  (D.shadow.radius = 10),
  (D.shadow.blurSamples = 20),
  (D.shadow.bias = -5e-4),
  (w.shadowMap.enabled = !0),
  (w.shadowMap.type = 3),
  (w.shadowMap.autoUpdate = !1),
  (w.shadowMap.needsUpdate = !0),
  T.add(D, D.target);
var O = new f(new d().setRGB(0.55, 0.62, 1), 0.8, 0, 0.5, 1, 0);
O.position.set(-0.55, 1.6, -0.1),
  O.target.position.set(-0.5, 0, 0),
  T.add(O, O.target);
var k = new l(new d().setRGB(0.25, 0.32, 1), 0.25);
k.position.set(0.3, 0.2, 1), T.add(k);
var Ge = new m(
  new d().setRGB(0.2, 0.26, 0.8),
  new d().setRGB(0.02, 0.02, 0.04),
  0.15,
);
T.add(Ge);
var A = { dist: { value: 1.7 }, aperture: { value: 0.02 } },
  j = { value: 0 },
  M = { value: innerHeight * w.getPixelRatio() },
  N = new ae(w, new r(1, 1, { type: o, samples: _.msaa })),
  P = new je(T, E);
N.addPass(P);
var F = new Oe(E, A, P.rt),
  Ke = new ke(E, F, D, j);
N.addPass(Ke), N.addPass(F);
var I = new Me(E, F);
N.addPass(I), (I.enabled = _.motionBlur);
var L = new ie(new u(innerWidth, innerHeight), 0.22, 0.75, 1.1);
(L.enabled = _.bloom), N.addPass(L), _.leanPost || N.addPass(new oe());
var R = new re({
  uniforms: {
    tDiffuse: { value: null },
    uTime: j,
    uFade: { value: 0 },
    uCA: { value: 0.008 },
    uCAU: { value: 0 },
    uDist: { value: Re },
    uAspect: { value: innerWidth / innerHeight },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uTime; uniform float uFade; uniform float uCA; uniform float uCAU; uniform float uDist; uniform float uAspect; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    // 前の段の色。低画質ではここでトーンマッピングと sRGB にする（OutputPass の代わり。最後の段で画面へ描くので、three.js が toneMapping・linearToOutputTexel を用意する）
    vec3 src(vec2 p){ vec4 c = texture2D(tDiffuse, p); ${_.leanPost ? `c.rgb = toneMapping(c.rgb); c = linearToOutputTexel(c);` : ``} return c.rgb; }
    void main(){
      // レンズのわずかなたる型のゆがみ（端ほど外へふくらむ。強さ uDist。DIST_BASE = 0.035）
      vec2 d0 = vUv - 0.5;
      vec2 dq = d0 * vec2(uAspect, 1.0);
      float r2 = dot(dq, dq);
      vec2 uv = 0.5 + d0 * (1.0 - uDist * r2) / (1.0 - uDist * 0.25);
      vec2 d = uv - 0.5;
      // レンズの端の色ずれ（端ほど、赤は外・青は内へ。強さは場面ごとに main が決める）
      vec2 off = d * (r2 * uCA);
      // 色ずれを全体に（0〜1。前は歯車で変えられたが外した。今は 0 のまま）：画面の左右の端と同じずれを、画面のどこにも同じ向き（横）でかける。0 なら端ほど強いまま
      vec2 offU = vec2(0.5 * 0.25 * uAspect * uAspect * uCA, 0.0);
      off = mix(off, offU, uCAU);
      vec3 c;
      c.r = src(uv - off).r;
      c.g = src(uv).g;
      c.b = src(uv + off).b;
      // 黒を紺に持ち上げる（動画の水の色）
      c = c + vec3(0.001, 0.0015, 0.01) * (1.0 - c);
      // 暗い所は青く、明るい所はそのまま
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      c = mix(c * vec3(0.9, 0.95, 1.18), c, smoothstep(0.05, 0.5, l));
      // 周辺を暗く
      vec2 q = d * vec2(uAspect, 1.0);
      c *= mix(1.0, smoothstep(1.15, 0.25, length(q)), 0.55);
      // 撮像素子のノイズ：暗い所ほど目立つ。明るさのノイズ（2 つ足して山なりに）と、少しの色のノイズ。毎フレーム変わる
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
N.addPass(R), await C.stage(0.45, [`水槽の砂と岩`, `Sand and rocks`]);
var z = await ge(We, { turn: { r0: Math.PI } });
T.add(z.group), ve(z.sand.material, j);
for (let e of z.rocks) ve(e.material, j);
var qe = De(A, j, M, D);
if ((T.add(qe), b.has(`rockclay`))) {
  let e = Number(b.get(`res`) ?? 1),
    t = 1672 * e,
    n = 941 * e,
    o = new a();
  o.background = new d(0, 0, 0);
  let u = new i(z.rocks[0].geometry, new c({ color: 9079434, roughness: 0.9 }));
  o.add(u);
  let f = b.get(`rockclay`),
    p = new l(16777215, 2.2);
  p.position.set(0.15, 1, 0.3),
    o.add(p, new m(16777215, 2236962, 0.6)),
    (w.toneMapping = 0);
  let h = new r(t, n, { samples: 4 });
  h.texture.colorSpace = s;
  for (let [r, i] of Ee.entries())
    for (let a of we) {
      if (f && f !== i.id) continue;
      let s = z.rocks[r].geometry.clone();
      s.attributes.aP0 && s.setAttribute(`position`, s.attributes.aP0.clone()),
        s.computeVertexNormals(),
        (u.geometry = s),
        w.setRenderTarget(h),
        w.render(o, Te(i, a));
      let c = new Uint8Array(t * n * 4);
      w.readRenderTargetPixels(h, 0, 0, t, n, c);
      let l = document.createElement(`canvas`);
      (l.width = t), (l.height = n);
      let d = l.getContext(`2d`),
        p = d.createImageData(t, n);
      for (let e = 0; e < n; e++)
        p.data.set(c.subarray((n - 1 - e) * t * 4, (n - e) * t * 4), e * t * 4);
      d.putImageData(p, 0, 0);
      let m = await new Promise((e) => l.toBlob((t) => e(t), `image/png`));
      await fetch(
        `http://127.0.0.1:8765/save?name=rock_clay${e > 1 ? `hd` : ``}_${i.id}_${a.name}.png`,
        { method: `POST`, body: m },
      );
    }
  throw (
    (w.setRenderTarget(null),
    (document.title = `rock clay saved`),
    Error(`rock clay saved`))
  );
}
await C.stage(0.75, [`イカ`, `Squid`]);
var Je = await se(`aori`),
  Ye = Je ? (x ? Je : de(Je)) : null,
  B = new me(Ye, Number(b.get(`n`) ?? 14), {
    sizes: S.sizes,
    k: S.k,
    kv: S.kv,
    skin: S.skin,
    calm: S.calm,
  });
if (x) for (let e of B.agents) ce(e.sq);
x && ((fe.warm.value = 0.8), fe.tint.setRGB(0.9, 0.94, 1)),
  b.has(`water`) &&
    v(
      () => import(`./water-tune-CyayZtMN.js`).then((e) => e.waterTune()),
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
      import.meta.url,
    ),
  b.has(`white`) &&
    v(
      () =>
        import(`./white-tune-Dj8ZejiP.js`).then((e) =>
          e.whiteTune({
            squids: B.agents.map((e) => e.sq),
            bloom: L,
            adult: x,
          }),
        ),
      __vite__mapDeps([8, 2, 9, 10, 1, 3, 4, 5]),
      import.meta.url,
    ),
  x &&
    b.has(`light`) &&
    v(
      () =>
        import(`./squid-light-tune-4SV-Ga5e.js`).then((e) =>
          e.squidLightTune({
            squids: B.agents.map((e) => e.sq),
            scene: T,
            bloom: L,
            key: D,
            key2: O,
            fill: k,
            hemi: Ge,
          }),
        ),
      __vite__mapDeps([11, 2, 10, 1, 3, 4, 5, 7]),
      import.meta.url,
    ),
  T.add(B.group),
  (B.obstacles = z.rocks.map((e) => {
    let n = new p().setFromObject(e);
    return {
      c: n.getCenter(new t()),
      r: n.getSize(new t()).multiplyScalar(0.5),
    };
  })),
  await C.stage(
    0.9,
    x
      ? [`餌のアジ`, `Horse mackerel (food)`]
      : [`餌のカタクチイワシ`, `Anchovies (food)`],
  ),
  await he(`${We}fish/`, { only: [S.prey], fixed: !1 }),
  (w.localClippingEnabled = !0);
var V = new pe(64, { species: S.prey, len: S.preyLen, k: S.fishK });
(V.obstacles = B.obstacles), T.add(V.group), B.setPrey(V);
{
  let e = V.sample();
  if (e) {
    w.setRenderTarget(P.rt);
    let n = w.compileAsync(e, E, T);
    w.setRenderTarget(null), await n;
    let r = (e) => {
      e?.isTexture && w.initTexture(e);
    };
    e.traverse((e) => {
      for (let t of [e.material].flat()) {
        if (!t) continue;
        Object.values(t).forEach(r);
        let e = w.properties.get(t).uniforms;
        if (e) for (let t in e) r(e[t].value);
      }
    }),
      E.updateMatrixWorld(),
      e.position
        .copy(E.position)
        .addScaledVector(E.getWorldDirection(new t()), 0.6),
      T.add(e),
      w.setRenderTarget(P.rt),
      w.render(T, E),
      w.setRenderTarget(null),
      T.remove(e);
  }
}
function H(e) {
  V.release(e) > 0 && B.hunting.arrived(B.agents);
}
var U = new te(E, w.domElement);
(U.enabled = !1), U.target.set(0, 0.35, 0), (U.enableDamping = !0);
var W = new Ue(E, B, A, (e) => (R.uniforms.uFade.value = e));
x && (W.captions = { group: `2 匹を追う / Following the pair` });
var G = document.getElementById(`ui`),
  K = document.getElementById(`shots`),
  Xe = document.getElementById(`cap`),
  q = (e, t, n) => {
    let r = document.createElement(`button`);
    (r.innerHTML = `${t}<small>${n}</small>`),
      (r.dataset.id = e),
      (r.onclick = () => Qe(e)),
      K.appendChild(r);
  };
q(`wide`, `全体`, `Whole tank`),
  x ? q(`group`, `ズーム`, `Zoom`) : q(`group`, `群れ`, `School`),
  q(`free`, `自由`, `Free view`);
{
  let e = document.createElement(`button`);
  (e.innerHTML = `${S.feed[0]}<small>${S.feed[1]}</small>`),
    (e.className = `feed`),
    (e.dataset.icon = `fish`),
    (e.onclick = () => H(1)),
    K.appendChild(e);
}
Le(K), Pe(E, G);
var J = `wide`,
  Ze = 0.85;
function Qe(e) {
  (J = e),
    (Y = !1),
    (U.enabled = e === `free` || e === `wide`),
    e === `free`
      ? ((R.uniforms.uFade.value = 0),
        U.target.copy(W.lookAt),
        (A.aperture.value = 0.004),
        (Ze = 0.85))
      : W.play(e === `auto` ? null : e);
  for (let t of K.querySelectorAll(`button[data-id]`))
    t.classList.toggle(`on`, t.dataset.id === e);
}
var Y = !1,
  X = { x: 0, y: 0 };
w.domElement.addEventListener(`pointerdown`, (e) => {
  (X.x = e.clientX), (X.y = e.clientY), (Y = !1);
}),
  w.domElement.addEventListener(`pointermove`, (e) => {
    e.buttons && Math.hypot(e.clientX - X.x, e.clientY - X.y) > 6 && (Y = !0);
  }),
  w.domElement.addEventListener(`wheel`, () => (Y = !0));
var $e = new t();
function et() {
  U.target.copy(W.lookAt), $e.copy(E.position);
}
function tt() {
  if (!(!Y || E.position.distanceToSquared($e) < 1e-10)) {
    (J = `free`), (R.uniforms.uFade.value = 0), (Ze = W.exposure);
    for (let e of K.querySelectorAll(`button[data-id]`))
      e.classList.toggle(`on`, e.dataset.id === `free`);
  }
}
var nt = 0,
  rt = () => {
    (nt = 0), G.classList.remove(`hide`);
  };
addEventListener(`pointermove`, rt),
  addEventListener(`pointerdown`, rt),
  addEventListener(`keydown`, (e) => {
    rt(),
      e.key === `h` && G.classList.toggle(`gone`),
      e.key === ` ` && (it = !it);
  }),
  addEventListener(`resize`, () => {
    b.has(`rec`) ||
      ((E.aspect = innerWidth / innerHeight),
      E.updateProjectionMatrix(),
      w.setPixelRatio(g()),
      w.setSize(innerWidth, innerHeight),
      N.setPixelRatio(g()),
      N.setSize(innerWidth, innerHeight),
      (M.value = innerHeight * w.getPixelRatio()),
      (R.uniforms.uAspect.value = innerWidth / innerHeight));
  }),
  N.setSize(innerWidth, innerHeight);
var it = !1,
  at = ``,
  Z = 0,
  ot = performance.now();
await C.stage(0.98, [`群れを泳がせる`, `Letting the school settle`]);
for (let e = 0; e < 120; e++) B.update(1 / 30, (Z += 1 / 30));
b.has(`feed`) && H(Number(b.get(`feed`)) || 1), Qe(b.get(`shot`) ?? `wide`);
var Q = new t(),
  st = x ? 0.21 : 0.15;
function ct() {
  be(D.position);
  let e = Math.min(32, _.shadowCasters),
    t =
      B.agents.length > e
        ? Se(B.agents, e, (e) => e.pos.y - Ce(e.pos.x, e.pos.z))
        : B.agents;
  for (let e of t) {
    let t = e.ml / e.sq.ml;
    Q.set(
      -Math.sin(e.yaw) * Math.cos(e.pitch),
      Math.sin(e.pitch),
      -Math.cos(e.yaw) * Math.cos(e.pitch),
    ),
      _e(
        e.pos,
        Q,
        e.sq.mantleLen * t,
        (e.sq.armBaseZ + 0.7 * e.sq.armMax) * t,
        0.13 * e.ml,
        st * e.ml,
      );
  }
  let n = V.fish.filter((e) => e.mode !== `gone` && e.mode !== `wait`);
  for (let r of Se(n, e - t.length, (e) => e.pos.y - Ce(e.pos.x, e.pos.z))) {
    Q.set(0, 0, 1).applyQuaternion(r.quat);
    let e = 1 - r.eat,
      t = Math.min(1, 0.25 + e);
    _e(
      r.pos,
      Q,
      (0.47 - r.eat) * r.len,
      0.53 * r.len,
      0.105 * t * r.len,
      0.062 * t * r.len,
    );
  }
}
function lt(e) {
  it ||
    ((Z += e),
    (j.value = Z),
    (le.time.value = Z),
    B.update(e, Z),
    (V.viewer = E.position),
    V.update(e, B.hunting.threats),
    z.update(e, Z)),
    V.sync(),
    ct();
}
function ut(e, t = 1) {
  lt(e * t),
    J === `wide` && tt(),
    J === `free`
      ? (U.update(), (A.dist.value = E.position.distanceTo(U.target)))
      : (W.update(e), J === `wide` && et()),
    B.lod(E, w.domElement.height, A);
  let n = J === `free` ? Ze : W.exposure;
  (w.toneMappingExposure += (n - w.toneMappingExposure) * Math.min(1, e * 2.5)),
    (R.uniforms.uCA.value = J !== `free` && W.shot === `group` ? 0.012 : 0.008),
    (Xe.textContent =
      J === `free`
        ? `ドラッグで回す・ホイール／ピンチで寄る / Drag to orbit, scroll or pinch to zoom`
        : W.caption),
    (nt += e),
    nt > Fe() && G.classList.add(`hide`),
    F.frame++,
    (F.enabled = F.wanted()),
    (W.shot !== at || J === `free`) &&
      (W.shot !== at && I.reset(), (at = W.shot));
}
var dt = b.get(`rec`)
  ? { on: !1 }
  : Ne({
      renderer: w,
      scene: T,
      buttons: K,
      water: Ke,
      focus: A,
      pxScale: M,
      center: new t(0, xe.water * 0.5, 0),
      hide: [z.surface, ...z.outside],
      feed: { label: S.feed, drop: () => H(1) },
      resume() {
        I.reset(), (ot = performance.now()), requestAnimationFrame(ft);
      },
      update(e, t, n, r) {
        lt(e), B.lod(t, r);
      },
    });
function ft(e) {
  if (dt.on) return;
  let t = Math.min(0.05, (e - ot) / 1e3);
  (ot = e), ut(t), N.render(t), requestAnimationFrame(ft);
}
var $ = (e, t, n) => {
    let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
    return r * r * (3 - 2 * r);
  },
  pt = {
    dur: 30,
    slowIn: [9, 11],
    orbit: [10.5, 19.5],
    slowOut: [19, 21.5],
    minSpeed: 0.06,
  };
async function mt(e) {
  let t = Number(b.get(`w`) ?? 1080),
    n = Number(b.get(`h`) ?? 1920),
    r = Number(b.get(`fps`) ?? 60),
    i = Number(b.get(`from`) ?? 0),
    a = pt,
    o = Number(b.get(`dur`) ?? a.dur);
  w.setPixelRatio(1),
    w.setSize(t, n, !1),
    N.setPixelRatio(1),
    N.setSize(t, n),
    (E.aspect = t / n),
    E.updateProjectionMatrix(),
    (M.value = n),
    (R.uniforms.uAspect.value = t / n);
  let s = Number(b.get(`vfov`) ?? 44);
  (W.vfov = s), (B.spread = Number(b.get(`spread`) ?? 1.8));
  for (let e = 0; e < 300; e++) B.update(1 / 30, (Z += 1 / 30));
  W.play(`group`);
  let c = w.getContext(),
    l = new Uint8Array(t * n * 4),
    u = 1 / r,
    d = Math.round(o * r);
  for (let e = 0; e < 2 * r; e++) ut(u), N.render(u);
  for (let r = 0; r < d; r++) {
    let d = r * u,
      f =
        1 -
        (1 - a.minSpeed) *
          ($(a.slowIn[0], a.slowIn[1], d) - $(a.slowOut[0], a.slowOut[1], d)),
      p = $(a.orbit[0], a.orbit[1], d);
    if (
      (p > 0 && !W.orbitCenter && (W.orbitCenter = W.lookAt.clone()),
      (W.orbitTurn = p >= 1 ? 0 : p),
      (W.vfov = s + 8 * Math.sin(Math.PI * p)),
      p >= 1 && (W.orbitCenter = null),
      ut(u, f),
      (R.uniforms.uFade.value = $(o - 1.2, o, d)),
      N.render(u),
      !(d < i))
    ) {
      w.setRenderTarget(null),
        c.readPixels(0, 0, t, n, c.RGBA, c.UNSIGNED_BYTE, l);
      for (let t = 0; ; t++)
        try {
          let t = await fetch(`http://127.0.0.1:${e}/frame?i=${r}`, {
            method: `POST`,
            body: l,
          });
          if (t.ok) break;
          throw Error(`status ${t.status}`);
        } catch (e) {
          if (
            (console.error(`録画：${r} コマ目を送れない（${t + 1} 回目）`, e),
            t > 20)
          )
            throw e;
          await new Promise((e) => setTimeout(e, 500));
        }
    }
  }
  await fetch(`http://127.0.0.1:${e}/done`, { method: `POST` }),
    (document.title = `recorded`);
}
var ht = b.get(`rec`);
ht
  ? mt(ht).catch((e) => console.error(`録画が止まった`, e))
  : requestAnimationFrame(ft),
  C.done(),
  Object.assign(window, {
    __aq: {
      school: B,
      director: W,
      renderer: w,
      scene: T,
      camera: E,
      setShot: Qe,
      focus: A,
      bloom: L,
      dof: F,
      key: D,
      fill: k,
      hemi: Ge,
      grade: R,
      tank: z,
      SKIN: le,
      SQUID_LIGHT: ue,
      composer: N,
      controls: U,
      waterFx: Ke,
      motionBlur: I,
      prey: V,
      feed: H,
    },
  });
