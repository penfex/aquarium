import {
  $ as e,
  Cr as t,
  Ct as n,
  D as r,
  Et as i,
  G as a,
  Kn as o,
  Mt as s,
  P as c,
  Rt as l,
  Sr as u,
  Tt as d,
  Z as f,
  _ as p,
  d as m,
  er as h,
  h as g,
  ht as _,
  jt as v,
  l as y,
  mt as b,
  or as x,
  p as S,
  qt as C,
  ur as w,
  z as T,
  zn as ee,
} from "./three.core.js";
import { m as E, p as D } from "./fish-shadow.js";
import { o as O } from "./tetra.js";
import { t as te } from "./buffer-geometry-utils.js";
var k = (e, t, n) => {
    let r = Math.min(1, Math.max(0, (e - t) / (n - t)));
    return r * r * (3 - 2 * r);
  },
  ne = (e, t) => Math.sign(e) * Math.abs(e) ** +t,
  re = (e, t) => (e < t ? Math.sqrt(Math.max(0, 1 - (1 - e / t) ** 2)) : 1);
function ie(e, t) {
  let n = (e, t) => Math.exp(-((e / t) ** 2)),
    r = Math.min(e, Math.PI * 2 - e),
    i = Math.abs(e - Math.PI),
    a = 0.03 * n(r, 0.05);
  return (
    t.belly > 0.02
      ? (a += 0.022 * n(i - t.belly, 0.04))
      : (a += 0.03 * n(i, 0.05)),
    1 - a
  );
}
function A(e, n, r, i = !0) {
  let a = e.sec(n),
    o = i ? ie(r, a) : 1;
  return new t(
    e.X0 - n,
    a.yc + a.ht * ne(Math.cos(r), e.SQ) * o,
    a.w * ne(Math.sin(r), e.SQ) * o,
  );
}
var ae = (e, t) => A(e, t, 0).y,
  oe = (e, t) => A(e, t, Math.PI).y;
function se(e, t, n) {
  let r = 1e-4,
    i = Math.PI - 1e-4;
  for (let a = 0; a < 40; a++) {
    let a = (r + i) / 2;
    A(e, t, a).y > n ? (r = a) : (i = a);
  }
  return (r + i) / 2;
}
function ce(e, n, r) {
  let i = se(e, n, r),
    a = A(e, n, i),
    o = 0.001,
    s = A(e, n + o, i).sub(A(e, n - o, i)),
    c = A(e, n, i + o).sub(A(e, n, i - o)),
    l = new t().crossVectors(c, s).normalize();
  return l.z < 0 && l.negate(), { p: a, n: l, th: i };
}
function le(e, t, n) {
  if (t <= 0 || t >= e.DE) return 0;
  let r = e.sec(t);
  if (r.ht <= 1e-6) return 0;
  let i = Math.abs(n - r.yc) / r.ht;
  if (i >= 1) return 0;
  let a = i ** (1 / e.SQ);
  return r.w * Math.sqrt(Math.max(0, 1 - a * a)) ** +e.SQ;
}
function ue(e, n, r, i, a = 0.002, o = -0.035) {
  let s = n.attributes.position,
    c = new C(),
    l = new t(),
    u = new t(0, 1, 0);
  for (let t = 0; t < 1.5; t += 0.01) {
    c.setFromAxisAngle(u, t).multiply(i);
    let n = !0;
    for (let t = 0; t < s.count && n; t++)
      l.fromBufferAttribute(s, t),
        l.x > o ||
          (l.applyQuaternion(c).add(r),
          l.z < le(e, e.X0 - l.x, l.y) + a && (n = !1));
    if (n) return t;
  }
  return 1.5;
}
function de(e, n = 170, r = 144) {
  let i = [],
    a = [];
  for (let t = 0; t <= n; t++) {
    let o = (e.DE * (1 - Math.cos((Math.PI * t) / n))) / 2;
    for (let t = 0; t <= r; t++) {
      let n = A(e, o, (Math.PI * 2 * t) / r);
      i.push(n.x, n.y, n.z), a.push(o / e.DE, t / r);
    }
  }
  let o = [],
    s = r + 1;
  for (let e = 0; e < n; e++)
    for (let t = 0; t < r; t++) {
      let n = e * s + t,
        r = n + s;
      o.push(n, n + 1, r, r, n + 1, r + 1);
    }
  let c = new y();
  c.setAttribute(`position`, new T(i, 3)),
    c.setAttribute(`uv`, new T(a, 2)),
    c.setIndex(o),
    c.computeVertexNormals();
  let l = c.getAttribute(`normal`),
    u = Math.floor(n / 2) * s + Math.floor(r / 4);
  if (l.getZ(u) < 0) {
    for (let e = 0; e < o.length; e += 3)
      [o[e + 1], o[e + 2]] = [o[e + 2], o[e + 1]];
    c.setIndex(o), c.computeVertexNormals();
  }
  let d = c.getAttribute(`normal`);
  for (let e = 0; e <= r; e++)
    d.setXYZ(e, 1, 0, 0), d.setXYZ(n * s + e, -1, 0, 0);
  for (let e = 1; e < n; e++) {
    let n = e * s,
      i = n + r,
      a = new t(
        d.getX(n) + d.getX(i),
        d.getY(n) + d.getY(i),
        d.getZ(n) + d.getZ(i),
      ).normalize();
    d.setXYZ(n, a.x, a.y, a.z), d.setXYZ(i, a.x, a.y, a.z);
  }
  return c;
}
function j(e, t) {
  let n = new S(
    e.map(([e, n]) => t(e, n)),
    !1,
    `centripetal`,
  );
  return (e) => n.getPointAt(Math.min(1, Math.max(0, e)));
}
function fe(e) {
  let t = 0;
  for (let n = 0; n <= 8; n++) t += e.edge(n / 8).distanceTo(e.root(n / 8));
  let n = 0,
    r = (t) => e.root(t).lerp(e.edge(t), 0.6);
  for (let e = 0; e < 16; e++) n += r(e / 16).distanceTo(r((e + 1) / 16));
  return { L: t / 9, C: n };
}
var M = (e, t) => Math.exp(-((e / t) ** 2));
function pe(e, n = 1) {
  let r = Math.max(8, Math.round((e.ns ?? 56) * n)),
    i = Math.max(5, Math.round((e.nt ?? 28) * n)),
    a = [],
    o = [],
    s = [];
  for (let c of [1, -1]) {
    let l = a.length / 3;
    for (let t = 0; t <= i; t++) {
      let s = Math.sin((Math.PI / 2) * (t / i));
      for (let t = 0; t <= r; t++) {
        let i = (1 - Math.cos((Math.PI * t) / r)) / 2,
          l = e.root(i).lerp(e.edge(i), s),
          u =
            e.T *
            Math.sqrt(Math.max(0, 4 * i * (1 - i))) *
            Math.sqrt(Math.max(0, 1 - s * s * s));
        if (e.rays > 1 && n >= 0.6) {
          let t = i * e.rays,
            n =
              M(t - Math.round(t), 0.07) *
              +(Math.round(t) > 0 && Math.round(t) < e.rays);
          u *= 1 - 0.45 * n * k(s, 0.1, 0.22) * k(s, 0.95, 0.82);
        }
        l.addScaledVector(e.n, u * c), a.push(l.x, l.y, l.z), o.push(i, s);
      }
    }
    let u = r + 1,
      d = new t().fromArray(
        a,
        (l + Math.floor(i / 2) * u + Math.floor(r / 2)) * 3,
      ),
      f = new t().fromArray(
        a,
        (l + Math.floor(i / 2) * u + Math.floor(r / 2) + 1) * 3,
      ),
      p = new t().fromArray(
        a,
        (l + (Math.floor(i / 2) + 1) * u + Math.floor(r / 2)) * 3,
      ),
      m = new t().crossVectors(f.sub(d), p.sub(d)).dot(e.n) * c < 0;
    for (let e = 0; e < i; e++)
      for (let t = 0; t < r; t++) {
        let n = l + e * u + t,
          r = n + u;
        m
          ? s.push(n, r, n + 1, r, r + 1, n + 1)
          : s.push(n, n + 1, r, r, n + 1, r + 1);
      }
  }
  let c = new y();
  return (
    c.setAttribute(`position`, new T(a, 3)),
    c.setAttribute(`uv`, new T(o, 2)),
    c.setIndex(s),
    c.computeVertexNormals(),
    c
  );
}
function N(e, t) {
  let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
  return n - Math.floor(n);
}
function P(e, t) {
  let n = Math.floor(e),
    r = Math.floor(t),
    i = e - n,
    a = t - r,
    o = i * i * (3 - 2 * i),
    s = a * a * (3 - 2 * a),
    c = N(n, r),
    l = N(n + 1, r),
    u = N(n, r + 1),
    d = N(n + 1, r + 1);
  return c + (l - c) * o + (u - c) * s + (c - l - u + d) * o * s;
}
var me = new Map(),
  he = new Map();
