import "./modulepreload-polyfill.js";
import {
  Bt as e,
  Cr as t,
  Ct as n,
  Dr as r,
  Et as i,
  Jn as a,
  K as o,
  Kn as s,
  N as c,
  Sr as l,
  _ as u,
  d,
  jt as f,
  l as p,
  nr as m,
  q as ee,
  w as te,
  z as h,
  zn as ne,
} from "./three.core.js";
import { i as re, t as ie } from "./three.module.js";
import { n as ae, t as oe } from "./room-environment.js";
import { i as se, n as ce, r as le, t as ue } from "./output-pass.js";
import {
  _ as de,
  a as fe,
  c as pe,
  g,
  o as me,
  p as _,
  s as he,
  v as ge,
  y as _e,
} from "./fish-shadow.js";
import { t as ve } from "./particles.js";
import {
  a as ye,
  i as be,
  n as xe,
  o as Se,
  r as Ce,
  t as we,
} from "./vr-entry.js";
import { a as Te, r as Ee, t as De } from "./tank-ui.js";
import { i as Oe, n as v, r as ke } from "./quality.js";
import {
  _ as Ae,
  a as je,
  c as Me,
  d as Ne,
  f as Pe,
  g as Fe,
  h as Ie,
  i as Le,
  l as y,
  m as Re,
  n as ze,
  o as b,
  p as Be,
  r as Ve,
  s as He,
  t as Ue,
  u as We,
  v as Ge,
} from "./swimmers.js";
import { n as Ke, t as qe } from "./food.js";
import "./page.js";
var Je = 0.0022,
  x = 40,
  S = 80;
function Ye(e, r) {
  let i = e.attributes.position,
    a = new Float32Array(3200),
    o = new t();
  for (let e = 0; e < i.count; e++) {
    o.fromBufferAttribute(i, e).sub(r);
    let t = o.length();
    if (t < 1e-6) continue;
    let s = Math.acos(n.clamp(o.y / t, -1, 1)),
      c = Math.atan2(o.z, o.x);
    c < 0 && (c += Math.PI * 2);
    let l = Math.min(39, Math.floor((s / Math.PI) * x)),
      u = Math.min(79, Math.floor((c / (Math.PI * 2)) * S));
    a[l * S + u] = Math.max(a[l * S + u], t);
  }
  let s = (e, t, r) => e[n.clamp(t, 0, 39) * S + (((r % S) + S) % S)];
  for (let e = 0; e < 20; e++) {
    let e = 0,
      t = a.slice();
    for (let n = 0; n < x; n++)
      for (let r = 0; r < S; r++) {
        if (a[n * S + r] > 0) continue;
        let i = 0,
          o = 0;
        for (let e = -1; e <= 1; e++)
          for (let t = -1; t <= 1; t++) {
            let c = s(a, n + e, r + t);
            c > 0 && ((i += c), o++);
          }
        o > 0 ? (t[n * S + r] = i / o) : e++;
      }
    if ((a.set(t), !e)) break;
  }
  let c = a;
  for (let e = 0; e < 5; e++) {
    let e = new Float32Array(3200);
    for (let t = 0; t < x; t++)
      for (let n = 0; n < S; n++) {
        let r = 0,
          i = 0;
        for (let e = -1; e <= 1; e++)
          for (let a = -2; a <= 2; a++) (r += s(c, t + e, n + a)), i++;
        e[t * S + n] = r / i;
      }
    c = e;
  }
  for (let e = 0; e < c.length; e++) c[e] = Math.max(c[e], 0.5 * (a[e] + c[e]));
  for (let e = 0; e < 3; e++) {
    let e = new Float32Array(3200);
    for (let t = 0; t < x; t++)
      for (let n = 0; n < S; n++) {
        let r = 0;
        for (let e = -1; e <= 1; e++)
          for (let i = -1; i <= 1; i++) r += s(c, t + e, n + i);
        e[t * S + n] = r / 9;
      }
    c = e;
  }
  return (e, t) => {
    let n = (e / Math.PI) * x - 0.5,
      r = (t / (Math.PI * 2)) * S - 0.5,
      i = Math.floor(n),
      a = Math.floor(r),
      o = n - i,
      l = r - a;
    return (
      (s(c, i, a) * (1 - l) + s(c, i, a + 1) * l) * (1 - o) +
      (s(c, i + 1, a) * (1 - l) + s(c, i + 1, a + 1) * l) * o
    );
  };
}
function Xe(e, n, r = 64, i = 128) {
  let a = [],
    o = [];
  for (let t = 0; t <= r; t++) {
    let s = (Math.PI * t) / r;
    for (let c = 0; c <= i; c++) {
      let l = (Math.PI * 2 * c) / i,
        u = e(s, l);
      a.push(
        n.x + u * Math.sin(s) * Math.cos(l),
        n.y + u * Math.cos(s),
        n.z + u * Math.sin(s) * Math.sin(l),
      ),
        o.push(c / i, 1 - t / r);
    }
  }
  let s = [],
    c = i + 1;
  for (let e = 0; e < r; e++)
    for (let t = 0; t < i; t++) {
      let n = e * c + t,
        r = n + c;
      s.push(n, r, n + 1, n + 1, r, r + 1);
    }
  let l = new p();
  l.setAttribute(`position`, new h(a, 3)),
    l.setAttribute(`uv`, new h(o, 2)),
    l.setIndex(s),
    l.computeVertexNormals();
  let u = l.getAttribute(`normal`),
    d = Math.floor(r / 2) * c;
  if (
    new t()
      .fromBufferAttribute(l.getAttribute(`position`), d)
      .sub(n)
      .dot(new t().fromBufferAttribute(u, d)) < 0
  ) {
    for (let e = 0; e < s.length; e += 3)
      [s[e + 1], s[e + 2]] = [s[e + 2], s[e + 1]];
    l.setIndex(s), l.computeVertexNormals();
  }
  let f = l.getAttribute(`normal`);
  for (let e = 0; e <= r; e++) {
    let n = e * c,
      r = n + i,
      a = new t(
        f.getX(n) + f.getX(r),
        f.getY(n) + f.getY(r),
        f.getZ(n) + f.getZ(r),
      ).normalize();
    f.setXYZ(n, a.x, a.y, a.z), f.setXYZ(r, a.x, a.y, a.z);
  }
  for (let e = 0; e <= i; e++)
    f.setXYZ(e, 0, 1, 0), f.setXYZ(r * c + e, 0, -1, 0);
  return l;
}
var Ze = [
    [
      [102, 103, 105],
      [88, 89, 92],
      [76, 77, 80],
    ],
    [
      [110, 107, 103],
      [96, 93, 90],
      [81, 79, 76],
    ],
    [
      [95, 98, 102],
      [108, 110, 113],
      [75, 77, 81],
    ],
    [
      [105, 104, 100],
      [90, 90, 88],
      [78, 77, 75],
    ],
  ],
  Qe = 0.3 * Math.PI,
  $e = 0.62 * Math.PI,
  et = 5;
