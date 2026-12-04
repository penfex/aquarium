import {
  Cr as e,
  Ct as t,
  D as n,
  Et as r,
  G as i,
  Kn as a,
  Mt as o,
  Qn as s,
  Sr as c,
  Tt as l,
  Zn as u,
  _ as d,
  a as f,
  c as p,
  dr as m,
  er as h,
  jt as g,
  l as _,
  pt as v,
  qt as y,
  sr as b,
  ut as x,
  wr as S,
  wt as C,
  z as w,
} from "./three.core.js";
import {
  _ as ee,
  b as T,
  d as te,
  f as E,
  g as ne,
  h as D,
  l as O,
  m as re,
  o as k,
  p as A,
  u as j,
  v as M,
  y as N,
} from "./merge.js";
var P = (e) => 22.7 - e,
  F = 2.7,
  ie = [
    [10.5, 16.71, 15.6],
    [11.5, 17.04, 14.95],
    [12.5, 17.25, 14.34],
    [13.5, 17.5, 13.69],
    [14.5, 17.71, 12.97],
    [15.5, 17.91, 12.31],
    [16.5, 18.15, 11.68],
    [17.5, 18.37, 11.11],
    [18.5, 18.52, 10.7],
    [19.5, 18.61, 10.32],
    [20.5, 18.67, 10.03],
    [21.5, 18.72, 9.76],
    [22.5, 18.8, 9.52],
    [23.5, 18.88, 9.33],
    [24.5, 18.98, 9.2],
    [25.5, 19, 9.07],
    [26.5, 18.98, 8.95],
    [27.5, 18.91, 8.93],
    [28.5, 18.87, 8.93],
    [29.5, 18.82, 9],
    [30.5, 18.75, 9.09],
    [31.5, 18.67, 9.21],
    [32.5, 18.48, 9.39],
    [33.5, 18.22, 9.54],
    [34.5, 18.1, 9.83],
    [35.5, 18.18, 10.11],
    [36.5, 18.35, 10.07],
    [37.5, 18.48, 10.09],
    [38.5, 18.72, 10.2],
    [39.5, 18.98, 10.26],
    [40.5, 19.2, 10.27],
    [41.5, 19.38, 10.46],
    [42.5, 19.5, 10.7],
    [43.5, 19.7, 10.85],
    [44.5, 19.83, 10.96],
    [45.5, 19.89, 11.11],
    [46.5, 19.82, 11.4],
    [47.5, 19.59, 11.58],
    [48.5, 19.33, 11.77],
    [49.5, 19.07, 11.92],
    [50.5, 18.79, 12.04],
    [51.5, 18.41, 12.16],
    [52.5, 18.1, 12.35],
    [53.5, 17.92, 12.54],
    [54.5, 17.82, 12.87],
    [55.5, 17.82, 13.2],
    [56.5, 17.95, 13.68],
    [57.5, 18.04, 14.02],
    [58.5, 18.06, 14.34],
    [59.5, 17.95, 14.62],
    [60.5, 17.8, 14.62],
    [61.5, 17.63, 14.65],
  ],
  ae = [
    [10.5, 0.42],
    [11.5, 1.84],
    [12.5, 2.77],
    [13.5, 3.6],
    [14.5, 4.24],
    [15.5, 4.74],
    [16.5, 5.1],
    [17.5, 5.41],
    [18.5, 5.71],
    [19.5, 5.94],
    [20.5, 6.09],
    [21.5, 6.23],
    [22.5, 6.32],
    [23.5, 6.39],
    [24.5, 6.44],
    [25.5, 6.47],
    [26.5, 6.49],
    [27.5, 6.44],
    [28.5, 6.42],
    [29.5, 6.35],
    [30.5, 6.23],
    [31.5, 6.07],
    [32.5, 5.81],
    [33.5, 5.5],
    [34.5, 5.2],
    [35.5, 5.08],
    [36.5, 5.07],
    [37.5, 4.95],
    [38.5, 4.8],
    [39.5, 4.87],
    [40.5, 4.94],
    [41.5, 4.92],
    [42.5, 4.81],
    [43.5, 4.57],
    [44.5, 4.54],
    [45.5, 4.67],
    [46.5, 4.68],
    [47.5, 4.59],
    [48.5, 4.33],
    [49.5, 4.02],
    [50.5, 3.96],
    [51.5, 3.96],
    [52.5, 3.86],
    [53.5, 3.54],
    [54.5, 3.13],
    [55.5, 2.98],
    [56.5, 2.98],
    [57.5, 2.81],
    [58.5, 2.52],
    [59.5, 2.65],
    [60.5, 2.48],
    [61.5, 2.3],
  ],
  I = T(ie.map((e) => [e[0], e[1]])),
  L = T(ie.map((e) => [e[0], e[2]])),
  oe = T(ae),
  se = I,
  ce = L,
  R = [34.9, 38.8, 43.9, 49.7, 54.8, 58, 61.5],
  le = 10.5,
  ue = 61.6,
  de = (e) => L(e) + 0.35 * (I(e) - L(e)),
  z = (t) => new e(P(t), I(t) - 0.15 * (I(t) - L(t)), 0),
  fe = (e) => {
    let t = Math.min(1, Math.max(0, e));
    return t * t * (3 - 2 * t);
  },
  pe = 0.8 * F,
  B = { fwd: 0.85 * F, back: 0.6 * F };
function me(e) {
  return [e === 0 ? le : R[e - 1], e === 6 ? ue : R[e]];
}
function he(e, t, n, r, i) {
  let a = e;
  if (i) {
    let n = I(e),
      r = L(e),
      o = de(e),
      s = Math.cos(t);
    a = i(
      (o +
        (s >= 0 ? n - o : o - r) * Math.sign(s) * Math.abs(s) ** (2 / 2.7) -
        r) /
        Math.max(0.01, n - r),
    );
  }
  let o = I(a),
    s = L(a),
    c = de(a),
    l = o - c,
    u = c - s,
    d = oe(a),
    f = D(0.12, 0.28, fe((a - 34.4) / 1.2)),
    p = 2 / 2.7,
    m = Math.cos(t),
    h = Math.sin(t),
    g = (m >= 0 ? l : u) * Math.sign(m) * Math.abs(m) ** p,
    _ = Math.max(0, -m),
    v = d * Math.sign(h) * Math.abs(h) ** p * (1 - f * _ * _),
    y = n((c + g - s) / Math.max(0.01, o - s), a);
  r.push(P(a), c + g * y, v * y);
}
function ge(t = 0.07 * F, n = 0.25 * F, r = 28) {
  let i = [],
    a = [],
    o = [],
    s = [],
    c = [],
    l = r + 1,
    u = [];
  for (let e = 0; e <= 6; e++) {
    let [d, f] = me(e),
      p = e === 0 ? d : d - (e === 2 ? Math.max(pe, B.fwd) : pe),
      m = e === 2 ? f + B.back : f,
      h = [];
    for (let e = p; e < m; ) {
      h.push(e);
      let r = (e > d - 0.08 * F && e < d + 0.15 * F) || e > f - 0.2 * F,
        i = e < d - 0.08 * F ? d - 0.08 * F : e < f - 0.2 * F ? f - 0.2 * F : m;
      e += r ? t : Math.min(n, Math.max(t, i - e));
    }
    h.push(m);
    let g = h.length,
      _ = i.length / 3;
    for (let t = 0; t < g; t++) {
      let n = h[t],
        c = t === 0,
        l = t === g - 1,
        p = (e) => fe((0.4 - e) / 0.1),
        m = (e, t) => t * Math.sqrt(Math.max(0, 1 - (e / 0.5) ** 2)),
        _ = (e) => 0.45 * F * (1 - Math.min(1, e / 0.42)) ** 1.6,
        v = (e) => +(e < 0.5),
        y = (t) =>
          e === 2 && n < d
            ? Math.max(n, d - m(t, B.fwd) * v(t))
            : e === 2 && n > f
              ? Math.min(n, f + m(t, B.back) * v(t))
              : e >= 1 && e <= 5 && e !== 2 && n > f - 0.5 * F && t < 0.42
                ? Math.min(n, f - _(t))
                : n,
        b = (t) => {
          let r = 1;
          return (
            n < d
              ? ((r = e === 2 ? D(0.9, 1.03, p(t)) : 0.93),
                c && (r *= e === 2 ? D(0.92, 1, p(t)) : 0.92))
              : n > f
                ? ((r = D(0.88, 1.03, p(t))), l && (r *= D(0.92, 1, p(t))))
                : ((r = 1 + 0.015 * fe((n - (f - 0.14 * F)) / (0.1 * F))),
                  e === 2 && n > f - 0.14 * F && (r = D(r, 1.03, p(t))),
                  l && e !== 2 && (r *= e === 6 ? 0.2 : 0.9)),
            e === 0 && c && (r = 0.05),
            r
          );
        };
      for (let c = 0; c <= r; c++) {
        let l = Math.PI + (c / r) * Math.PI * 2;
        (u.length = 0),
          he(n, l, b, u, y),
          i.push(u[0], u[1], u[2]),
          a.push(t / (g - 1), c / r),
          o.push(e, 0, 0, 0),
          s.push(1, 0, 0, 0);
      }
    }
    for (let e = 0; e < g - 1; e++)
      for (let t = 0; t < r; t++) {
        let n = _ + e * l + t,
          r = n + l;
        c.push(n, r, n + 1, n + 1, r, r + 1);
      }
  }
  let d = new _();
  d.setAttribute(`position`, new w(i, 3)),
    d.setAttribute(`uv`, new w(a, 2)),
    d.setAttribute(`skinIndex`, new m(o, 4)),
    d.setAttribute(`skinWeight`, new w(s, 4)),
    d.setIndex(c),
    d.computeVertexNormals();
  let f = d.getAttribute(`normal`);
  for (let t = 0; t < f.count; t += l) {
    let n = t + r,
      i = new e(
        f.getX(t) + f.getX(n),
        f.getY(t) + f.getY(n),
        f.getZ(t) + f.getZ(n),
      ).normalize();
    f.setXYZ(t, i.x, i.y, i.z), f.setXYZ(n, i.x, i.y, i.z);
  }
  let p = 30 * l + Math.round(r / 2);
  if (f.getY(p) < 0) {
    let e = d.getIndex();
    for (let t = 0; t < e.count; t += 3) {
      let n = e.getX(t + 1);
      e.setX(t + 1, e.getX(t + 2)), e.setX(t + 2, n);
    }
    for (let e = 0; e < f.count; e++)
      f.setXYZ(e, -f.getX(e), -f.getY(e), -f.getZ(e));
  }
  return d;
}
var V = (t = 0, n = 0, r = 0) => new e(t, n, r),
  _e = t.clamp,
  ve = new e(0, 0, 1),
  H = (e, t) => e.quaternion.setFromUnitVectors(ve, t.clone().normalize()),
  U = 2.7,
  ye = 0,
  be = [-0.2, 0.1, 0.3],
  xe = 2 * U,
  Se = 0.6,
  Ce = new e(0, 1, 0),
  we = [
    [`up`, 0.3],
    [`side`, 0.3],
    [`side`, -0.3],
    [`up`, 0.6],
    [`side`, 0.6],
    [`side`, -0.6],
    [`up`, 1],
    [`side`, 1],
    [`side`, -1],
    [`up`, -0.4],
    [`up`, 1.5],
    [`up`, -0.8],
    [`side`, 1.6],
    [`side`, -1.6],
    [`up`, -1.3],
  ],
  Te = [
    [4, 0, 1],
    [8, 0, 1],
    [4, 4, 1],
    [0, 5, 1],
    [8, 5, 1],
    [12, 3, 1],
    [6, 8, 0.9],
    [0, 0, 0.8],
    [6, 4, 0.8],
    [10, 6, 0.7],
    [4, 10, 0.7],
    [0, 0, 0.6],
  ],
  Ee = [
    {
      d: 20,
      len: [0.8, 0.7, 3.5, 8, 7, 2.4, 1.8],
      r: 0.34,
      chela: !0,
      home: [14, 16],
    },
    {
      d: 22,
      len: [1.2, 1, 11, 19.5, 16.5, 3.5, 12.5],
      r: 0.85,
      chela: !0,
      home: [50, 16],
      bends: [0.05, -0.03, -0.03],
    },
    {
      d: 25,
      len: [0.9, 0.8, 3.5, 9.5, 4, 8, 2.3],
      r: 0.45,
      chela: !1,
      home: [1, 20],
    },
    {
      d: 28.5,
      len: [0.9, 0.8, 3.5, 9.5, 4.2, 8.5, 2.3],
      r: 0.45,
      chela: !1,
      home: [-13.5, 20],
    },
    {
      d: 32,
      len: [0.9, 0.8, 3.5, 9, 4.3, 9, 2.4],
      r: 0.42,
      chela: !1,
      home: [-25.5, 15],
    },
  ];