async function ge(e, t = !1) {
  if (t) return 0;
  try {
    let t = await fetch(`${e}plush/manifest.json`);
    if (!t.ok) return 0;
    let n = await t.json();
    return (
      await Promise.all(
        n.flatMap((t) =>
          [`col`, `dat`].map(async (n) => {
            let r = new Image();
            await new Promise((i, a) => {
              (r.onload = () => i()),
                (r.onerror = () => a(Error(r.src))),
                (r.src = `${e}plush/${t}_${n}.webp`);
            }),
              me.set(`${t}_${n}`, r);
          }),
        ),
      ),
      n.length
    );
  } catch {
    return me.clear(), 0;
  }
}
async function _e() {
  let e = [...he.keys()].sort(),
    t = async (e, t) => {
      let n = await fetch(`/__plush-bake?file=${e}`, {
        method: `POST`,
        body: t,
      });
      if (!n.ok) throw Error(`${e}: ${n.status}`);
    },
    n = 0;
  for (let r of e) {
    let { col: e, dat: i } = he.get(r);
    for (let [a, o] of [
      [`col`, e],
      [`dat`, i],
    ]) {
      let e = await new Promise((e) =>
        o.toBlob((t) => e(t), `image/webp`, a === `col` ? 0.9 : 0.95),
      );
      (n += e.size), await t(`${r}_${a}.webp`, e);
    }
  }
  return (
    await t(`manifest.json`, JSON.stringify(e)),
    { names: e, MB: +(n / 1e6).toFixed(2) }
  );
}
function ve(e, t, n, r, i) {
  let a = (e, t) => (
      (e.colorSpace = t ? o : ``),
      (e.anisotropy = 8),
      (e.wrapS = g),
      (e.wrapT = ee),
      (e.needsUpdate = !0),
      e
    ),
    s = me.get(`${e}_col`),
    c = me.get(`${e}_dat`);
  if (s && c) {
    let e = a(new x(c), !1);
    return { col: a(new x(s), !0), bump: e, rough: e, fur: e, furRep: i };
  }
  let l = () => {
      let e = document.createElement(`canvas`);
      (e.width = t), (e.height = n);
      let r = e.getContext(`2d`);
      return { c: e, g: r, img: r.createImageData(t, n) };
    },
    u = l(),
    d = l();
  for (let e = 0; e < n; e++)
    for (let i = 0; i < t; i++) {
      let a = r((i + 0.5) / t, 1 - (e + 0.5) / n, i, e),
        o = (e * t + i) * 4;
      (u.img.data[o] = a.c[0]),
        (u.img.data[o + 1] = a.c[1]),
        (u.img.data[o + 2] = a.c[2]),
        (u.img.data[o + 3] = 255),
        (d.img.data[o] = Math.round(Math.min(1, Math.max(0, a.h)) * 255)),
        (d.img.data[o + 1] = Math.round(a.rough * 255)),
        (d.img.data[o + 2] = Math.round(a.fur * 255)),
        (d.img.data[o + 3] = 255);
    }
  u.g.putImageData(u.img, 0, 0),
    d.g.putImageData(d.img, 0, 0),
    he.set(e, { col: u.c, dat: d.c });
  let f = a(new m(d.c), !1);
  return { col: a(new m(u.c), !0), bump: f, rough: f, fur: f, furRep: i };
}
var ye = (e, t, n) => [
    e[0] + (t[0] - e[0]) * n,
    e[1] + (t[1] - e[1]) * n,
    e[2] + (t[2] - e[2]) * n,
  ],
  F = (e, t) => [e[0] * t, e[1] * t, e[2] * t];
function I(e, t) {
  let n = 0.011,
    r = t / n - Math.floor(t / n);
  return k(r, 0.04, 0.12) * k(r, 0.66, 0.58) * k(Math.abs(e), 0.0013, 6e-4);
}
var L = 0.0012;
function be(e, t, n, r, i) {
  let { L: a, C: o } = fe(t);
  return ve(
    e,
    512,
    256,
    (e, s) => {
      let c = 0.5,
        l = 0,
        u = 0;
      if (t.rays > 1) {
        let n = e * t.rays,
          r = Math.round(n);
        if (r > 0 && r < t.rays && s > 0.14 && s < 0.9) {
          let e = ((n - r) / t.rays) * o;
          (u = Math.max(u, M(e, 0.0022))), (l = Math.max(l, I(e, s * a)));
        }
      }
      let d = Math.min((1 - s) * a, e * o, (1 - e) * o);
      s > 0.1 &&
        (l = Math.max(
          l,
          I(d - 0.0055, (1 - s) * a < Math.min(e, 1 - e) * o ? e * o : s * a),
        ));
      let f = t.root(e).lerp(t.edge(e), s),
        p = r(e, s, n - f.x, f.y);
      u = Math.max(u, p.gr ?? 0);
      let m = 0.96 + 0.06 * P(e * 30, s * 12) + 0.03 * P(e * 150, s * 60),
        h = F(p.c, m * (1 - 0.3 * u));
      return (
        (c -= 0.35 * u),
        l > 0 && ((h = ye(h, i, l)), (c += 0.2 * l)),
        {
          c: h,
          h: c,
          rough: p.rough ?? 0.92,
          fur: (1 - u) * (1 - l) * (p.fur ?? 0.8),
        }
      );
    },
    new u(o / L / 256, a / L / 256),
  );
}
function xe() {
  let e = new Uint8Array(262144),
    t = 7,
    n = () => (t = (t * 16807) % 2147483647) / 2147483647;
  for (let t = 0; t < 65536; t++) {
    let r = n() ** 0.8;
    (e[t * 4] = e[t * 4 + 1] = e[t * 4 + 2] = Math.round(r * 255)),
      (e[t * 4 + 3] = 255);
  }
  let i = new r(e, 256, 256);
  return (
    (i.wrapS = i.wrapT = ee),
    (i.magFilter = b),
    (i.minFilter = _),
    (i.generateMipmaps = !0),
    (i.needsUpdate = !0),
    i
  );
}
var Se = null,
  Ce = () => (Se ??= xe());
function we(e, t) {
  return {
    uPhase: { value: 0 },
    uAmp: { value: 0 },
    uFish: { value: new d() },
    uFishInv: { value: new d() },
    uSwX0: { value: e },
    uSwL: { value: t },
  };
}
var R = {
    dir: { value: new t(0.3, 0.85, 0.45).normalize() },
    color: { value: new p(0, 0, 0) },
    fill: { value: new p(0, 0, 0) },
    rim: { value: new p(0, 0, 0) },
  },
  Te = `
uniform float uPhase;
uniform float uAmp;
uniform mat4 uFish;
uniform mat4 uFishInv;
uniform float uSwX0;
uniform float uSwL;
// うねりは後ろほど大きく、頭は少し逆へ振る
float swS(float x) { return clamp((uSwX0 - x) / uSwL, 0.0, 1.1); }
float swZ(float x) {
  float s = swS(x);
  return uAmp * (s * s * sin(uPhase - 1.8 * s) - 0.12 * sin(uPhase + 0.4));
}
float swSlope(float x) {
  float s = swS(x);
  if (x > uSwX0 || s >= 1.1) return 0.0;
  return uAmp * (2.0 * s * sin(uPhase - 1.8 * s) - 1.8 * s * s * cos(uPhase - 1.8 * s)) * (-1.0 / uSwL);
}
`;
function Ee(e, t) {
  Object.assign(e.uniforms, t),
    (e.vertexShader = e.vertexShader
      .replace(
        `#include <common>`,
        `#include <common>
` + Te,
      )
      .replace(
        `#include <defaultnormal_vertex>`,
        `#include <defaultnormal_vertex>
      {
        vec3 swP = (uFishInv * modelMatrix * vec4(position, 1.0)).xyz;
        float a = -atan(swSlope(swP.x));
        float c = cos(a), s = sin(a);
        mat3 R = mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
        mat3 VF = mat3(viewMatrix) * mat3(uFish);
        transformedNormal = VF * (R * (transpose(VF) * transformedNormal));
      }`,
      )
      .replace(
        `#include <project_vertex>`,
        `
      vec4 swF = uFishInv * modelMatrix * vec4(transformed, 1.0);
      swF.z += swZ(swF.x);
      vec4 mvPosition = viewMatrix * (uFish * swF);
      gl_Position = projectionMatrix * mvPosition;`,
      ));
}
function De(e, t = 1) {
  (e.uniforms.uPlL = R.dir),
    (e.uniforms.uPlC = R.color),
    (e.uniforms.uPlF = R.fill),
    (e.uniforms.uPlR = R.rim),
    (e.fragmentShader = e.fragmentShader
      .replace(
        `#include <common>`,
        `#include <common>
uniform vec3 uPlL; uniform vec3 uPlC; uniform vec3 uPlF; uniform vec3 uPlR;`,
      )
      .replace(
        `#include <aomap_fragment>`,
        `{
        vec3 pl = normalize((viewMatrix * vec4(uPlL, 0.0)).xyz);
        float pw = max(0.0, (dot(normal, pl) + 0.45) / 1.45);
        float prim = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.5);
        reflectedLight.indirectDiffuse += ${t.toFixed(3)} * diffuseColor.rgb * (uPlC * pw * pw + uPlF + uPlR * prim);
      }
      #include <aomap_fragment>`,
      ));
}
var Oe = 12,
  ke = 0.0065;