function tt(e, t, n, r, i) {
  let a = r ? 2048 : 1024,
    o = r ? 1024 : 512,
    s = Array.from(
      { length: et },
      (e, t) =>
        ((t + 0.5 + 0.25 * Math.sin(i * 7.1 + t * 2.3)) / et) * Math.PI * 2,
    );
  return Re(
    e,
    a,
    o,
    (e, r) => {
      let a = e * Math.PI * 2,
        o = (1 - r) * Math.PI,
        c = 0,
        l = 0,
        u,
        d = 0.9,
        f = 0.5,
        p =
          Qe *
          (1 + 0.12 * Math.sin(2 * a + i) + 0.06 * Math.sin(3 * a + i * 2.7)),
        m = (o - p) * t;
      (c = Math.max(c, y(m, 0.0045))),
        (l = Math.max(l, Ae(m + 0.008, a * t * Math.sin(p))));
      let ee = (o - $e) * t;
      if (((c = Math.max(c, y(ee, 0.004))), o < p)) u = n[0];
      else if (o < $e) {
        let e = 1 / 0,
          r = 0;
        for (let t = 0; t < et; t++) {
          let n = Math.abs(a - s[t]);
          (n = Math.min(n, Math.PI * 2 - n)),
            n < e && (e = n),
            a >= s[t] && (r = t + 1);
        }
        (c = Math.max(c, y(e * t * Math.sin(o), 0.0035))),
          (u = (r % et) % 2 ? n[1] : Be(n[1], 1.06));
      } else u = n[2];
      let te = 0.95 + 0.07 * Ge(e * 60, r * 30) + 0.04 * Ge(e * 300, r * 150),
        h = Be(u, te * (1 - 0.35 * c));
      return (
        (f -= 0.4 * c),
        (d *= 1 - c),
        l > 0 &&
          ((h = Pe(h, [138, 139, 141], l)), (f += 0.2 * l), (d *= 1 - l)),
        { c: h, h: f, rough: 0.94, fur: d }
      );
    },
    new l((Math.PI * 2 * t) / Je / 256, (Math.PI * t) / Je / 256),
  );
}
function nt(e, n) {
  let r = [];
  return (
    e.rocks.forEach((e, a) => {
      let o = e.geometry;
      o.computeBoundingBox();
      let s = o.boundingBox.getCenter(new t()),
        c = Ye(o, s),
        l = Xe(c, s),
        u = 0;
      for (let e = 0; e < 8; e++)
        for (let t = 0; t < 16; t++)
          u += c(((e + 0.5) / 8) * Math.PI, ((t + 0.5) / 16) * Math.PI * 2);
      let d = (u / 128) * e.scale.x,
        f = tt(`stone_${e.name || a}`, d, Ze[a % Ze.length], d > 0.2, a + 1),
        p = Me(f, null, { shells: 0, bump: 3 }),
        m = new i(l, p.base);
      m.position.copy(e.position),
        m.quaternion.copy(e.quaternion),
        m.scale.copy(e.scale),
        (m.castShadow = !0),
        (m.receiveShadow = !0),
        e.parent.add(m),
        pe(p.base, n),
        (e.visible = !1),
        r.push({ mesh: m });
    }),
    r
  );
}
var C = 0.08,
  w = 3 * C,
  rt = 0.0045;
