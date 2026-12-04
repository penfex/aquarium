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
      "./light-tune-B80HDiJp.js",
      "./oikawa.js",
      "./tetra.js",
    ]),
) => i.map((i) => d[i]);
import "./modulepreload-polyfill.js";
import {
  Bt as e,
  Cr as t,
  Ct as n,
  Dr as r,
  In as i,
  Jn as a,
  K as o,
  N as s,
  Sr as c,
  Vt as l,
  _ as u,
  nr as d,
  o as f,
  q as ee,
} from "./three.core.js";
import { i as te, t as ne } from "./three.module.js";
import { n as re, t as ie } from "./room-environment.js";
import { i as ae, n as oe, r as se, t as ce } from "./output-pass.js";
import { n as le } from "./pass.js";
import { T as ue } from "./merge.js";
import {
  _ as de,
  a as fe,
  c as pe,
  d as me,
  g as p,
  l as he,
  p as m,
  x as ge,
  y as h,
} from "./fish-shadow.js";
import { t as _e } from "./space.js";
import {
  a as ve,
  i as ye,
  n as be,
  o as xe,
  r as Se,
  t as Ce,
} from "./vr-entry.js";
import {
  a as we,
  i as Te,
  n as Ee,
  o as De,
  r as Oe,
  t as ke,
} from "./tank-ui.js";
import { i as Ae, n as g, r as je } from "./quality.js";
import { n as Me, t as Ne } from "./food.js";
import { n as Pe } from "./tank.js";
import {
  a as Fe,
  c as Ie,
  i as Le,
  n as Re,
  o as _,
  r as ze,
  s as Be,
  t as Ve,
  u as He,
} from "./drift.js";
import { n as Ue, t as We } from "./layout-file.js";
import { t as Ge } from "./preload-helper.js";
import "./page.js";
var Ke = {
    wide: `水槽の全体 / The whole tank`,
    close: `1 匹に寄る / Close-up`,
    group: `群れを追う / Following the school`,
    low: `砂の高さから見上げる / From the sand`,
    pan: `水槽の前を横へ / Panning`,
    male: `婚姻色のオスを追う / Following a breeding male`,
    tenaga: `岩の隙間の手長エビ / The long-armed prawn in the rocks`,
  },
  v = [
    [`wide`, 18],
    [`close`, 14],
    [`group`, 12],
    [`male`, 16],
    [`close`, 12],
    [`low`, 12],
    [`pan`, 16],
    [`close`, 13],
    [`group`, 11],
  ],
  qe = n.clamp,
  Je = (e, t) => 1 - Math.exp(-e * t),
  Ye = class {
    camera;
    school;
    focus;
    setFade;
    shot = `wide`;
    caption = ``;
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
    tenaga = null;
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
          ? ((this.step = 0), this.cut(v[0][0], v[0][1], !0))
          : this.cut(e, 1e9, !0);
    }
    cut(e, t, n = !1) {
      n
        ? ((this.shot = e),
          (this.dur = t),
          (this.t = 0),
          (this.seed = Math.random() * 100),
          (this.side = Math.random() < 0.5 ? -1 : 1),
          (this.target =
            e === `close`
              ? this.pickClose()
              : e === `male`
                ? this.pickClose(null, !0)
                : null),
          (this.rack = null),
          (this.rackT = 5 + Math.random() * 3),
          (this.focusD = 0),
          (this.caption = Ke[e]),
          this.compute(0),
          this.pos.copy(this.wantPos),
          this.look.copy(this.wantLook),
          (this.fov = this.wantFov))
        : ((this.pending = e), (this.dur = t));
    }
    pickClose(e = null, t = !1) {
      let n = null,
        r = -1e9;
      for (let i of this.school.agents) {
        if (i === e || (t && i.sex !== `male`)) continue;
        let a = Math.abs(Math.sin(i.yaw)),
          o =
            i.pos.z * 3 -
            Math.abs(i.pos.y - 0.3) * 3 -
            Math.abs(i.pos.x) * 0.6 +
            a * 1.5 -
            Math.abs(i.pitch) * 0.5 +
            Math.random() * 0.4;
        o > r && ((r = o), (n = i));
      }
      return n;
    }
    groupCenter(e, t = null) {
      e.set(0, 0, 0);
      let n = 0,
        r = [...this.school.agents].sort((e, n) =>
          t ? e.pos.distanceTo(t) - n.pos.distanceTo(t) : n.pos.z - e.pos.z,
        );
      for (let t of r.slice(0, 10)) e.add(t.center), n++;
      return e.divideScalar(Math.max(1, n));
    }
    compute(e) {
      let { d: t, water: r } = m,
        i = t / 2,
        a = this.t,
        o = this.seed;
      switch (this.shot) {
        case `wide`:
          this.wantPos
            .copy(p.pos)
            .add(
              this.tmpV.set(
                Math.sin(a * 0.05 + o) * 0.012,
                0,
                (Math.cos(a * 0.03) - 1) * 0.025,
              ),
            ),
            this.wantLook.copy(p.look),
            (this.wantFov = p.fov),
            (this.exposure = 0.72),
            (this.focusTo = 1.8),
            (this.focus.aperture.value = 0);
          break;
        case `close`:
        case `male`: {
          let t = this.shot === `male`,
            n = this.target;
          if (n) {
            let t = Math.abs(Math.sin(n.yaw));
            this.endOn = t < 0.4 ? this.endOn + e : Math.max(0, this.endOn - e);
          }
          if (
            ((!n || n.pos.z < -0.08 || this.endOn > 3.5) &&
              ((n = this.target = this.pickClose(n, t)), (this.endOn = 0)),
            !n)
          )
            break;
          let a = n.center,
            o = Math.cos(n.yaw),
            s = -Math.sin(n.yaw),
            c = s >= 0 ? 1 : -1,
            l = this.tmpD
              .set(o * c, 0, s * c)
              .add(this.tmpE.set(0, 0, 0.6))
              .normalize(),
            u = 0.05 + n.len * (t ? 2.8 : 2.4);
          if (
            (this.wantPos.copy(a).addScaledVector(l, u),
            (this.wantPos.y = a.y - 0.015),
            this.wantPos.z < i + 0.03)
          ) {
            let e = i + 0.03 - this.wantPos.z;
            (this.wantPos.z = i + 0.03),
              (this.wantPos.x += Math.sign(l.x || 1) * e * 0.5);
          }
          (this.wantPos.y = Math.min(this.wantPos.y, r - 0.17)),
            this.wantLook.copy(a),
            (this.wantFov = t ? 30 : 28),
            (this.exposure = 1),
            (this.rackT -= e),
            this.rackT <= 0 &&
              (this.rack
                ? (this.rack = null)
                : Math.random() < 0.3 && (this.rack = this.pickRack(n)),
              (this.rackT = this.rack
                ? 2.5 + Math.random() * 1.5
                : 5 + Math.random() * 4));
          let d = this.rack
            ? this.camera.position.distanceTo(this.rack.center)
            : this.pos.distanceTo(a);
          (this.focusTo = d), (this.focus.aperture.value = 0.045);
          break;
        }
        case `group`: {
          let e = this.groupCenter(this.wantLook);
          this.wantPos.set(
            e.x + this.side * 0.08 + Math.sin(a * 0.07) * 0.05,
            e.y - 0.02,
            i + 0.55,
          ),
            (this.wantFov = 30),
            (this.exposure = 0.95),
            (this.focusTo = this.pos.distanceTo(e)),
            (this.focus.aperture.value = 0.02);
          break;
        }
        case `low`: {
          let e = this.groupCenter(this.tmpV),
            t = qe(e.x, -0.5, 0.5) + this.side * 0.1;
          this.wantPos.set(t, h(t, i) + 0.05, i + 0.16),
            this.wantLook.set(
              e.x * 0.8 + t * 0.2,
              e.y * 0.6 + 0.04,
              Math.min(e.z, 0),
            ),
            (this.wantFov = 42),
            (this.exposure = 0.85),
            (this.focusTo = this.pos.distanceTo(e)),
            (this.focus.aperture.value = 0.05);
          break;
        }
        case `tenaga`: {
          let e = this.tenaga;
          if (!e) {
            this.wantPos.copy(p.pos), this.wantLook.copy(p.look);
            break;
          }
          let t = e.object.getWorldPosition(this.tmpV);
          this.wantLook.copy(e.mouth).lerp(t, 0.3),
            (this.wantLook.y = e.mouth.y + 0.015),
            this.wantPos.set(
              this.wantLook.x + 0.11 + Math.sin(a * 0.05) * 0.01,
              this.wantLook.y + 0.08,
              this.wantLook.z + 0.12,
            );
          let r = this.pos.distanceTo(this.wantLook) || 0.4;
          (this.wantFov = qe(n.radToDeg(2 * Math.atan(0.045 / r)), 8, 34)),
            (this.exposure = 1),
            (this.focusTo = r),
            (this.focus.aperture.value = 0.025);
          break;
        }
        case `pan`: {
          let e = this.side * (-0.55 + a * 0.06);
          this.wantPos.set(e, 0.3, i + 0.75),
            this.wantLook.set(e + this.side * 0.05, 0.27, 0),
            (this.wantFov = 30),
            (this.exposure = 0.85),
            (this.focusTo = 0.6),
            (this.focus.aperture.value = 0.03);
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
        if (s < 0.03) continue;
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
          ((this.step = (this.step + 1) % v.length),
          this.cut(v[this.step][0], v[this.step][1])),
        this.pending)
      ) {
        if (((this.fade = Math.min(1, this.fade + e / 0.25)), this.fade >= 1)) {
          let e = this.pending;
          (this.pending = null), this.cut(e, this.dur, !0);
        }
      } else this.fade = Math.max(0, this.fade - e / 0.4);
      this.setFade(this.fade * this.fade), this.compute(e);
      let t = this.shot === `close` || this.shot === `male` ? 1.6 : 0.8;
      this.pos.lerp(this.wantPos, Je(t, e)),
        this.look.lerp(this.wantLook, Je(t * 1.4, e)),
        (this.fov += (this.wantFov - this.fov) * Je(1, e));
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
          { w: a, d: o } = m,
          s = Math.hypot(n.x - e.x, n.z - e.z),
          c = n.x - e.x,
          l = n.z - e.z,
          u = (c * Math.cos(t) + l * Math.sin(t)) / Math.max(s, 1e-4),
          d = (-c * Math.sin(t) + l * Math.cos(t)) / Math.max(s, 1e-4),
          f = s;
        d < 0 && (f = Math.min(f, (e.z - (-o / 2 + 0.08)) / -d)),
          Math.abs(u) > 1e-4 &&
            (f = Math.min(f, (a / 2 - 0.1 - Math.sign(u) * e.x) / Math.abs(u)));
        let ee = (1 - Math.cos(t)) / 2;
        i(n, Math.max(0.2, s + (f - s) * Math.min(1, ee * 1.6))),
          i(r, null),
          (n.y += 0.06 * ee),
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
      let i =
          this.shot === `wide`
            ? 0.15
            : this.shot === `close` || this.shot === `male`
              ? 1
              : this.shot === `tenaga`
                ? 0.25
                : 0.6,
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
        this.vfov !== null && c < 1 ? this.vfov : De(this.fov, c)),
        this.camera.updateProjectionMatrix(),
        this.lookAt.copy(this.look);
    }
  },
  y = `./`,
  b = new URLSearchParams(location.search);