function z(e, t, n = {}) {
  let r = Ce(),
    i = (i) => {
      let a = new v({
          map: e.col,
          bumpMap: i === 0 ? e.bump : null,
          bumpScale: n.bump ?? 2.2,
          roughnessMap: e.rough,
          roughness: 1,
          metalness: 0,
          sheen: n.sheen ?? 1,
          sheenRoughness: 0.42,
          sheenColor: new p(0.75, 0.75, 0.75),
          sheenColorMap: e.col,
          alphaToCoverage: i > 0,
        }),
        o = n.shellH ?? ke;
      return (
        (a.onBeforeCompile = (n) => {
          t && Ee(n, t),
            De(n),
            (n.uniforms.uK = { value: i }),
            (n.uniforms.uShellH = { value: o }),
            (n.uniforms.uFur = { value: e.fur }),
            (n.uniforms.uFurNoise = { value: r }),
            (n.uniforms.uFurRep = { value: e.furRep }),
            (n.vertexShader = n.vertexShader
              .replace(
                `#include <common>`,
                `#include <common>
uniform float uK;
uniform float uShellH;`,
              )
              .replace(
                `#include <begin_vertex>`,
                `#include <begin_vertex>
transformed += normalize(objectNormal) * uShellH * uK;`,
              )),
            (n.fragmentShader = n.fragmentShader
              .replace(
                `#include <common>`,
                `#include <common>
uniform float uK;
uniform sampler2D uFur;
uniform sampler2D uFurNoise;
uniform vec2 uFurRep;`,
              )
              .replace(
                `#include <map_fragment>`,
                `#include <map_fragment>
          {
            float fAmt = texture2D(uFur, vMapUv).b;
            ${
              i > 0
                ? `float fN = texture2D(uFurNoise, vMapUv * uFurRep).r;
            float thr = uK / max(fAmt, 1e-3);
            float fa = smoothstep(thr - 0.1, thr + 0.03, fN);
            if (fa < 0.02) discard;
            diffuseColor.a = fa;
            diffuseColor.rgb *= mix(0.8, 1.05, uK);`
                : `diffuseColor.rgb *= mix(1.0, 0.78, fAmt);`
            }
          }`,
              ));
        }),
        (a.customProgramCacheKey = () =>
          (i > 0 ? `plush-shell` : `plush-base`) + (t ? `` : `-still`)),
        a
      );
    },
    a = n.shells ?? Oe;
  return {
    base: i(0),
    shells: Array.from({ length: a }, (e, t) => i((t + 1) / a)),
  };
}
function B(e, t, n, r = 1) {
  return (
    (e.onBeforeCompile = (e) => {
      Ee(e, t), r > 0 && De(e, r);
    }),
    (e.customProgramCacheKey = () => `plush-sway-` + n),
    e
  );
}
var Ae = class {
    object = new a();
    u;
    parts = [];
    clayMat;
    clayEye;
    eyeMat;
    threadMat;
    eyes = [];
    mouth = null;
    clay = !1;
    fur = !0;
    near = !0;
    finFur = !0;
    constructor(e, t, n = 3809824) {
      let r = (this.u = we(e, t));
      (this.clayMat = B(
        new s({ color: 10132122, roughness: 0.75 }),
        r,
        `clay`,
        0,
      )),
        (this.clayEye = B(
          new s({ color: 3815994, roughness: 0.3 }),
          r,
          `clay-eye`,
          0,
        )),
        (this.eyeMat = B(
          new v({
            color: 328966,
            roughness: 0.06,
            metalness: 0,
            clearcoat: 1,
            clearcoatRoughness: 0.03,
            ior: 1.5,
          }),
          r,
          `eye`,
          0.4,
        )),
        (this.threadMat = B(
          new v({
            color: n,
            roughness: 0.7,
            sheen: 0.6,
            sheenColor: new p(0.5, 0.35, 0.33),
          }),
          r,
          `thread`,
        ));
    }
    add(e, t, n) {
      let r = new i(e.hi, t.base);
      n.add(r);
      let a = t.shells.map((t) => {
        let r = new i(e.shell ?? e.hi, t);
        return (r.renderOrder = 1), n.add(r), r;
      });
      this.parts.push({ mesh: r, shells: a, fabric: t, geo: e });
    }
    addEyes(e, n) {
      let r = n.dome / Math.sin(1),
        a = new h(r, 32, 16, 0, Math.PI * 2, 0, 1);
      for (let o of [1, -1]) {
        let s = ce(e, n.d, n.y),
          c = new t(s.n.x, s.n.y, s.n.z * o),
          l = new i(a, this.eyeMat);
        l.quaternion.setFromUnitVectors(new t(0, 1, 0), c),
          l.position
            .set(s.p.x, s.p.y, s.p.z * o)
            .addScaledVector(c, -r * Math.cos(1) - 0.002),
          this.object.add(l),
          this.eyes.push(l);
      }
    }
    addMouth(e, n, r = 0.0028) {
      let a = [];
      for (let r = 0; r <= 24; r++) {
        let i = -n.zr + (2 * n.zr * r) / 24,
          o = n.y + n.lift * (i / n.zr) ** 2,
          s = 0,
          c = 0.15;
        for (let t = 0; t < 40; t++) {
          let t = (s + c) / 2,
            n = e.sec(t);
          (Math.abs(o - n.yc) / Math.max(1e-6, n.ht)) ** (2 / e.SQ) +
            (Math.abs(i) / Math.max(1e-6, n.w)) ** (2 / e.SQ) >
          1
            ? (s = t)
            : (c = t);
        }
        a.push(new t(e.X0 - (s + c) / 2 + 0.0016, o, i));
      }
      (this.mouth = new i(new w(new S(a), 40, r, 6, !1), this.threadMat)),
        this.object.add(this.mouth);
    }
    setLook(e, t = this.fur) {
      (this.clay = e), (this.fur = t);
      for (let n of this.parts) {
        n.mesh.material = e ? this.clayMat : n.fabric.base;
        for (let r of n.shells)
          r.visible =
            !e && t && this.near && (n === this.parts[0] || this.finFur);
      }
      for (let t of this.eyes) t.material = e ? this.clayEye : this.eyeMat;
      this.mouth && (this.mouth.material = e ? this.clayEye : this.threadMat);
    }
    get isClay() {
      return this.clay;
    }
    get hasFur() {
      return this.fur;
    }
    setNear(e, t = e) {
      (e !== this.near || t !== this.finFur) &&
        ((this.near = e),
        (this.finFur = t),
        this.parts.forEach((n, r) => {
          let i = e ? n.geo.hi : n.geo.lo;
          n.mesh.geometry = i;
          for (let a of n.shells)
            (a.geometry = e ? (n.geo.shell ?? i) : i),
              (a.visible = e && (r === 0 || t) && !this.clay && this.fur);
        }),
        this.mouth && (this.mouth.visible = e));
    }
    pose(e, t) {
      (this.u.uPhase.value = e), (this.u.uAmp.value = t);
    }
    restPieces() {
      let e = this.object,
        t = {
          p: e.position.clone(),
          q: e.quaternion.clone(),
          s: e.scale.clone(),
        };
      e.position.set(0, 0, 0),
        e.quaternion.identity(),
        e.scale.set(1, 1, 1),
        e.updateMatrixWorld(!0);
      let n = new Map(),
        r = (e, t) => {
          let r = n.get(e) ?? [];
          r.push(t), n.set(e, r);
        };
      for (let e of this.parts)
        r(e.fabric.base, e.geo.lo.clone().applyMatrix4(e.mesh.matrixWorld));
      for (let e of this.eyes)
        r(this.eyeMat, e.geometry.clone().applyMatrix4(e.matrixWorld));
      return (
        e.position.copy(t.p),
        e.quaternion.copy(t.q),
        e.scale.copy(t.s),
        e.updateMatrixWorld(!0),
        [...n].map(([e, t]) => ({
          material: e,
          geo: te(
            t.map((e) => {
              for (let t of Object.keys(e.attributes))
                [`position`, `normal`, `uv`].includes(t) ||
                  e.deleteAttribute(t);
              return e;
            }),
          ),
          eye: e === this.eyeMat,
        }))
      );
    }
    syncMatrices() {
      this.object.updateMatrixWorld(!0),
        this.u.uFish.value.copy(this.object.matrixWorld),
        this.u.uFishInv.value.copy(this.object.matrixWorld).invert();
    }
  },
  je = class {
    mesh;
    sw;
    n = 0;
    constructor(t, n) {
      let r = t.restPieces(),
        i = te(
          r.map((e) => e.geo),
          !0,
        );
      (this.sw = new f(new Float32Array(n * 2), 2)),
        this.sw.setUsage(c),
        i.setAttribute(`aSw`, this.sw);
      let a = t.u,
        o = r.map(({ material: e, eye: t }) => {
          let n = t
              ? new v({
                  color: e.color,
                  roughness: e.roughness,
                  clearcoat: e.clearcoat,
                  clearcoatRoughness: e.clearcoatRoughness,
                })
              : new v({
                  map: e.map,
                  bumpMap: e.bumpMap,
                  bumpScale: e.bumpScale,
                  roughnessMap: e.roughnessMap,
                  roughness: 1,
                  sheen: e.sheen,
                  sheenRoughness: e.sheenRoughness,
                  sheenColor: e.sheenColor,
                  sheenColorMap: e.sheenColorMap,
                }),
            r = e.roughnessMap;
          return (
            (n.onBeforeCompile = (e) => {
              De(e, t ? 0.4 : 1),
                (e.uniforms.uSwX0 = a.uSwX0),
                (e.uniforms.uSwL = a.uSwL),
                (e.vertexShader = e.vertexShader
                  .replace(
                    `#include <common>`,
                    `#include <common>
            attribute vec2 aSw;
            uniform float uSwX0;
            uniform float uSwL;
            float bS(float x) { return clamp((uSwX0 - x) / uSwL, 0.0, 1.1); }`,
                  )
                  .replace(
                    `#include <beginnormal_vertex>`,
                    `#include <beginnormal_vertex>
            {
              float s = bS(position.x);
              float slope = (position.x > uSwX0 || s >= 1.1) ? 0.0 : aSw.y * (2.0 * s * sin(aSw.x - 1.8 * s) - 1.8 * s * s * cos(aSw.x - 1.8 * s)) * (-1.0 / uSwL);
              float a = -atan(slope);
              objectNormal = mat3(cos(a), 0.0, -sin(a), 0.0, 1.0, 0.0, sin(a), 0.0, cos(a)) * objectNormal;
            }`,
                  )
                  .replace(
                    `#include <begin_vertex>`,
                    `#include <begin_vertex>
            {
              float s = bS(transformed.x);
              transformed.z += aSw.y * (s * s * sin(aSw.x - 1.8 * s) - 0.12 * sin(aSw.x + 0.4));
            }`,
                  )),
                !t &&
                  r &&
                  ((e.uniforms.uFur = { value: r }),
                  (e.fragmentShader = e.fragmentShader
                    .replace(
                      `#include <common>`,
                      `#include <common>
uniform sampler2D uFur;`,
                    )
                    .replace(
                      `#include <map_fragment>`,
                      `#include <map_fragment>
diffuseColor.rgb *= mix(1.0, 0.78, texture2D(uFur, vMapUv).b);`,
                    )));
            }),
            (n.customProgramCacheKey = () =>
              t ? `plush-far-eye` : `plush-far-fabric`),
            n
          );
        });
      (this.mesh = new e(i, o, n)),
        (this.mesh.count = 0),
        (this.mesh.frustumCulled = !1),
        this.mesh.instanceMatrix.setUsage(c);
    }
    begin() {
      this.n = 0;
    }
    push(e) {
      this.n >= this.mesh.instanceMatrix.count ||
        (this.mesh.setMatrixAt(this.n, e.object.matrixWorld),
        this.sw.setXY(this.n, e.u.uPhase.value, e.u.uAmp.value),
        this.n++);
    }
    end() {
      (this.mesh.count = this.n),
        (this.mesh.instanceMatrix.needsUpdate = !0),
        (this.sw.needsUpdate = !0);
    }
  },
  V = 0.4,
  Me = 0.72,
  Ne = O([
    [0, 0.075],
    [0.08, 0.1],
    [0.18, 0.128],
    [0.3, 0.145],
    [0.4, 0.143],
    [0.5, 0.127],
    [0.6, 0.097],
    [0.67, 0.074],
    [0.72, 0.064],
  ]),
  Pe = O([
    [0, -0.085],
    [0.08, -0.115],
    [0.18, -0.146],
    [0.3, -0.163],
    [0.4, -0.158],
    [0.5, -0.137],
    [0.6, -0.1],
    [0.67, -0.075],
    [0.72, -0.064],
  ]),
  Fe = O([
    [0, 0.072],
    [0.08, 0.093],
    [0.2, 0.112],
    [0.32, 0.115],
    [0.45, 0.103],
    [0.56, 0.08],
    [0.65, 0.056],
    [0.72, 0.04],
  ]),
  Ie = 0.1,
  Le = 0.05,
  Re = 0.82,
  ze = O([
    [0.055, 0.056],
    [0.09, 0.074],
    [0.12, 0.082],
    [0.18, 0.079],
    [0.3, 0.063],
    [0.45, 0.049],
    [0.58, 0.039],
    [0.68, 0.031],
  ]),
  Be = O([
    [0.055, 0.011],
    [0.09, 0.014],
    [0.12, 0.017],
    [0.25, 0.022],
    [0.45, 0.022],
    [0.6, 0.018],
    [0.66, 0.013],
    [0.69, 0.004],
  ]),
  Ve = [0.05, 0.695],
  He = O([
    [0.035, 0],
    [0.09, 0.5],
    [0.2, 0.68],
    [0.36, 0.62],
    [0.48, 0.4],
    [0.56, 0],
  ]),
  Ue = O([
    [-0.12, 0.2],
    [-0.06, 0.222],
    [0, 0.231],
    [0.05, 0.224],
  ]),
  H = { y: -0.022, lift: 0.011, zr: 0.03 },
  U = { d: 0.118, y: 0.016, dome: 0.031, ring: 0.043 },
  W = {
    back: [106, 102, 80],
    red: [184, 55, 48],
    stripe: [58, 150, 180],
    belly: [238, 230, 216],
    ring: [196, 201, 205],
    fin: [239, 234, 223],
    threadStripe: [156, 207, 220],
    threadDark: [58, 34, 32],
  };
