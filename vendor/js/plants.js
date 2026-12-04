import {
  Cr as e,
  Ct as t,
  Et as n,
  G as r,
  Kn as i,
  _ as a,
  p as o,
} from "./three.core.js";
import { a as s, c, h as l, m as u, p as d, s as f, u as p } from "./sword.js";
var m = () => 0,
  h = (e, t, n) => new a().setRGB(e, t, n, i);
function g(e, t, r, i) {
  let a = new n(
    e.geometry(),
    c(r, { map: t.map, normal: t.normal, alpha: !0, ...i }),
  );
  return (
    (a.customDepthMaterial = f(t.map)),
    (a.castShadow = !0),
    (a.receiveShadow = !0),
    a
  );
}
function _(e, t, r) {
  let i = new n(e.geometry(), c(t, r));
  return (i.castShadow = !0), (i.receiveShadow = !0), i;
}
function v(t, n, r, i, a = 8, o = 0, s) {
  let c = [t.clone()],
    l = n.clone().normalize(),
    u = t.clone();
  for (let t = 1; t <= a; t++) {
    let t = new e().crossVectors(l, new e(0, -1, 0));
    t.lengthSq() > 1e-6 && l.applyAxisAngle(t.normalize(), i / a),
      o &&
        s &&
        l
          .add(new e(s.tri(), s.tri() * 0.3, s.tri()).multiplyScalar(o))
          .normalize(),
      u.addScaledVector(l, r / a),
      c.push(u.clone());
  }
  return { pts: c, dir: l };
}
var y = (t, n) =>
  new e(Math.cos(t) * Math.cos(n), Math.sin(n), Math.sin(t) * Math.cos(n));
