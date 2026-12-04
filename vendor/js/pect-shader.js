import { Cr as e, Ct as t, qt as n } from "./three.core.js";
function r(e, t, n) {
  let r = Math.min(1, Math.max(0, (e - t) / (n - t)));
  return r * r * (3 - 2 * r);
}
var i = t.lerp,
  a = t.clamp;
function o() {
  return {
    ph: 0,
    amp: 0.85,
    rest: 0.06,
    reach: 0,
    dvAmp: 0.6,
    dvLag: 0.3,
    cup: 0.7,
    duty: 0.5,
    pause: 0,
    sweep: 0.22,
    sweepLag: 0.5,
    spread: 0.85,
    area: 0.5,
    spanLag: 1,
    flow: 0,
    upOff: 0,
    lowOff: 0,
    jet: 0,
    flut: 0.004,
    ripple: 0.17,
    roll: 0,
  };
}
function s(e, t, n) {
  e -= Math.floor(e);
  let r = 1 - n;
  return e >= r
    ? 0
    : ((e /= r),
      e < t
        ? 0.5 - 0.5 * Math.cos((Math.PI * e) / t)
        : 0.5 + 0.5 * Math.cos((Math.PI * (e - t)) / (1 - t)));
}
var c = new n(),
  l = new n(),
  u = new e(),
  d = new e(),
  f = new e(),
  p = new e(),
  m = new e();
function h(e, t, n) {
  let { fin: o } = e,
    h = o.n,
    g = o.seg,
    _ = c,
    v = u,
    y = d,
    b = f,
    x = Math.PI * 2,
    S = t.ph / x,
    C = Math.min(t.roll, 1),
    w = Math.max(0, t.roll - 1),
    T = p,
    E = m,
    D = l.identity(),
    O = t.roll > 0.001;
  for (let c = 0; c < h; c++) {
    let l = o.o.rays[c],
      u = c / (h - 1),
      d = (t.dvLag * u + t.cup * Math.sin(Math.PI * u)) / x,
      f = t.amp * i(1, t.dvAmp, u),
      p = s(S - d + 0.03, t.duty, t.pause),
      m = a(t.spread * (1 - t.area * (1 - p)), 0, 1),
      k = m * m * (3 - 2 * m),
      A = i(e.psiC[c], e.psiO[c], k),
      j = w * i(0.6, 1.15, u),
      M = 0,
      N = (t.spanLag * (0.9 + 0.2 * u)) / x,
      P = i(t.upOff, t.lowOff, u);
    b.copy(l.base), o.P[c][0].copy(b);
    let F = l.len / g;
    for (let n = 1; n <= g; n++) {
      let i = (n - 0.5) / g,
        a = S - d - N * i * i,
        l = s(a, t.duty, t.pause),
        p = t.ripple * (0.35 + 0.65 * i) * Math.sin(x * S - u * 4.62 - i * 1.2),
        m = Math.max(
          0,
          t.rest +
            t.reach +
            P +
            f * l +
            p -
            t.flow * i * i +
            t.jet * 0.14 * (1 - u) * i,
        ),
        h =
          A +
          t.sweep * s(a - t.sweepLag / x, t.duty, t.pause) * (1 - 0.3 * u) +
          (e.bend ? e.bend[c] * (i * i - 1 / 3) : 0);
      _.setFromAxisAngle(e.axis, e.sgn * m),
        v
          .copy(e.u)
          .multiplyScalar(Math.cos(h))
          .addScaledVector(e.v, Math.sin(h))
          .applyQuaternion(_),
        O &&
          (T.copy(e.u).applyQuaternion(_),
          (M = (C + j * i) * r(m, 0.12, 0.8)),
          D.setFromAxisAngle(T, -e.side * M),
          v.applyQuaternion(D)),
        b.addScaledVector(v, F),
        o.P[c][n].copy(b);
    }
    E.crossVectors(e.u, e.v).normalize(),
      E.dot(e.nrm) < 0 && E.negate(),
      y.copy(E).applyQuaternion(_).applyQuaternion(D).normalize(),
      o.normal[c].copy(y);
    for (let r = 1; r <= g; r++) {
      let i = r / g;
      o.P[c][r].addScaledVector(
        y,
        t.flut * i * i * Math.sin(x * 2 * S - i * 2.4 - c * 0.3),
      ),
        n(o.P[c][r], e.side, 0.0016 + 0.001 * (1 - u));
    }
  }
}
var g = o();
function _(e, t, n, a, o) {
  e.forEach((e, s) => {
    Object.assign(e, g),
      (e.amp = 0.85 - 0.15 * t),
      (e.dvAmp = 0.6 - 0.3 * t),
      (e.dvLag = 0.3 * (1 - r(t, 0.3, 0.9))),
      (e.cup = 0.7 - 0.3 * t),
      (e.pause = 0.25 * r(t, 0.6, 1)),
      (e.flow = 0.35 * Math.max(0, n)),
      (e.sweep = 0.22 + 0.1 * t),
      (e.spread = 0.85 - 0.15 * t),
      (e.roll = o[s] * (1 - r(t, 0.2, 0.5)));
    let c = a.spread;
    (e.spread = i(e.spread, 1, c)), (e.reach += 0.3 * c), (e.roll += 0.35 * c);
    let l = a.brake;
    (e.reach += 1.35 * l),
      (e.amp = i(e.amp, 0.25, l)),
      (e.spread = i(e.spread, 1, l)),
      (e.area = i(e.area, 0, l)),
      (e.lowOff += 0.45 * l),
      (e.dvLag = i(e.dvLag, -0.3, l)),
      (e.sweep = i(e.sweep, 0.05, l)),
      (e.roll = i(e.roll, 0.8, l));
    let u = a.back;
    (e.reach += 0.9 * u),
      (e.amp = i(e.amp, 0.7, u)),
      (e.duty = i(e.duty, 0.38, u)),
      (e.dvLag = i(e.dvLag, -0.45, u)),
      (e.dvAmp = i(e.dvAmp, 0.85, u)),
      (e.spread = i(e.spread, 1, u)),
      (e.area = i(e.area, 0.25, u)),
      (e.sweep = i(e.sweep, 0.1, u)),
      (e.roll = i(e.roll, 0.6, u));
  });
  let s = Math.abs(a.turn);
  if (s > 0) {
    let t = a.turn > 0 ? e[0] : e[1],
      n = a.turn > 0 ? e[1] : e[0];
    (t.amp = i(t.amp, 1.15, s)),
      (t.reach += 0.35 * s),
      (t.dvAmp = i(t.dvAmp, 0.3, s)),
      (t.lowOff -= 0.1 * s),
      (t.ripple = i(t.ripple, 0.2, s)),
      (t.roll = i(t.roll, 0.3, s)),
      (n.amp = i(n.amp, 0.45, s)),
      (n.reach += 0.75 * s),
      (n.upOff += 0.45 * s),
      (n.lowOff += 0.05 * s),
      (n.spread = i(n.spread, 1, s)),
      (n.cup = i(n.cup, 0.2, s)),
      (n.ripple = i(n.ripple, 0.22, s)),
      (n.roll = i(n.roll, 0.95, s));
  }
  let c = a.fold;
  if (c > 0)
    for (let t of e)
      (t.amp *= 1 - c),
        (t.rest *= 1 - c),
        (t.reach *= 1 - c),
        (t.spread = i(t.spread, 0.08, c)),
        (t.area *= 1 - c),
        (t.flow = i(t.flow, 0.6, c)),
        (t.sweep *= 1 - c),
        (t.roll *= 1 - c),
        (t.ripple *= 1 - 0.7 * c);
}
var v = Math.PI * 2,
  y = t.clamp,
  b = {
    amp: 0.9,
    phase: 0,
    close: 0.1,
    narrow: 1,
    stiff: 1,
    axisFwd: 0.35,
    axisOut: -0.15,
    roll: 0.5,
    cup: 0.3,
    tipLag: 0.4,
    sweep: 1.4,
    feather: 0,
    spread: 0,
    ripple: 0.3,
  };