function We(e) {
  let t = e < Ie ? Math.sqrt(Math.max(0, 1 - (1 - e / Ie) ** 2)) : 1,
    n = Me - e,
    r = t * (n < Le ? Math.sqrt(Math.max(0, 1 - (1 - n / Le) ** 2)) : 1),
    i = Ne(e),
    a = Pe(e),
    o = e > 0.035 && e < 0.56 ? Math.max(0, He(e)) : 0;
  return { yc: (i + a) / 2, ht: ((i - a) / 2) * r, w: Fe(e) * r, belly: o };
}
var G = { X0: V, DE: Me, SQ: Re, sec: We },
  Ge = (e, t, n = !0) => A(G, e, t, n),
  Ke = (e, t) => ce(G, e, t),
  K = (e) => ae(G, e),
  qe = (e) => oe(G, e),
  q = new t(0, 0, 1);
function Je() {
  return {
    caudal: {
      root: (e) => new t(-0.255, 0.05 - 0.1 * e, 0),
      edge: j(
        [
          [0.855, 0.162],
          [0.915, 0.174],
          [0.962, 0.152],
          [0.97, 0.112],
          [0.937, 0.066],
          [0.888, 0.026],
          [0.866, 0],
          [0.888, -0.026],
          [0.937, -0.066],
          [0.97, -0.112],
          [0.962, -0.152],
          [0.915, -0.174],
          [0.855, -0.162],
        ],
        (e, n) => new t(V - e, n, 0),
      ),
      n: q,
      T: 0.024,
      rays: 8,
      ns: 72,
      nt: 30,
    },
    dorsal: {
      root: (e) => {
        let n = 0.36 + 0.155 * e;
        return new t(V - n, K(n) - 0.014, 0);
      },
      edge: j(
        [
          [0.358, 0.006],
          [0.383, 0.05],
          [0.41, 0.084],
          [0.437, 0.094],
          [0.46, 0.08],
          [0.488, 0.048],
          [0.51, 0.018],
          [0.518, 0.004],
        ],
        (e, n) => new t(V - e, K(e) + n, 0),
      ),
      n: q,
      T: 0.016,
      rays: 4,
    },
    adipose: {
      root: (e) => {
        let n = 0.585 + 0.06 * e;
        return new t(V - n, K(n) - 0.008, 0);
      },
      edge: j(
        [
          [0.585, 0.003],
          [0.598, 0.019],
          [0.618, 0.03],
          [0.638, 0.022],
          [0.648, 0.006],
        ],
        (e, n) => new t(V - e, K(e) + n, 0),
      ),
      n: q,
      T: 0.011,
      rays: 0,
      ns: 32,
      nt: 16,
    },
    anal: {
      root: (e) => {
        let n = 0.49 + 0.175 * e;
        return new t(V - n, qe(n) + 0.013, 0);
      },
      edge: j(
        [
          [0.49, -0.006],
          [0.505, -0.045],
          [0.53, -0.066],
          [0.56, -0.06],
          [0.6, -0.042],
          [0.64, -0.025],
          [0.665, -0.012],
          [0.672, -0.003],
        ],
        (e, n) => new t(V - e, qe(e) + n, 0),
      ),
      n: q,
      T: 0.015,
      rays: 6,
    },
    pect: {
      root: (e) => new t(0.006, 0.017 - 0.034 * e, 0),
      edge: j(
        [
          [-0.004, 0.02],
          [-0.04, 0.032],
          [-0.08, 0.026],
          [-0.103, 0.006],
          [-0.098, -0.014],
          [-0.07, -0.026],
          [-0.028, -0.024],
          [-0.002, -0.018],
        ],
        (e, n) => new t(e, n, 0),
      ),
      n: q,
      T: 0.012,
      rays: 4,
      ns: 44,
      nt: 22,
    },
    pelvic: {
      root: (e) => new t(0.016 - 0.032 * e, 0.004, 0),
      edge: j(
        [
          [0.016, -0.004],
          [0.012, -0.036],
          [-0.008, -0.062],
          [-0.034, -0.068],
          [-0.044, -0.05],
          [-0.034, -0.02],
          [-0.018, -0.002],
        ],
        (e, n) => new t(e, n, 0),
      ),
      n: q,
      T: 0.01,
      rays: 3,
      ns: 40,
      nt: 20,
    },
  };
}
function Ye() {
  let e = 2048,
    t = Array.from({ length: e }, (t, n) => {
      let r = ((n + 0.5) / e) * Me,
        i = We(r),
        a = r > Ve[0] && r < Ve[1],
        o = a ? Math.max(0, Be(r)) : 0,
        s = r - Ve[0],
        c = Ve[1] - r,
        l = 0.012;
      return (
        a && s < l && (o *= Math.sqrt(Math.max(0, 1 - (1 - s / l) ** 2))),
        a && c < l && (o *= Math.sqrt(Math.max(0, 1 - (1 - c / l) ** 2))),
        {
          d: r,
          s: i,
          sy: ze(Math.min(Math.max(r, 0.055), 0.68)),
          sw: o,
          gr: (i.ht + i.w) / 2,
        }
      );
    }),
    n = Ke(U.d, U.y).p;
  return ve(
    `tetra_body`,
    e,
    1024,
    (e, r, i) => {
      let { d: a, s: o, sy: s, sw: c, gr: l } = t[i],
        u = r * Math.PI * 2,
        d = Ge(a, u, !1),
        f = d.y,
        p = Math.min(u, Math.PI * 2 - u),
        m = Math.abs(u - Math.PI),
        h,
        g = 0.92,
        _ = 1,
        v = 0.5,
        y = 0,
        b = W.threadDark,
        x = 0,
        S = (e, t = 0.0022) => (x = Math.max(x, M(e, t))),
        C = o.belly > 0.02 && m < o.belly;
      o.belly > 0.02 ? S((m - o.belly) * l) : S(m * l), S(p * l);
      let w = c > 0 && Math.abs(f - s) < c;
      if (
        ((h = C
          ? W.belly
          : w
            ? W.stripe
            : (c > 0 ? f < s : f < (K(a) + qe(a)) / 2 + 0.03)
              ? W.red
              : W.back),
        !C && !w && c === 0 && a > 0.6 && (h = f < ze(0.68) ? W.red : W.back),
        !C && !w && c === 0 && a < 0.06 && (h = f < ze(0.055) ? W.red : W.back),
        c > 0 && (S(Math.abs(Math.abs(f - s) - c), 0.0016), w))
      ) {
        (g = 0.42), (_ = 0);
        let e = I(Math.abs(f - s) - (c - 0.0042), a);
        c > 0.009 && e > y && ((y = e), (b = W.threadStripe)),
          (v += 0.03 * Math.sin(f * 2600));
      }
      if (
        (c === 0 &&
          !C &&
          (a > 0.6 || a < 0.06) &&
          S(Math.abs(f - ze(a > 0.3 ? 0.68 : 0.055)), 0.0016),
        !C &&
          !w &&
          f < (c > 0 ? s - c - 0.006 : 0.04) &&
          f > o.yc - o.ht * 0.82)
      ) {
        let e = a - Ue(f);
        S(e, 0.0018);
        let t = I(e, f);
        t > y && ((y = t), (b = W.threadDark));
      }
      let T = Math.hypot(d.x - n.x, d.y - n.y, Math.abs(d.z) - n.z);
      if (
        (T < U.ring && ((h = W.ring), (_ = 0.35), (g = 0.95)),
        S(T - U.ring, 0.0016),
        T < U.ring)
      ) {
        let e = Math.atan2(d.y - n.y, d.x - n.x) * (U.ring - 0.005),
          t = I(T - (U.ring - 0.0045), e);
        t > y && ((y = t), (b = [154, 160, 166]));
      }
      if (a < 0.08 && Math.abs(d.z) < H.zr + 0.008) {
        let e = H.y + H.lift * Math.min(1, (d.z / H.zr) ** 2);
        _ *= k(Math.abs(f - e), 0.003, 0.009);
      }
      let ee = 0.96 + 0.06 * P(a * 60, u * 9) + 0.03 * P(a * 300, u * 45),
        E = F(h, ee);
      return (
        (E = F(E, 1 - 0.32 * x)),
        (v -= 0.38 * x),
        (_ *= 1 - x),
        y > 0 &&
          ((E = ye(E, b, y)),
          (v += 0.22 * y),
          (_ *= 1 - y),
          (g += (0.55 - g) * y)),
        { c: E, h: v, rough: g, fur: _ }
      );
    },
    new u(Me / L / 256, 0.9 / L / 256),
  );
}
function Xe(e, t, n = 0) {
  let { L: r } = fe(t);
  return be(
    e,
    t,
    V,
    (e, t) => {
      if (n <= 0) return { c: W.fin };
      let i = n * (0.75 + 0.5 * Math.abs(e - 0.5));
      return { c: t < i ? W.red : W.fin, gr: M((t - i) * r, 0.0018) };
    },
    [201, 191, 174],
  );
}
function Ze() {
  let e = Je(),
    t = (e, t, n = 0) => ({
      geo: { hi: pe(t), lo: pe(t, 0.35) },
      tex: Xe(`tetra_${e}`, t, n),
    });
  return {
    body: { geo: { hi: de(G), lo: de(G, 48, 36) }, tex: Ye() },
    caudal: t(`caudal`, e.caudal, 0.2),
    dorsal: t(`dorsal`, e.dorsal),
    adipose: t(`adipose`, e.adipose),
    anal: t(`anal`, e.anal),
    pect: t(`pect`, e.pect),
    pelvic: t(`pelvic`, e.pelvic),
  };
}
var Qe = null,
  $e = new C().setFromAxisAngle(new t(0, 0, 1), 0.2),
  et = () => (Qe ??= Ze()),
  tt = { shells: 0 },
  nt = class extends Ae {
    pects = [];
    pelvics = [];
    pectMin = 0.2;
    constructor() {
      super(0.3, 0.87);
      let e = et(),
        n = this.u;
      this.add(e.body.geo, z(e.body.tex, n, tt), this.object);
      for (let t of [e.caudal, e.dorsal, e.adipose, e.anal])
        this.add(t.geo, z(t.tex, n, tt), this.object);
      let r = z(e.pect.tex, n, tt),
        i = z(e.pelvic.tex, n, tt);
      for (let n of [1, -1]) {
        let a = Ke(0.245, -0.045),
          o = new l();
        o.position
          .set(a.p.x, a.p.y, a.p.z * n)
          .addScaledVector(new t(a.n.x, a.n.y, a.n.z * n), -0.008),
          this.object.add(o),
          this.add(e.pect.geo, r, o),
          this.pects.push({ pivot: o, side: n }),
          n === 1 && (this.pectMin = ue(G, e.pect.geo.hi, o.position, $e));
        let s = Ke(0.37, qe(0.37) + 0.032),
          c = new l();
        c.position
          .set(s.p.x, s.p.y, s.p.z * n)
          .addScaledVector(new t(s.n.x, s.n.y, s.n.z * n), -0.007),
          this.object.add(c),
          this.add(e.pelvic.geo, i, c),
          this.pelvics.push({ pivot: c, side: n });
      }
      this.addEyes(G, U),
        this.addMouth(G, H),
        this.setLook(!1),
        this.fins(0, 0);
    }
    fins(e, n) {
      let r = Math.sin(e * 3.4);
      for (let { pivot: e, side: i } of this.pects) {
        let a = this.pectMin + 0.03 + 0.3 * (0.5 + 0.5 * r) * n;
        e.quaternion.setFromAxisAngle(new t(0, 1, 0), a * i).multiply($e);
      }
      for (let { pivot: r, side: i } of this.pelvics) {
        let a = 0.5 + 0.08 * Math.sin(e * 3.4 + 1) * n;
        r.quaternion
          .setFromAxisAngle(new t(1, 0, 0), -a * i)
          .multiply(new C().setFromAxisAngle(new t(0, 0, 1), -0.25));
      }
    }
    update(e, t) {
      this.pose(e * 5, 0.055 * t), this.fins(e, t);
    }
  },
  rt = 0.45,
  it = 0.78,
  at = O([
    [0, 0.07],
    [0.05, 0.13],
    [0.1, 0.19],
    [0.17, 0.24],
    [0.25, 0.28],
    [0.35, 0.31],
    [0.45, 0.32],
    [0.55, 0.305],
    [0.65, 0.265],
    [0.72, 0.2],
    [0.76, 0.14],
    [0.78, 0.11],
  ]),
  ot = O([
    [0, -0.07],
    [0.05, -0.11],
    [0.1, -0.16],
    [0.17, -0.21],
    [0.25, -0.25],
    [0.35, -0.285],
    [0.45, -0.3],
    [0.55, -0.29],
    [0.65, -0.25],
    [0.72, -0.19],
    [0.76, -0.13],
    [0.78, -0.105],
  ]),
  st = O([
    [0, 0.06],
    [0.08, 0.085],
    [0.18, 0.1],
    [0.3, 0.1],
    [0.45, 0.088],
    [0.6, 0.068],
    [0.7, 0.05],
    [0.78, 0.034],
  ]),
  ct = 0.09,
  lt = 0.04,
  ut = 1.2,
  dt = O([
    [-0.2, 0.18],
    [-0.1, 0.215],
    [0, 0.228],
    [0.1, 0.22],
    [0.17, 0.2],
  ]),
  J = { y: -0.008, lift: 0.008, zr: 0.022 },
  Y = { d: 0.13, y: 0.075, dome: 0.028, ring: 0.042 },
  ft = {
    turq: {
      base: [150, 64, 47],
      stripe: [58, 142, 142],
      stripeThread: [140, 192, 186],
      edge: [180, 210, 220],
      ring: [214, 162, 88],
      finThread: [216, 176, 152],
      pect: [230, 194, 174],
    },
    blue: {
      base: [68, 103, 154],
      stripe: null,
      stripeThread: [156, 196, 234],
      edge: [156, 196, 230],
      ring: [200, 85, 52],
      finThread: [168, 200, 232],
      pect: [184, 204, 226],
    },
  },
  pt = [42, 28, 26];
