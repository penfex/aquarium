import {
  $ as e,
  Cr as t,
  Ct as n,
  J as r,
  Mt as i,
  Sr as a,
  Tt as o,
  _ as s,
  l as c,
  qt as l,
  z as u,
} from "./three.core.js";
import { p as d, y as f } from "./fish-shadow.js";
var p = (e, t) => e + Math.random() * (t - e),
  m = () =>
    Math.sqrt(-2 * Math.log(Math.max(1e-9, Math.random()))) *
    Math.cos(2 * Math.PI * Math.random()),
  h = [
    [0.62, 0.18, 0.1],
    [0.72, 0.36, 0.14],
    [0.66, 0.5, 0.26],
    [0.42, 0.4, 0.18],
    [0.56, 0.26, 0.16],
  ].map(([e, t, n]) => new s().setRGB(e, t, n)),
  g = [
    [0.86, 0.5, 0.36],
    [0.9, 0.62, 0.44],
    [0.8, 0.44, 0.4],
    [0.92, 0.72, 0.56],
  ].map(([e, t, n]) => new s().setRGB(e, t, n));
function _(e, t, n, r, i, a) {
  let o = Math.max(0, t - r);
  a.x += 0.012 + 0.04 * Math.min(1, o / 0.3);
  let s = e - 0.035 * i,
    c = (2 * Math.PI) / 0.12,
    l = (2 * Math.PI) / 0.05;
  return (
    (a.x +=
      0.02 * Math.sin(c * s + t * 26 + 0.6 * i) +
      0.01 * Math.sin(l * s - n * 40 + 1.3 * i)),
    (a.y +=
      0.016 * Math.cos(c * 0.8 * s + n * 21 - 0.5 * i) +
      0.008 * Math.cos(l * 0.9 * s + t * 33 - 1.1 * i)),
    (a.z +=
      0.014 * Math.sin(c * 0.6 * s + t * 17 + 0.4 * i) +
      0.007 * Math.sin(l * 0.7 * s + n * 29 + 0.9 * i)),
    o < 0.03 && a.y < 0 && (a.y *= o / 0.03),
    a
  );
}
var v = [
  [0.5, 0.31, 0.15],
  [0.58, 0.38, 0.18],
  [0.44, 0.26, 0.13],
].map(([e, t, n]) => new s().setRGB(e, t, n));
function y() {
  let e = [0, 0, 0];
  for (let t = 0; t < 7; t++) {
    let n = (t / 7) * Math.PI * 2,
      r = [1, 0.62, 0.9, 0.7, 1.05, 0.55, 0.85][t],
      i = [0.3, -0.18, 0.22, -0.28, 0.12, -0.2, 0.26][t];
    e.push(Math.cos(n) * r, i, Math.sin(n) * r * 0.8);
  }
  let t = [];
  for (let e = 0; e < 7; e++) t.push(0, 1 + e, 1 + ((e + 1) % 7));
  let n = new c();
  return (
    n.setAttribute(`position`, new u(e, 3)),
    n.setIndex(t),
    n.computeVertexNormals(),
    n
  );
}
var b = class {
  bits = [];
  mesh;
  kind;
  max;
  flow;
  floor;
  fl = new t();
  m = new o();
  q = new l();
  s = new t();
  time = 0;
  constructor(t) {
    (this.kind = t.kind),
      (this.max = t.max ?? 200),
      (this.flow = t.flow),
      (this.floor = t.floor ?? f);
    let n = t.kind === `flake` ? y() : new r(1, t.kind === `plankton` ? 0 : 1),
      a = new i({
        color: 16777215,
        roughness: t.kind === `flake` ? 0.75 : 0.6,
        side: t.kind === `flake` ? 2 : 0,
      }),
      o = t.kind === `flake` ? 0.45 : t.kind === `plankton` ? 0.6 : 0.22;
    (a.onBeforeCompile = (e) => {
      e.fragmentShader = e.fragmentShader.replace(
        `#include <emissivemap_fragment>`,
        `#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * ${o.toFixed(2)};`,
      );
    }),
      (this.mesh = new e(n, a, this.max)),
      (this.mesh.count = 0),
      (this.mesh.frustumCulled = !1),
      this.mesh.setColorAt(0, new s(1, 1, 1));
  }
  drop(e, r, i, o) {
    let { w: s, d: c, water: l } = d;
    if (this.kind === `plankton`) {
      let u = o ?? this.floor(e, r) + 0.12;
      for (let o = 0; o < i; o++) {
        this.bits.length >= this.max && this.remove(0);
        let i = n.clamp(e + p(-0.04, 0.04), -s / 2 + 0.02, s / 2 - 0.02),
          o = n.clamp(r + p(-0.03, 0.03), -c / 2 + 0.02, c / 2 - 0.02),
          d = Math.min(
            l - 0.02,
            Math.max(this.floor(i, o) + 0.02, u + p(-0.03, 0.03)),
          ),
          f = new t(p(-1, 1), p(-0.6, 1), p(-1, 1))
            .normalize()
            .multiplyScalar(p(0.05, 0.2));
        Math.abs(e) > s / 2 - 0.3 &&
          (f.x = -Math.sign(e) * (Math.abs(f.x) + p(0.05, 0.12)));
        let m = 6e-4 + 0.0014 * Math.random() ** 1.5;
        this.bits.push({
          pos: new t(i, d, o),
          r: m,
          age: 0,
          state: 1,
          t: p(35, 50),
          sink: p(5e-4, 0.003),
          ph: Math.random() * 10,
          hz: p(0.3, 0.8),
          sway: p(0.004, 0.01),
          spread: new a(),
          axis: new t(p(-1, 1), p(-1, 1), p(-1, 1)).normalize(),
          ang: Math.random() * Math.PI * 2,
          spin: p(0.6, 2.4) * (Math.random() < 0.5 ? -1 : 1),
          color: g[Math.floor(Math.random() * g.length)]
            .clone()
            .multiplyScalar(p(0.85, 1.15)),
          left: 1,
          claims: 0,
          gone: !1,
          vel: f,
          wan: new t(p(-1, 1), p(-1, 1), p(-1, 1)).multiplyScalar(0.015),
        });
      }
      return;
    }
    let u = this.kind === `flake`;
    for (let d = 0; d < i; d++) {
      if (this.bits.length >= this.max) {
        let e = this.bits.findIndex((e) => e.state === 2);
        this.remove(e >= 0 ? e : 0);
      }
      let i = Math.random() * Math.PI * 2,
        d = Math.sqrt(Math.random()) * (u ? 0.05 : 0.035),
        f = n.clamp(e + Math.cos(i) * d, -s / 2 + 0.02, s / 2 - 0.02),
        m = n.clamp(r + Math.sin(i) * d * 0.8, -c / 2 + 0.02, c / 2 - 0.02),
        g = u ? p(0.0024, 0.0042) : p(0.0014, 0.0019),
        _ = u ? p(0.004, 0.02) : p(0.002, 0.01),
        y = u ? h : v;
      this.bits.push({
        pos: new t(f, o === void 0 ? l + p(0, 0.004) : o + p(-0.02, 0.02), m),
        r: g,
        age: 0,
        state: o === void 0 ? 0 : 1,
        t: u ? p(1.5, 7) : p(0.3, 3),
        sink: u ? p(0.008, 0.018) : p(0.02, 0.035),
        ph: Math.random() * 10,
        hz: u ? p(0.6, 1.4) : p(1.5, 3),
        sway: u ? p(0.006, 0.014) : p(0.001, 0.003),
        spread: new a(Math.cos(i) * _, Math.sin(i) * _ * 0.8),
        axis: new t(p(-1, 1), p(-0.3, 0.3), p(-1, 1)).normalize(),
        ang: Math.random() * Math.PI * 2,
        spin: u ? p(1, 3.5) * (Math.random() < 0.5 ? -1 : 1) : p(0.5, 2),
        color: y[Math.floor(Math.random() * y.length)]
          .clone()
          .multiplyScalar(p(0.85, 1.15)),
        left: u && g > 0.0033 ? 2 : 1,
        claims: 0,
        gone: !1,
      });
    }
  }
  remove(e) {
    let t = this.bits[e];
    (t.gone = !0), this.bits.splice(e, 1);
  }
  bite(e) {
    if (e.gone) return !0;
    if ((e.left--, e.left > 0))
      return (
        (e.r *= 0.62),
        (e.ang += 0.8),
        e.state === 0 && (e.t = Math.min(e.t, 0.4)),
        !1
      );
    let t = this.bits.indexOf(e);
    return t >= 0 && this.remove(t), !0;
  }
  nearest(e, t, n = null) {
    let r = null,
      i = 1 / 0;
    for (let a of this.bits) {
      if (a === n || a.claims >= t.maxClaims) continue;
      let o = a.pos.distanceTo(e);
      if (o > Math.min(t.senseMax, t.sense0 + t.grow * a.age)) continue;
      let s = o + a.claims * t.crowd;
      s < i && ((i = s), (r = a));
    }
    return r;
  }
  get count() {
    return this.bits.length;
  }
  update(e) {
    if (e > 0) {
      this.time += e;
      let { w: t, d: r, water: i } = d,
        a = this.fl;
      for (let o = this.bits.length - 1; o >= 0; o--) {
        let s = this.bits[o];
        if (((s.age += e), s.state === 2)) {
          (s.t += e), s.t > 40 && this.remove(o);
          continue;
        }
        if (this.kind === `plankton`) {
          if (
            (this.flow(s.pos, a),
            _(
              s.pos.x,
              s.pos.y,
              s.pos.z,
              this.floor(s.pos.x, s.pos.z),
              this.time,
              a,
            ),
            (s.ph += e * s.hz * Math.PI * 2),
            (s.t -= e),
            s.t <= -2)
          ) {
            this.remove(o);
            continue;
          }
          let n = s.sink,
            r = s.vel;
          r && (a.add(r), r.multiplyScalar(Math.exp(-e / 0.8)));
          let c = s.wan;
          if (c) {
            let t = 1.5,
              n = 0.02 * Math.sqrt((2 * e) / t);
            c.multiplyScalar(1 - e / t),
              (c.x += n * m()),
              (c.y += n * 0.6 * m()),
              (c.z += n * m()),
              a.add(c);
          }
          (s.pos.x += (a.x + Math.sin(s.ph * 0.7) * s.sway) * e),
            (s.pos.y += (a.y - n + Math.cos(s.ph) * s.sway) * e),
            (s.pos.z += (a.z + Math.sin(s.ph) * s.sway * 0.8) * e),
            (s.ang += s.spin * e),
            s.pos.x > t / 2 - 0.01 &&
              s.t > 0 &&
              ((s.pos.x = -t / 2 + 0.02),
              (s.pos.y = Math.min(
                i - 0.02,
                this.floor(s.pos.x, s.pos.z) + p(0.03, 0.3),
              ))),
            s.pos.y > i - 0.01 && (s.pos.y = i - 0.01);
        } else if (s.state === 0)
          this.flow(s.pos, a),
            (s.pos.x += (a.x + s.spread.x) * e),
            (s.pos.z += (a.z + s.spread.y) * e),
            s.spread.multiplyScalar(Math.exp(-e / 1.2)),
            (s.pos.y += (i - 0.001 - s.pos.y) * Math.min(1, e * 12)),
            (s.ang += s.spin * 0.15 * e),
            (s.t -= e),
            s.t <= 0 && (s.state = 1);
        else {
          this.flow(s.pos, a), (s.ph += e * s.hz * Math.PI * 2);
          let t = Math.min(1, (i - s.pos.y) / 0.02 + 0.3),
            n = Math.cos(s.ph) * s.sway * s.hz * Math.PI * 2;
          (s.pos.x += (a.x + n * s.axis.x) * e),
            (s.pos.z += (a.z + n * s.axis.z) * e);
          let r =
            this.kind === `flake` ? 1 - 0.5 * Math.abs(Math.cos(s.ph)) : 1;
          (s.pos.y += (a.y - s.sink * t * r) * e), (s.ang += s.spin * e);
        }
        (s.pos.x = n.clamp(s.pos.x, -t / 2 + 0.005, t / 2 - 0.005)),
          (s.pos.z = n.clamp(s.pos.z, -r / 2 + 0.005, r / 2 - 0.005)),
          s.pos.y > i - 0.001 && s.state === 1 && (s.pos.y = i - 0.001);
        let c = this.floor(s.pos.x, s.pos.z) + s.r * 0.4;
        s.pos.y <= c &&
          ((s.pos.y = c),
          (s.state = 2),
          (s.t = this.kind === `plankton` ? 37 : 0),
          s.axis.set(0, 1, 0));
      }
    }
    let t = this.mesh,
      r = this.kind === `flake`,
      i = this.bits.length;
    t.count = i;
    for (let e = 0; e < i; e++) {
      let i = this.bits[e];
      i.state === 2
        ? this.q.setFromAxisAngle(i.axis, i.ang)
        : i.state === 0 && r
          ? this.q.setFromAxisAngle(this.s.set(0, 1, 0), i.ang)
          : this.q.setFromAxisAngle(i.axis, i.ang);
      let a =
        i.state === 2
          ? n.clamp((40 - i.t) / 3, 0, 1)
          : this.kind === `plankton` && i.t < 0
            ? n.clamp(1 + i.t / 2, 0, 1)
            : 1;
      r
        ? this.s.set(i.r * a, i.r * 0.6 * a, i.r * a)
        : this.s.set(i.r * a, i.r * 0.85 * a, i.r * a),
        this.m.compose(i.pos, this.q, this.s),
        t.setMatrixAt(e, this.m),
        t.setColorAt(e, i.color);
    }
    (t.instanceMatrix.needsUpdate = !0),
      t.instanceColor && (t.instanceColor.needsUpdate = !0);
  }
};
function x(e, t) {
  let n = document.createElement(`button`);
  (n.className = `feed`), (n.innerHTML = `餌をやる<small>Feed</small>`);
  let r = -1e9;
  return (
    (n.onclick = () => {
      let e = performance.now();
      e - r < 1500 ||
        ((r = e),
        t(),
        n.classList.add(`cool`),
        setTimeout(() => n.classList.remove(`cool`), 1500));
    }),
    e.appendChild(n),
    n
  );
}
export { x as n, b as t };
