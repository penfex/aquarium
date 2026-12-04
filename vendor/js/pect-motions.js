import { i as e, n as t, r as n } from "./pect-shader.js";
var r = [
    { id: `hover`, ja: `浮く`, en: `Hover` },
    { id: `flat`, ja: `扇を水平に`, en: `Fins flat` },
    { id: `slow`, ja: `ゆっくり前へ`, en: `Slow` },
    { id: `fast`, ja: `速め`, en: `Faster` },
    { id: `brake`, ja: `止まる（くり返す）`, en: `Brake` },
    { id: `back`, ja: `後ろへ`, en: `Back up` },
    { id: `turnL`, ja: `左へ回る`, en: `Turn left` },
    { id: `turnR`, ja: `右へ回る`, en: `Turn right` },
    { id: `flee`, ja: `逃げる`, en: `Flee` },
  ],
  i = (e, t, n) => Math.min(n, Math.max(t, e)),
  a = (e, t, n) => {
    let r = i((n - e) / (t - e), 0, 1);
    return r * r * (3 - 2 * r);
  },
  o = Math.PI * 2,
  s = {
    mode: null,
    t: 0,
    ph: 0,
    amp: 0.3,
    pect: 0,
    alt: 0,
    wide: [0, 0],
    roll: [0, 0],
    side: 0,
    big: [0, 0],
    bigDur: 1,
    bigIn: 3,
  };