function it(e, t) {
  let n = (e + t) / C,
    r = (e - t) / C,
    i = Math.abs(n - Math.round(n)) * (C / Math.SQRT2),
    a = Math.abs(r - Math.round(r)) * (C / Math.SQRT2);
  return {
    d: Math.min(i, a),
    along: i < a ? (e - t) / Math.SQRT2 : (e + t) / Math.SQRT2,
  };
}
var at = (e) => Math.sqrt(Math.min(1, e / (C / (2 * Math.SQRT2))));
function ot() {
  let e = [207, 194, 166];
  return Re(
    `sand`,
    1024,
    1024,
    (t, n) => {
      let r = it(t * w, n * w),
        i = y(r.d, 0.0035),
        a = Ae(r.d, r.along),
        o = at(r.d),
        s = 0.95 + 0.07 * Ge(t * 24, n * 24) + 0.04 * Ge(t * 160, n * 160),
        c = Be(e, s * (0.92 + 0.08 * o) * (1 - 0.3 * i));
      return (
        a > 0 && (c = Pe(c, [168, 154, 128], a)),
        {
          c,
          h: 0.5 + 0.25 * o - 0.35 * i + 0.15 * a,
          rough: 0.95,
          fur: (1 - i) * (1 - a) * 0.7,
        }
      );
    },
    new l(w / Je / 256, w / Je / 256),
  );
}
var st = 0.1;
function ct() {
  let e = document.createElement(`canvas`);
  e.width = e.height = 512;
  let t = e.getContext(`2d`),
    n = 11,
    r = () => (n = (n * 16807) % 2147483647) / 2147483647;
  (t.fillStyle = `#f3f2ee`), t.fillRect(0, 0, 512, 512);
  let i = (e) => {
      for (let t of [-512, 0, 512]) for (let n of [-512, 0, 512]) e(n, t);
    },
    a = (e, n, r, a) =>
      i((i, o) => {
        let s = t.createRadialGradient(e + i, n + o, 0, e + i, n + o, r);
        s.addColorStop(0, a),
          s.addColorStop(1, `rgba(255,255,255,0)`),
          (t.fillStyle = s),
          t.fillRect(e + i - r, n + o - r, 2 * r, 2 * r);
      });
  for (let e = 0; e < 30; e++)
    a(r() * 512, r() * 512, 70 + r() * 80, `rgba(160,160,170,0.32)`);
  (t.lineCap = `round`), (t.filter = `blur(7px)`);
  for (let e = 0; e < 46; e++) {
    let e = r() * 512,
      n = r() * 512,
      a = r() * Math.PI * 2,
      o = 60 + r() * 120,
      s = (r() - 0.5) * o;
    (t.strokeStyle = `rgba(150,150,162,${0.14 + r() * 0.12})`),
      (t.lineWidth = 8 + r() * 14),
      i((r, i) => {
        t.beginPath(),
          t.moveTo(e + r, n + i),
          t.quadraticCurveTo(
            e + r + Math.cos(a) * o * 0.5 - Math.sin(a) * s,
            n + i + Math.sin(a) * o * 0.5 + Math.cos(a) * s,
            e + r + Math.cos(a) * o,
            n + i + Math.sin(a) * o,
          ),
          t.stroke();
      });
  }
  t.filter = `none`;
  for (let e = 0; e < 55; e++)
    a(r() * 512, r() * 512, 30 + r() * 60, `rgba(255,255,255,0.75)`);
  for (let e = 0; e < 3200; e++) {
    let e = r() * 512,
      n = r() * 512,
      a = r() * Math.PI * 2,
      o = 12 + r() * 48,
      s = (r() - 0.5) * o * 0.8,
      c = e + Math.cos(a) * o,
      l = n + Math.sin(a) * o,
      u = (e + c) / 2 - Math.sin(a) * s,
      d = (n + l) / 2 + Math.cos(a) * s;
    (t.strokeStyle =
      r() < 0.62
        ? `rgba(255,255,255,${0.25 + r() * 0.3})`
        : `rgba(160,160,170,${0.08 + r() * 0.12})`),
      (t.lineWidth = 0.5 + r() * 1.1),
      i((r, i) => {
        t.beginPath(),
          t.moveTo(e + r, n + i),
          t.quadraticCurveTo(u + r, d + i, c + r, l + i),
          t.stroke();
      });
  }
  let o = (t) => {
    let n = new d(e);
    return (
      (n.colorSpace = t ? s : ``),
      (n.wrapS = n.wrapT = ne),
      n.repeat.set(1 / st, 1 / st),
      (n.anisotropy = 8),
      n
    );
  };
  return { col: o(!0), bump: o(!1) };
}
function lt() {
  let e = ct(),
    t = new f({
      map: e.col,
      bumpMap: e.bump,
      bumpScale: 2.5,
      roughness: 1,
      sheen: 0.6,
      sheenRoughness: 0.6,
      sheenColor: new u(0.9, 0.9, 0.9),
    }),
    n = new u(12891802),
    r = new u(10523258);
  return (
    (t.onBeforeCompile = (e) => {
      We(e),
        (e.uniforms.uSkin = { value: n }),
        (e.uniforms.uThread = { value: r }),
        (e.vertexShader = e.vertexShader
          .replace(
            `#include <common>`,
            `#include <common>
attribute vec2 aSec;
varying vec2 vSec;`,
          )
          .replace(
            `#include <begin_vertex>`,
            `#include <begin_vertex>
vSec = aSec;`,
          )),
        (e.fragmentShader = e.fragmentShader
          .replace(
            `#include <common>`,
            `#include <common>
uniform vec3 uSkin;
uniform vec3 uThread;
varying vec2 vSec;`,
          )
          .replace(
            `#include <map_fragment>`,
            `#include <map_fragment>
        {
          // vSec.x：断面に沿った長さ（m）、vSec.y：上の縁からの深さ（m）
          float dp = vSec.y;
          const float SKIN = 0.007;
          float inSkin = 1.0 - smoothstep(SKIN - 0.0005, SKIN + 0.0005, dp);
          // 綿：皮のすぐ下は押されて影、深いほど少し暗い
          float c = 1.0 - 0.3 * exp(-pow((dp - SKIN) / 0.0022, 2.0));
          c *= mix(0.9, 1.0, smoothstep(SKIN, SKIN + 0.012, dp));
          c *= mix(1.0, 0.9, smoothstep(0.03, 0.18, dp));
          diffuseColor.rgb *= c;
          // 布の皮と、真ん中のステッチ（点線）
          float f = fract(vSec.x / 0.011);
          float st = smoothstep(0.04, 0.12, f) * smoothstep(0.66, 0.58, f) * (1.0 - smoothstep(0.0005, 0.001, abs(dp - 0.0035)));
          vec3 skin = mix(uSkin * (0.9 + 0.1 * smoothstep(0.0, 0.002, dp)), uThread, st);
          diffuseColor.rgb = mix(diffuseColor.rgb, skin, inSkin);
        }`,
          )
          .replace(
            `#include <emissivemap_fragment>`,
            `#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * 0.07 * (1.0 - smoothstep(0.0, 0.15, vSec.y));`,
          ));
    }),
    (t.customProgramCacheKey = () => `plush-cotton`),
    t
  );
}
function ut(e, t, n, r, a) {
  let o = new p(),
    s = [],
    c = [],
    l = [],
    u = [];
  for (let e = 0; e <= t; e++) {
    let i = e / t,
      [o, d] = n(i),
      f = a(o, d);
    if (
      (s.push(o, 0, d, o, f, d),
      c.push(i * r, 0, i * r, f),
      l.push(i * r, f, i * r, 0),
      e < t)
    ) {
      let t = e * 2;
      u.push(t, t + 2, t + 1, t + 1, t + 2, t + 3);
    }
  }
  return (
    o.setAttribute(`position`, new h(s, 3)),
    o.setAttribute(`uv`, new h(c, 2)),
    o.setAttribute(`aSec`, new h(l, 2)),
    o.setIndex(u),
    o.computeVertexNormals(),
    new i(o, e)
  );
}
function dt(e, t) {
  let { w: n, d: r } = _,
    a = e.sand.geometry.clone(),
    o = a.attributes.position,
    s = new Float32Array(o.count * 2);
  for (let e = 0; e < o.count; e++) {
    let t = o.getX(e) + n / 2,
      i = o.getZ(e) + r / 2;
    (s[e * 2] = t / w), (s[e * 2 + 1] = i / w);
    let a = Fe(Math.min(t, n - t, i, r - i), 0, 0.04);
    o.setY(e, o.getY(e) + rt * at(it(t % w, i % w).d) * a);
  }
  a.setAttribute(`uv`, new h(s, 2)), a.computeVertexNormals();
  let c = ot();
  for (let e of [c.col, c.bump, c.rough, c.fur]) e.wrapS = e.wrapT = ne;
  let l = Me(c, null, { shells: 0, bump: 4, sheen: 0.8 });
  pe(l.base, t);
  let u = new i(a, l.base);
  (u.receiveShadow = !0),
    e.sand.parent.add(u),
    (e.sand.visible = !1),
    e.group.traverse((e) => {
      let t = e,
        n = t.material;
      t.isMesh &&
        n &&
        n.customProgramCacheKey() === `aq-sand-side` &&
        (t.visible = !1);
    });
  let d = lt(),
    f = 8e-4,
    p = (e, t) => _e(e, t);
  return (
    e.group.add(
      ut(d, 360, (e) => [-n / 2 + e * n, r / 2 - f], n, p),
      ut(d, 120, (e) => [-n / 2 + f, -r / 2 + e * r], r, p),
      ut(d, 120, (e) => [n / 2 - f, r / 2 - e * r], r, p),
    ),
    u
  );
}
var ft = `./`,
  pt = () => (matchMedia(`(pointer: coarse)`).matches ? 5 : 3.5),
  T = new URLSearchParams(location.search);