function mt(e) {
  let t = re(e, ct) * re(it - e, lt),
    n = at(e),
    r = ot(e);
  return { yc: (n + r) / 2, ht: ((n - r) / 2) * t, w: st(e) * t, belly: 0 };
}
var X = { X0: rt, DE: it, SQ: ut, sec: mt },
  ht = (e, t, n = !0) => A(X, e, t, n),
  gt = (e, t) => ce(X, e, t),
  _t = (e) => ae(X, e),
  vt = (e) => oe(X, e),
  Z = new t(0, 0, 1);
function yt() {
  let e = (e, n) => new t(rt - e, n, 0);
  return {
    dorsal: {
      root: (t) => {
        let n = 0.16 + 0.62 * t;
        return e(n, _t(n) - 0.02);
      },
      edge: j(
        [
          [0.16, 0.236],
          [0.2, 0.3],
          [0.3, 0.38],
          [0.4, 0.415],
          [0.5, 0.42],
          [0.6, 0.405],
          [0.7, 0.36],
          [0.78, 0.29],
          [0.84, 0.21],
          [0.87, 0.13],
          [0.86, 0.095],
        ],
        e,
      ),
      n: Z,
      T: 0.028,
      rays: 10,
      ns: 84,
      nt: 26,
    },
    anal: {
      root: (t) => {
        let n = 0.24 + 0.54 * t;
        return e(n, vt(n) + 0.02);
      },
      edge: j(
        [
          [0.24, -0.248],
          [0.3, -0.33],
          [0.4, -0.38],
          [0.5, -0.405],
          [0.6, -0.395],
          [0.7, -0.345],
          [0.78, -0.27],
          [0.84, -0.19],
          [0.87, -0.11],
          [0.86, -0.085],
        ],
        e,
      ),
      n: Z,
      T: 0.028,
      rays: 9,
      ns: 76,
      nt: 26,
    },
    caudal: {
      root: (t) => e(0.74, 0.08 - 0.16 * t),
      edge: j(
        [
          [0.86, 0.13],
          [0.93, 0.16],
          [0.985, 0.12],
          [1, 0.04],
          [1, -0.04],
          [0.985, -0.12],
          [0.93, -0.16],
          [0.86, -0.13],
        ],
        e,
      ),
      n: Z,
      T: 0.024,
      rays: 8,
      ns: 64,
      nt: 26,
    },
    pect: {
      root: (e) => new t(0.005, 0.016 - 0.032 * e, 0),
      edge: j(
        [
          [-0.004, 0.018],
          [-0.035, 0.03],
          [-0.065, 0.022],
          [-0.078, 0],
          [-0.068, -0.02],
          [-0.035, -0.026],
          [-0.004, -0.016],
        ],
        (e, n) => new t(e, n, 0),
      ),
      n: Z,
      T: 0.01,
      rays: 4,
      ns: 40,
      nt: 18,
    },
    pelvic: {
      root: (e) => new t(0.012 - 0.024 * e, 0.004, 0),
      edge: j(
        [
          [0.012, -0.004],
          [0.006, -0.05],
          [-0.02, -0.11],
          [-0.05, -0.16],
          [-0.066, -0.166],
          [-0.052, -0.12],
          [-0.026, -0.06],
          [-0.012, -0.004],
        ],
        (e, n) => new t(e, n, 0),
      ),
      n: Z,
      T: 0.009,
      rays: 2,
      ns: 40,
      nt: 22,
    },
  };
}
var bt = 0.075;
function xt(e, t) {
  let n = (t + 0.02 * Math.sin(e * 30) + 0.01 * Math.sin(e * 71 + 1)) / bt,
    r = n - Math.floor(n);
  return {
    inS: r > 0.55 && r < 0.85,
    edge: Math.min(Math.abs(r - 0.55), Math.abs(r - 0.85)) * bt,
    f: r,
  };
}
function St(e, t) {
  let n = 2048,
    r = Array.from({ length: n }, (e, t) => {
      let r = ((t + 0.5) / n) * it,
        i = mt(r);
      return { d: r, s: i, gr: (i.ht + i.w) / 2 };
    }),
    i = gt(Y.d, Y.y).p;
  return ve(
    e,
    n,
    1024,
    (e, n, a) => {
      let { d: o, gr: s } = r[a],
        c = n * Math.PI * 2,
        l = ht(o, c, !1),
        u = l.y,
        d = Math.min(c, Math.PI * 2 - c),
        f = Math.abs(c - Math.PI),
        p = t.base,
        m = 0.92,
        h = 1,
        g = 0.5,
        _ = 0,
        v = pt,
        y = 0,
        b = (e, t = 0.0022) => (y = Math.max(y, M(e, t)));
      if ((b(d * s), b(f * s), o > 0.04 && d * s > 0.012 && f * s > 0.012)) {
        let e = xt(o, u);
        if (t.stripe) {
          if (e.inS) {
            (p = t.stripe),
              (m = 0.45),
              (h = 0),
              (g += 0.03 * Math.sin(u * 2600));
            let n = I(e.edge - 0.004, o);
            n > _ && ((_ = n), (v = t.stripeThread));
          }
          b(e.edge, 0.0016);
        } else {
          let n = (e.f - 0.7) * bt;
          b(n, 0.0018);
          let r = I(n, o);
          r > _ && ((_ = r), (v = t.stripeThread));
        }
      }
      if (u < 0.17 && u > -0.2) {
        let e = o - dt(u);
        b(e, 0.0018);
        let t = I(e, u);
        t > _ && ((_ = t), (v = pt));
      }
      let x = Math.hypot(l.x - i.x, l.y - i.y, Math.abs(l.z) - i.z);
      if (
        (x < Y.ring && ((p = t.ring), (h = 0.35), (m = 0.95), (_ = 0), (y = 0)),
        b(x - Y.ring, 0.0016),
        x < Y.ring)
      ) {
        let e = I(
          x - (Y.ring - 0.0045),
          Math.atan2(l.y - i.y, l.x - i.x) * (Y.ring - 0.005),
        );
        e > _ && ((_ = e), (v = F(t.ring, 0.75)));
      }
      if (o < 0.08 && Math.abs(l.z) < J.zr + 0.008) {
        let e = J.y + J.lift * Math.min(1, (l.z / J.zr) ** 2);
        h *= k(Math.abs(u - e), 0.003, 0.009);
      }
      let S = 0.96 + 0.06 * P(o * 60, c * 9) + 0.03 * P(o * 300, c * 45),
        C = F(p, S * (1 - 0.32 * y));
      return (
        (g -= 0.38 * y),
        (h *= 1 - y),
        _ > 0 &&
          ((C = ye(C, v, _)),
          (g += 0.22 * _),
          (h *= 1 - _),
          (m += (0.55 - m) * _)),
        { c: C, h: g, rough: m, fur: h }
      );
    },
    new u(it / L / 256, 1.2 / L / 256),
  );
}
function Ct(e, t, n, r = 0.86) {
  let { L: i } = fe(t);
  return be(
    e,
    t,
    rt,
    (e, t, a, o) => {
      if (t > r) return { c: n.edge, gr: M((t - r) * i, 0.0018), fur: 0.5 };
      let s = M((t - r) * i, 0.0018);
      if (n.stripe && t > 0.12) {
        let e = xt(a, o);
        return e.inS
          ? {
              c: n.stripe,
              gr: Math.max(s, M(e.edge, 0.0016)),
              rough: 0.45,
              fur: 0,
            }
          : { c: n.base, gr: Math.max(s, M(e.edge, 0.0016)) };
      }
      return { c: n.base, gr: s };
    },
    n.finThread,
  );
}
function wt(e) {
  let t = ft[e],
    n = yt(),
    r = (e) => ({ hi: pe(e), lo: pe(e, 0.35) });
  return {
    body: {
      geo: { hi: de(X), lo: de(X, 48, 40) },
      tex: St(`discus_${e}_body`, t),
    },
    dorsal: { geo: r(n.dorsal), tex: Ct(`discus_${e}_dorsal`, n.dorsal, t) },
    anal: { geo: r(n.anal), tex: Ct(`discus_${e}_anal`, n.anal, t) },
    caudal: {
      geo: r(n.caudal),
      tex: Ct(`discus_${e}_caudal`, n.caudal, t, 0.88),
    },
    pelvic: {
      geo: r(n.pelvic),
      tex: Ct(`discus_${e}_pelvic`, n.pelvic, t, 0.8),
    },
    pect: {
      geo: r(n.pect),
      tex: be(
        `discus_${e}_pect`,
        n.pect,
        rt,
        () => ({ c: t.pect, fur: 0.4 }),
        t.finThread,
      ),
    },
  };
}
var Tt = {},
  Et = new C().setFromAxisAngle(new t(0, 0, 1), 0.1),
  Dt = { shells: 0 },
  Ot = class extends Ae {
    strain;
    pects = [];
    pelvics = [];
    pectMin = 0.3;
    constructor(e = `turq`) {
      super(-0.10000000000000003, 0.45), (this.strain = e);
      let n = (Tt[e] ??= wt(e)),
        r = this.u;
      this.add(n.body.geo, z(n.body.tex, r, Dt), this.object);
      for (let e of [n.dorsal, n.anal, n.caudal])
        this.add(e.geo, z(e.tex, r, Dt), this.object);
      let i = z(n.pect.tex, r, Dt),
        a = z(n.pelvic.tex, r, Dt);
      for (let e of [1, -1]) {
        let r = gt(0.27, -0.03),
          o = new l();
        o.position
          .set(r.p.x, r.p.y, r.p.z * e)
          .addScaledVector(new t(r.n.x, r.n.y, r.n.z * e), -0.006),
          this.object.add(o),
          this.add(n.pect.geo, i, o),
          this.pects.push({ pivot: o, side: e }),
          e === 1 && (this.pectMin = ue(X, n.pect.geo.hi, o.position, Et));
        let s = gt(0.2, vt(0.2) + 0.03),
          c = new l();
        c.position
          .set(s.p.x, s.p.y, s.p.z * e)
          .addScaledVector(new t(s.n.x, s.n.y, s.n.z * e), -0.006),
          this.object.add(c),
          this.add(n.pelvic.geo, a, c),
          this.pelvics.push({ pivot: c, side: e });
      }
      this.addEyes(X, Y),
        this.addMouth(X, J, 0.0025),
        this.setLook(!1),
        this.fins(0, 0);
    }
    fins(e, n) {
      let r = Math.sin(e * 7.5);
      for (let { pivot: e, side: i } of this.pects) {
        let a = this.pectMin + 0.03 + (0.2 + 0.1 * n) * (0.5 + 0.5 * r);
        e.quaternion.setFromAxisAngle(new t(0, 1, 0), a * i).multiply(Et);
      }
      for (let { pivot: r, side: i } of this.pelvics) {
        let a = 0.32 + 0.06 * Math.sin(e * 1.7 + i);
        r.quaternion
          .setFromAxisAngle(new t(1, 0, 0), -a * i)
          .multiply(new C().setFromAxisAngle(new t(0, 0, 1), -0.2 - 0.06 * n));
      }
    }
    update(e, t) {
      this.pose(e * 3, 0.04 * t), this.fins(e, t);
    }
  },
  kt = { sense0: 0.12, grow: 0.08, senseMax: 0.8, maxClaims: 3, crowd: 0.05 },
  At = { sense0: 0.2, grow: 0.06, senseMax: 0.6, maxClaims: 1, crowd: 0.1 },
  Q = () => new t(),
  jt = new t(0, 1, 0),
  $ = (e, t) => e + Math.random() * (t - e);