function c() {
  Object.assign(s, {
    mode: null,
    t: 0,
    ph: 0,
    amp: 0.3,
    pect: 0,
    alt: 0,
    wide: [0, 0],
    roll: [0, 0],
    side: 0,
    big: [0, 0],
    bigDur: 1,
    bigIn: 3,
    v: 0,
  });
}
function l(e) {
  (s.mode = e), (s.t = 0);
}
var u = () => s.mode;
function d(e, t, n) {
  let r = 0.5 + 0.22 * Math.sin(0.13 * t) + 0.1 * Math.sin(0.31 * t + 1.3),
    o = (e) =>
      0.9 *
      a(
        0.55,
        1.4,
        Math.sin(0.21 * t + e * 2.4) + 0.5 * Math.sin(0.53 * t + e * 4.1),
      ),
    c = {
      v: 0,
      amp: 0.3,
      pect: 0,
      alt: r,
      wide: [0, 0],
      roll: [o(0), o(1)],
      side: 0,
      yaw: 0,
    },
    l = () => {
      if (((s.bigIn -= n), s.bigIn <= 0)) {
        s.bigIn = 4 + 6 * Math.random();
        let e = Math.random();
        (s.bigDur = (1.2 + Math.random()) / 1.1),
          e < 0.4
            ? (s.big = [s.bigDur, s.bigDur])
            : (s.big[e < 0.7 ? 0 : 1] = s.bigDur);
      }
      for (let e = 0; e < 2; e++)
        s.big[e] > 0 && (s.big[e] -= n),
          (c.wide[e] =
            s.big[e] > 0
              ? Math.sin(Math.PI * i(1 - s.big[e] / s.bigDur, 0, 1)) ** 2 * 0.8
              : 0);
    },
    u = (e) => {
      (c.v = e),
        (c.amp = 0.3 + 0.06 * Math.min(1, e)),
        (c.alt = r * (1 - a(0.05, 0.2, e))),
        (c.roll = [0, 0]);
    };
  switch (e) {
    case `hover`:
      l();
      break;
    case `flat`:
      (c.amp = 0.2),
        (c.alt = 0.5),
        (c.wide = [0.7, 0.7]),
        (c.roll = [1.45, 1.45]);
      break;
    case `slow`:
      u(0.3);
      break;
    case `fast`:
      u(1), (c.amp = 0.15), (c.pect = -0.1);
      break;
    case `brake`: {
      let e = t % 4.5;
      if (e < 1.5) u(0.5);
      else if (e < 3) {
        let t = (e - 1.5) / 1.5;
        u(0.5 * (1 - t) ** 2);
        let n = a(0, 0.15, t) * (1 - a(0.75, 1, t));
        (c.alt = 0),
          (c.amp = 0.3 - 0.15 * n),
          (c.pect = 0.3 * n),
          (c.wide = [n, n]),
          (c.roll = [0.8 * n, 0.8 * n]);
      }
      break;
    }
    case `back`:
      (c.hz = 2.6),
        (c.amp = 0.35),
        (c.pect = 0.2),
        (c.alt = 0),
        (c.wide = [0.7, 0.7]),
        (c.roll = [0.6, 0.6]);
      break;
    case `turnL`:
    case `turnR`: {
      let t = e === `turnL`;
      (c.v = 0.15),
        (c.hz = 2.6),
        (c.amp = 0.4),
        (c.alt = t ? -0.25 : 0.25),
        (c.wide = t ? [0.5, 0] : [0, 0.5]),
        (c.roll = t ? [0.95, 0.3] : [0.3, 0.95]),
        (c.side = t ? 0.25 : -0.25),
        (c.yaw = t ? 0.5 : -0.5);
      break;
    }
    case `flee`:
      u(2.5), (c.amp = 0), (c.pect = -0.3), (c.alt = 0);
  }
  return c;
}
function f(e, t) {
  if (!s.mode) return;
  s.t += t;
  let n = d(s.mode, s.t, t);
  e.drive = { speed: n.v * e.length, turnRate: n.yaw };
  let r = Math.min(1, t * 4);
  (s.amp += (n.amp - s.amp) * r),
    (s.pect += (n.pect - s.pect) * Math.min(1, t * 8)),
    (s.alt += (n.alt - s.alt) * Math.min(1, t * 1.5)),
    (s.side += (n.side - s.side) * r);
  for (let e = 0; e < 2; e++)
    (s.wide[e] += (n.wide[e] - s.wide[e]) * r),
      (s.roll[e] += (n.roll[e] - s.roll[e]) * r);
  (s.ph += (n.hz ?? 1.1 + 1 * Math.min(1, Math.abs(n.v))) * t), (s.v = n.v);
}
function p(n) {
  if (!s.mode) return;
  let r = n.mesh,
    a = s.v ?? 0,
    c = Math.min(1, Math.abs(a) / 0.5),
    l = s.amp * (0.85 + 0.35 * c);
  r.pectSide?.(s.side),
    r.pectTank?.(
      o * s.ph,
      o * (s.ph + s.alt),
      l,
      s.pect,
      s.wide[0],
      s.wide[1],
      s.roll[0],
      s.roll[1],
    );
  let u = r.uniforms;
  if (!r.pectTank && u?.uPectNew) {
    let n = s.mode;
    e(
      m,
      Math.min(Math.abs(a), 1),
      a,
      {
        brake: +(n === `brake`),
        back: +(n === `back`),
        spread: n === `flat` ? 0.6 : 0,
        fold: n === `flee` ? 0.85 : 0,
        turn: n === `turnL` ? -0.8 : n === `turnR` ? 0.8 : 0,
        hz: 0,
      },
      [n === `flat` ? 1.2 : 0, n === `flat` ? 1.2 : 0],
    ),
      (m[0].ph = o * s.ph),
      (m[1].ph = o * (s.ph + s.alt));
    let r = i(l / 0.3, 0, 1.4);
    for (let e = 0; e < 2; e++)
      (m[e].amp *= r * (1 + 0.35 * s.wide[e])),
        (m[e].roll = Math.max(m[e].roll, s.roll[e]));
    t(u, m[0], m[1]);
  }
}
var m = [n(), n()];
function h(e) {
  if (((s.mode = null), !e)) return;
  e.drive = null;
  let t = e.mesh;
  t.pectTank?.(null), t.pectSide?.(0);
}
export {
  r as LAB_MOTIONS,
  p as labAfter,
  f as labBefore,
  u as labMode,
  h as labOff,
  c as labReset,
  l as setLab,
};