ke();
var mt = xe([`ぬいぐるみ水槽`, `Plush Tank`]),
  E = new re({ antialias: !1, powerPreference: `high-performance` });
E.setPixelRatio(Oe()),
  E.setSize(innerWidth, innerHeight),
  (E.toneMapping = 4),
  (E.toneMappingExposure = 0.8),
  document.body.appendChild(E.domElement);
var D = new a();
(D.background = new u().setRGB(0.002, 0.003, 0.016)),
  (D.environment = new ie(E).fromScene(new oe(), 0.04).texture),
  (D.environmentIntensity = 0.12);
var O = new e(g.fov, innerWidth / innerHeight, 0.02, 20);
O.position.copy(g.pos), O.lookAt(g.look);
var k = new m(new u().setRGB(0.86, 0.9, 1), 4.2, 0, 0.62, 1, 0);
k.position.set(-0.45, 1.55, -0.2),
  k.target.position.set(0.05, 0, 0.1),
  (k.castShadow = !0),
  k.shadow.mapSize.set(v.shadowMap, v.shadowMap),
  (k.shadow.camera.near = 0.9),
  (k.shadow.camera.far = 2),
  (k.shadow.radius = 10),
  (k.shadow.blurSamples = 20),
  (k.shadow.bias = -5e-4),
  (E.shadowMap.enabled = !0),
  (E.shadowMap.type = 3),
  (E.shadowMap.autoUpdate = !1),
  (E.shadowMap.needsUpdate = !0),
  D.add(k, k.target);