je();
var x = be([`日本淡水魚の水槽`, `Japanese Freshwater Fish`]);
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
var S = new te({ antialias: !1, powerPreference: `high-performance` });
S.setPixelRatio(Ae()),
  S.setSize(innerWidth, innerHeight),
  (S.toneMapping = 4),
  (S.toneMappingExposure = 1),
  document.body.appendChild(S.domElement);
var C = new a();
(C.background = new u().setRGB(0.002, 0.003, 0.016)),
  (C.environment = new ne(S).fromScene(new ie(), 0.04).texture),
  (C.environmentIntensity = 0.12);
var w = new e(36, innerWidth / innerHeight, 0.02, 20);
w.position.set(0, 0.36, 1.75);
var T = new d(new u().setRGB(0.86, 0.9, 1), 4.2, 0, 0.62, 1, 0);
T.position.set(-0.45, 1.55, -0.2),
  T.target.position.set(0.05, 0, 0.1),
  (T.castShadow = !0),
  T.shadow.mapSize.set(g.shadowMap, g.shadowMap),
  (T.shadow.camera.near = 0.9),
  (T.shadow.camera.far = 2),
  (T.shadow.radius = 10),
  (T.shadow.blurSamples = 20),
  (T.shadow.bias = -5e-4),
  (S.shadowMap.enabled = !0),
  (S.shadowMap.type = 3),
  (S.shadowMap.autoUpdate = !1),
  (S.shadowMap.needsUpdate = !0),
  C.add(T, T.target);