function Mt(e, t, r) {
  let i = e.x,
    a = e.z,
    o = Math.hypot(i, a);
  o < 0.2 && ((i = r.x), (a = r.z), (o = Math.hypot(i, a) || 1));
  let s = n.clamp(Math.atan2(e.y, Math.hypot(e.x, e.z)), -t, t);
  return e.set((i / o) * Math.cos(s), Math.sin(s), (a / o) * Math.cos(s));
}
var Nt = Q(),
  Pt = Q(),
  Ft = class {
    toy;
    len;
    floor;
    food;
    pos = Q();
    dir = new t(1, 0, 0);
    speed = 0;
    bank = 0;
    tail = Math.random() * 10;
    seed = Math.random() * 100;
    envK = 0;
    target = null;
    lookT = 0;
    biteCd = 0;
    others = [];
    constructor(e, t, n, r) {
      (this.toy = e),
        (this.len = t),
        (this.floor = n),
        (this.food = r),
        e.object.scale.setScalar(t);
    }
    mouth(e) {
      return this.pos.clone().addScaledVector(this.dir, e * this.len);
    }
    claim(e) {
      this.target && !this.target.gone && this.target.claims--,
        (this.target = e),
        e && e.claims++;
    }
    seek(e, t, n) {
      if (
        (this.target?.gone && this.claim(null),
        (this.lookT -= e),
        (this.biteCd -= e),
        this.food.count === 0 || this.lookT > 0)
      )
        return;
      this.lookT = $(0.2, 0.5);
      let r = this.mouth(n),
        i = this.food.nearest(r, t, this.target),
        a = this.target ? this.target.pos.distanceTo(r) : 1 / 0;
      i && i.pos.distanceTo(r) < a * 0.7 && this.claim(i);
    }
    tryBite(e, t, n) {
      let r = this.target;
      return !r ||
        this.biteCd > 0 ||
        this.mouth(e).distanceTo(r.pos) > t * this.len + r.r
        ? !1
        : ((this.biteCd = n),
          this.food.bite(r) ? ((this.target = null), !0) : !1);
    }
    get half() {
      return 0.5 * this.len;
    }
    envPush(e) {
      let { w: t, d: n, water: r } = D,
        i = this.half,
        a = 0.06 + 1.2 * i,
        o = 0,
        s = (t, n, r, i) => {
          let s = Math.max(0, 1 - t / a);
          (o = Math.max(o, s)),
            (e.x += n * s * s * 3),
            (e.y += r * s * s * 3),
            (e.z += i * s * s * 3);
        };
      s(this.pos.x + t / 2 - i, 1, 0, 0),
        s(t / 2 - this.pos.x - i, -1, 0, 0),
        s(this.pos.z + n / 2 - 0.2 * i, 0, 0, 1),
        s(n / 2 - this.pos.z - 0.2 * i, 0, 0, -1),
        s(r - this.pos.y - 0.02 - 0.3 * i, 0, -1, 0);
      let c = this.floor(this.pos.x, this.pos.z);
      for (let e of [0.25, 0.5, 0.8, 1.2]) {
        let t = e * (0.05 + 2 * i);
        c = Math.max(
          c,
          this.floor(this.pos.x + this.dir.x * t, this.pos.z + this.dir.z * t) -
            0.25 * t,
        );
      }
      let l = this.pos.y - c - 0.01 - 0.26 * i,
        u = Math.max(0, 1 - l / (0.04 + 1.2 * i));
      if (((o = Math.max(o, u)), (e.y += u * u * 6), u > 0)) {
        let t = 0.03,
          n =
            (this.floor(this.pos.x + t, this.pos.z) -
              this.floor(this.pos.x - t, this.pos.z)) /
            (2 * t),
          r =
            (this.floor(this.pos.x, this.pos.z + t) -
              this.floor(this.pos.x, this.pos.z - t)) /
            (2 * t),
          i = Math.hypot(n, r);
        i > 0.4 &&
          ((e.x -= (n / i) * u * u * 5 * Math.min(1, i / 2)),
          (e.z -= (r / i) * u * u * 5 * Math.min(1, i / 2)));
      }
      this.envK = Math.min(1, o);
    }
    turn(e, t, r, i = 0.5) {
      Mt(e, i, this.dir);
      let a = this.dir.angleTo(e),
        o = this.dir.x,
        s = this.dir.z;
      if (a > 1e-4) {
        let n = Q().crossVectors(this.dir, e);
        n.lengthSq() < 1e-6 && n.copy(jt),
          this.dir.applyAxisAngle(n.normalize(), Math.min(a, t)).normalize();
      }
      Mt(this.dir, i, this.dir);
      let c = (s * this.dir.x - o * this.dir.z) / Math.max(r, 1e-4);
      this.bank +=
        (n.clamp(-c * 0.35, -0.45, 0.45) - this.bank) * Math.min(1, r * 4);
    }
    move(e) {
      let t = this.half,
        n = this.dir.clone().multiplyScalar(this.speed * e),
        r = 0.01 + 0.26 * t,
        i = this.floor(this.pos.x, this.pos.z) + r,
        a = (e) => {
          let t = this.floor(this.pos.x + e.x, this.pos.z + e.z) + r;
          return t > this.pos.y + e.y + 0.002 && t > i;
        };
      if (a(n)) {
        let t = 0.02,
          r =
            this.floor(this.pos.x + t, this.pos.z) -
            this.floor(this.pos.x - t, this.pos.z),
          i =
            this.floor(this.pos.x, this.pos.z + t) -
            this.floor(this.pos.x, this.pos.z - t),
          o = Math.hypot(r, i);
        if (o > 1e-6) {
          let e = (n.x * r + n.z * i) / o;
          e > 0 && ((n.x -= (e * r) / o), (n.z -= (e * i) / o));
        }
        a(n) && ((n.x = n.z = 0), (this.speed *= 1 - Math.min(1, e * 2)));
      }
      this.pos.add(n), this.clamp(e);
    }
    clamp(e) {
      let { w: t, d: r, water: i } = D,
        a = this.half;
      (this.pos.x = n.clamp(this.pos.x, -t / 2 + a, t / 2 - a)),
        (this.pos.z = n.clamp(
          this.pos.z,
          -r / 2 + 0.25 * a + 0.01,
          r / 2 - 0.25 * a - 0.01,
        ));
      let o = 0.01 + 0.26 * a,
        s = this.floor(this.pos.x, this.pos.z) + o;
      this.pos.y < s &&
        (this.pos.y = Math.max(
          s - 0.6 * o,
          this.pos.y + (s - this.pos.y) * Math.min(1, e * 4),
        )),
        (this.pos.y = Math.min(this.pos.y, i - 0.02 - 0.3 * a));
    }
    place(e) {
      let t = this.toy.object;
      t.position.copy(this.pos),
        (t.position.y += e),
        (t.rotation.order = `YZX`),
        t.rotation.set(
          this.bank,
          Math.atan2(-this.dir.z, this.dir.x),
          Math.asin(n.clamp(this.dir.y, -1, 1)) * 0.85,
        );
    }
  },
  It = class {
    floor;
    c = new t(0, 0.38 * E.hs, 0);
    goal = new t(0, 0.38 * E.hs, 0);
    t = 0;
    constructor(e) {
      this.floor = e;
    }
    update(e) {
      if (((this.t -= e), this.t <= 0)) {
        let e = E.hs,
          t = (0.55 / 1.8) * D.w;
        this.goal.set($(-t, t), 0, $(-0.1, 0.1) * Math.min(1, D.d / 0.62)),
          (this.goal.y = Math.min(
            D.water - 0.06,
            Math.max(
              this.floor(this.goal.x, this.goal.z) + 0.12 * e,
              $(0.3, 0.58) * e,
            ),
          )),
          (this.t = $(20, 35));
      }
      this.c.lerp(this.goal, Math.min(1, e * 0.08));
    }
  },
  Lt = class e extends Ft {
    school;
    goal = Q();
    goalT = 0;
    nextBurst = Math.random();
    age = 9;
    peak = 0;
    burstDir = new t(1, 0, 0);
    amp = 0.01;
    constructor(e, t, n, r, i = new nt()) {
      super(i, e, t, n),
        (this.school = r),
        this.pickGoal(),
        this.pos.copy(this.goal),
        this.dir
          .set(Math.random() - 0.5, 0, (Math.random() - 0.5) * 0.4)
          .normalize(),
        this.burstDir.copy(this.dir),
        this.pickGoal();
    }
    pickGoal() {
      this.goal.set(
        this.school.c.x + $(-0.3, 0.3),
        this.school.c.y + $(-0.1, 0.1),
        this.school.c.z + $(-0.12, 0.12),
      ),
        (this.goal.x = n.clamp(this.goal.x, -D.w / 2 + 0.1, D.w / 2 - 0.1)),
        (this.goal.z = n.clamp(this.goal.z, -D.d / 2 + 0.07, D.d / 2 - 0.07)),
        (this.goal.y = n.clamp(
          this.goal.y,
          this.floor(this.goal.x, this.goal.z) + 0.04,
          D.water - 0.06,
        )),
        (this.goalT = $(4, 9));
    }
    desire() {
      let t = !!this.target,
        n = t
          ? this.target.pos.clone().sub(this.mouth(0.4))
          : this.goal.clone().sub(this.pos),
        r = n.length();
      n.divideScalar(Math.max(r, 1e-4)).multiplyScalar(
        t ? 1.8 : Math.min(1, 0.3 + r * 3),
      );
      let i = Q(),
        a = Q(),
        o = 0;
      for (let n of this.others) {
        if (n === this) continue;
        let r = this.pos.clone().sub(n.pos),
          s = r.length(),
          c = n instanceof e,
          l = c ? 3 * this.len : 0.6 * (this.len + n.len) + 0.06;
        s < l &&
          s > 1e-4 &&
          i.addScaledVector(
            r.divideScalar(s),
            ((l - s) / l) * (c ? (t ? 0.5 : 1.2) : 3),
          ),
          c && s < 6 * this.len && (a.add(n.dir), o++);
      }
      return (
        o > 0 && !t && n.addScaledVector(a.normalize(), 0.25),
        n.add(i),
        this.envPush(n),
        n.normalize()
      );
    }
    update(e, t) {
      (this.goalT -= e),
        (this.goalT <= 0 || this.goal.distanceTo(this.pos) < 0.05) &&
          this.pickGoal(),
        this.seek(e, kt, 0.4);
      let r = this.desire(),
        i = this.target ? this.target.pos.distanceTo(this.mouth(0.4)) : 1 / 0;
      if (((this.nextBurst -= e), (this.age += e), this.nextBurst <= 0)) {
        let e = n.degToRad(
            this.envK > 0.6 ? 70 : this.envK > 0.25 || this.target ? 45 : 25,
          ),
          t = this.dir.clone(),
          a = Mt(r.clone(), 0.45, this.dir),
          o = t.angleTo(a);
        if (o > 1e-4) {
          let n = Q().crossVectors(t, a);
          n.lengthSq() < 1e-6 && n.copy(jt),
            t.applyAxisAngle(n.normalize(), Math.min(o, e));
        }
        t.applyAxisAngle(
          jt,
          n.degToRad(9) * (Math.random() + Math.random() - 1) * 1.2,
        ),
          this.burstDir.copy(t).normalize(),
          (this.peak =
            this.len *
            (Math.random() < 0.06
              ? 3
              : Math.exp($(Math.log(1.2), Math.log(2.6))))),
          (this.age = 0),
          (this.nextBurst = Math.min(
            1.5,
            0.4 + 0.23 * -Math.log(1 - Math.random() * 0.98),
          )),
          this.target &&
            ((this.nextBurst = $(0.25, 0.55)),
            (this.peak = this.len * n.clamp(i / (2 * this.len), 0.5, 2.4)));
      }
      this.age < 0.16
        ? (this.turn(this.burstDir.clone(), 6 * e, e, 0.45),
          (this.speed += (this.peak - this.speed) * Math.min(1, e / 0.045)))
        : ((this.speed *= Math.exp(-e / 0.24)),
          (this.speed = Math.max(this.speed, this.len * 0.12)),
          this.turn(
            r.clone(),
            (0.12 + 1.6 * this.envK * this.envK) * e,
            e,
            0.45,
          )),
        (this.tryBite(0.4, 0.35, 0.3) || this.biteCd > 0.25) &&
          (this.speed = Math.max(this.speed, this.len * 0.6));
      let a = this.age < 0.26 ? 1 : Math.exp(-(this.age - 0.26) / 0.15);
      (this.amp += (0.012 + 0.11 * a - this.amp) * Math.min(1, e * 20)),
        (this.tail += e * Math.PI * 2 * (2 + 6 * a)),
        this.move(e),
        this.place(0),
        this.toy.pose(this.tail, this.amp),
        this.toy.fins(t + this.seed, 0.4 + 0.6 * a);
    }
  },
  Rt = class e extends Ft {
    goal = Q();
    goalT = 0;
    hover = !1;
    constructor(e, t, n, r, i, a = new Ot(e)) {
      super(a, t, r, i),
        this.pos.set(n, 0.42, $(-0.08, 0.08)),
        this.dir.set(-Math.sign(n) || 1, 0, 0.2).normalize(),
        this.pickGoal();
    }
    pickGoal() {
      let { w: e, water: t } = D;
      this.hover = Math.random() < 0.45;
      for (let n = 0; n < 40; n++) {
        let n = Math.max(0.02, e / 2 - 0.25 * E.k),
          r = Math.min(0.12, D.d / 2 - 0.06);
        this.goal.set($(-n, n), 0, $(-r, r));
        let i = this.floor(this.goal.x, this.goal.z) + 0.05 + 0.35 * this.len,
          a = t - 0.06 - 0.4 * this.len;
        if (!(i > a)) {
          this.goal.y = $(i, a);
          break;
        }
      }
      this.goalT = this.hover ? $(5, 12) : $(8, 14);
    }
    update(r, i) {
      (this.goalT -= r),
        (this.goalT <= 0 ||
          (!this.hover && this.goal.distanceTo(this.pos) < 0.1)) &&
          this.pickGoal(),
        this.seek(r, At, 0.45);
      let a = this.target
          ? this.target.pos.distanceTo(this.mouth(0.45))
          : 1 / 0,
        o = this.target
          ? this.target.pos
              .clone()
              .sub(this.mouth(0.45))
              .normalize()
              .multiplyScalar(2)
          : this.hover
            ? new t(Math.sign(this.dir.x) || 1, 0, 0)
            : this.goal.clone().sub(this.pos).normalize();
      for (let t of this.others) {
        if (t === this) continue;
        let n = this.pos.clone().sub(t.pos),
          r = n.length(),
          i =
            t instanceof e
              ? 0.6 * (this.len + t.len) + 0.12
              : 0.55 * this.len + 0.04;
        r < i &&
          r > 1e-4 &&
          o.addScaledVector(n.divideScalar(r), ((i - r) / i) * 3);
      }
      this.envPush(o),
        o.normalize(),
        this.turn(o, (this.target ? 1 : 0.5) * r, r, 0.35);
      let s = this.target
        ? this.len * n.clamp(a / (1.5 * this.len), 0.1, 0.55)
        : this.len *
          (this.hover
            ? 0.04
            : 0.3 + 0.15 * (0.5 + 0.5 * Math.sin(i * 0.3 + this.seed)));
      this.tryBite(0.45, 0.22, 0.7),
        (this.speed += (s - this.speed) * Math.min(1, r * 0.8)),
        this.move(r),
        this.place(0.004 * Math.sin(i * 0.8 + this.seed)),
        (this.tail += r * Math.PI * 2 * 1.2),
        this.toy.pose(this.tail, 0.018 + 0.05 * (this.speed / this.len)),
        this.toy.fins(i + this.seed, this.hover ? 0.3 : 1);
    }
  };