var ht = new m(new u().setRGB(0.55, 0.62, 1), 0.8, 0, 0.5, 1, 0);
ht.position.set(-0.55, 1.6, -0.1),
  ht.target.position.set(-0.5, 0, 0),
  D.add(ht, ht.target);
var gt = new c(new u().setRGB(0.25, 0.32, 1), 0.25);
gt.position.set(0.3, 0.2, 1), D.add(gt);
var _t = new ee(
  new u().setRGB(0.2, 0.26, 0.8),
  new u().setRGB(0.02, 0.02, 0.04),
  0.15,
);
D.add(_t);
var A = { dist: { value: 1.7 }, aperture: { value: 0 } },
  j = { value: 0 },
  vt = { value: innerHeight * E.getPixelRatio() },
  M = new le(E, new r(1, 1, { type: o, samples: v.msaa })),
  yt = new Se(D, O);
M.addPass(yt);
var N = new ye(O, A, yt.rt),
  bt = new be(O, N, k, j);
M.addPass(bt), M.addPass(N);
var xt = new Ce(O, N);
M.addPass(xt), (xt.enabled = v.motionBlur);
var St = new ce(new l(innerWidth, innerHeight), 0.22, 0.75, 1.1);
(St.enabled = v.bloom), M.addPass(St), v.leanPost || M.addPass(new ue());
var Ct = new se({
  uniforms: {
    tDiffuse: { value: null },
    uTime: j,
    uCA: { value: 0.008 },
    uDist: { value: De },
    uAspect: { value: innerWidth / innerHeight },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uTime; uniform float uCA; uniform float uDist; uniform float uAspect; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    vec3 src(vec2 p){ vec4 c = texture2D(tDiffuse, p); ${v.leanPost ? `c.rgb = toneMapping(c.rgb); c = linearToOutputTexel(c);` : ``} return c.rgb; }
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
      gl_FragColor = vec4(c, 1.0);
    }`,
});
M.addPass(Ct);
var wt = [[`start`, performance.now()]],
  P = (e) => wt.push([e, performance.now()]),
  Tt = T.has(`bake`);
await Ne(ft, Tt),
  P(`baked`),
  await mt.stage(0.45, [`水槽の砂と岩`, `Sand and rocks`]);
var F = await de(ft, { turn: { r0: Math.PI }, photos: !1 });
D.add(F.group), pe(F.sand.material, j);
for (let e of F.rocks) pe(e.material, j);
D.add(ve(A, j, vt, k)), P(`tank`);
var Et = nt(F, j);
P(`stones`),
  dt(F, j),
  P(`sand`),
  b.dir.value.set(0.25, 0.85, 0.6).normalize(),
  b.color.value.setRGB(1, 0.9, 0.78).multiplyScalar(0.62),
  b.fill.value.setRGB(0.07, 0.07, 0.085),
  b.rim.value.setRGB(0.16, 0.19, 0.28);
var I = 0.03,
  L = Math.ceil(_.w / I),
  R = Math.ceil(_.d / I),
  Dt = (() => {
    let e = new Float32Array(L * R).fill(-1),
      n = new t();
    F.group.updateMatrixWorld(!0);
    for (let { mesh: t } of Et) {
      let r = t.geometry.attributes.position;
      for (let i = 0; i < r.count; i++) {
        n.fromBufferAttribute(r, i).applyMatrix4(t.matrixWorld);
        let a = Math.floor((n.x + _.w / 2) / I),
          o = Math.floor((n.z + _.d / 2) / I);
        a < 0 ||
          a >= L ||
          o < 0 ||
          o >= R ||
          (e[o * L + a] = Math.max(e[o * L + a], n.y));
      }
    }
    return e;
  })(),
  z = 0.01,
  B = Math.ceil(_.w / z) + 1,
  Ot = Math.ceil(_.d / z) + 1;
function kt(e) {
  let t = new Float32Array(B * Ot);
  for (let n = 0; n < Ot; n++)
    for (let r = 0; r < B; r++)
      t[n * B + r] = e(-_.w / 2 + r * z, -_.d / 2 + n * z);
  return (e, r) => {
    let i = n.clamp((e + _.w / 2) / z, 0, B - 1.001),
      a = n.clamp((r + _.d / 2) / z, 0, Ot - 1.001),
      o = Math.floor(i),
      s = Math.floor(a),
      c = i - o,
      l = a - s,
      u = s * B + o;
    return (
      (t[u] * (1 - c) + t[u + 1] * c) * (1 - l) +
      (t[u + B] * (1 - c) + t[u + B + 1] * c) * l
    );
  };
}
function At(e, t) {
  let r = Dt,
    i = r.slice();
  for (let t = 0; t < R; t++)
    for (let n = 0; n < L; n++) {
      let a = -1;
      for (let i = -e; i <= e; i++)
        for (let o = -e; o <= e; o++) {
          if (o * o + i * i > e * e) continue;
          let s = n + o,
            c = t + i;
          s >= 0 && s < L && c >= 0 && c < R && (a = Math.max(a, r[c * L + s]));
        }
      i[t * L + n] = a;
    }
  for (let e = 0; e < 3; e++) {
    let e = i.slice();
    for (let t = 0; t < R; t++)
      for (let n = 0; n < L; n++) {
        let a = 0,
          o = 0;
        for (let e = -1; e <= 1; e++)
          for (let r = -1; r <= 1; r++) {
            let s = n + r,
              c = t + e;
            s >= 0 && s < L && c >= 0 && c < R && ((a += i[c * L + s]), o++);
          }
        e[t * L + n] = Math.max(a / o, r[t * L + n]);
      }
    i = e;
  }
  let a = (e, t) => i[n.clamp(t, 0, R - 1) * L + n.clamp(e, 0, L - 1)];
  return kt((e, n) => {
    let r = (e + _.w / 2) / I - 0.5,
      i = (n + _.d / 2) / I - 0.5,
      o = Math.floor(r),
      s = Math.floor(i),
      c = r - o,
      l = i - s,
      u =
        (a(o, s) * (1 - c) + a(o + 1, s) * c) * (1 - l) +
        (a(o, s + 1) * (1 - c) + a(o + 1, s + 1) * c) * l,
      d = ge(e, n);
    if (t > 0)
      for (let r = 0; r < 6; r++)
        d = Math.max(
          d,
          ge(e + t * Math.cos(r * 1.047), n + t * Math.sin(r * 1.047)),
        );
    return Math.max(d, u);
  });
}
P(`rockTop`);
var jt = At(4, 0.1),
  Mt = At(2, 0.04),
  Nt = At(0, 0),
  V = new qe({
    kind: `flake`,
    flow: (e, t) =>
      t.set(
        0.006 * Math.sin(j.value * 0.13 + e.y * 3),
        0,
        0.003 * Math.sin(j.value * 0.11 + e.x * 2),
      ),
    floor: Nt,
    max: 160,
  });
{
  V.mesh.geometry = new te(1, 1, 0.45, 12);
  let e = new f({
    color: 16777215,
    roughness: 1,
    sheen: 1,
    sheenRoughness: 0.5,
    sheenColor: new u(0.8, 0.8, 0.8),
  });
  (e.onBeforeCompile = (e) => {
    We(e),
      (e.fragmentShader = e.fragmentShader.replace(
        `#include <emissivemap_fragment>`,
        `#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * 0.18;`,
      ));
  }),
    (e.customProgramCacheKey = () => `plush-food`),
    (V.mesh.material = e),
    D.add(V.mesh);
}
var Pt = [13203772, 13150286, 8231512, 11553852, 9332294].map((e) => new u(e));
function H(e, t, n = 28) {
  V.drop(e, t, n);
  for (let e of V.bits.slice(-n))
    (e.r *= 1.8),
      e.color
        .copy(Pt[Math.floor(Math.random() * Pt.length)])
        .multiplyScalar(U(0.9, 1.1)),
      (e.left = e.r > 0.006 ? 2 : 1);
}
var Ft = () => new t(),
  U = (e, t) => e + Math.random() * (t - e);