var E = new d(new u().setRGB(0.55, 0.62, 1), 0.8, 0, 0.5, 1, 0);
E.position.set(-0.55, 1.6, -0.1),
  E.target.position.set(-0.5, 0, 0),
  C.add(E, E.target);
var D = new s(new u().setRGB(0.25, 0.32, 1), 0.25);
D.position.set(0.3, 0.2, 1), C.add(D);
var O = new ee(
  new u().setRGB(0.2, 0.26, 0.8),
  new u().setRGB(0.02, 0.02, 0.04),
  0.15,
);
C.add(O);
for (let e of [T, E, D, O]) e.layers.enable(1);
var k = { dist: { value: 1.7 }, aperture: { value: 0.02 } },
  A = { value: 0 },
  j = { value: innerHeight * S.getPixelRatio() },
  M = new se(S, new r(1, 1, { type: o, samples: g.msaa })),
  N = new xe(C, w);
M.addPass(N);
var P = new ve(w, k, N.rt),
  Xe = new ye(w, P, T, A);
M.addPass(Xe), M.addPass(P);
var Ze = class extends le {
  needsSwap = !1;
  render(e, t, n) {
    if (!V.agents.some((e) => e.finsAfter)) return;
    (_.tSceneDepth.value = N.rt.depthTexture),
      _.uSceneRes.value.set(N.rt.width, N.rt.height),
      (_.uFpNear.value = w.near),
      (_.uFpFar.value = w.far),
      (_.uFpFocus.value = k.dist.value),
      (_.uFpAperture.value = k.aperture.value),
      (_.uFpMaxR.value = k.aperture.value > 5e-4 ? P.maxR : 0);
    let r = e.autoClear,
      i = C.background;
    (e.autoClear = !1),
      (C.background = null),
      e.setRenderTarget(n),
      e.clearDepth(),
      w.layers.set(1),
      (C.matrixWorldAutoUpdate = !1),
      e.render(C, w),
      (C.matrixWorldAutoUpdate = !0),
      w.layers.set(0),
      (C.background = i),
      (e.autoClear = r);
  }
};
g.fishDetail && M.addPass(new Ze());
var F = new Se(w, P);
M.addPass(F), (F.enabled = g.motionBlur);
var I = new oe(new c(innerWidth, innerHeight), 0.22, 0.75, 1.1);
(I.enabled = g.bloom), M.addPass(I), g.leanPost || M.addPass(new ce());
var L = new ae({
  uniforms: {
    tDiffuse: { value: null },
    uTime: A,
    uFade: { value: 0 },
    uCA: { value: 0.008 },
    uCAU: { value: 0 },
    uDist: { value: ke },
    uAspect: { value: innerWidth / innerHeight },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uTime; uniform float uFade; uniform float uCA; uniform float uCAU; uniform float uDist; uniform float uAspect; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    // 前の段の色。低画質ではここでトーンマッピングと sRGB にする（OutputPass の代わり。最後の段で画面へ描くので、three.js が toneMapping・linearToOutputTexel を用意する）
    vec3 src(vec2 p){ vec4 c = texture2D(tDiffuse, p); ${g.leanPost ? `c.rgb = toneMapping(c.rgb); c = linearToOutputTexel(c);` : ``} return c.rgb; }
    void main(){
      vec2 d0 = vUv - 0.5;
      vec2 dq = d0 * vec2(uAspect, 1.0);
      float r2 = dot(dq, dq);
      vec2 uv = 0.5 + d0 * (1.0 - uDist * r2) / (1.0 - uDist * 0.25);
      vec2 d = uv - 0.5;
      vec2 off = d * (r2 * uCA);
      vec2 offU = vec2(0.5 * 0.25 * uAspect * uAspect * uCA, 0.0);
      off = mix(off, offU, uCAU);
      vec3 c;
      c.r = src(uv - off).r;
      c.g = src(uv).g;
      c.b = src(uv + off).b;
      // 仕上げはほかの水槽と同じ：黒を紺に持ち上げ、暗い所は青く、周辺を暗く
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
M.addPass(L);
var Qe = [],
  R = (e) => {
    let t = S.getRenderTarget();
    S.setRenderTarget(N.rt), S.compile(e, w, C), S.setRenderTarget(t);
    let n = new Set(),
      r = (e) => {
        e && e.isTexture && n.add(e);
      };
    e.traverse((e) => {
      let t = e.material;
      for (let e of t ? (Array.isArray(t) ? t : [t]) : []) {
        for (let t of Object.values(e)) r(t);
        let t = S.properties.get(e).uniforms;
        if (t)
          for (let e of Object.values(t))
            (Array.isArray(e.value) ? e.value : [e.value]).forEach(r);
      }
    });
    for (let e of n) {
      let t = e.image;
      Qe.push(
        (t instanceof HTMLImageElement
          ? t.decode().catch(() => {})
          : Promise.resolve()
        ).then(() => S.initTexture(e)),
      );
    }
  };
await x.stage(0.3, [`水槽の川砂`, `River sand`]);
var $e =
    (await We(y, `oikawa`))?.stones ??
    Re.map(({ id: e, ...t }) => ({ ...t, s: t.s ?? 1, uid: Ue(), kind: e })),
  et = (e) => ({ ...e, id: e.kind });
ge(Le($e.map(et)));
var z = await de(y, { rocks: !1, sand: `river_` });
z.sand.material.color.setRGB(0.95, 0.95, 0.95),
  C.add(z.group),
  await x.stage(0.55, [`風山石（岩）`, `River stones`]);
var tt = { value: 0.8 },
  B = await ze(y, S, A, tt, $e.map(et));
z.group.add(B.group),
  z.rocks.push(...B.meshes),
  (() => {
    pe(z.sand.material, A);
    for (let e of B.meshes) pe(e.material, A);
  })(),
  R(z.group);
var nt = Ve(k, A, j, T, Be.flowMid, 0.1);
C.add(nt),
  await x.stage(0.8, [`オイカワ（オス・メス）`, `Pale chub (male, female)`]),
  await ue(`${y}fish/`, [`oikawa_male`, `oikawa_female`]);
var V = new Ie(Number(b.get(`male`) ?? 3), Number(b.get(`female`) ?? 7));
C.add(V.group),
  (V.ground = new _e(B.meshes, 0)),
  V.resetStations(),
  (V.rocks = B.meshes.map((e) => {
    let n = new f().setFromObject(e, !0),
      r = n.getCenter(new t()),
      i = n.getSize(new t());
    return { x: r.x, z: r.z, rx: i.x / 2, rz: i.z / 2, top: n.max.y };
  })),
  V.group.traverse((e) => {
    let t = e.material;
    if (t) for (let e of Array.isArray(t) ? t : [t]) he(e, A, !0);
  }),
  R(V.group);
var rt = He(k, A, j, T, (e, t, n) => V.flow(e, t, n), V.ground, new _e([], 0));
C.add(rt.points);
var it = T.color.clone().multiplyScalar(T.intensity),
  at = {
    keyPos: { value: T.position.clone() },
    keyCol: { value: it },
    bounce: { value: Pe(new u().setRGB(0.16, 0.14, 0.11), it) },
    up: { value: new t(0, 1, 0) },
  },
  ot = new t(-0.59, h(-0.59, -0.045), -0.045),
  H =
    b.get(`tenaga`) === `0`
      ? null
      : await Fe(C, {
          inside: new c(-0.68, -0.033),
          outside: new c(-0.6, -0.036),
          groundAt: (e, t) => h(e, t),
          rocks: B.meshes,
          time: A,
          light: at,
        });
H && R(H.object);
var st = new t(),
  ct = new t(),
  U = new Ne({
    kind: `pellet`,
    flow: (e, t) => V.flow(e, t),
    floor: (e, t) => (V.ground ? V.ground.at(e, t) : h(e, t)),
    max: 160,
  });
C.add(U.mesh), (V.food = U), R(U.mesh);
var W = new re(w, S.domElement);
(W.enabled = !1), W.target.set(0, 0.25, 0), (W.enableDamping = !0);
var G = new Ye(w, V, k, (e) => (L.uniforms.uFade.value = e));
G.tenaga = H ? { mouth: ot, object: H.object } : null;
var K = document.getElementById(`ui`),
  q = document.getElementById(`shots`),
  lt = document.getElementById(`cap`),
  J = (e, t, n) => {
    let r = document.createElement(`button`);
    (r.innerHTML = `${t}<small>${n}</small>`),
      (r.dataset.id = e),
      (r.onclick = () => ft(e)),
      q.appendChild(r);
  };
J(`wide`, `全体`, `Whole tank`),
  J(`group`, `群れ`, `School`),
  J(`male`, `オス`, `Male`),
  J(`free`, `自由`, `Free view`);
var ut = Te({ buttons: q, root: K });
Me(q, () => {
  let e = Y === `free` ? W.target : G.lookAt,
    { w: t } = m;
  U.drop(
    n.clamp(
      e.x - 0.22 + (Math.random() - 0.5) * 0.06,
      -t / 2 + 0.12,
      t / 2 - 0.3,
    ),
    n.clamp(e.z, -0.12, 0.12),
    25,
  );
}),
  Oe(q),
  we(w, K);
var Y = `wide`,
  dt = 0.85;
function ft(e) {
  (Y = e),
    (X = !1),
    (W.enabled = e === `free` || e === `wide`),
    e === `free`
      ? ((L.uniforms.uFade.value = 0),
        W.target.copy(G.lookAt),
        (k.aperture.value = 0.004),
        (dt = 0.85))
      : G.play(e === `auto` ? null : e);
  for (let t of q.querySelectorAll(`button[data-id]`))
    t.classList.toggle(`on`, t.dataset.id === e);
}
var X = !1,
  Z = { x: 0, y: 0 };
S.domElement.addEventListener(`pointerdown`, (e) => {
  (Z.x = e.clientX), (Z.y = e.clientY), (X = !1);
}),
  S.domElement.addEventListener(`pointermove`, (e) => {
    e.buttons && Math.hypot(e.clientX - Z.x, e.clientY - Z.y) > 6 && (X = !0);
  }),
  S.domElement.addEventListener(`wheel`, () => (X = !0));
var pt = new t();
function mt() {
  W.target.copy(G.lookAt), pt.copy(w.position);
}
function ht() {
  if (!(!X || w.position.distanceToSquared(pt) < 1e-10)) {
    (Y = `free`), (L.uniforms.uFade.value = 0), (dt = G.exposure);
    for (let e of q.querySelectorAll(`button[data-id]`))
      e.classList.toggle(`on`, e.dataset.id === `free`);
  }
}
var gt = 0,
  _t = () => {
    (gt = 0), K.classList.remove(`hide`);
  };
addEventListener(`pointermove`, _t), addEventListener(`pointerdown`, _t);
var vt = null;
S.domElement.addEventListener(
  `pointerdown`,
  (e) => (vt = { x: e.clientX, y: e.clientY, t: performance.now() }),
),
  S.domElement.addEventListener(`pointerup`, (e) => {
    let r = vt;
    if (
      ((vt = null),
      !ut.isOn() ||
        !r ||
        Math.hypot(e.clientX - r.x, e.clientY - r.y) > 6 ||
        performance.now() - r.t > 350)
    )
      return;
    let a = S.domElement.getBoundingClientRect(),
      o = new i();
    o.setFromCamera(
      new c(
        ((e.clientX - a.left) / a.width) * 2 - 1,
        -((e.clientY - a.top) / a.height) * 2 + 1,
      ),
      w,
    );
    let s = m.d / 2,
      u = new t();
    w.position.z > s && o.ray.intersectPlane(new l(new t(0, 0, 1), -s), u)
      ? (u.z = s - 0.01)
      : o.ray.at(0.15, u),
      (u.x = n.clamp(u.x, -m.w / 2, m.w / 2)),
      (u.y = n.clamp(u.y, 0, m.water)),
      V.startle(u);
  }),
  addEventListener(`keydown`, (e) => {
    _t(),
      e.key === `h` && K.classList.toggle(`gone`),
      e.key === ` ` && (Q = !Q);
  }),
  addEventListener(`resize`, () => {
    (w.aspect = innerWidth / innerHeight),
      w.updateProjectionMatrix(),
      S.setPixelRatio(Ae()),
      S.setSize(innerWidth, innerHeight),
      M.setPixelRatio(Ae()),
      M.setSize(innerWidth, innerHeight),
      (j.value = innerHeight * S.getPixelRatio()),
      (L.uniforms.uAspect.value = innerWidth / innerHeight);
  }),
  M.setSize(innerWidth, innerHeight);
var Q = !1,
  yt = ``,
  $ = 0,
  bt = performance.now();
await x.stage(0.9, [`群れを泳がせる`, `Letting the school settle`]),
  V.finEvery(1e3);
for (let e = 0; e < 90; e++) V.update(1 / 30, ($ += 1 / 30));
V.finEvery(1),
  await x.stage(0.98, [
    `描画の準備（シェーダー・写真）`,
    `Preparing shaders and textures`,
  ]),
  await Promise.all(Qe),
  ft(b.get(`shot`) ?? `wide`);
var xt = null;
function St(e, t, n) {
  if (
    (Q ||
      (($ += e),
      (A.value = $),
      V.update(e, $),
      U.update(e),
      H?.update(e, t, n, V.agents),
      z.update(e, $)),
    me(V.agents, T.position, +!!H),
    H)
  ) {
    let e = H.prawn;
    e.B.getWorldPosition(st),
      ct.set(Math.cos(e.heading), 0, -Math.sin(e.heading)),
      st.addScaledVector(ct, -0.012),
      fe(st, ct, 0.035, 0.035, 0.005, 0.006);
  }
  rt.update(Q ? 0 : e, $, t, V.agents);
}
function Ct(e) {
  St(e, w, S.domElement.height),
    Y === `wide` && ht(),
    Y === `free`
      ? (W.update(), (k.dist.value = w.position.distanceTo(W.target)))
      : (G.update(e), Y === `wide` && mt()),
    V.lod(w, S.domElement.height, k);
  let t = Y === `free` ? dt : G.exposure;
  (S.toneMappingExposure += (t - S.toneMappingExposure) * Math.min(1, e * 2.5)),
    (L.uniforms.uCA.value = Y !== `free` && G.shot === `group` ? 0.012 : 0.008),
    (lt.textContent =
      Y === `free`
        ? `ドラッグで回す・ホイール／ピンチで寄る / Drag to orbit, scroll or pinch to zoom`
        : G.caption),
    (gt += e),
    gt > Ee() && !ut.noteShown() && K.classList.add(`hide`),
    P.frame++,
    (P.enabled = P.wanted()),
    (G.shot !== yt || Y === `free`) &&
      (G.shot !== yt && F.reset(), (yt = G.shot));
}
var wt = Ce({
  renderer: S,
  scene: C,
  buttons: q,
  water: Xe,
  focus: k,
  pxScale: j,
  center: new t(0, m.water * 0.5, 0),
  hide: [z.surface, ...z.outside],
  feed: {
    label: [`餌をやる`, `Feed`],
    drop: (e) =>
      U.drop(
        n.clamp(e.x, -m.w / 2 + 0.12, m.w / 2 - 0.12),
        n.clamp(e.z, -0.12, 0.12),
        25,
      ),
  },
  resume() {
    F.reset(), (bt = performance.now()), requestAnimationFrame(Tt);
  },
  onStart: () => (V.postFins = !1),
  onEnd: () => (V.postFins = !0),
  update(e, t, n, r) {
    St(e, t, n), V.lod(t, r);
  },
});
function Tt(e) {
  if (wt.on) return;
  let t = Math.max(0, Math.min(0.05, (e - bt) / 1e3));
  (bt = e), Ct(t), xt?.update(), M.render(t), requestAnimationFrame(Tt);
}
requestAnimationFrame(Tt),
  x.done(),
  Object.assign(window, {
    __aq: {
      tenaga: H,
      school: V,
      director: G,
      renderer: S,
      scene: C,
      camera: w,
      setShot: ft,
      focus: k,
      bloom: I,
      dof: P,
      key: T,
      key2: E,
      fill: D,
      hemi: O,
      grade: L,
      tank: z,
      stones: B,
      stoneGain: tt,
      composer: M,
      controls: W,
      waterFx: Xe,
      motionBlur: F,
      drift: nt,
      debris: rt,
      food: U,
    },
  }),
  b.has(`water`) &&
    Ge(
      () => import(`./water-tune-CyayZtMN.js`).then((e) => e.waterTune()),
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
      import.meta.url,
    ),
  b.has(`light`) &&
    Ge(
      () =>
        import(`./light-tune-B80HDiJp.js`).then((e) =>
          e.lightTune({
            scene: C,
            bloom: I,
            key: T,
            key2: E,
            fill: D,
            hemi: O,
          }),
        ),
      __vite__mapDeps([8, 2, 9, 10, 4, 7]),
      import.meta.url,
    );