function De() {
  let e = new o({ color: 10263708, roughness: 0.55 });
  return {
    shell: new o({ color: 10263708, roughness: 0.55, side: 2 }),
    app: e,
    plate: new o({ color: 10263708, roughness: 0.55, side: 2 }),
    eye: new o({ color: 3158064, roughness: 0.3 }),
    setae: new x({ color: 12303291, transparent: !0, opacity: 0.6 }),
    inner: e,
    feather: j(10263708, 0.9),
  };
}
var Oe = class {
    def;
    side;
    index;
    arts = [];
    target = V();
    planted = new e();
    state = `stance`;
    swingT = 0;
    swingDur = 0.2;
    swingFromW = V();
    swingToW = V();
    phaseOff = 0;
    lastPhase = 0;
    airFrom = V();
    airK = 0;
    open = 0.3;
    twist = 0;
    fingers = [];
    attach;
    L1;
    link2;
    chord = 0;
    chordAng = 0;
    reach = 0;
    constructor(e, t, n) {
      if (
        ((this.def = e),
        (this.side = t),
        (this.index = n),
        (this.attach = V(P(e.d), -4.6, t * (1.3 + n * 0.25))),
        !e.chela)
      ) {
        let e = (n === 3) == t < 0;
        this.phaseOff = (e ? 0 : 0.5) + (4 - n) * 0.07;
      }
      let r = e.len;
      this.L1 = r[2] + r[3];
      let i = e.bends ?? (e.chela ? [0.18, -0.22, -0.3] : [0.22, -0.08, -0.38]);
      this.link2 = [
        { dir: i[0], len: r[4] },
        { dir: i[1], len: r[5] },
        { dir: i[2], len: r[6] },
      ];
      let a = 0,
        o = 0;
      for (let e of this.link2)
        (a += Math.cos(e.dir) * e.len), (o += Math.sin(e.dir) * e.len);
      (this.chord = Math.hypot(a, o)),
        (this.chordAng = Math.atan2(o, a)),
        (this.reach = r[0] + r[1] + this.L1 + this.chord);
    }
  },
  ke = class {
    object = new i();
    B = new f();
    somites = [];
    telson = new f();
    shell;
    shellFar;
    merged = null;
    uropods = [];
    legs = [];
    pleopods = [];
    whips = [];
    eyes = [];
    maxillipeds = [];
    scales = [];
    bodyMeshes = [];
    appMeshes = [];
    plateMeshes = [];
    setaeLines = [];
    eyeMeshes = [];
    featherMeshes = [];
    mats;
    ground = 0;
    mode = `auto`;
    act = `graze`;
    actTime = 0;
    actLen = 8;
    time = 0;
    heading = 0;
    lift = 0;
    turn = 0;
    range = 0.08;
    fan = 0.5;
    curl = 0;
    rnd = M(7);
    flipV = 0;
    constructor(e = De()) {
      (this.mats = e),
        this.object.scale.setScalar(0.001),
        this.object.add(this.B),
        this.B.position.set(0, 14, 0),
        (this.B.rotation.z = ye),
        this.buildCarapace(),
        this.buildAbdomen(),
        this.buildHead(),
        this.buildLegs(),
        this.restPose(),
        this.object.updateMatrixWorld(!0);
      let t = new u([this.B, ...this.somites, this.telson]);
      this.shell.bind(t, this.shell.matrixWorld),
        this.shellFar.bind(t, this.shellFar.matrixWorld);
    }
    addBody(e, t, n = `body`) {
      let i = new r(t, this.mats.shell);
      return (
        (i.castShadow = !0),
        (i.receiveShadow = !0),
        (i.userData.part = n),
        e.add(i),
        this.bodyMeshes.push(i),
        i
      );
    }
    addApp(e, t, n = `leg`, i = ``, a = 0, o = 0) {
      let s = new r(t, this.mats.app);
      return (
        (s.castShadow = !0),
        (s.userData = { part: n, kind: i, art: a, leg: o }),
        e.add(s),
        this.appMeshes.push(s),
        s
      );
    }
    addFeather(e, t) {
      let n = new r(t, this.mats.feather);
      return (n.renderOrder = 2), e.add(n), this.featherMeshes.push(n), n;
    }
    addSetae(e, t) {
      let n = new v(t, this.mats.setae);
      return e.add(n), this.setaeLines.push(n), n;
    }
    buildCarapace() {
      let e = new s(ge(), this.mats.shell);
      (e.castShadow = !0),
        (e.receiveShadow = !0),
        (e.frustumCulled = !1),
        (e.userData.part = `shell`),
        this.object.add(e),
        this.bodyMeshes.push(e),
        (this.shell = e);
      let t = new s(ge(0.2, 0.8, 12), this.mats.shell);
      (t.castShadow = !0),
        (t.receiveShadow = !0),
        (t.frustumCulled = !1),
        (t.visible = !1),
        (t.userData.part = `shell`),
        this.object.add(t),
        this.bodyMeshes.push(t),
        (this.shellFar = t);
      let n = [],
        r = -0.5;
      for (let e = 0; e < 90; e++) {
        let t = D(20, r, e / 89),
          i = P(t),
          a = N(14.5, 12, t),
          o = se(Math.max(t, 10.5)) - 14,
          s = D(Math.max(o, 3.6), 5.2 + 0.8 * N(12.5, r, t), a),
          c = 0;
        if (t > 1.5 && t < 19.5) {
          let e = ((19.5 - t) / 18) * 12,
            n = e - Math.floor(e);
          c =
            D(0.42, 0.25, (19.5 - t) / 18) *
            (n < 0.7 ? n / 0.7 : (1 - n) / 0.3) ** 1.3;
        }
        let l = 0;
        if (t > 0.3 && t < 7) {
          let e = ((7 - t) / 6.7) * 3,
            n = e - Math.floor(e);
          l = 0.3 * (n < 0.7 ? n / 0.7 : (1 - n) / 0.3) ** 1.3;
        }
        let u =
          D(Math.max(1.4, s - (o - 0.8)), D(1.4, 0.15, N(9, r, t)), a) + l;
        n.push({
          p: V(i, s - 0.5, 0),
          up: V(0, 1, 0),
          side: V(0, 0, 1),
          top: 0.5 + c + 0.05,
          bot: u - 0.5,
          th: D(1.2, D(0.45, 0.12, N(12, r, t)), a),
        });
      }
      (n[89].top = 0.05),
        (n[89].bot = 0.05),
        this.addApp(this.B, ee(n, 4), `plate`, `rostrum`);
    }
    buildAbdomen() {
      let e = this.B,
        t = V(0, 14, 0);
      for (let n = 0; n < 6; n++) {
        let r = z(R[n]),
          i = new f();
        if (
          (i.position.copy(r).sub(t),
          e.add(i),
          this.somites.push(i),
          (e = i),
          (t = r),
          n < 5)
        )
          for (let e of [1, -1]) this.buildPleopod(i, n, e);
      }
      let n = z(R[6]);
      this.telson.position.copy(n).sub(t), this.somites[5].add(this.telson);
      let r = [
          [61.4, 17.3, 15.4, 1.6],
          [63, 17.1, 15.8, 1.35],
          [65, 16.9, 16, 1],
          [67, 16.7, 16.1, 0.6],
          [68.6, 16.55, 16.2, 0.25],
          [69.2, 16.45, 16.3, 0.05],
        ],
        a = [],
        o = (e) => T(r.map((t) => [t[0], t[e]]));
      for (let e = 0; e <= 16; e++) {
        let t = D(61.4, 69.2, e / 16),
          n = o(1)(t),
          r = o(2)(t),
          i = (n + r) / 2;
        a.push({
          x: P(t),
          y: i,
          ht: Math.max(0.05, n - i),
          hb: Math.max(0.05, i - r),
          w: Math.max(0.05, o(3)(t)),
          n: 2.6,
          narrow: 0.1,
        });
      }
      let s = ne(a, 16);
      s.translate(-n.x, -n.y, 0), this.addBody(this.telson, s, `telson`);
      let c = [],
        l = [];
      for (let e = 0; e < 9; e++) {
        let t = D(-0.9, 0.9, e / 8);
        c.push(V(P(69) - n.x, 16.4 - n.y, Math.sin(t) * 0.2)),
          l.push(V(-1, 0.05, Math.sin(t) * 1.2));
      }
      this.addSetae(
        this.telson,
        A(c, l, (e) => (e % 2 ? 1 : 0.7)),
      );
      for (let e of [1, -1]) {
        let t = new i();
        t.position.set(P(61.6) - n.x, 15.9 - n.y, e * 1.2), this.telson.add(t);
        let r = this.addBody(t, E(1.6, 0.8, 0.7, { flat: 0.7 }), `uropod`);
        r.rotation.y = -Math.PI / 2 + e * 0.4;
        for (let n of [
          { len: 7.8, w: 3.4, yaw: 0.16, y: 0.15, outer: !1 },
          { len: 8.6, w: 4.2, yaw: 0.42, y: -0.15, outer: !0 },
        ]) {
          let r = new i();
          r.position.set(-0.7, 0, e * 0.3),
            (r.userData = { yaw: n.yaw, side: e, outer: n.outer }),
            t.add(r);
          let a = (e) =>
              n.w *
              Math.sin(Math.PI * Math.min(1, 0.03 + e * 0.99)) ** 0.42 *
              (0.55 + 0.45 * Math.min(1, e * 2.5)) *
              (1 - 0.12 * e * e),
            o = (t) => -e * (n.outer ? 0.5 : 0.25) * Math.sin(Math.PI * t),
            s = re(n.len, a, 0.22, { skew: o, n: 14, m: 6, cup: 0.12 }),
            c = this.addApp(r, s, `plate`, n.outer ? `uroOut` : `uroIn`);
          c.position.y = n.y;
          let l = [],
            u = [];
          for (let t = 0; t <= 30; t++) {
            let r = 0.45 + (t / 30) * 0.55,
              i = a(r) / 2,
              s = o(r);
            for (let t of [1, -1])
              (n.outer && t === e * -1 && r < 0.85) ||
                (l.push(V(s + t * i, n.y, r * n.len)),
                u.push(V(t * 1, 0, 0.6 + r)));
          }
          this.addSetae(
            r,
            A(l, u, (e) => 0.4 + 0.15 * Math.sin(e * 1.7)),
          ),
            this.uropods.push(r);
        }
      }
    }
    buildPleopod(e, t, n) {
      let r = (t === 0 ? 0.8 : t === 4 ? 0.85 : 1) * U,
        a = new i(),
        o = (R[t] + R[t + 1]) / 2;
      a.position.copy(V(P(o), ce(o) + 1.3 * U, n * 0.45 * U).sub(z(R[t]))),
        e.add(a);
      let s = 0.7 * r,
        c = this.addApp(
          a,
          E(s, 0.17 * r, 0.12 * r, { flat: 0.7 }),
          `leg`,
          `pleoProt`,
        );
      c.rotation.x = Math.PI / 2;
      let l = [],
        u = M(t * 13 + (n > 0 ? 1 : 2));
      for (let [e, t] of [
        [0, 1.55 * r],
        [1, 1.35 * r],
      ]) {
        let o = new i();
        o.position.set(0, -s + 0.05 * U, n * (e === 0 ? 0.07 : -0.06) * U),
          (o.userData.splay = n * (e === 0 ? 0.22 : -0.1)),
          a.add(o);
        let c = this.addApp(
          o,
          E(t, 0.07 * r, 0.025 * U, { flat: 0.55, knob: 0, rings: 4, seg: 5 }),
          `leg`,
          `pleoRamus`,
        );
        (c.rotation.x = Math.PI / 2), (c.castShadow = !1);
        let d = 1.35 * r;
        for (let [e, r] of [
          [0, 0],
          [1.15 + u() * 0.3, 0.02],
        ]) {
          let i = this.addFeather(o, O(t * 1.08, d));
          i.position.set(0, (-0.08 - r) * U, 0), (i.rotation.y = e * n);
        }
        l.push(o);
      }
      (a.userData.side = n),
        this.pleopods.push({ group: a, rami: l, phase: t * 0.85 });
    }
    buildHead() {
      let e = this.B;
      for (let t of [1, -1]) {
        let n = new i();
        n.position.set(P(15), 3.9, t * 1.4), e.add(n);
        let a = V(P(12.5), 4.9, t * 3.4)
            .clone()
            .sub(n.position),
          o = a.length() - 0.8;
        H(this.addApp(n, E(o, 0.95, 0.85, { knob: 0 }), `stalk`, `stalk`), a);
        let s = new r(new h(1.1, 22, 14), this.mats.eye);
        s.position.copy(a),
          (s.castShadow = !0),
          n.add(s),
          this.eyeMeshes.push(s),
          this.eyes.push(n);
        let c = new i();
        c.position.set(P(13), 1, t * 1), e.add(c);
        let l = V(1, 0.05, t * 0.04).normalize(),
          u = V();
        for (let [e, t, n, r] of [
          [4.4, 0.75, 0.55, 0.6],
          [2.6, 0.45, 0.4, 0.9],
          [2.3, 0.38, 0.33, 1],
        ]) {
          let i = this.addApp(c, E(e, t, n, { flat: r }), `antenna`, `a1ped`);
          i.position.copy(u),
            H(i, l),
            (u = u.clone().addScaledVector(l, e * 0.97)),
            l.applyAxisAngle(V(0, 0, 1), 0.02).normalize();
        }
        let d = this.addApp(
          c,
          E(2.4, 0.3, 0.05, { knob: 0 }),
          `antenna`,
          `sty`,
        );
        d.position.set(0.3, -0.25, t * 0.6), H(d, V(1, 0, t * 0.3));
        let f = u.clone().add(c.position);
        for (let e of [`outer`, `inner`]) {
          let n = e === `outer` ? 45 : 36,
            r = e === `outer` ? 0.24 : 0.19,
            i = new te(44, (e) => D(r, 0.035, e ** 0.7), 5),
            a = this.addApp(this.object, i.geometry, `antenna`, `a1flag`);
          (a.frustumCulled = !1),
            this.whips.push({
              tube: i,
              mesh: a,
              pts: Array.from({ length: 44 }, () => V()),
              len: n,
              side: t,
              kind: e,
              base: f.clone(),
              dir: l.clone(),
              flick: 0,
              nextFlick: 1 + this.rnd() * 2,
            });
        }
        let p = this.addApp(
          e,
          E(1.2, 0.2, 0.03, { knob: 0, rings: 5 }),
          `antenna`,
          `sty`,
        );
        p.position.set(P(11.5), 0.4, t * 2.6), H(p, V(1, 0.05, t * 0.15));
        let m = this.addApp(
          e,
          E(3.6, 0.6, 0.45, { flat: 0.75 }),
          `antenna`,
          `a2ped`,
        );
        m.position.set(P(14.5), -0.6, t * 1.9), H(m, V(1, 0.02, t * 0.12));
        let g = new i();
        g.position.set(P(12.8), 0, t * 2.3), e.add(g);
        let _ = (e) =>
            2.3 *
            Math.sin(Math.PI * Math.min(1, 0.06 + e * 0.97)) ** 0.55 *
            (1 - 0.3 * e),
          v = 8.8,
          y = re(v, _, 0.15, {
            n: 12,
            m: 5,
            skew: (e) => t * 0.25 * Math.sin(Math.PI * e),
            cup: 0.1,
          }),
          b = this.addApp(g, y, `plate`, `scale`);
        b.rotation.set(0, Math.PI / 2 - t * 0.1, 0),
          b.rotateZ(t * 0.3),
          b.rotateX(-0.03),
          this.scales.push(g);
        {
          let e = [],
            n = [];
          for (let r = 0; r <= 24; r++) {
            let i = 0.35 + (r / 24) * 0.63,
              a = _(i) / 2,
              o = t * 0.25 * Math.sin(Math.PI * i);
            e.push(V(o - a, 0, i * v)), n.push(V(-1, 0, 0.5));
          }
          this.addSetae(
            b,
            A(e, n, (e) => 0.5 + 0.15 * Math.sin(e * 2.1)),
          );
        }
        let x = this.addApp(g, E(4.5, 0.4, 0.3), `antenna`, `a2ped`);
        x.position.set(-0.3, -0.35, -t * 0.3), H(x, V(1, 0, t * 0.05));
        let S = V(P(7.5), -0.3, t * 2),
          C = new te(90, (e) => D(0.24, 0.03, e ** 0.5), 5),
          w = this.addApp(this.object, C.geometry, `antenna`, `a2flag`);
        (w.frustumCulled = !1),
          this.whips.push({
            tube: C,
            mesh: w,
            pts: Array.from({ length: 90 }, () => V()),
            len: 105,
            side: t,
            kind: `antenna`,
            base: S,
            dir: V(1, 0.12, t * 0.18).normalize(),
            flick: 0,
            nextFlick: 0,
          });
        let ee = [],
          T = e,
          ne = [V(P(15.5), -3, t * 0.9), V(), V()],
          O = [4.2, 3.6, 3.2],
          k = [
            [0, -t * 0.12, -0.2],
            [0, 0, 0.12],
            [0, 0, 0.08],
          ];
        for (let e = 0; e < 3; e++) {
          let t = new i();
          t.position.copy(e === 0 ? ne[0] : V(O[e - 1], 0, 0)),
            t.rotation.set(k[e][0], k[e][1], k[e][2]),
            T.add(t);
          let n = this.addApp(
            t,
            E(O[e], 0.34 - e * 0.06, 0.27 - e * 0.06),
            `leg`,
            `mxp`,
            e,
          );
          (n.rotation.y = Math.PI / 2), ee.push(t), (T = t);
        }
        let j = [],
          M = [];
        for (let e = 0; e < 36; e++)
          j.push(V(O[2] * (0.1 + (e / 36) * 0.9), 0.08, 0)),
            M.push(V(0.7, e % 2 ? 0.9 : -0.9, t * (0.2 + (e % 3) * 0.2)));
        this.addSetae(
          T,
          A(j, M, (e) => 0.6 + (0.4 * ((e * 7) % 5)) / 5),
        ),
          this.maxillipeds.push(ee);
      }
    }
    buildLegs() {
      Ee.forEach((e, t) => {
        for (let n of [1, -1]) {
          let r = new Oe(e, n, t),
            i = e.len,
            a = e.r,
            o = e.chela
              ? [a * 1.1, a, a * 0.95, a, a * 0.85, a * 1.05, a * 0.55]
              : [a * 1.1, a * 1, a * 0.95, a * 1, a * 0.82, a * 0.7, a * 0.45];
          for (let a = 0; a < 7 && !(e.chela && a === 6); a++) {
            let s = o[a],
              c =
                a === 6
                  ? 0.02
                  : (o[a + 1] ?? s * 0.6) * (e.chela && a === 5 ? 0.85 : 1),
              l = E(i[a], s, a === 5 && !e.chela ? c * 0.9 : c, {
                flat: a === 3 ? 0.8 : 1,
                rings: a >= 3 ? 6 : 4,
                knob: 0.05,
                seg: 6,
              }),
              u = this.addApp(
                this.object,
                l,
                `leg`,
                e.chela ? `chela` : `walk`,
                a,
                t,
              );
            if (
              ((u.matrixAutoUpdate = !1),
              r.arts.push({ mesh: u, len: i[a] }),
              a >= 3 && !(e.chela && a >= 5 && t === 0))
            ) {
              let r = [],
                o = [],
                l = !e.chela && a >= 5,
                d = l
                  ? a === 5
                    ? 9
                    : 4
                  : Math.round(i[a] * (e.chela && t === 1 ? 7 : 1.2)),
                f = M(t * 31 + a * 7 + (n > 0 ? 3 : 4));
              for (let e = 0; e < d; e++) {
                let t = (e + 0.3 + f() * 0.4) / d,
                  n = l ? Math.PI : f() * Math.PI * 2,
                  u = D(s, c, t) * 0.85;
                r.push(V(Math.sin(n) * u, Math.cos(n) * u, t * i[a])),
                  o.push(
                    l
                      ? V(0, -0.7, 1)
                      : V(Math.sin(n) * 0.8, Math.cos(n) * 0.8, 1),
                  );
              }
              this.addSetae(
                u,
                A(r, o, () =>
                  l
                    ? a === 5
                      ? 0.35
                      : 0.25
                    : e.chela && t === 1
                      ? 0.18 + f() * 0.12
                      : 0.25 + f() * 0.2,
                ),
              );
            }
          }
          if (e.chela)
            for (let e = 0; e < 2; e++) {
              let n = E(
                  i[6],
                  a * (t === 1 ? 0.75 : 0.5),
                  t === 1 ? 0.12 : 0.04,
                  {
                    rings: t === 1 ? 8 : 5,
                    knob: 0,
                    seg: 6,
                    flat: t === 1 ? 0.7 : 1,
                  },
                ),
                o = this.addApp(this.object, n, `leg`, `finger`, e, t);
              (o.matrixAutoUpdate = !1), r.fingers.push(o);
              let s = [],
                c = [];
              for (let t = 0; t < 30; t++) {
                let n = D(-0.8, 0.8, t / 29),
                  r = 0.55 + (0.45 * ((t * 7) % 30)) / 30;
                s.push(V(0, (e ? -1 : 1) * 0.04, r * i[6])),
                  c.push(
                    V(Math.sin(n) * 0.9, (e ? -1 : 1) * 0.5 * Math.cos(n), 1),
                  );
              }
              this.addSetae(
                o,
                A(s, c, (e) =>
                  t === 1 ? 0.15 : 0.35 + 0.12 * Math.sin(e * 1.9),
                ),
              );
            }
          this.legs.push(r);
        }
      });
    }
    restPose() {
      this.B.position.set(0, 14, 0),
        this.B.rotation.set(0, 0, ye),
        this.somites.forEach((e) => e.rotation.set(0, 0, 0)),
        this.telson.rotation.set(0, 0, 0),
        (this.fan = 0.5),
        this.poseFan(),
        this.object.updateMatrixWorld(!0);
      for (let e of this.legs)
        e.target.copy(this.homeOf(e)),
          e.def.chela && e.target.copy(this.chelaRest(e)),
          e.planted.copy(this.object.localToWorld(e.target.clone())),
          (e.state = `stance`);
      (this.lag = {
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        pitch: 0,
        roll: 0,
        yaw: 0,
        vp: 0,
        vr: 0,
        vyaw: 0,
      }),
        (this.lift = 0),
        (this.speed = 0),
        (this.turn = 0),
        this.poseLegs(),
        this.posePleopods(0, 0),
        this.poseWhips(0),
        this.merged?.sync(),
        this.object.updateMatrixWorld(!0);
    }
    legSpread = 1;
    homeOf(e) {
      let t = e.side > 0 ? ([0.7, -0.6, 0.5][e.index - 2] ?? 0) * U : 0;
      return V(
        e.def.home[0] + t,
        0,
        e.side * (e.def.home[1] + (e.side > 0 ? 0.3 * U : 0)) * this.legSpread,
      );
    }
    chelaRest(e) {
      if (e.index === 1) return V(P(-38), 2.5, e.side * 14 * this.legSpread);
      let t = V(P(9.5), -13.2, e.side * 14);
      return this.B.localToWorld(t).applyMatrix4(
        new l().copy(this.object.matrixWorld).invert(),
      );
    }
    poseFan() {
      for (let e of this.uropods) {
        let { yaw: t, side: n } = e.userData,
          r = t * D(0.35, 1.9, this.fan);
        e.rotation.set(0, -Math.PI / 2 + n * r, 0),
          e.rotateX(0.15),
          e.rotateZ(-n * 0.3);
      }
    }
    bInv = new l();
    poseLegs() {
      this.B.updateMatrix();
      let e = this.B.matrix,
        t = new y().setFromRotationMatrix(e),
        n = V(),
        r = V(),
        i = V(),
        a = V(),
        o = V(),
        s = V(),
        c = V(),
        l = V(),
        u = V(),
        d = V();
      for (let f of this.legs) {
        let p = f.def.len;
        n.copy(f.attach).applyMatrix4(e);
        let m = V(
          f.def.chela ? 0.35 : 0.05 * (2 - f.index),
          -0.75,
          f.side * 0.8,
        )
          .normalize()
          .applyQuaternion(t);
        this.place(f.arts[0].mesh, n, m, V(0, 1, 0).applyQuaternion(t)),
          d.copy(n).addScaledVector(m, p[0]);
        let h = V(f.def.chela ? 0.5 : 0.1, -0.5, f.side * 1)
          .normalize()
          .applyQuaternion(t);
        this.place(f.arts[1].mesh, d, h, V(0, 1, 0).applyQuaternion(t)),
          r.copy(d).addScaledVector(h, p[1]),
          a.copy(f.target);
        let g = (
          f.def.chela
            ? V(0.4, 0.9, f.side * (0.9 - 0.5 * this.threat))
            : V(be[f.index - 2] * 0.3, 1, f.side * 0.25)
        ).applyQuaternion(t);
        o.subVectors(a, r);
        let _ = o.length();
        o.normalize();
        let v = f.L1,
          y = f.chord;
        (_ = Math.min(_, (v + y) * 0.999)),
          (_ = Math.max(_, Math.abs(v - y) * 1.001 + 0.01)),
          a.copy(r).addScaledVector(o, _);
        let b = (v * v - y * y + _ * _) / (2 * _),
          x = Math.sqrt(Math.max(0, v * v - b * b)),
          S = (e) => (
            s.copy(g).applyAxisAngle(o, e),
            s.addScaledVector(o, -s.dot(o)).normalize(),
            i.copy(r).addScaledVector(o, b).addScaledVector(s, x)
          ),
          C = (e) => {
            S(e), c.crossVectors(o, s).normalize();
            let t = f.def.r + 0.3,
              n = -1;
            for (let e of [0.4, 0.75, 1])
              n = Math.max(n, this.sink(d.copy(r).lerp(i, e), t));
            l.subVectors(a, i).normalize(), u.crossVectors(c, l), d.copy(i);
            let p = f.link2.length - 1;
            return (
              f.link2.forEach((e, r) => {
                let i = e.dir - f.chordAng,
                  a = Math.cos(i),
                  o = Math.sin(i);
                (d.x += (l.x * a + u.x * o) * e.len),
                  (d.y += (l.y * a + u.y * o) * e.len),
                  (d.z += (l.z * a + u.z * o) * e.len),
                  (r < p || f.def.chela) && (n = Math.max(n, this.sink(d, t)));
              }),
              n
            );
          };
        if (this.floorAt && this.collide) {
          let e = 0,
            t = 1 / 0;
          for (let n of [
            0,
            f.twist,
            0.3,
            -0.3,
            0.6,
            -0.6,
            1,
            -1,
            1.5,
            -1.5,
            2.2,
            -2.2,
            Math.PI,
          ]) {
            let r = C(n);
            if (r <= 0) {
              (e = n), (t = r);
              break;
            }
            r < t && ((t = r), (e = n));
          }
          f.twist += (e - f.twist) * 0.25;
        } else f.twist = 0;
        S(f.twist),
          c.crossVectors(o, s).normalize(),
          l.subVectors(i, r).normalize(),
          u.crossVectors(c, l),
          this.place(f.arts[2].mesh, r, l, u),
          d.copy(r).addScaledVector(l, p[2]),
          this.place(f.arts[3].mesh, d, l, u),
          l.subVectors(a, i).normalize(),
          u.crossVectors(c, l);
        let w = i.clone();
        f.link2.forEach((e, t) => {
          let n = e.dir - f.chordAng,
            r = l
              .clone()
              .multiplyScalar(Math.cos(n))
              .addScaledVector(u, Math.sin(n)),
            i = V().crossVectors(c, r);
          if (f.def.chela && t === 2) {
            let e = f.open * 0.5;
            f.fingers.forEach((t, r) => {
              let i = n + (r === 0 ? e : -e * 0.4),
                a = l
                  .clone()
                  .multiplyScalar(Math.cos(i))
                  .addScaledVector(u, Math.sin(i));
              this.place(t, w, a, V().crossVectors(c, a));
            });
          } else this.place(f.arts[4 + t].mesh, w, r, i);
          w.addScaledVector(r, e.len);
        });
      }
    }
    place(e, t, n, r) {
      let i = n.clone().normalize(),
        a = V().crossVectors(r, i).normalize(),
        o = V().crossVectors(i, a);
      e.matrix.makeBasis(a, o, i).setPosition(t),
        (e.matrixWorldNeedsUpdate = !0);
    }
    posePleopods(e, t, n = 3) {
      for (let r of this.pleopods) {
        let i = e * n * Math.PI * 2 + r.phase,
          a = Math.sin(i);
        r.group.rotation.set(
          -r.group.userData.side * 0.3,
          0,
          -0.85 + t * (0.5 + 0.5 * a) * 1.6,
          `ZXY`,
        );
        let o = 0.5 + 0.5 * Math.cos(i);
        r.rami.forEach((e) => {
          e.rotation.set(
            e.userData.splay * (0.5 + o),
            0,
            -0.25 - 0.35 * t * Math.sin(i - 0.6),
          );
        });
      }
    }
    poseWhips(e) {
      this.B.updateMatrix();
      let t = this.B.matrix,
        n = new y().setFromRotationMatrix(t);
      for (let r of this.whips) {
        let i = r.pts.length,
          a = r.len / (i - 1),
          o = r.dir.clone(),
          s = r.base.clone(),
          c = r.side,
          l,
          u;
        if (r.kind === `antenna`) {
          let t =
            0.55 * Math.sin(e * 0.7 + (c > 0 ? 0 : 2.1)) +
            0.25 * Math.sin(e * 1.9 + c);
          o.applyAxisAngle(V(0, 1, 0), -c * (0.05 + 0.15 * t)),
            o.applyAxisAngle(
              V(0, 0, 1),
              0.12 + 0.08 * Math.sin(e * 0.9 + c * 1.3),
            ),
            (l = (-c * (0.9 + 0.35 * t)) / r.len),
            (u = -0.3 / r.len);
        } else {
          let t = r.kind === `outer`,
            n = r.flick;
          o.applyAxisAngle(V(0, 1, 0), -c * (t ? 0.25 : 0.08)),
            o.applyAxisAngle(
              V(0, 0, 1),
              (t ? 0.75 : 0.55) - n * 0.5 + 0.08 * Math.sin(e * 2.3 + c),
            ),
            (l = (-c * (t ? 0.6 : 0.3)) / r.len),
            (u = ((t ? -1 : -0.8) - n * 0.8) / r.len);
        }
        for (let n = 0; n < i; n++) {
          r.pts[n].copy(s).applyMatrix4(t);
          let d = n / (i - 1),
            f =
              (r.kind === `antenna`
                ? 0.06 * Math.sin(e * 1.6 - d * 7 + c) * d
                : 0.03 * Math.sin(e * 4 - d * 6)) *
              (7 / r.len);
          if (
            (o
              .applyAxisAngle(V(0, 1, 0), l * a + f * a * 0.5)
              .applyAxisAngle(V(0, 0, 1), u * a + f * a * 0.4)
              .normalize(),
            this.floorAt &&
              this.collide &&
              this.sink(
                this.tmpL.copy(s).addScaledVector(o, a).applyMatrix4(t),
                0.3,
              ) > 0)
          ) {
            let e = V().crossVectors(o, V(0, 1, 0));
            e.lengthSq() < 1e-6 && e.set(0, 0, 1), e.normalize();
            let n = !1;
            for (let [r, i] of we) {
              let l = o
                .clone()
                .applyAxisAngle(r === `up` ? e : Ce, r === `side` ? i * c : i);
              if (
                this.sink(
                  this.tmpL.copy(s).addScaledVector(l, a).applyMatrix4(t),
                  0.3,
                ) <= 0
              ) {
                o.copy(l), (n = !0);
                break;
              }
            }
            if (!n) continue;
          }
          s.addScaledVector(o, a);
        }
        for (let e of r.pts) e.y = Math.max(e.y, 0.2 + this.ground);
        r.tube.set(r.pts, V(0, 1, 0).applyQuaternion(n));
      }
    }
    setMode(e) {
      (this.mode = e), e !== `auto` && this.startAct(e);
    }
    startAct(e) {
      (this.act = e), (this.actTime = 0);
      let t = this.rnd();
      (this.actLen =
        e === `graze`
          ? 6 + t * 8
          : e === `walk`
            ? 4 + t * 5
            : e === `swim`
              ? 3 + t * 3
              : 1.8),
        (this.segT = 0),
        (this.segLen = 0),
        e === `flip` && (this.flipV = 70 * U);
    }
    nextAct() {
      if (this.mode !== `auto`) {
        this.startAct(this.mode === `flip` ? `graze` : this.mode),
          this.mode === `flip` && (this.mode = `graze`);
        return;
      }
      let e = this.rnd(),
        t = this.act;
      if (t === `flip` || t === `swim`) return this.startAct(`graze`);
      if (this.stay)
        return this.startAct(e < 0.55 && t === `graze` ? `walk` : `graze`);
      this.startAct(
        e < 0.5
          ? t === `graze`
            ? `walk`
            : `graze`
          : e < 0.85
            ? `graze`
            : e < 0.96
              ? `swim`
              : `flip`,
      );
    }
    speed = 0;
    sCmd = 0;
    rCmd = 0;
    gait = 0;
    gaitT = 0.6;
    gaitOn = 0;
    segT = 0;
    segLen = 0;
    lag = {
      x: 0,
      y: 0,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      pitch: 0,
      roll: 0,
      yaw: 0,
      vp: 0,
      vr: 0,
      vyaw: 0,
    };
    prevSpeed = 0;
    swimV = 0;
    lean = V();
    baseY = null;
    groundAt = null;
    floorAt = null;
    collide = !0;
    tmpW = new e();
    sink(e, t = 0) {
      if (!this.floorAt || !this.collide) return -1;
      let n = this.tmpW.copy(e).applyMatrix4(this.object.matrixWorld);
      return (this.floorAt(n.x, n.y, n.z) - n.y) * 1e3 + t;
    }
    clearOf(e, t, n) {
      if (!this.floorAt) return e;
      let r = this.sink(e, n);
      if (r <= 0) return e;
      if (r < 6) return e.clone().setY(e.y + r);
      let i = t.attach.clone().applyMatrix4(this.B.matrix);
      for (let t = 0.9; t > 0.3; t -= 0.1) {
        let r = i.clone().lerp(e, t),
          a = this.sink(r, n);
        if (a <= 0) return r;
        if (a < 6) return r.setY(r.y + a);
      }
      return e.clone().setY(e.y + r);
    }
    lineSink(e, t, n) {
      let r = -1;
      for (let i of [0.2, 0.4, 0.6, 0.8, 1])
        r = Math.max(r, this.sink(this.tmpL.copy(e).lerp(t, i), n));
      return r;
    }
    clearArm(e, t, n) {
      if (((e = this.clearOf(e, t, n)), !this.floorAt)) return e;
      let r = t.attach.clone().applyMatrix4(this.B.matrix);
      if (this.lineSink(r, e, n) <= 0) return e;
      for (let [i, a, o] of Te) {
        let s = r.clone().lerp(e, o);
        if (
          ((s.z -= t.side * i),
          (s.y += a),
          this.sink(s, n) <= 0 && this.lineSink(r, s, n) <= 0)
        )
          return s;
      }
      return e;
    }
    tmpL = new e();
    blocked = null;
    home = new c(0, 0);
    stay = !1;
    lurk = null;
    lurkPhase = `hide`;
    lurkT = 3;
    threat = 0;
    scare() {
      this.lurk &&
        this.lurkPhase !== `retreat` &&
        this.lurkPhase !== `hide` &&
        this.lurkPhase !== `threat` &&
        ((this.lurkPeekLeft = Math.max(
          this.lurkPhase === `peek` ? this.lurkT : 0,
          6 + this.rnd() * 8,
        )),
        (this.lurkPhase = `threat`),
        (this.lurkT = 0.9 + this.rnd() * 0.6),
        (this.lurkRetreat = this.rnd() < 0.5));
    }
    lurkRetreat = !1;
    lurkNext = 5;
    lurkPeekLeft = 0;
    slope = 0;
    slopeRoll = 0;
    avoidT = 0;
    gAt(e, t) {
      return this.groundAt
        ? this.groundAt(e, t)
        : (this.baseY ?? this.object.position.y);
    }
    planLurk(e) {
      let t = this.lurk,
        n = this.object;
      (this.act = `graze`), (this.actTime = 0), (this.lurkT -= e);
      let r = Math.cos(t.heading),
        i = -Math.sin(t.heading),
        a = Math.hypot(t.outside.x - t.inside.x, t.outside.y - t.inside.y),
        o =
          ((n.position.x - t.inside.x) * r + (n.position.z - t.inside.y) * i) /
          Math.max(1e-4, a),
        s = o,
        c = 0;
      switch (this.lurkPhase) {
        case `hide`:
          (s = 0),
            (c = 2 * U),
            this.lurkT < 0 && ((this.lurkPhase = `creep`), (this.lurkT = 14));
          break;
        case `creep`:
          (s = 1),
            (c = (3.5 + 2 * Math.max(0, Math.sin(this.time * 1.7))) * U),
            (o > 0.97 || this.lurkT < 0) &&
              ((this.lurkPhase = `peek`),
              (this.lurkT = 30 + this.rnd() * 20),
              (this.lurkNext = 4 + this.rnd() * 6));
          break;
        case `peek`:
          (s = 0.96 + 0.04 * Math.sin(this.time * 0.17)),
            (c = 1.5 * U),
            (this.lurkNext -= e),
            this.lurkT < 0
              ? ((this.lurkPhase = `retreat`), (this.lurkT = 6))
              : this.lurkNext < 0 &&
                ((this.lurkNext = 6 + this.rnd() * 8),
                this.rnd() < 0.45 &&
                  ((this.lurkPeekLeft = this.lurkT),
                  (this.lurkPhase = `threat`),
                  (this.lurkT = 1.6 + this.rnd() * 1.6),
                  (this.lurkRetreat = !1)));
          break;
        case `threat`:
          (s = Math.max(0.8, o)),
            (c = 1.5 * U),
            this.lurkT < 0 &&
              ((this.lurkPhase = this.lurkRetreat ? `retreat` : `peek`),
              (this.lurkT =
                this.lurkPhase === `peek`
                  ? Math.max(3, this.lurkPeekLeft)
                  : 6));
          break;
        case `retreat`:
          (s = 0),
            (c = 7 * U),
            (o < 0.04 || this.lurkT < 0) &&
              ((this.lurkPhase = `hide`),
              (this.lurkT = 1.5 + this.rnd() * 2.5));
      }
      let l = (s - o) * a * 1e3,
        u = Math.abs(l) < 1.5 ? 0 : Math.sign(l) * Math.min(c, Math.abs(l) * 3),
        d = this.lurkPhase === `peek` ? 0.15 * Math.sin(this.time * 0.6) : 0,
        f = _e(
          Math.atan2(
            Math.sin(t.heading + d - this.heading),
            Math.cos(t.heading + d - this.heading),
          ) * 3,
          -0.8,
          0.8,
        ),
        p =
          ((n.position.x - t.inside.x) * -i + (n.position.z - t.inside.y) * r) *
          Math.min(1, e * 3);
      (n.position.x -= -i * p), (n.position.z -= r * p);
      let m = (u > this.speed ? 14 : 22) * U;
      (this.speed += Math.max(-m * e, Math.min(m * e, u - this.speed))),
        (this.turn += Math.max(-4 * e, Math.min(4 * e, f - this.turn))),
        (this.threat +=
          (+(this.lurkPhase === `threat`) - this.threat) *
          Math.min(1, e * (this.lurkPhase === `threat` ? 5 : 2.5)));
    }
    plan(e) {
      let t = this.object,
        n = this.act,
        r = Math.hypot(t.position.x - this.home.x, t.position.z - this.home.y),
        i = Math.atan2(t.position.z - this.home.y, this.home.x - t.position.x),
        a = Math.atan2(Math.sin(i - this.heading), Math.cos(i - this.heading)),
        o = N(this.range * 0.55, this.range, r);
      if (this.lurk) return this.planLurk(e);
      if (((this.segT += e), this.segT > this.segLen)) {
        this.segT = 0;
        let e = this.rnd();
        if (n === `walk`) {
          let t = this.sCmd < 0.5 || e < 0.72;
          (this.segLen = t ? 0.7 + this.rnd() * 1.8 : 0.25 + this.rnd() * 0.7),
            (this.sCmd = t ? (3.5 + this.rnd() * 4.5) * U : 0),
            (this.rCmd = (this.rnd() - 0.5) * (t ? 0.9 : 1.4));
        } else
          n === `graze`
            ? this.sCmd !== 0 || this.rCmd !== 0
              ? ((this.sCmd = 0),
                (this.rCmd = 0),
                (this.segLen = 2 + this.rnd() * 4))
              : e < 0.45
                ? ((this.rCmd =
                    (this.rnd() < 0.5 ? -1 : 1) * (0.5 + this.rnd() * 0.5)),
                  (this.segLen = 0.35 + this.rnd() * 0.4))
                : e < 0.8
                  ? ((this.sCmd = (2.5 + this.rnd() * 1.5) * U),
                    (this.rCmd = (this.rnd() - 0.5) * 0.4),
                    (this.segLen = 0.4 + this.rnd() * 0.5))
                  : (this.segLen = 1 + this.rnd() * 2)
            : ((this.sCmd = 0), (this.rCmd = 0), (this.segLen = 1));
      }
      let s = this.rCmd + o * Math.sign(a) * Math.min(1.2, Math.abs(a) * 2),
        c = this.sCmd * (1 - 0.6 * o * N(0.6, 1.6, Math.abs(a)));
      if (
        ((n === `swim` || n === `flip`) &&
          ((c = 0),
          (s = n === `swim` ? 0.25 * Math.sin(this.time * 0.6) + o * a : 0)),
        this.blocked && (n === `walk` || n === `graze`))
      ) {
        let n = (e, n) => {
          let i = this.heading + e,
            a = t.position.x + Math.cos(i) * n,
            o = t.position.z - Math.sin(i) * n;
          return (
            (Math.hypot(a - this.home.x, o - this.home.y) > this.range &&
              Math.hypot(a - this.home.x, o - this.home.y) > r) ||
            this.blocked(a, o) ||
            this.gAt(a, o) - this.gAt(t.position.x, t.position.z) > 0.004 * U
          );
        };
        if (this.avoidT > 0) this.avoidT -= e;
        else if (
          this.blocked(t.position.x, t.position.z) ||
          r > this.range * 1.15
        ) {
          let e = Math.atan2(
              -(this.home.y - t.position.z),
              this.home.x - t.position.x,
            ),
            n = Math.atan2(
              Math.sin(e - this.heading),
              Math.cos(e - this.heading),
            );
          (this.rCmd = Math.max(-1.2, Math.min(1.2, n * 2))),
            (this.sCmd = (Math.abs(n) < 0.6 ? 3 : 0.8) * U),
            (this.segT = 0),
            (this.segLen = 0.4);
        } else if (n(0, 0.012 * U) || n(0.4, 0.01 * U) || n(-0.4, 0.01 * U)) {
          let e = +!!n(0.7, 0.012 * U),
            t = +!!n(-0.7, 0.012 * U);
          (this.rCmd = (e <= t ? 1 : -1) * 1.1),
            (this.sCmd = Math.min(this.sCmd, 1.5 * U)),
            (this.segT = 0),
            (this.segLen = 0.6 + this.rnd() * 0.5),
            (this.avoidT = 0.6);
        }
      }
      let l = (c > this.speed ? 14 : 22) * U;
      (this.speed += Math.max(-l * e, Math.min(l * e, c - this.speed))),
        (this.turn += Math.max(-4 * e, Math.min(4 * e, s - this.turn)));
    }
    update(e) {
      (e = Math.min(e, 0.05)), (this.time += e), (this.actTime += e);
      let t = this.time;
      this.actTime > this.actLen && this.nextAct();
      let n = this.act,
        r = this.object;
      this.baseY === null && (this.baseY = r.position.y), this.plan(e);
      let i = Math.abs(this.speed) + Math.abs(this.turn) * 6 * U,
        a = +(!(this.lift > 0.8 * U) && i > 0.5 * U);
      this.gaitOn += (a - this.gaitOn) * Math.min(1, e * 8);
      let o = Math.min(0.7, xe / Math.max(0.5 * U, i));
      (this.gaitT = Math.min(1.4, Math.max(0.36, o / Se))),
        a && (this.gait += e / this.gaitT);
      let s = this.gait % 1,
        c = a ? 1 + 0.55 * Math.cos(4 * Math.PI * (s - 0.22)) : 1,
        l = this.speed * c;
      if (n === `swim`) {
        let t = Math.max(0, Math.sin(this.pPhase * Math.PI * 2 + 0.5));
        (this.swimV += (t * 55 * U - this.swimV * 2.2) * e), (l = this.swimV);
      } else this.swimV *= Math.exp(-e * 3);
      if (
        (n === `flip`
          ? ((this.flipV *= Math.exp(-e * 4.2)), (l = -this.flipV))
          : n !== `swim` && (l += this.swimV),
        (this.heading +=
          this.turn *
          (a
            ? 0.55 + 0.9 * Math.max(0, Math.cos(4 * Math.PI * (s - 0.22)))
            : 1) *
          e),
        (r.position.x += Math.cos(this.heading) * l * 0.001 * e),
        (r.position.z -= Math.sin(this.heading) * l * 0.001 * e),
        this.groundAt)
      ) {
        let t = r.position.x,
          n = r.position.z,
          i = Math.cos(this.heading),
          a = Math.sin(this.heading),
          o = this.groundAt(t, n);
        this.baseY += (o - this.baseY) * Math.min(1, e * 6);
        let s = this.groundAt(t + i * 0.02, n - a * 0.02),
          c = this.groundAt(t - i * 0.02, n + a * 0.02),
          l = this.groundAt(t + a * 0.01, n + i * 0.01),
          u = this.groundAt(t - a * 0.01, n - i * 0.01);
        (this.slope +=
          (Math.atan2(s - c, 0.04) - this.slope) * Math.min(1, e * 5)),
          (this.slopeRoll +=
            (Math.atan2(u - l, 0.02) - this.slopeRoll) * Math.min(1, e * 5));
      }
      if (
        ((r.position.y = this.baseY),
        (r.rotation.y = this.heading),
        r.updateMatrixWorld(!0),
        (this.curFwd = l),
        n === `flip`)
      ) {
        let t = this.actTime;
        (this.curl =
          t < 0.08
            ? N(0, 0.08, t)
            : t < 0.28
              ? 1 - 0.75 * N(0.08, 0.28, t)
              : 0.25 * (1 - N(0.28, 1.1, t))),
          (this.lift +=
            ((t < 0.55 ? 6 * U : 0) - this.lift) *
            Math.min(1, e * (t < 0.55 ? 6 : 2.2))),
          (this.fan += ((t < 0.4 ? 1 : 0.6) - this.fan) * Math.min(1, e * 12));
      } else {
        this.curl *= 1 - Math.min(1, e * 5);
        let r =
            n === `swim` ? 0.35 * U * Math.sin(this.pPhase * Math.PI * 2) : 0,
          i = n === `swim` ? (8 + 2 * Math.sin(t * 0.7)) * U + r : 0;
        i > this.lift
          ? (this.lift += (i - this.lift) * Math.min(1, e * 1.6))
          : (this.lift = Math.max(
              i,
              this.lift - Math.max(2.5 * U, (this.lift - i) * 0.9) * e,
            )),
          this.lift < 0.05 && (this.lift = 0),
          (this.fan +=
            ((n === `swim` ? 0.3 : 0.75 + 0.08 * Math.sin(t * 0.4)) -
              this.fan) *
            Math.min(1, e * 3));
      }
      let u = N(0, 5 * U, this.lift),
        d = this.lag,
        f = (l - this.prevSpeed) / Math.max(0.001, e);
      this.prevSpeed = l;
      let p = this.gaitOn,
        m = p * Math.sin(2 * Math.PI * (s - 0.22)),
        h = {
          x: -f * 0.0022 + this.lean.x,
          y: p * 0.06 * U * Math.cos(4 * Math.PI * (s - 0.22)) + this.lean.y,
          z: m * 0.07 * U + this.lean.z,
          pitch:
            (f * 6e-4) / U -
            0.035 * this.low +
            (this.lean.x * 0.08) / U +
            u * 0.1 +
            this.slope * 0.8 * (1 - u),
          roll:
            m * 0.03 +
            (this.lean.z * 0.08) / U +
            this.slopeRoll * 0.6 * (1 - u),
          yaw: m * 0.035 + this.turn * 0.04,
        };
      (h.x = _e(h.x, -0.6 * U, 0.6 * U)), (h.pitch = _e(h.pitch, -0.5, 0.5));
      let g = Math.max(1, Math.ceil(e * 240)),
        _ = e / g,
        v = (e, t, n, r) => {
          for (let i = 0; i < g; i++)
            (d[t] += (n * n * (h[e] - d[e]) - 2 * r * n * d[t]) * _),
              (d[e] += d[t] * _);
        };
      v(`x`, `vx`, 22, 0.75),
        v(`y`, `vy`, 26, 0.75),
        v(`z`, `vz`, 22, 0.75),
        v(`pitch`, `vp`, 16, 0.7),
        v(`roll`, `vr`, 16, 0.7),
        v(`yaw`, `vyaw`, 16, 0.7);
      let y = 0.015 * U * Math.sin(t * 1.3);
      (this.low += (+(n === `graze`) - this.low) * Math.min(1, e * 1.5)),
        this.B.position.set(
          d.x,
          14 +
            this.lift +
            y -
            0.35 * U * this.low * (1 - this.threat) +
            d.y +
            5 * this.threat,
          d.z,
        ),
        this.B.rotation.set(
          d.roll,
          d.yaw,
          ye + d.pitch + 0.17 * this.threat,
          `YXZ`,
        ),
        this.somites.forEach((e, n) => {
          let r = this.curl * (n < 2 ? 0.35 : 0.75);
          (e.rotation.z =
            -0.03 * u * (n >= 2) +
            r +
            0.008 * Math.sin(t * 1.1 - n * 0.5) +
            p * 0.012 * Math.cos(4 * Math.PI * (s - 0.3) - n * 0.4)),
            (e.rotation.y = -m * 0.012 * (n + 1) * 0.3);
        }),
        (this.telson.rotation.z = this.curl * 0.6 - 0.05 * u),
        this.poseFan(),
        this.B.updateMatrix(),
        r.updateMatrixWorld(!0),
        this.stepLegs(e, u),
        this.poseLegs();
      let b =
          n === `swim`
            ? 0.9
            : n === `flip`
              ? 0.15
              : n === `walk`
                ? 0.3
                : 0.16 + 0.12 * Math.max(0, Math.sin(t * 0.31)),
        x = n === `swim` ? 6 : 3.2;
      (this.pPhase += e * x),
        (this.pAmp += (b - this.pAmp) * Math.min(1, e * 4)),
        this.posePleopods(this.pPhase / x, this.pAmp, x);
      for (let t of this.whips)
        t.kind === `outer` &&
          ((t.nextFlick -= e),
          t.nextFlick < 0 &&
            ((t.nextFlick = 0.5 + this.rnd() * 1.6), (t.flick = 1)),
          (t.flick *= Math.exp(-e * 9)));
      let S =
        !this.merged?.far || (this.whipTick = (this.whipTick + 1) % 3) == 0;
      S && this.poseWhips(t),
        this.maxillipeds.forEach((e, n) => {
          let r = n ? 1 : -1;
          (e[0].rotation.z =
            -0.25 + 0.06 * Math.sin(t * 7 + r) + this.feed * 0.12),
            (e[1].rotation.z = 0.15 + 0.08 * Math.sin(t * 7 + r + 1));
        }),
        (this.feed *= 1 - Math.min(1, e * 4)),
        this.eyes.forEach(
          (e, n) => (e.rotation.y = 0.05 * Math.sin(t * 0.6 + n * 2)),
        ),
        S && this.merged?.sync();
    }
    whipTick = 0;
    curFwd = 0;
    pPhase = 0;
    low = 0;
    pAmp = 0.2;
    feed = 0;
    pick = [];
    predictWorld(e, t) {
      let n = this.heading + this.turn * t,
        r = this.curFwd * t * 0.001,
        i = this.object,
        a = i.position.x + Math.cos(this.heading) * r,
        o = i.position.z - Math.sin(this.heading) * r,
        s = Math.cos(n),
        c = Math.sin(n),
        l = a + (s * e.x + c * e.z) * 0.001,
        u = o + (-c * e.x + s * e.z) * 0.001;
      return V(l, this.gAt(l, u), u);
    }
    stepLegs(e, t) {
      let n = this.object,
        r = this.bInv.copy(n.matrixWorld).invert(),
        i = (e) => e.clone().applyMatrix4(r),
        a = this.legs.filter((e) => !e.def.chela),
        o = this.gaitT * Se,
        s = this.gaitT * 0.4,
        c = V(this.curFwd, 0, 0),
        l = (e) =>
          a.some(
            (t) =>
              t !== e &&
              t.state === `swing` &&
              ((t.side === e.side && Math.abs(t.index - e.index) === 1) ||
                (t.index === e.index && t.side !== e.side)),
          ),
        u = (e, t, r) => {
          let i = V(c.x + this.turn * r.z, 0, -this.turn * r.x).multiplyScalar(
              this.gaitOn > 0.5 ? o * 0.5 : 0,
            ),
            a = r.clone().add(i);
          (e.state = `swing`),
            (e.swingT = 0),
            (e.swingDur = t),
            e.swingFromW.copy(n.localToWorld(e.target.clone())),
            (e.swingFromW.y = this.gAt(e.swingFromW.x, e.swingFromW.z)),
            e.swingToW.copy(this.predictWorld(a, t));
        },
        d = this.lift > 0.8 * U || this.act === `flip`;
      for (let t of a) {
        let o = this.homeOf(t);
        if (d || t.state === `air`) {
          let i = +(this.act === `flip`),
            a = V(
              P(t.def.d) + (-2.4 - (t.index - 2) * 1 + i * 2) * U,
              (-3.9 + i * 0.4) * U + 2,
              t.side * (2 + (t.index - 2) * 0.3 - i * 0.3) * U,
            );
          (a.y +=
            0.35 *
            U *
            Math.sin(this.time * 5 + t.index * 1.1 + (t.side > 0 ? 0 : 1.6))),
            (a.x +=
              0.3 *
              U *
              Math.sin(
                this.time * 5 + t.index * 1.1 + (t.side > 0 ? 0 : 1.6) + 1.2,
              ));
          let s = this.B.localToWorld(a).applyMatrix4(r);
          if (d) {
            t.state !== `air` &&
              ((t.state = `air`), t.airFrom.copy(t.target), (t.airK = 0)),
              (t.airK = Math.min(1, t.airK + e * 5)),
              t.target.lerpVectors(t.airFrom, s, N(0, 1, t.airK));
            continue;
          }
          let c = N(2.5 * U, 0, this.lift),
            l = o.clone().lerp(s, 1 - c),
            u = n.localToWorld(o.clone()),
            f = (this.gAt(u.x, u.z) - n.position.y) * 1e3;
          (l.y = Math.max(f, l.y)),
            t.target.lerp(l, Math.min(1, e * (this.lift < 1.5 * U ? 20 : 10))),
            this.lift < 0.1 &&
              Math.abs(t.target.y - l.y) < 0.15 &&
              ((t.state = `stance`),
              t.planted.copy(n.localToWorld(t.target.clone())),
              (t.planted.y = this.gAt(t.planted.x, t.planted.z)));
          continue;
        }
        if (t.state === `swing`) {
          t.swingT += e / t.swingDur;
          let n = Math.min(1, t.swingT),
            r = N(0.12, 0.92, n),
            a = t.swingFromW.clone().lerp(t.swingToW, r),
            o =
              1.25 *
              U *
              Math.max(0, Math.sin(Math.PI * Math.min(1, n * 1.05))) ** 0.75 *
              (0.6 + 0.4 * Math.min(1, this.gaitOn + 0.4)),
            s = i(a);
          (s.y += o),
            (s.z += t.side * 0.45 * U * Math.sin(Math.PI * n)),
            t.target.copy(s),
            n >= 1 && ((t.state = `stance`), t.planted.copy(t.swingToW));
          continue;
        }
        let c = i(t.planted);
        t.target.copy(c);
        let f = Math.hypot(c.x - o.x, c.z - o.z);
        if (
          t.attach.clone().applyMatrix4(this.B.matrix).distanceTo(c) >
            0.93 * t.reach &&
          !l(t)
        )
          u(t, Math.max(0.2, s * 0.8), o);
        else if (this.gaitOn > 0.5) {
          let e = (this.gait - t.phaseOff + 10) % 1,
            n = t.lastPhase;
          (t.lastPhase = e),
            ((e < n && f > 0.15 * U) || (f > xe * 1.4 && !l(t))) && u(t, s, o);
        } else
          (t.lastPhase = (this.gait - t.phaseOff + 10) % 1),
            f > 1 * U &&
              !l(t) &&
              !a.some((e) => e.state === `swing`) &&
              u(t, 0.3, o);
      }
      let f = this.legs.filter((e) => e.def.chela),
        p = V();
      f.forEach((i, a) => {
        if (i.index === 1) {
          this.poseArm(i, e, t, r);
          return;
        }
        let o = this.chelaRest(i);
        this.pick[a] ||
          (this.pick[a] = {
            t: this.rnd(),
            len: 0.9,
            from: o.clone(),
            spot: o.clone(),
          });
        let s = this.pick[a];
        if (!((this.act === `graze` || this.act === `walk`) && t < 0.2)) {
          let t = this.B.localToWorld(
            V(P(13), -7.5, i.side * 2.2),
          ).applyMatrix4(r);
          i.target.lerp(t, Math.min(1, e * 6)),
            (i.open += (0.15 - i.open) * Math.min(1, e * 6));
          return;
        }
        let c = this.act === `walk` ? 0.6 : 1;
        if (((s.t += (e / s.len) * c), s.t >= 1)) {
          if (
            (--s.t,
            (s.len = 0.5 + this.rnd() * 0.45),
            s.spot.set(
              P(D(3, 11, this.rnd())),
              0.15,
              i.side * D(2, 7, this.rnd()),
            ),
            this.groundAt)
          ) {
            let e = n.localToWorld(s.spot.clone());
            s.spot.y = (this.groundAt(e.x, e.z) - n.position.y) * 1e3 + 0.15;
          }
          this.rnd() < 0.12 && (s.spot.y += 4);
        }
        let l = s.t,
          u = V(P(14.5), -3.6, i.side * 0.8),
          d = this.B.localToWorld(u.clone()).applyMatrix4(r),
          f;
        (f =
          l < 0.35
            ? d.clone().lerp(s.spot, N(0, 0.35, l))
            : l < 0.5
              ? s.spot.clone().add(V(0.4 * Math.sin(l * 60), 0, 0))
              : l < 0.85
                ? s.spot.clone().lerp(d, N(0.5, 0.85, l))
                : d.clone().add(V(0.27 * Math.sin(l * 40), 0.1, 0))),
          (f.y = Math.max(f.y, s.spot.y < 3 ? s.spot.y : 0.15)),
          (f = this.clearOf(f, i, 0.4)),
          i.target.lerp(f, Math.min(1, e * 14)),
          (i.open +=
            ((l < 0.33 ? 0.9 : l < 0.45 || l < 0.85 ? 0.1 : 0.6) - i.open) *
            Math.min(1, e * 14)),
          l > 0.85 && (this.feed = 1);
        let m = l < 0.5 ? N(0.1, 0.35, l) : 1 - N(0.5, 0.7, l);
        (p.x += m * 0.12 * U * 0.5),
          (p.y -= m * 0.08 * U * 0.5),
          (p.z += m * i.side * 0.06 * U * 0.5);
      }),
        this.lean.lerp(p, Math.min(1, e * 6));
    }
    arm = [
      { probe: -1, next: 3, sway: 0 },
      { probe: -1, next: 6, sway: 1.7 },
    ];
    poseArm(e, t, n, r) {
      let i = this.object,
        a = this.arm[e.side > 0 ? 0 : 1],
        o = this.time,
        s = this.chelaRest(e),
        c = s.clone(),
        l = 0.15 + 0.1 * Math.max(0, Math.sin(o * 0.7 + a.sway));
      if (this.act === `flip`)
        (c = this.B.localToWorld(V(P(4), -2, e.side * 9)).applyMatrix4(r)),
          e.target.lerp(c, Math.min(1, t * 10)),
          (e.open += (0.05 - e.open) * Math.min(1, t * 8));
      else {
        if (
          ((c.x +=
            3 * Math.sin(o * 0.37 + a.sway) + (this.act === `walk` ? 3 : 0)),
          (c.z += e.side * (2.5 * Math.sin(o * 0.29 + a.sway * 1.3))),
          (c.y +=
            1.5 +
            1.5 * Math.sin(o * 0.45 + a.sway) +
            (this.act === `walk` ? 2.5 : 0) +
            n * 8),
          (a.next -= t),
          a.probe < 0 &&
            a.next < 0 &&
            this.act !== `swim` &&
            n < 0.1 &&
            this.threat < 0.1 &&
            ((a.probe = 0), (a.next = 4 + this.rnd() * 6)),
          a.probe >= 0)
        ) {
          a.probe += t / 1.6;
          let n = a.probe,
            r = n < 0.3 ? N(0, 0.3, n) : n < 0.7 ? 1 : 1 - N(0.7, 1, n),
            o = s.clone().add(V(-4, 0, -e.side * 3));
          if (this.groundAt) {
            let e = i.localToWorld(o.clone());
            o.y = (this.groundAt(e.x, e.z) - i.position.y) * 1e3 + 0.4;
          } else o.y = 0.4;
          c.lerp(o, r),
            n > 0.3 && n < 0.7 && (l = 0.3 + 0.3 * Math.sin((n - 0.3) * 40)),
            n >= 1 && (a.probe = -1);
        }
        if (this.threat > 0.01) {
          let t = this.B.localToWorld(V(P(-37), 9, e.side * 21)).applyMatrix4(
            r,
          );
          c.lerp(t, N(0, 1, this.threat)), (l += (0.85 - l) * this.threat);
        }
        (c = this.clearArm(c, e, 1.4)),
          e.target.lerp(c, Math.min(1, t * (this.threat > 0.3 ? 9 : 4))),
          this.collide && e.target.copy(this.clearArm(e.target, e, 1.4)),
          (e.open += (l - e.open) * Math.min(1, t * 6));
      }
    }
  },
  Ae = `./`,
  je = {
    side: {
      d: [10.5, 34.9, 69.2],
      px: [700, 985, 1510],
      by: 609,
      k: 15.3,
      W: 1536,
      H: 1024,
    },
    top: { ax: 690, by: 425, k: 14.36, W: 1774, H: 887 },
  };