P(`floors+food`), await mt.stage(0.8, [`ぬいぐるみ`, `Plush toys`]), P(`stage`);
var It = Math.max(1, Math.min(100, Number(T.get(`n`) ?? 48))),
  W = [],
  G = new ze(Mt);
for (let e = 0; e < It; e++) W.push(new Ve(U(0.065, 0.08), Mt, V, G));
P(`tetras`);
var K = [new Ue(`turq`, 0.19, -0.35, jt, V), new Ue(`blue`, 0.175, 0.4, jt, V)];
P(`discus`);
var q = [...W, ...K];
for (let e of q) (e.others = q), D.add(e.toy.object);
var Lt = new He(W[0].toy, W.length);
D.add(Lt.mesh),
  E.setRenderTarget(yt.rt),
  await E.compileAsync(D, O),
  P(`compile`),
  E.setRenderTarget(null);
for (let e of q) e.toy.setNear(!1);
var J = new ae(O, E.domElement);
J.target.copy(g.look),
  (J.enableDamping = !0),
  (J.minDistance = 0.1),
  (J.maxDistance = 3.5);
var Y = `wide`,
  Rt = 0,
  X = g.look.clone(),
  Z = g.pos.clone(),
  zt = Ft(),
  Bt = document.getElementById(`ui`),
  Q = document.getElementById(`shots`),
  Vt = document.getElementById(`cap`),
  Ht = (e, t, n) => {
    let r = document.createElement(`button`);
    (r.innerHTML = `${t}<small>${n}</small>`),
      (r.dataset.id = e),
      (r.onclick = () => Ut(e)),
      Q.appendChild(r);
  };