function x(e, t, n) {
  if (!e.uPectNew) return;
  let r = b,
    i = (e) => (t[e] + n[e]) / 2,
    a = Math.max(t.amp, n.amp, 0.001);
  (e.uFin.value.x = t.ph / v + r.phase),
    (e.uFin.value.y = 0.3),
    e.uPectNew.value.set(1, r.amp * a, r.sweep * i(`sweep`), r.feather),
    e.uPectNew2.value.set(
      r.spread * i(`spread`),
      i(`dvLag`) / v,
      (r.tipLag * i(`spanLag`)) / v,
      y(1 - i(`dvAmp`), 0, 1),
    ),
    e.uPectNew3.value.set(
      (r.cup * i(`cup`)) / v,
      r.ripple * i(`ripple`),
      r.roll * t.roll,
      r.roll * n.roll,
    ),
    e.uPectNew5?.value.set(i(`spread`), i(`area`), r.narrow, 1),
    e.uPectNew6?.value.set(r.stiff, r.axisFwd, r.axisOut, 1),
    e.uPectNew4.value.set(
      y((t.amp - n.amp) / a, 0, 1) * 0.5,
      y((n.amp - t.amp) / a, 0, 1) * 0.5,
      0,
      0,
    );
  let o = (e.uSwim?.value.w ?? 0) + (e.uPectRest?.value ?? 0),
    s = (e) =>
      e.rest +
      e.reach +
      0.5 * (e.upOff + e.lowOff) -
      e.flow * 0.5 -
      o -
      r.close;
  e.uPect2.value.set(s(t), s(n), (n.ph - t.ph) / v, 0);
}
export { h as a, _ as i, x as n, o as r, b as t };