function Me(t) {
  t.object.updateMatrixWorld(!0);
  let n = new l().copy(t.object.matrixWorld).invert(),
    r = new l(),
    i = new C(),
    a = new e();
  for (let e of t.bodyMeshes) {
    r.multiplyMatrices(n, e.matrixWorld), i.getNormalMatrix(r);
    let t = e.geometry,
      o = t.getAttribute(`position`),
      s = t.getAttribute(`normal`),
      c = new Float32Array(o.count * 3),
      l = new Float32Array(o.count * 3);
    for (let e = 0; e < o.count; e++)
      a.fromBufferAttribute(o, e).applyMatrix4(r),
        c.set([a.x, a.y, a.z], e * 3),
        a.fromBufferAttribute(s, e).applyMatrix3(i).normalize(),
        l.set([a.x, a.y, a.z], e * 3);
    t.setAttribute(`aRest`, new p(c, 3)), t.setAttribute(`aRestN`, new p(l, 3));
  }
}
function Ne(e) {
  return new Promise((t) => {
    new b().load(
      e,
      (e) => {
        (e.colorSpace = a), (e.anisotropy = 8), t(e);
      },
      void 0,
      () => t(null),
    );
  });
}
function Pe(e, t) {
  let n = new g({
      color: 16777215,
      roughness: 0.55,
      metalness: 0,
      clearcoat: 0.6,
      clearcoatRoughness: 0.06,
      specularIntensity: 0.6,
      sheen: 0.05,
      sheenRoughness: 0.75,
      sheenColor: new d(1, 0.95, 0.85),
      side: 2,
    }),
    r = je.side,
    i = je.top,
    a = {
      tSide: { value: e },
      tTop: { value: t },
      uSide: { value: new S(r.d[1], r.px[1], r.by, r.k) },
      uSideA: {
        value: new S(
          r.d[0],
          r.px[0],
          (r.px[1] - r.px[0]) / (r.d[1] - r.d[0]),
          (r.px[2] - r.px[1]) / (r.d[2] - r.d[1]),
        ),
      },
      uTop: { value: new S(i.ax, i.by, i.k, 0) },
      uWHs: { value: new c(r.W, r.H) },
      uWHt: { value: new c(i.W, i.H) },
    };
  return (
    (n.onBeforeCompile = (e) => {
      Object.assign(e.uniforms, a),
        (e.vertexShader = e.vertexShader
          .replace(
            `#include <common>`,
            `#include <common>
attribute vec3 aRest;
attribute vec3 aRestN;
varying vec3 vRest;
varying vec3 vRestN;`,
          )
          .replace(
            `#include <begin_vertex>`,
            `#include <begin_vertex>
vRest = aRest;
vRestN = aRestN;`,
          )),
        (e.fragmentShader = e.fragmentShader
          .replace(
            `#include <common>`,
            `#include <common>
uniform sampler2D tSide;
uniform sampler2D tTop;
uniform vec4 uSide;
uniform vec4 uSideA;
uniform vec4 uTop;
uniform vec2 uWHs;
uniform vec2 uWHt;
varying vec3 vRest;
varying vec3 vRestN;
${k}`,
          )
          .replace(
            `#include <map_fragment>`,
            `{
  vec3 rn = normalize(vRestN);
  float dd = 22.7 - vRest.x;
  float pxS = dd < uSide.x ? uSide.y + (dd - uSide.x) * uSideA.z : uSide.y + (dd - uSide.x) * uSideA.w;
  vec2 uvS = vec2(pxS / uWHs.x, 1.0 - (uSide.z - uSide.w * vRest.y) / uWHs.y);
  vec2 uvT = vec2((uTop.x + uTop.z * dd) / uWHt.x, 1.0 - (uTop.y - uTop.z * vRest.z) / uWHt.y);
  vec4 cS = texture2D(tSide, uvS);
  vec4 cT = texture2D(tTop, uvT);
  // 上から見える面（rn.y が 0.35 より上）は上の写真だけ。横の写真の背の模様（白い点など）が左右に二重に出ないように
  float wT = smoothstep(0.2, 0.45, rn.y) * cT.a;
  float wS = (1.0 - wT) * (0.15 + 0.85 * cS.a) + 0.001;
  vec3 c = (cS.rgb * wS + cT.rgb * wT) / (wS + wT);
  // 薄い殻は縁で少し透けて、青みがかった暗い色になる（白い所ほど）
  float fr = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition)));
  c = mix(c, c * vec3(0.62, 0.7, 0.7), pow(fr, 2.2) * 0.35);
  diffuseColor.rgb *= c;
}`,
          )
          .replace(
            `#include <normal_fragment_maps>`,
            `#include <normal_fragment_maps>
normal = shBump(normal, shNoise(vRest * 4.5) * 0.6 + shNoise(vRest * 13.0) * 0.4, 0.000012);`,
          ));
    }),
    (n.customProgramCacheKey = () => `tenaga-shell`),
    n
  );
}
var W = (e, t, n) => new d().setRGB(e / 255, t / 255, n / 255, a),
  G = W(100, 96, 30),
  Fe = W(66, 70, 22),
  Ie = W(124, 92, 34),
  Le = W(112, 74, 22),
  Re = W(150, 70, 24),
  K = W(170, 152, 112),
  q = W(178, 140, 60),
  J = W(70, 50, 30),
  Y = W(196, 186, 156),
  X = W(100, 68, 26),
  Z = W(140, 112, 54),
  Q = (e) => {
    let t = Math.min(1, Math.max(0, e));
    return t * t * (3 - 2 * t);
  };