Ht(`wide`, `全体`, `Whole tank`),
  Ht(`tetra`, `テトラ`, `Tetras`),
  Ht(`discus`, `ディスカス`, `Discus`),
  Ht(`free`, `自由`, `Free view`),
  Ke(Q, () => {
    let { w: e } = _,
      t = Y === `free` ? J.target : Y === `wide` ? G.c : X;
    H(
      n.clamp(t.x + U(-0.06, 0.06), -e / 2 + 0.15, e / 2 - 0.15),
      n.clamp(t.z, -0.12, 0.12),
    );
  }),
  Ee(Q),
  Te(O, Bt);
var $ = !1;
function Ut(e) {
  e === `discus` && Y === `discus` && (Rt = (Rt + 1) % K.length),
    (Y = e),
    ($ = !1),
    e === `wide` && (Z.copy(g.pos), X.copy(g.look)),
    e === `free` && J.target.copy(X),
    (J.enabled = e === `wide` || e === `free`);
  for (let t of Q.querySelectorAll(`button[data-id]`))
    t.classList.toggle(`on`, t.dataset.id === e);
}
E.domElement.addEventListener(`pointerdown`, () => ($ = !1)),
  E.domElement.addEventListener(`pointermove`, (e) => {
    e.buttons && ($ = !0);
  }),
  E.domElement.addEventListener(`wheel`, () => ($ = !0));
var Wt = 0,
  Gt = () => {
    (Wt = 0), Bt.classList.remove(`hide`);
  };
addEventListener(`pointermove`, Gt), addEventListener(`pointerdown`, Gt);
var Kt = !1;
addEventListener(`keydown`, (e) => {
  Gt(),
    e.key === `h` && Bt.classList.toggle(`gone`),
    e.key === ` ` && (Kt = !Kt);
}),
  addEventListener(`resize`, () => {
    (O.aspect = innerWidth / innerHeight),
      O.updateProjectionMatrix(),
      E.setPixelRatio(Oe()),
      E.setSize(innerWidth, innerHeight),
      M.setPixelRatio(Oe()),
      M.setSize(innerWidth, innerHeight),
      (vt.value = innerHeight * E.getPixelRatio()),
      (Ct.uniforms.uAspect.value = innerWidth / innerHeight);
  }),
  M.setSize(innerWidth, innerHeight);
var qt = 0,
  Jt = performance.now(),
  Yt = Ft();