function zt(e, t) {
  let n = Q(),
    r = Q(),
    i = (e) => (e instanceof Rt ? 0.75 : 0.42);
  for (let a = 0; a < e.length; a++)
    for (let o = a + 1; o < e.length; o++) {
      let s = e[a],
        c = e[o];
      n.subVectors(s.pos, c.pos);
      let l = n.length();
      if (l < 1e-5 || l > 0.6) continue;
      n.divideScalar(l), r.addVectors(s.dir, c.dir).normalize();
      let u = Math.abs(n.dot(r)),
        d =
          0.5 *
          (s.len * (i(s) + (0.98 - i(s)) * u) +
            c.len * (i(c) + (0.98 - i(c)) * u));
      if (l >= d) continue;
      let f = (d - l) * Math.min(1, t * 8),
        p = c.len / (s.len + c.len);
      s.pos.addScaledVector(n, f * p),
        c.pos.addScaledVector(n, -f * (1 - p)),
        s.clamp(t),
        c.clamp(t);
    }
}
function Bt(e, t, r, i, a = 160) {
  r.updateMatrixWorld(), r.getWorldDirection(Pt);
  let o = i / (2 * Math.tan(n.degToRad(r.fov) / 2));
  t?.begin();
  for (let n of e) {
    let e = Math.max(
        0.05,
        Nt.subVectors(n.toy.object.position, r.position).dot(Pt),
      ),
      i = (n.len / e) * o > a;
    n.toy.setNear(i),
      n.toy.syncMatrices(),
      n instanceof Lt &&
        ((n.toy.object.visible = i || !t), i || t?.push(n.toy));
  }
  t?.end();
}
export {
  I as _,
  zt as a,
  z as c,
  ge as d,
  ye as f,
  k as g,
  _e as h,
  Bt as i,
  M as l,
  ve as m,
  It as n,
  R as o,
  F as p,
  Lt as r,
  je as s,
  Rt as t,
  De as u,
  P as v,
};