function b(e, t, n, r) {
  let i = [],
    a = t.t
      .clone()
      .applyAxisAngle(t.n, e.tri() * 0.6)
      .normalize(),
    o = t.p
      .clone()
      .addScaledVector(a, -n / 2)
      .addScaledVector(t.n, r * 0.6);
  for (let r = 0; r <= 8; r++)
    i.push(o.clone()),
      a.applyAxisAngle(t.n, e.tri() * 0.25),
      o.addScaledVector(a, n / 8);
  return i;
}
function x(e, t, n, r, i, a, o, s) {
  for (let c = 0; c < r; c++) {
    let r = n[Math.floor(t() * n.length)],
      c = v(
        r,
        i
          .clone()
          .negate()
          .add(
            d(i)
              .applyAxisAngle(i, t() * Math.PI * 2)
              .multiplyScalar(t.range(0.6, 1.4)),
          )
          .normalize(),
        t.range(a[0], a[1]),
        0.3,
        7,
        0.25,
        t,
      ),
      l = c.pts.map((e, t) => o * (1 - (t / 7) * 0.6));
    e.add(
      c.pts,
      l,
      c.pts.map(() => s.clone().multiplyScalar(t.range(0.7, 1.2))),
      c.pts.map(() => 0.05),
      4,
      !0,
    );
  }
}
function S(t, n, i, o = 2) {
  let c = l(o),
    f = t.leaf_fern,
    m = new s(f.shape),
    v = new p(),
    y = h(0.22, 0.2, 0.1),
    S = h(0.09, 0.07, 0.05);
  for (let t of i) {
    let n = b(c, t, c.range(0.06, 0.1), 0.0028);
    v.add(
      u(n, 0.004),
      u(n, 0.004).map(() => 0.0028),
      u(n, 0.004).map(() => y.clone().multiplyScalar(c.range(0.8, 1.2))),
      u(n, 0.004).map(() => 0),
      7,
      !0,
    ),
      x(v, c, n, 14, t.n, [0.015, 0.04], 6e-4, S);
    let r = 9 + Math.floor(c() * 5);
    for (let i = 0; i < r; i++) {
      let o = (i + c()) / r,
        s = n[Math.min(n.length - 1, Math.floor(o * (n.length - 1)))],
        l = c(),
        u = d(t.n).applyAxisAngle(t.n, c() * Math.PI * 2),
        f = t.n
          .clone()
          .multiplyScalar(0.8 + l * 0.6)
          .add(new e(0, 0.6, 0))
          .addScaledVector(u, c.range(0.4, 1))
          .normalize(),
        p = c.range(0.1, 0.19) * (0.7 + 0.3 * (1 - l));
      m.add({
        base: s.clone().addScaledVector(t.n, 0.002),
        dir: f,
        length: p,
        bend: c.range(0.5, 1.2),
        bendPow: 1.4,
        twist: c.tri() * 0.7,
        fold: c.range(0.25, 0.45),
        wave: 0.0018,
        waveFreq: 70,
        tint: new a(1, 1, 1).multiplyScalar(c.range(0.85, 1.1)),
        sway: [0.05, 0.6],
        segs: 18,
        cols: 6,
      });
    }
  }
  let C = new r();
  return (
    C.add(
      g(m, f, n, { roughness: 0.6, trans: 0.45, key: `fern` }),
      _(v, n, { roughness: 0.8, trans: 0.1, key: `rhizome` }),
    ),
    C
  );
}
function C(n, i, o = 4, c = { w: 0.3, d: 0.1 }, u = 0.5, d = m) {
  let f = l(o),
    v = n.leaf_vallis,
    b = new s(v.shape),
    x = new p(),
    S = Math.max(5, Math.round(c.w / 0.035)),
    C = -c.w / 2,
    w = 0,
    T = h(0.62, 0.68, 0.45);
  for (let n = 0; n < S; n++) {
    (C += c.w / S), (w = t.clamp(w + f.tri() * 0.04, -c.d / 2, c.d / 2));
    let n = C + f.tri() * 0.015,
      r = new e(n, d(n, w), w),
      i = 6 + Math.floor(f() * 7),
      o = f.range(0.55, 1) * u,
      s = f() * Math.PI * 2;
    for (let n = 0; n < i; n++) {
      let c = (n / (i - 1) - 0.5) * 2,
        l = s + (c > 0 ? 0 : Math.PI),
        d = t.degToRad(84 - Math.abs(c) * 18 + f.tri() * 6),
        p = o * f.range(0.6, 1.05) * (1 - 0.25 * Math.abs(c)),
        m = y(l, d);
      b.add({
        base: r
          .clone()
          .addScaledVector(
            new e(Math.cos(s + Math.PI / 2), 0, Math.sin(s + Math.PI / 2)),
            c * 0.004,
          ),
        dir: m,
        face: new e(Math.cos(s + Math.PI / 2), 0, Math.sin(s + Math.PI / 2)),
        length: p,
        width: 0.009,
        baseTaper: 0.07,
        bend: f.range(0.9, 2.4) * (p / u),
        bendPow: 2.8,
        twist: f.tri() * 3,
        fold: 0.08,
        wave: 4e-4,
        waveFreq: 25,
        tint: new a(0.55, 0.68, 0.55).multiplyScalar(f.range(0.75, 1)),
        sway: [0, (p / u) * 2.2],
        segs: 40,
        cols: 2,
      });
    }
    let l = [
      r.clone().add(new e(0, -0.005, 0)),
      r.clone().add(new e(0, 0.008, 0)),
    ];
    x.add(l, [0.004, 0.0035], [T, T], [0, 0], 8, !0);
  }
  let E = new r();
  return (
    E.add(
      g(b, v, i, { roughness: 0.45, trans: 0.5, key: `vallis`, swayAmp: 1.6 }),
      _(x, i, { roughness: 0.6, key: `crown` }),
    ),
    E
  );
}
function w(n, i, c = 5, u = 0.09, f = 0.26, b = m) {
  let x = l(c),
    S = n.leaf_rotala,
    C = new s(S.shape),
    w = new p(),
    T = Math.min(55, Math.max(12, Math.round(40 * (u / 0.08) ** 1.5)));
  for (let n = 0; n < T; n++) {
    let n = x() * Math.PI * 2,
      r = x() ** 0.7 * u,
      i = Math.cos(n) * r,
      s = Math.sin(n) * r * 0.7,
      c = new e(i, b(i, s) - 0.01, s),
      l = f * (1 - (r / u) * 0.4) * x.range(0.75, 1),
      p = v(
        c,
        y(n, t.degToRad(88 - (r / u) * 38 + x.tri() * 6)),
        l,
        -0.5,
        24,
        0.03,
        x,
      ).pts,
      m = p.length,
      g = (e) => Math.min(1, Math.max(0, e / f)) ** 1.6,
      _ = (e) => h(0.42 + 0.3 * e ** 2, 0.5 - 0.1 * e ** 2, 0.25);
    w.add(
      p,
      p.map((e, t) => 0.0014 - 6e-4 * (t / (m - 1))),
      p.map((e, t) => _(t / (m - 1))),
      p.map((e) => g(e.y)),
      5,
      !0,
    );
    let S = x.range(0.015, 0.04),
      T = 0,
      E = x() * Math.PI,
      D = new o(p);
    for (; S < l; ) {
      let e = S / l,
        n = D.getPointAt(Math.min(1, e)),
        r = D.getTangentAt(Math.min(1, e)),
        i = d(r).applyAxisAngle(r, E);
      for (let o of [1, -1]) {
        let s = i.clone().multiplyScalar(o),
          c = t.degToRad(48 - 28 * e ** 2 + x.tri() * 8),
          l = r
            .clone()
            .multiplyScalar(Math.cos(c))
            .addScaledVector(s, Math.sin(c))
            .normalize(),
          u = (0.016 - 0.007 * e ** 2.5) * x.range(0.85, 1.1),
          d = Math.max(0, (e - 0.5) / 0.5) ** 1.3,
          f = new a(
            0.85 + 0.75 * d,
            0.95 - 0.38 * d,
            0.8 + 0.15 * d,
          ).multiplyScalar(0.75 + 0.25 * e);
        C.add({
          base: n.clone().addScaledVector(s, 0.0012),
          dir: l,
          face: r,
          length: u,
          bend: 0.1,
          fold: 0.3,
          twist: x.tri() * 0.2,
          tint: f,
          sway: [g(n.y), g(n.y) + 0.05],
          segs: 5,
          cols: 4,
        });
      }
      (E += Math.PI / 2 + x.tri() * 0.1),
        T++,
        (S += (0.0075 - 0.0045 * e) * x.range(0.85, 1.15));
    }
  }
  let E = new r();
  return (
    E.add(
      g(C, S, i, { roughness: 0.5, trans: 0.7, key: `rotala` }),
      _(w, i, { roughness: 0.55, trans: 0.4, key: `stem2` }),
    ),
    E
  );
}
function T(e, t, n, r = 6, i = 900, o = 0.006, c = 9) {
  let u = l(r),
    f = e.moss,
    p = new s(f.shape),
    m = n.spots(u, Math.max(3, Math.round(i / 120)), o, c),
    h = n.spots(u, i * 3, o * 0.6, c),
    _ = 0;
  for (let e of h) {
    if (_ >= i) break;
    let t = m
      .reduce((t, n) => (t.p.distanceTo(e.p) < n.p.distanceTo(e.p) ? t : n))
      .p.distanceTo(e.p);
    if (t > 0.05 * u.range(0.5, 1.2)) continue;
    _++;
    let n = 1 - t / 0.06,
      r = d(e.n).applyAxisAngle(e.n, u() * Math.PI * 2),
      o = e.n.clone().multiplyScalar(u.range(0.15, 0.9)).add(r).normalize(),
      s = u.range(0.018, 0.035);
    p.add({
      base: e.p.clone().addScaledVector(e.n, u.range(-0.002, 0.006 * n)),
      dir: o,
      face: e.n,
      length: s,
      bend: u.range(-0.2, 0.8),
      twist: u.tri() * 1.2,
      fold: u.tri() * 0.3,
      tint: new a(0.5, 0.82, 0.28).multiplyScalar(
        u.range(0.45, 0.85) * (0.75 + 0.3 * n),
      ),
      sway: [0, 0.12],
      segs: 4,
      cols: 3,
    });
  }
  return g(p, f, t, { roughness: 0.6, trans: 0.6, key: `moss` });
}
function E(r, i, o = 9, u = 5, d = 0.14, p) {
  let m = l(o),
    h = r.leaf_catappa,
    g = new s(h.shape);
  for (let n = 0; n < u; n++) {
    let r = m() * Math.PI * 2,
      i = m.range(0.13, 0.19),
      o = (n / u) * Math.PI * 2 + m.tri() * 0.4,
      s = n === 0 ? 0 : d * m.range(0.7, 1.1),
      c = Math.cos(o) * s,
      l = Math.sin(o) * s * 0.7,
      f = new e(c, (p ? p(c, l) : 0) + 0.004 + n * 0.0025, l),
      h = y(r, t.degToRad(m.range(-2, 6))),
      _ = m();
    g.add({
      base: f.clone().addScaledVector(h, -i / 2),
      dir: h,
      length: i,
      bend: -m.range(0.05, 0.3),
      bendPow: 2.5,
      fold: m.range(0.06, 0.22),
      wave: 0.0015,
      waveFreq: 25,
      roll: m.tri() * 0.08,
      twist: m.tri() * 0.15,
      tint: new a(0.9, 0.8, 0.72).multiplyScalar(0.35 + 0.3 * (1 - _)),
      sway: [0, 0],
      segs: 16,
      cols: 12,
    });
  }
  let _ = g.geometry(),
    v = _.attributes.position,
    b = 1 / 0;
  for (let e = 0; e < v.count; e++) b = Math.min(b, v.getY(e));
  p || _.translate(0, 0.0015 - b, 0);
  let x = new n(
    _,
    c(i, {
      map: h.map,
      normal: h.normal,
      alpha: !0,
      roughness: 0.75,
      trans: 0.25,
      key: `catappa`,
    }),
  );
  return (
    (x.customDepthMaterial = f(h.map)),
    (x.castShadow = !0),
    (x.receiveShadow = !0),
    x
  );
}
export { T as a, C as i, S as n, w as r, E as t };