function Xt(e) {
  e.set(0, 0, 0);
  let t = 0;
  for (let n of W) n.pos.distanceTo(G.c) < 0.35 && (e.add(n.pos), t++);
  return t > 0 ? e.divideScalar(t) : e.copy(G.c);
}
function Zt(e) {
  (qt += e), (j.value = qt), G.update(e), V.update(e);
  for (let t of q) t.update(e, qt);
  je(q, e);
}
for (let e = 0; e < 90; e++) Zt(1 / 30);
P(`warmup`), Xt(Yt), Ut(T.get(`shot`) ?? `wide`);
for (let e = 0; e < Number(T.get(`feed`) ?? 0); e++)
  H(U(-0.4, 0.4), U(-0.08, 0.08));
var Qt = Ft();
function $t(e) {
  Kt || (Zt(e), F.update(e, qt)), me(k.position);
  for (let e of K)
    fe(
      e.toy.object.position,
      Qt.copy(e.dir),
      0.45 * e.len,
      0.33 * e.len,
      0.3 * e.len,
      0.09 * e.len,
    );
  for (let e of he(
    W,
    32 - K.length,
    (e) => e.pos.y - e.floor(e.pos.x, e.pos.z),
  ))
    fe(
      e.toy.object.position,
      Qt.copy(e.dir),
      0.4 * e.len,
      0.42 * e.len,
      0.15 * e.len,
      0.11 * e.len,
    );
}
function en(e) {
  if (
    ($t(e),
    Y === `wide` && $ && O.position.distanceToSquared(Z) > 1e-8 && Ut(`free`),
    Y === `tetra` &&
      (Yt.lerp(Xt(zt), Math.min(1, e * 0.8)),
      X.lerp(Yt, Math.min(1, e * 1.5)),
      Z.lerp(zt.set(X.x + 0.12, X.y + 0.08, X.z + 0.62), Math.min(1, e * 1.2))),
    Y === `discus`)
  ) {
    let t = K[Rt];
    X.lerp(t.toy.object.position, Math.min(1, e * 2)),
      Z.lerp(
        zt.set(X.x + 0.1, X.y + 0.05, X.z + 0.3 + 2 * t.len),
        Math.min(1, e * 1.2),
      );
  }
  Y === `free`
    ? (J.update(),
      (A.dist.value = O.position.distanceTo(J.target)),
      (A.aperture.value = 0.004))
    : (O.position.copy(Z),
      O.lookAt(X),
      J.target.copy(X),
      (A.dist.value = O.position.distanceTo(X)),
      (A.aperture.value = Y === `wide` ? 0 : 0.025)),
    (E.toneMappingExposure +=
      ((Y === `wide` ? 0.8 : 0.9) - E.toneMappingExposure) *
      Math.min(1, e * 2.5)),
    (Vt.textContent =
      Y === `free`
        ? `ドラッグで回す・ホイール／ピンチで寄る / Drag to orbit, scroll or pinch to zoom`
        : Y === `discus`
          ? `もう一度押すともう 1 匹 / Press again for the other one`
          : ``),
    (Wt += e),
    Wt > pt() && Bt.classList.add(`hide`),
    N.frame++,
    (N.enabled = N.wanted()),
    tn(O, E.domElement.height);
}
var tn = (e, t, n = 160) => Le(q, Lt, e, t, n),
  nn = Tt
    ? { on: !1 }
    : we({
        renderer: E,
        scene: D,
        buttons: Q,
        water: bt,
        focus: A,
        pxScale: vt,
        center: new t(0, _.water * 0.5, 0),
        hide: [F.surface, ...F.outside],
        feed: {
          label: [`餌をやる`, `Feed`],
          drop: (e) =>
            H(
              n.clamp(e.x, -_.w / 2 + 0.15, _.w / 2 - 0.15),
              n.clamp(e.z, -0.12, 0.12),
            ),
        },
        resume() {
          xt.reset(), (Jt = performance.now()), requestAnimationFrame(rn);
        },
        update(e, t, n, r) {
          $t(e), tn(t, r, 260);
        },
      });
function rn(e) {
  if (nn.on) return;
  let t = Math.min(0.05, (e - Jt) / 1e3);
  (Jt = e), en(t), M.render(t), requestAnimationFrame(rn);
}
requestAnimationFrame(rn),
  mt.done(),
  P(`done`),
  Tt && Ie().then((e) => console.log(`plush bake`, e)),
  T.has(`prof`) &&
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        P(`first frames`),
          console.log(
            wt.map(
              ([e, t], n) => `${e} ${Math.round(n ? t - wt[n - 1][1] : t)}`,
            ).join(`
`),
          );
      }),
    ),
  Object.assign(window, {
    __aq: {
      tetraBatch: Lt,
      PROF: wt,
      food: V,
      feed: H,
      stones: Et,
      floorBig: jt,
      floorSmall: Mt,
      plushes: q,
      tetras: W,
      discus: K,
      school: G,
      renderer: E,
      scene: D,
      camera: O,
      setShot: Ut,
      focus: A,
      bloom: St,
      dof: N,
      key: k,
      tank: F,
      composer: M,
      controls: J,
      step: en,
      simulate: Zt,
      PLUSH_LIGHT: b,
    },
  });