function $(e, t, n, r = 0.04) {
  let i = (e, t, n) => {
    let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
    return r * r * (3 - 2 * r);
  };
  return i(t - r, t + r, e) * (1 - i(n - r, n + r, e));
}
function ze(e, t, n, r, i) {
  let a = (e, t, n, r) => [e[0].clone().lerp(t, r), e[1] + (n - e[1]) * r],
    o = (e) =>
      +(
        Math.sin(r * 211 + i * 47 + t * 13 + e) *
          Math.sin(r * 97 - i * 31 + n * 7) >
        0.82
      ),
    s = [K, 0.55];
  switch (e) {
    case `chela`:
      if (n === 1) {
        let e = 0.5 + 0.5 * Math.cos(i * Math.PI * 2);
        (s =
          t <= 1
            ? [Y.clone().lerp(G, 0.4), 0.85]
            : t === 2
              ? [Y.clone().lerp(G, 0.7), 0.92]
              : t === 5
                ? [Ie.clone().lerp(G, 0.3 * (1 - r)), 0.97]
                : [G.clone().lerp(Fe, e * 0.55), 0.97]),
          (s = a(
            s,
            W(170, 160, 70),
            0.97,
            (Math.sin(r * 523 + i * 91) * Math.sin(r * 311 - i * 57) > 0.8) *
              0.45,
          )),
          (s = a(s, q, 0.97, $(r, 0.95, 1.1, 0.03))),
          (s = a(s, J, 0.97, o(1) * 0.5));
      } else
        (s = [K, 0.85]),
          t >= 4 && (s = a(s, X, 0.9, 0.3)),
          (s = a(s, q, 0.95, $(r, 0.93, 1.1, 0.03))),
          (s = a(s, J, 0.95, o(4) * 0.7));
      break;
    case `finger`:
      s =
        n === 1
          ? [Le.clone().lerp(Re, Q((r - 0.6) / 0.4)), 0.97]
          : [X.clone().lerp(Y, 0.4), 0.75];
      break;
    case `walk`:
      (s = [K, 0.88]),
        t <= 1 && (s = [Y.clone().lerp(K, 0.5), 0.9]),
        (s = a(s, q, 0.95, $(r, 0.92, 1.1, 0.03))),
        t === 6 &&
          (s = [K.clone().lerp(X, Q((r - 0.4) / 0.6)), 0.85 + 0.15 * r]),
        (s = a(s, J, 0.95, o(2) * 0.7));
      break;
    case `mxp`:
      s = [Y.clone().lerp(X, 0.25), 0.7];
      break;
    case `a1ped`:
      (s = [Z.clone().lerp(Y, 0.3), 0.9]), (s = a(s, J, 0.95, o(3) * 0.5));
      break;
    case `sty`:
      s = [Y, 0.7];
      break;
    case `a2ped`:
      s = [Z, 0.9];
      break;
    case `scale`:
      (s = [Y, 0.4 + 0.3 * (Math.abs(i - 0.5) * 2) ** 4]),
        i > 0.85 && (s = a(s, q, 0.9, 0.6));
      break;
    case `rostrum`:
      s = [X.clone().lerp(Z, 0.35 + 0.3 * i), 0.95];
      break;
    case `stalk`:
      s = [Z.clone().lerp(Y, 0.3), 0.97];
      break;
    case `a1flag`:
    case `a2flag`:
      s = [Z.clone().lerp(Y, r * 0.4), 0.95 - 0.3 * r];
      break;
    case `pleoProt`:
      s = [Y.clone().lerp(K, 0.3), 0.7];
      break;
    case `pleoRamus`:
      s = [Y, 0.5 - 0.25 * r];
      break;
    case `uroIn`:
    case `uroOut`: {
      (s = [
        W(150, 128, 56).lerp(
          X,
          e === `uroOut` ? Q((r - 0.5) / 0.5) * 0.85 : Q((r - 0.7) / 0.3) * 0.5,
        ),
        0.75,
      ]),
        (s = a(s, J, 0.85, o(5) * 0.5));
      let t = Math.abs(i - 0.5) * 2;
      s = a(s, X, 0.95, Q((t - 0.85) / 0.15) * 0.6);
      break;
    }
  }
  return s;
}
function Be(e) {
  for (let t of e.appMeshes) {
    let { kind: e, art: n, leg: r } = t.userData,
      i = t.geometry;
    if (i.getAttribute(`color`)) continue;
    let a = i.getAttribute(`uv`),
      o = a.count,
      s = new Float32Array(o * 4);
    for (let t = 0; t < o; t++) {
      let [i, o] = ze(e, n, r, a.getX(t), a.getY(t));
      s.set([i.r, i.g, i.b, Math.min(1, o)], t * 4);
    }
    i.setAttribute(`color`, new p(s, 4));
  }
}
async function Ve(e, t = (e) => Ae + e) {
  let [r, i] = await Promise.all([
      Ne(t(`tenaga/body_oblique.webp`)),
      Ne(t(`tenaga/body_top.webp`)),
    ]),
    o = new n(new Uint8Array([235, 232, 228, 255]), 1, 1);
  (o.colorSpace = a), (o.needsUpdate = !0), Be(e);
  let s = new g({
      vertexColors: !0,
      transparent: !0,
      roughness: 0.25,
      clearcoat: 0.7,
      clearcoatRoughness: 0.08,
      sheen: 0.08,
      sheenRoughness: 0.6,
      sheenColor: new d(1, 0.95, 0.95),
    }),
    c = s.clone();
  return (
    (c.side = 2),
    (c.depthWrite = !1),
    {
      shell: Pe(r ?? o, i ?? o),
      app: s,
      plate: c,
      eye: new g({
        color: new d().setRGB(0.022, 0.009, 0.004),
        roughness: 0.3,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
      }),
      setae: new x({
        color: 12101752,
        transparent: !0,
        opacity: 0.35,
        depthWrite: !1,
      }),
      inner: s,
      feather: j(14208170, 0.5),
    }
  );
}
function He(e, t) {
  e.mats = t;
  for (let n of e.bodyMeshes) n.material = t.shell;
  for (let n of e.appMeshes)
    n.material = n.userData.part === `plate` ? t.plate : t.app;
  for (let n of e.eyeMeshes) n.material = t.eye;
  for (let n of e.featherMeshes) n.material = t.feather;
  let n = t.setae.clone();
  n.opacity = t.setae.opacity * 0.7;
  for (let r of e.setaeLines) r.material = r.userData.fine ? n : t.setae;
}
export { ke as a, Ve as i, Me as n, Be as r, He as t };
