import {
  $n as e,
  Cr as t,
  Ct as n,
  Et as r,
  G as i,
  Kn as a,
  Mt as o,
  P as s,
  Rt as c,
  Sr as l,
  Tt as u,
  _ as d,
  c as f,
  d as p,
  er as m,
  h,
  jt as g,
  l as _,
  ot as v,
  sr as y,
  wr as b,
  z as x,
} from "./three.core.js";
import {
  c as S,
  f as C,
  i as w,
  l as T,
  o as E,
  r as D,
  s as O,
  t as k,
  u as A,
} from "./tetra.js";
var j = c.prototype.onBeforeRender,
  M = { on: !0 };
function ee(e) {
  let t = e;
  if (
    !t.isMesh ||
    t.isSkinnedMesh ||
    t.isInstancedMesh ||
    Array.isArray(t.material) ||
    t.onBeforeRender !== j ||
    t.children.length
  )
    return !1;
  let n = t.geometry;
  return n.groups.length || Object.keys(n.morphAttributes).length
    ? !1
    : t.position.lengthSq() === 0 &&
        t.quaternion.w === 1 &&
        t.scale.x === 1 &&
        t.scale.y === 1 &&
        t.scale.z === 1;
}
var N = (e) =>
  Object.entries(e.attributes)
    .map(([e, t]) => `${e}:${t.itemSize}`)
    .sort()
    .join(`,`) + (e.index ? `|i` : `|n`);
function te(e, t) {
  return (
    ee(t) &&
    t.material === e.material &&
    t.renderOrder === e.renderOrder &&
    t.visible === e.visible &&
    t.castShadow === e.castShadow &&
    t.receiveShadow === e.receiveShadow &&
    t.frustumCulled === e.frustumCulled &&
    t.layers.mask === e.layers.mask &&
    N(t.geometry) === N(e.geometry)
  );
}
function ne(e, t) {
  let n = t.map((e) => e.geometry),
    i = Object.keys(n[0].attributes),
    a = n.map((e) => e.attributes.position.count),
    o = a.reduce((e, t) => e + t, 0),
    c = new _(),
    l = [];
  {
    let e = 0;
    for (let t of a) l.push(e), (e += t);
  }
  let u = [];
  for (let e of i) {
    let t = n[0].attributes[e],
      r = t.itemSize,
      i = t.array.constructor,
      d = new i(o * r),
      p = n.map((t) => t.attributes[e]);
    p.forEach((e, t) => d.set(e.array.subarray(0, a[t] * r), l[t] * r));
    let m = new f(d, r, t.normalized);
    p.some((e) => e.usage === 35048) && m.setUsage(s),
      c.setAttribute(e, m),
      u.push({ dst: m, srcs: p, seen: p.map((e) => e.version) });
  }
  if (n[0].index) {
    let e = n.reduce((e, t) => e + t.index.count, 0),
      t = o > 65535 ? new Uint32Array(e) : new Uint16Array(e),
      r = 0;
    n.forEach((e, n) => {
      let i = e.index;
      for (let e = 0; e < i.count; e++) t[r + e] = i.getX(e) + l[n];
      r += i.count;
    }),
      c.setIndex(new f(t, 1));
  }
  c.computeBoundingSphere(), c.computeBoundingBox();
  let d = t[0],
    p = new r(c, d.material);
  (p.name = d.name),
    (p.renderOrder = d.renderOrder),
    (p.visible = d.visible),
    (p.castShadow = d.castShadow),
    (p.receiveShadow = d.receiveShadow),
    (p.frustumCulled = d.frustumCulled),
    (p.layers.mask = d.layers.mask),
    (p.userData = { ...d.userData, mergedParts: t.length }),
    (p.onBeforeRender = () => {
      for (let e of u) {
        let t = !1;
        e.srcs.forEach((n, r) => {
          if (n.version === e.seen[r]) return;
          e.seen[r] = n.version;
          let i = n.itemSize;
          e.dst.array.set(n.array.subarray(0, a[r] * i), l[r] * i),
            t || e.dst.clearUpdateRanges(),
            e.dst.addUpdateRange(l[r] * i, a[r] * i),
            (t = !0);
        }),
          t && (e.dst.needsUpdate = !0);
      }
    });
  let m = e.children.indexOf(d);
  for (let n of t) e.remove(n);
  return (
    e.add(p),
    e.children.splice(e.children.indexOf(p), 1),
    e.children.splice(m, 0, p),
    p
  );
}
function re(e) {
  if (!M.on) return 0;
  let t = [...e.children],
    n = 0;
  for (let r = 0; r < t.length; ) {
    let i = t[r],
      a = r + 1;
    if (ee(i)) for (; a < t.length && te(i, t[a]); ) a++;
    a - r >= 2 && (ne(e, t.slice(r, a)), (n += a - r - 1)), (r = a);
  }
  return n;
}
var P = 0.47,
  F = 0.82,
  I = n.degToRad,
  L = n.lerp,
  R = n.clamp,
  z = (e = 0, n = 0, r = 0) => new t(e, n, r),
  B = (e) => P - e,
  V = 0,
  ie = E([
    [0, 0],
    [0.005, 0.008],
    [0.01, 0.0134],
    [0.02, 0.0199],
    [0.03, 0.0251],
    [0.04, 0.0315],
    [0.05, 0.0361],
    [0.07, 0.0438],
    [0.1, 0.0529],
    [0.13, 0.0626],
    [0.15, 0.0697],
    [0.17, 0.0762],
    [0.2, 0.0839],
    [0.23, 0.0898],
    [0.26, 0.093],
    [0.3, 0.0956],
    [0.34, 0.0975],
    [0.37, 0.0995],
    [0.395, 0.103],
    [0.43, 0.1015],
    [0.47, 0.097],
    [0.51, 0.09],
    [0.55, 0.081],
    [0.58, 0.072],
    [0.6, 0.0665],
    [0.65, 0.0585],
    [0.7, 0.0535],
    [0.75, 0.0484],
    [0.78, 0.0471],
    [0.8, 0.048],
    [0.82, 0.05],
  ]),
  ae = E([
    [0, 0],
    [0.005, -0.016],
    [0.01, -0.026],
    [0.02, -0.0299],
    [0.03, -0.039],
    [0.04, -0.0474],
    [0.05, -0.0525],
    [0.07, -0.0603],
    [0.1, -0.0739],
    [0.13, -0.0817],
    [0.15, -0.0855],
    [0.17, -0.0895],
    [0.2, -0.092],
    [0.25, -0.0945],
    [0.3, -0.0965],
    [0.35, -0.0975],
    [0.4, -0.0975],
    [0.45, -0.097],
    [0.5, -0.0965],
    [0.535, -0.0955],
    [0.56, -0.092],
    [0.6, -0.084],
    [0.65, -0.071],
    [0.7, -0.054],
    [0.72, -0.044],
    [0.74, -0.034],
    [0.76, -0.0298],
    [0.78, -0.032],
    [0.8, -0.0355],
    [0.82, -0.039],
  ]),
  oe = E([
    [0, 0],
    [0.005, 0.0075],
    [0.01, 0.0115],
    [0.02, 0.016],
    [0.04, 0.022],
    [0.06, 0.027],
    [0.09, 0.032],
    [0.12, 0.0355],
    [0.16, 0.0385],
    [0.22, 0.041],
    [0.3, 0.042],
    [0.38, 0.041],
    [0.46, 0.038],
    [0.54, 0.0335],
    [0.62, 0.027],
    [0.68, 0.0215],
    [0.72, 0.0165],
    [0.76, 0.011],
    [0.79, 0.0065],
    [0.805, 0.0033],
    [0.815, 0.0011],
    [0.82, 0],
  ]),
  se = E([
    [0, 0.5],
    [0.1, 0.48],
    [0.3, 0.45],
    [0.6, 0.47],
    [0.82, 0.5],
  ]),
  ce = E([
    [0, 0.6],
    [0.08, 0.62],
    [0.2, 0.78],
    [0.4, 0.9],
    [0.6, 1],
    [0.82, 1],
  ]),
  le = E([
    [0, 0.6],
    [0.1, 0.6],
    [0.2, 0.66],
    [0.4, 0.72],
    [0.6, 0.92],
    [0.82, 1],
  ]),
  ue = { corner: 0.045, joint: [0.056, -0.042], throat: 0.075 },
  de = E([
    [0, 0],
    [0.01, -0.008],
    [0.02, -0.012],
    [0.03, -0.0155],
    [0.04, -0.0205],
    [0.045, -0.024],
  ]),
  fe = { d: 0.0735, y: 0.0085, r: 0.0215 },
  pe = E([
    [0, 0],
    [0.005, 0.0098],
    [0.01, 0.0166],
    [0.02, 0.0234],
    [0.03, 0.0277],
    [0.04, 0.0338],
    [0.05, 0.0363],
    [0.07, 0.0443],
    [0.1, 0.0559],
    [0.13, 0.0652],
    [0.15, 0.0713],
    [0.17, 0.0774],
    [0.2, 0.0848],
    [0.23, 0.0897],
    [0.26, 0.0922],
    [0.3, 0.094],
    [0.34, 0.094],
    [0.37, 0.0928],
    [0.4, 0.0918],
    [0.42, 0.0922],
    [0.45, 0.0863],
    [0.5, 0.077],
    [0.55, 0.0668],
    [0.6, 0.058],
    [0.65, 0.0502],
    [0.7, 0.0436],
    [0.75, 0.0378],
    [0.78, 0.0365],
    [0.8, 0.0395],
    [0.82, 0.043],
  ]),
  me = E([
    [0, 0],
    [0.005, -0.0098],
    [0.01, -0.0166],
    [0.02, -0.0264],
    [0.03, -0.0338],
    [0.04, -0.0412],
    [0.05, -0.0467],
    [0.07, -0.0565],
    [0.1, -0.0682],
    [0.13, -0.0756],
    [0.15, -0.0805],
    [0.17, -0.0854],
    [0.2, -0.0934],
    [0.25, -0.1015],
    [0.3, -0.1064],
    [0.35, -0.1083],
    [0.4, -0.109],
    [0.45, -0.1045],
    [0.5, -0.1],
    [0.547, -0.099],
    [0.6, -0.082],
    [0.65, -0.064],
    [0.68, -0.055],
    [0.7, -0.0505],
    [0.73, -0.0465],
    [0.75, -0.0432],
    [0.78, -0.0433],
    [0.8, -0.0446],
    [0.82, -0.046],
  ]),
  he = { corner: 0.045, joint: [0.058, -0.036], throat: 0.075 },
  ge = E([
    [0, 0],
    [0.01, -0.0045],
    [0.02, -0.0076],
    [0.03, -0.0103],
    [0.04, -0.0152],
    [0.045, -0.0183],
  ]),
  _e = {
    male: {
      top: ie,
      bot: ae,
      mouth: ue,
      lip: de,
      eye: fe,
      caudal: { mid: 0.107, up: 0.103, lo: 0.109, aUp: 31.5, aLo: 27.3 },
    },
    female: {
      top: pe,
      bot: me,
      mouth: he,
      lip: ge,
      eye: { d: 0.0833, y: 0.0081, r: 0.0242 },
      caudal: { mid: 0.109, up: 0.096, lo: 0.101, aUp: 23.6, aLo: 25.1 },
    },
  },
  ve = `male`,
  H = ie,
  U = ae,
  W = ue,
  ye = de,
  G = fe,
  K = _e.male.caudal,
  q = (H(F) + U(F)) / 2;
function be(e) {
  if (e === ve) return;
  let t = _e[e];
  (ve = e),
    (H = t.top),
    (U = t.bot),
    (W = t.mouth),
    (ye = t.lip),
    (G = t.eye),
    (K = t.caudal),
    (q = (H(F) + U(F)) / 2);
}
var xe = {
    male: {
      hinge: [
        [0.107, 0.0419],
        [0.1103, 0.0334],
        [0.1137, 0.0249],
        [0.117, 0.0164],
        [0.1203, 0.0078],
        [0.1226, -0.001],
        [0.1228, -0.0101],
        [0.1215, -0.0192],
        [0.1194, -0.0281],
        [0.1167, -0.0368],
        [0.1134, -0.0453],
        [0.1096, -0.0536],
        [0.103, -0.0597],
        [0.0943, -0.0625],
      ],
      edge: [
        [0.1357, 0.0502],
        [0.1502, 0.0422],
        [0.1624, 0.031],
        [0.1718, 0.0175],
        [0.179, 0.0025],
        [0.1839, -0.0133],
        [0.1852, -0.0297],
        [0.1804, -0.0454],
        [0.1694, -0.0576],
        [0.1548, -0.0654],
        [0.1391, -0.0706],
        [0.1227, -0.0726],
        [0.1064, -0.0699],
        [0.0909, -0.0643],
      ],
    },
    female: {
      hinge: [
        [0.1348, 0.0291],
        [0.1343, 0.0207],
        [0.133, 0.0124],
        [0.1312, 0.0042],
        [0.1306, -0.0042],
        [0.1299, -0.0125],
        [0.1275, -0.0206],
        [0.1242, -0.0283],
        [0.1199, -0.0355],
        [0.1141, -0.0416],
        [0.1071, -0.0463],
        [0.0993, -0.0494],
        [0.0911, -0.0509],
        [0.0827, -0.0509],
      ],
      edge: [
        [0.1606, 0.0429],
        [0.1696, 0.0329],
        [0.1772, 0.0219],
        [0.1834, 0.01],
        [0.1877, -0.0027],
        [0.1891, -0.016],
        [0.1873, -0.0292],
        [0.1826, -0.0418],
        [0.1752, -0.0529],
        [0.1653, -0.0619],
        [0.1536, -0.0683],
        [0.1406, -0.0714],
        [0.1272, -0.071],
        [0.1141, -0.0683],
      ],
    },
  },
  Se = {
    female: {
      dorsal: {
        d0: 0.415,
        d1: 0.51,
        tips: [
          [0.517, 0.191],
          [0.53, 0.182],
          [0.539, 0.169],
          [0.549, 0.155],
          [0.557, 0.141],
          [0.565, 0.127],
          [0.572, 0.112],
          [0.578, 0.097],
          [0.582, 0.081],
          [0.58, 0.065],
        ],
      },
      anal: {
        d0: 0.547,
        d1: 0.675,
        tips: [
          [0.749, -0.17],
          [0.749, -0.159],
          [0.746, -0.148],
          [0.742, -0.138],
          [0.738, -0.127],
          [0.734, -0.117],
          [0.731, -0.106],
          [0.729, -0.095],
          [0.732, -0.084],
          [0.732, -0.073],
          [0.73, -0.062],
          [0.724, -0.052],
        ],
      },
      pect: [],
      pelv: [],
      pectTips: [
        [0.303, -0.137],
        [0.302, -0.134],
        [0.301, -0.131],
        [0.3, -0.128],
        [0.302, -0.125],
        [0.304, -0.122],
        [0.305, -0.119],
        [0.304, -0.116],
        [0.303, -0.113],
        [0.302, -0.11],
        [0.301, -0.106],
        [0.301, -0.103],
        [0.3, -0.1],
      ],
      pelvTips: [
        [0.5, -0.181],
        [0.503, -0.171],
        [0.507, -0.162],
        [0.509, -0.152],
        [0.508, -0.141],
        [0.507, -0.131],
        [0.504, -0.121],
        [0.5, -0.112],
        [0.495, -0.103],
      ],
      pectBeta: 25,
      pelvBeta: 25,
      pectShape: { twist: 30, flare: 10, cup: 6 },
    },
    male: {
      dorsal: {
        d0: 0.395,
        d1: 0.565,
        tips: [
          [0.565, 0.19],
          [0.581, 0.184],
          [0.582, 0.171],
          [0.578, 0.152],
          [0.575, 0.13],
          [0.58, 0.115],
          [0.596, 0.104],
          [0.606, 0.088],
          [0.6, 0.08],
          [0.585, 0.075],
        ],
      },
      anal: {
        d0: 0.54,
        d1: 0.73,
        tips: [
          [0.62, -0.14],
          [0.678, -0.162],
          [0.8, -0.178],
          [0.838, -0.185],
          [0.826, -0.155],
          [0.795, -0.128],
          [0.755, -0.09],
          [0.78, -0.076],
          [0.798, -0.058],
          [0.786, -0.05],
          [0.766, -0.043],
          [0.75, -0.039],
        ],
      },
      pect: [],
      pelv: [],
      pectTips: [
        [0.298, -0.205],
        [0.292, -0.204],
        [0.286, -0.203],
        [0.28, -0.203],
        [0.274, -0.201],
        [0.268, -0.2],
        [0.262, -0.198],
        [0.256, -0.197],
        [0.25, -0.196],
        [0.244, -0.195],
        [0.238, -0.193],
        [0.232, -0.191],
        [0.226, -0.189],
      ],
      pelvTips: [
        [0.484, -0.174],
        [0.488, -0.166],
        [0.492, -0.159],
        [0.493, -0.151],
        [0.494, -0.142],
        [0.496, -0.134],
        [0.496, -0.125],
        [0.495, -0.117],
        [0.493, -0.109],
      ],
      pectBeta: 25,
      pelvBeta: 25,
      pectShape: { twist: 38, flare: -28, cup: 18 },
      pectImg: !0,
    },
  };
function J(e) {
  return {
    top: H(e),
    bot: U(e),
    hw: Math.max(0, oe(e)),
    t0: se(e),
    pt: ce(e),
    pb: le(e),
  };
}
function Y(e, t) {
  let n = J(e),
    r = t < n.t0 ? (0.5 * t) / n.t0 : 0.5 + (0.5 * (t - n.t0)) / (1 - n.t0),
    i = t < n.t0 ? n.pb : n.pt;
  return n.hw * Math.max(0, Math.sin(Math.PI * R(r, 0, 1))) ** +i;
}
function Ce(e, t) {
  if (e <= 0 || e >= F) return 0;
  let n = J(e),
    r = (t - n.bot) / Math.max(1e-6, n.top - n.bot);
  return r <= 0 || r >= 1 ? 0 : Y(e, r);
}
var we = (e, t) => (t - U(e)) / (H(e) - U(e));
function Te(e) {
  let t = J(e),
    n = Math.max(1e-6, t.top - t.bot),
    r = W.corner,
    [i, a] = W.joint,
    o;
  if (e <= r) o = ye(e);
  else if (e <= i) o = L(ye(r), a, (e - r) / (i - r));
  else return L((a - U(i)) / (H(i) - U(i)), 0.45, C(e, i, i + 0.1));
  return R((o - t.bot) / n, 0.05, 0.95);
}
function Ee(e, t, n) {
  let r = W.corner,
    i = W.joint[0];
  if (e < r) {
    let i = n || t > 0 ? C(e, r, r - 0.014) : 0;
    return t > 0.25 ? 1 : L(i, 1, t / 0.25);
  }
  return (
    C(t, 0, 0.3) *
    (1 - C(e, i - 0.005, i + 0.035)) *
    (e < i ? 1 : 0.6 + 0.4 * (1 - t))
  );
}
function De(e) {
  let t = (e, t) => {
      let n = t * (e.length - 1),
        r = Math.min(e.length - 2, Math.floor(n)),
        i = n - r;
      return [L(e[r][0], e[r + 1][0], i), L(e[r][1], e[r + 1][1], i)];
    },
    n = [],
    r = [];
  for (let i = 0; i <= 14; i++) {
    let a = 0.06 + (i / 14) * 0.56,
      o = t(e.hinge, a),
      s = t(e.edge, a);
    n.push([L(o[0], s[0], 0.4), L(o[1], s[1], 0.4)]),
      r.push([L(o[0], s[0], 0.84), L(o[1], s[1], 0.84)]);
  }
  return [...n, ...r.reverse()];
}
var X = { d0: -0.02, d1: 1.02, y0: -0.29, y1: 0.27 },
  Oe = 2048,
  ke = 1104,
  Ae = (e, t) => [(e - X.d0) / (X.d1 - X.d0), (t - X.y0) / (X.y1 - X.y0)];
function je(e, t, n, r, i) {
  let a = De(i),
    o = [];
  for (let e = 1; e <= n; e++) o.push(0.1 * (e / n) ** 2);
  for (let e = 0.1 + r; e < 0.8199989999999999; e += r) o.push(e);
  o.push(F);
  for (let e of [W.corner, W.joint[0]])
    o.some((t) => Math.abs(t - e) < 1e-4) || o.push(e);
  o.sort((e, t) => e - t);
  let s = [],
    c = [],
    l = [],
    u = [],
    d = [],
    f = (e, t, n, r, i) => (
      s.push(e, t, n),
      c.push(...Ae(r, t)),
      l.push(i),
      u.push(+!!A(a, r, t)),
      s.length / 3 - 1
    ),
    p = e + t,
    m = [],
    h = f(P, V, 0, 0, 0),
    g = f(P, V, 0, 0, 1),
    v = [];
  for (let n of o) {
    let r = J(n),
      i = Te(n),
      a = n < W.corner - 1e-6,
      o = [[], []],
      s = [[], []];
    for (let c = 0; c < 2; c++) {
      let l = c === 0 ? 1 : -1;
      for (let u = 0; u <= p; u++) {
        if (c === 1 && (u === 0 || u === p)) {
          u === 0 ? (o[1][0] = o[0][0]) : (s[1][u - e] = s[0][u - e]);
          continue;
        }
        let d;
        d =
          u <= e
            ? i + (1 - i) * Math.sin((Math.PI / 2) * (1 - u / e))
            : i * (1 - Math.sin((Math.PI / 2) * ((u - e) / t)));
        let m = r.bot + d * (r.top - r.bot),
          h = l * Y(n, d),
          g = Math.abs(u - e),
          _ = 1 - C(n, W.corner, W.corner + 0.02);
        g <= 1 && (h *= 1 - _ * (g === 0 ? 0.1 : 0.03));
        let y = B(n);
        u < e
          ? (o[c][u] = f(y, m, h, n, 0))
          : u > e
            ? (s[c][u - e] = f(y, m, h, n, Ee(n, (u - e) / t, !0)))
            : ((o[c][u] = f(y, m, h, n, 0)),
              (s[c][0] = a ? f(y, m, h, n, Ee(n, 0, !0)) : o[c][u]),
              c === 0 &&
                n <= W.throat + 1e-6 &&
                v.push({ d: n, y: m, z: Math.abs(h) }));
      }
    }
    m.push({ up: o, lo: s });
  }
  let y = (e, t, n, r) => d.push(e, t, n, e, n, r),
    b = m[0];
  for (let n = 0; n < 2; n++) {
    let r = n === 0;
    for (let t = 0; t < e; t++) {
      let e = b.up[n][t],
        i = b.up[n][t + 1];
      r ? d.push(h, e, i) : d.push(h, i, e);
    }
    for (let e = 0; e < t; e++) {
      let t = b.lo[n][e],
        i = b.lo[n][e + 1];
      r ? d.push(g, t, i) : d.push(g, i, t);
    }
  }
  for (let e = 0; e < m.length - 1; e++) {
    let t = m[e],
      n = m[e + 1];
    for (let e = 0; e < 2; e++) {
      let r = e === 0,
        i = (e, t) => {
          for (let n = 0; n < e.length - 1; n++)
            r
              ? y(e[n], t[n], t[n + 1], e[n + 1])
              : y(e[n], e[n + 1], t[n + 1], t[n]);
        };
      i(t.up[e], n.up[e]), i(t.lo[e], n.lo[e]);
    }
  }
  let S = m[m.length - 1],
    w = [
      ...S.up[0],
      ...S.lo[0].slice(1),
      ...[...S.lo[1]].reverse().slice(1),
      ...[...S.up[1]].reverse().slice(1, -1),
    ],
    T = f(B(F), (H(F) + U(F)) / 2, 0, F, 0);
  for (let e = 0; e < w.length; e++) d.push(T, w[(e + 1) % w.length], w[e]);
  let E = new _();
  E.setAttribute(`position`, new x(s, 3)),
    E.setAttribute(`uv`, new x(c, 2)),
    E.setAttribute(`aJaw`, new x(l, 1)),
    E.setAttribute(`aGill`, new x(u, 1)),
    E.setAttribute(`aPart`, new x(Array(s.length / 3).fill(0), 1)),
    E.setIndex(d),
    E.computeVertexNormals();
  {
    let e = E.getAttribute(`normal`),
      t = E.getAttribute(`position`);
    for (let n = 0; n < e.count; n++) {
      let r = C(P - t.getX(n), 0.72, F);
      if (r <= 0) continue;
      let i = e.getX(n) * (1 - r),
        a = e.getY(n) * (1 - 0.6 * r),
        o = e.getZ(n),
        s = Math.hypot(i, a, o) || 1;
      e.setXYZ(n, i / s, a / s, o / s);
    }
  }
  return { body: E, mouth: Me(v), gill: Ne(i) };
}
function Me(e) {
  let t = [],
    n = [],
    r = [],
    i = [],
    a = e.filter((e) => e.d <= W.corner + 1e-6).slice(-1)[0],
    o = [{ d: 0, y: V, z: 0 }, ...e.filter((e) => e.d <= W.corner + 1e-6)];
  for (let e = 1; e <= 5; e++) {
    let t = e / 5,
      n = W.corner + (W.throat - W.corner) * t;
    o.push({ d: n, y: a.y + 0.004 * t, z: a.z * Math.sqrt(1 - t) * 0.7 });
  }
  for (let e of o) {
    let r = J(Math.max(e.d, 1e-4)),
      a = e.d > W.corner + 1e-6 ? (e.d - W.corner) / (W.throat - W.corner) : 0,
      o = C(e.d, 0, 0.012),
      s = Math.min(0.5 * (r.top - e.y), 0.012) * o * (1 - a * 0.6),
      c = Math.min(0.5 * (e.y - r.bot), 0.012) * o * (1 - a * 0.6),
      l = [];
    for (let r = 0; r < 2; r++) {
      let i = r === 0;
      for (let r = 0; r <= 10; r++) {
        let a = (Math.PI * r) / 10,
          o = i ? Math.cos(a) : -Math.cos(a),
          u = e.z * o * (r === 0 || r === 10 ? 1 : 0.94),
          d = i ? e.y + s * Math.sin(a) : e.y - c * Math.sin(a);
        t.push(B(e.d), d, u),
          n.push(i ? 0 : Ee(Math.max(e.d, 1e-4), 0.6 * Math.sin(a), !0)),
          l.push(t.length / 3 - 1);
      }
    }
    i.push(l);
  }
  for (let e = 0; e < i.length - 1; e++) {
    let t = i[e],
      n = i[e + 1];
    for (let e = 0; e < 21; e++)
      e !== 10 && r.push(t[e], n[e], n[e + 1], t[e], n[e + 1], t[e + 1]);
  }
  let s = i[i.length - 1],
    c = o[o.length - 1];
  t.push(B(c.d) - 0.003, c.y, 0), n.push(0);
  let l = t.length / 3 - 1;
  for (let e = 0; e < 21; e++) e !== 10 && r.push(s[e], l, s[e + 1]);
  let u = new _();
  return (
    u.setAttribute(`position`, new x(t, 3)),
    u.setAttribute(`aJaw`, new x(n, 1)),
    u.setAttribute(`aPart`, new x(Array(t.length / 3).fill(3), 1)),
    u.setIndex(r),
    u.computeVertexNormals(),
    u
  );
}
function Ne(e) {
  let t = (e, t) => {
      let n = t * (e.length - 1),
        r = Math.min(e.length - 2, Math.floor(n)),
        i = n - r,
        a = e[Math.max(0, r - 1)],
        o = e[r],
        s = e[r + 1],
        c = e[Math.min(e.length - 1, r + 2)],
        l = (e, t, n, r) =>
          0.5 *
          (2 * t +
            (-e + n) * i +
            (2 * e - 5 * t + 4 * n - r) * i * i +
            (-e + 3 * t - 3 * n + r) * i * i * i);
      return [l(a[0], o[0], s[0], c[0]), l(a[1], o[1], s[1], c[1])];
    },
    n = [],
    r = [],
    i = [],
    a = [];
  for (let o = 0; o < 2; o++) {
    let s = o === 0 ? 1 : -1,
      c = n.length / 3;
    for (let a = 0; a <= 18; a++) {
      let o = a / 18,
        c = t(e.hinge, o),
        l = t(e.edge, o),
        u = Math.hypot(l[0] - c[0], l[1] - c[1]);
      for (let e = 0; e <= 10; e++) {
        let t = e === 10,
          a = t ? 1 : e / 9,
          o = c[0] + (l[0] - c[0]) * a,
          d = c[1] + (l[1] - c[1]) * a,
          f = J(o);
        d = R(d, f.bot + 0.008, f.top - 0.006);
        let p = Ce(o, d),
          m = t ? 3e-4 : 6e-4 + 0.0018 * a ** 0.7;
        n.push(B(o), d, s * (p + m)), r.push(...Ae(o, d)), i.push(u * a);
      }
    }
    for (let e = 0; e < 18; e++)
      for (let t = 0; t < 10; t++) {
        let n = c + e * 11 + t,
          r = n + 1,
          i = n + 11 + 1,
          o = n + 11;
        s > 0 ? a.push(n, r, i, n, i, o) : a.push(n, i, r, n, o, i);
      }
  }
  let o = new _();
  return (
    o.setAttribute(`position`, new x(n, 3)),
    o.setAttribute(`uv`, new x(r, 2)),
    o.setAttribute(`aFw`, new x(i, 1)),
    o.setAttribute(`aPart`, new x(Array(n.length / 3).fill(7), 1)),
    o.setAttribute(`aGill`, new x(Array(n.length / 3).fill(0), 1)),
    o.setIndex(a),
    o.computeVertexNormals(),
    o
  );
}
function Pe(e, t, n, r, i) {
  let a = n.tips ? n.tips.length : n.lens.length,
    o = [],
    s = [],
    c = [];
  for (let e = 0; e < a; e++) {
    let r = e / (a - 1),
      i = n.d0 + (n.d1 - n.d0) * (n.tips ? r : r * (1.1 - 0.1 * r)),
      l = (t > 0 ? H(i) : U(i)) - t * 0.0025,
      u,
      d;
    if (n.tips) {
      let [r, a] = n.tips[e];
      (u = Math.hypot(r - i, a - l)),
        (d = Math.atan2(t * (a - l), r - i) + 0.1);
    } else (u = n.lens[e]), (d = I(n.angs[e]));
    o.push({ base: z(B(i), l, 0), len: u }), s.push(i), c.push(d);
  }
  let l = new k({
    name: e,
    rays: o,
    seg: i,
    branched: [r, a - 1],
    notch: 0.05,
  });
  return (
    (l.bulge = Array.from({ length: a - 1 }, () => Array(i + 1).fill(0))),
    {
      fin: l,
      dir: t,
      d: s,
      ang: c,
      comp: o.map((e, t) => Fe(t, a, r)),
      dz: o.map(() => Array(i + 1).fill(0)),
    }
  );
}
function Fe(e, t, n) {
  return e < n
    ? 0.22 + (0.18 * e) / Math.max(1, n - 1)
    : 0.6 + (0.4 * (e - n)) / Math.max(1, t - 1 - n);
}
var Ie = (e, t) => e ** (1.8 + 0.9 * t),
  Le = (e, t) => (0.5 + 1.1 * t) * e ** 1.2;
function Re(e, t) {
  let n = e.env,
    r = n.x + n.y + n.z,
    i = n.x * e.head + n.y * t + n.z * t * t,
    a = r * (0.25 + 0.75 * Math.max(t, 0) ** 1.6);
  return (e.amp * L(i, a, R(e.power, 0, 1))) / r;
}
var ze = (e, t) => Math.PI * 2 * (t / e.lam - e.cyc),
  Be = (e, t, n) => e * (Math.sin(t + n) - Math.sin(t)),
  Ve = 5,
  He = { body: null, idle: 0, idlePh: 0, idleWaves: 1, flut: 0, t: 0 };
function Ue(e, t, n, r) {
  let { fin: i, dir: a } = e,
    o = i.n,
    s = i.seg,
    c = a > 0 ? H : U,
    l = C(t, 0.45, 1),
    u = 1 - 0.8 * l,
    d = 0.4 * n,
    f = Math.cos(d),
    p = Math.sin(d),
    m = z(),
    h = z(),
    g = z();
  for (let d = 0; d < o; d++) {
    let _ = i.o.rays[d],
      v = _.base,
      y = d / (o - 1),
      b = e.comp[d],
      x = (t, n) => {
        let r = e.d[d] + _.len * t * 0.97,
          i = 0.0015 + 0.003 * (1 - y) * Math.min(1, t * 3),
          o = r < F ? c(r) : c(F) + (r - F) * (a > 0 ? -0.35 : 0.35);
        n.set(B(r), o + a * i, 0);
      };
    x(1, m);
    let S = Math.atan2(a * (m.y - v.y), v.x - m.x),
      w = R(t * 1.15 - 0.15 * y, 0, 1),
      T = L(e.ang[d], S, w),
      E = r.body ? Re(r.body, e.d[d]) * Ve : 0,
      D = r.body ? ze(r.body, e.d[d]) : 0,
      O = r.idlePh - Math.PI * 2 * r.idleWaves * y;
    for (let t = 0; t <= s; t++) {
      let o = t / s,
        c = 0.1 * o * o,
        m = _.len * o;
      h.set(v.x - m * Math.cos(T - c), v.y + a * m * Math.sin(T - c), 0),
        l > 0 && (x(o, g), h.lerp(g, l * C(w, 0.5, 1)));
      let S = (h.y - v.y) * a,
        k = Ie(o, b),
        A = Le(o, b),
        j = E === 0 ? 0 : Be(E, D, A) * b;
      (j +=
        r.idle *
        b *
        (Math.sin(O - A) +
          0.35 * Math.sin(0.57 * r.idlePh + 1.7 - 3.8 * y - A))),
        (j += 0.6 * n * (0.6 + 0.4 * b));
      let M = j * _.len * k;
      (M +=
        r.flut *
        b *
        o *
        o *
        Math.min(1, _.len / 0.1) *
        Math.sin(r.t * 7 - d * 0.9 - o * 3)),
        (M *= u),
        (e.dz[d][t] = M),
        (h.y = v.y + a * S * f),
        (h.z = S * p + M),
        i.P[d][t].copy(h);
    }
    i.normal[d].set(0, -p * a, f);
  }
  let _ = i.bulge;
  for (let t = 0; t < o - 1; t++)
    for (let n = 0; n <= s; n++) {
      let i = n / s,
        a = r.flut * 0.7 * C(i, 0.5, 1) * Math.sin(r.t * 15 + t * 2.3 - i * 4);
      _[t][n] = (0.225 * (e.dz[t][n] + e.dz[t + 1][n]) + a * u) * f;
    }
}
function We() {
  let e = [],
    t = [],
    n = [],
    r = [];
  [0.78, 0.792, 0.804].forEach((i, a) => {
    e.push({ base: z(B(i), H(i) - 0.0015, 0), len: 0.03 + a * 0.013 }),
      t.push(I(12 + a * 4)),
      n.push(H(i) - 0.0015),
      r.push(!0);
  });
  for (let i = 0; i < 19; i++) {
    let a = 1 - (2 * i) / 18,
      o = K.mid + (a > 0 ? K.up : K.lo) * Math.abs(a) ** 1.1,
      s = q + a * 0.034;
    e.push({ base: z(B(0.8079999999999999), s, 0), len: o }),
      t.push(I(a > 0 ? K.aUp : K.aLo) * a - 0.05 * a + I(0.5)),
      n.push(s),
      r.push(!1);
  }
  [0.804, 0.792, 0.78].forEach((i, a) => {
    e.push({ base: z(B(i), U(i) + 0.0015, 0), len: 0.056 - a * 0.013 }),
      t.push(-I(20 - a * 4)),
      n.push(U(i) + 0.0015),
      r.push(!0);
  });
  let i = new k({
    name: `caudal`,
    rays: e,
    seg: 14,
    branched: [4, 20],
    notch: 0.035,
  });
  return (
    (i.bulge = Array.from({ length: e.length - 1 }, () => Array(15).fill(0))),
    {
      fin: i,
      ang: t,
      baseY: n,
      procurrent: r,
      dz: e.map(() => Array(15).fill(0)),
    }
  );
}
function Ge(e, t, n, r) {
  let { fin: i } = e,
    a = i.n,
    o = i.seg,
    { t: s, flut: c } = r,
    l = r.body ? Re(r.body, F) * Ve * 0.25 : 0,
    u = r.body ? ze(r.body, F) : 0;
  for (let d = 0; d < a; d++) {
    let f = i.o.rays[d],
      p = e.procurrent[d],
      m = R(t * 1.1 - (0.1 * Math.abs(d - (a - 1) / 2)) / ((a - 1) / 2), 0, 1),
      h = p ? e.ang[d] * (1 - 0.45 * m) : e.ang[d] * (1 - 0.86 * m),
      g = p ? e.baseY[d] : q + (e.baseY[d] - q) * (1 - 0.35 * m),
      _ = f.base.x,
      v = (e.baseY[d] - q) / 0.034;
    for (let t = 0; t <= o; t++) {
      let a = t / o,
        y = f.len * a,
        b = 0.05 * v * a * a * (1 - 0.7 * m),
        x = _ - y * Math.cos(h + b),
        S = g + y * Math.sin(h + b),
        C =
          c * a * a * Math.sin(s * 6 - a * 2.4 - d * 0.12) +
          n * a * a * (Math.abs(v) - 0.4),
        w = p ? 0.3 : 0.35 + 0.65 * Math.min(1, Math.abs(v)),
        T = Ie(a, w),
        E = Le(a, w);
      l !== 0 && (C += Be(l, u, E) * w * T * f.len),
        (C +=
          r.idle *
          0.3 *
          w *
          T *
          f.len *
          Math.sin(r.idlePh * 0.8 + 1.3 * v - E)),
        (C *= 1 - 0.6 * m),
        (e.dz[d][t] = C),
        i.P[d][t].set(x, S, C);
    }
    i.normal[d].set(0, 0, 1);
  }
  let d = i.bulge;
  for (let t = 0; t < a - 1; t++)
    for (let n = 0; n <= o; n++) {
      let r = n / o,
        i = c * 0.35 * C(r, 0.55, 1) * Math.sin(s * 15 + t * 2.1 - r * 4);
      d[t][n] = 0.15 * (e.dz[t][n] + e.dz[t + 1][n]) + i;
    }
}
function Ke(e, t, n) {
  let r = J(e),
    i = r.bot + t * (r.top - r.bot),
    a = n * Y(e, t),
    o = 0.001,
    s = z(B(e), i, a),
    c = J(e + o),
    l = z(B(e + o), c.bot + t * (c.top - c.bot), n * Y(e + o, t)),
    u = Math.min(1, t + o * 4),
    d = z(B(e), r.bot + u * (r.top - r.bot), n * Y(e, u)),
    f = l.sub(s),
    p = d.sub(s),
    m = z().crossVectors(f, p).normalize();
  return m.z * n < 0 && m.negate(), { p: s, n: m };
}
function qe(e, t, n) {
  let r = Ce(P - e.x, e.y);
  r <= 0 || (e.z * t < r + n && (e.z = t * (r + n)));
}
var Je = {
  bt: [107, 144],
  bb: [107, 317],
  len: 1700.2,
  ex: [0.95283, 0.30349],
  size: [1774, 887],
  base: [0.0309, 0.097],
  tips: [
    [1, -0],
    [0.924, 0.0211],
    [0.8477, 0.0516],
    [0.7742, 0.0855],
    [0.6974, 0.1181],
    [0.6243, 0.1598],
    [0.5467, 0.1901],
    [0.4731, 0.2283],
    [0.3899, 0.2429],
    [0.3061, 0.2494],
    [0.2204, 0.2335],
    [0.1375, 0.1998],
    [0.0735, 0.1382],
  ],
  bend: 64,
  bendP: 1.3,
};
function Ye(e, t) {
  let n = 0,
    r = 0;
  for (let i = 0; i < t; i++) {
    let a = (i + 0.5) / t;
    (n += Math.cos(e * (a * a - 1 / 3)) / t),
      (r += Math.sin(e * (a * a - 1 / 3)) / t);
  }
  return { off: Math.atan2(r, n), scale: 1 / Math.hypot(n, r) };
}
var Xe = { twist: 0, flare: 0, cup: 0 };
function Ze(e, t, n) {
  return (
    e.twist * (1 - t - 0.35) +
    e.flare * n * n +
    e.cup * Math.sin(Math.PI * t) * n
  );
}
function Z(e, t, n, r, i, a, o, s, c = `pelvic`, l = Xe, u = []) {
  let d = r.length,
    f = r.map((r, i) => {
      let a = i / (d - 1),
        o = Ke(L(t[0], n[0], a), L(t[1], n[1], a), e);
      return { base: o.p.addScaledVector(o.n, -0.001), len: r };
    });
  return {
    fin: new k({
      name: c,
      rays: f,
      seg: 12,
      branched: [1, d - 1],
      notch: 0.04,
    }),
    side: e,
    psiO: i.map(I),
    psiC: a.map(I),
    betaO: I(o),
    betaC: I(s),
    shape: l,
    bend: r.map((e, t) => u[t] ?? 0),
  };
}
var Qe = (e) => Math.sin(e + 0.45 * Math.sin(e));
function $e(e, t, n, r, i, a, o = 0, s = null, c = null) {
  let { fin: l, side: u } = e,
    d = l.n,
    f = l.seg,
    p = t * t * (3 - 2 * t),
    m = z();
  c &&
    !e.dz &&
    ((e.dz = Array.from({ length: d }, () => Array(f + 1).fill(0))),
    (l.bulge = Array.from({ length: d - 1 }, () => Array(f + 1).fill(0))));
  let h = P - l.o.rays[0].base.x,
    g = c?.body ? Re(c.body, h) * Ve : 0,
    _ = c?.body ? ze(c.body, h) : 0;
  for (let h = 0; h < d; h++) {
    let v = l.o.rays[h],
      y = h / (d - 1),
      b = c ? Fe(h, d, 1) : 0,
      x = s ? s.ph - 0.5 * y - s.cup * Math.sin(Math.PI * y) : 0,
      S = s ? s.wide : 0,
      C = s
        ? R(t + 0.45 * S + (s.amp + 0.12 * S) * (1 - 0.35 * y) * Qe(x), 0.02, 1)
        : t,
      w = s ? C * C * (3 - 2 * C) : p,
      T = Math.max(0.02, L(e.betaC, e.betaO, w) + o),
      E = e.hug ? R(1 - w * 1.8, 0, 1) : 0,
      D = L(e.psiC[h], e.psiO[h], R(w * 1.1 - 0.1 * y, 0, 1));
    m.copy(v.base);
    let O = v.len / f;
    l.P[h][0].copy(m);
    let k = T;
    for (let t = 1; t <= f; t++) {
      let o = t / f,
        d = (t - 0.5) / f,
        p =
          D -
          n * o * o * (1 + 0.6 * (1 - y)) +
          i * o * o * Math.sin(r * 5 + a - o * 2.5 - h * 0.4) * 8;
      if (
        ((p += e.bend[h] * (0.3 + 0.7 * w) * (d * d - 1 / 3)),
        (k = Math.max(0.02, T + w * Ze(e.shape, y, o - 0.5 / f))),
        s)
      ) {
        let t = Qe(x - 1.5 * d) - Qe(x);
        (k = Math.max(0.02, k + (e.betaO - e.betaC) * s.amp * 1.1 * t * d)),
          (p += (s.sweep + 0.25 * S) * Qe(x - 0.9 - 1.2 * d) * d),
          (k = Math.max(
            0.02,
            k +
              s.ripple *
                (0.35 + 0.65 * d) *
                Math.sin(s.ph - y * 4.62 - d * 1.2),
          ));
      }
      let C = 0;
      if (c) {
        let n = Le(o, b),
          r = g === 0 ? 0 : u * Be(g, _, n);
        (r +=
          c.idle *
          (Math.sin(c.idlePh + a - Math.PI * 2 * c.idleWaves * y - n) +
            0.35 * Math.sin(0.57 * c.idlePh + 1.7 + a - 2.5 * y - n))),
          (C = b * r * v.len * Ie(o, b) * (0.35 + 0.65 * w)),
          (e.dz[h][t] = C);
      }
      let A = Math.cos(k),
        j = Math.sin(k);
      if (
        ((m.x -= O * Math.cos(p)),
        (m.y -= O * Math.sin(p) * A),
        (m.z += u * O * Math.sin(p) * j),
        qe(m, u, 0.0015),
        E > 0)
      ) {
        let e = Ce(P - m.x, m.y);
        e > 0 && (m.z += (u * (e + 0.0012 + 0.0015 * o) - m.z) * E);
      }
      l.P[h][t].copy(m),
        C !== 0 &&
          ((l.P[h][t].y += C * Math.sin(k)),
          (l.P[h][t].z += C * u * Math.cos(k)),
          qe(l.P[h][t], u, 0.0015));
    }
    l.normal[h].set(0, Math.sin(k), u * Math.cos(k));
  }
  if (c) {
    let t = l.bulge,
      n = e.dz;
    for (let e = 0; e < d - 1; e++)
      for (let r = 0; r <= f; r++) {
        let i = r / f,
          a =
            c.flut * 0.35 * C(i, 0.5, 1) * Math.sin(c.t * 15 + e * 2.3 - i * 4);
        t[e][r] = 0.225 * (n[e][r] + n[e + 1][r]) + a;
      }
  }
}
function et(t, n = 40, r = 28) {
  let i = new m(1, n, r),
    a = i.getAttribute(`position`),
    o = Ce(G.d, G.y),
    c = z(B(G.d), G.y, t * (o - 0.3 * G.r)),
    l = new Float32Array(a.count * 3),
    u = new Float32Array(a.count * 3),
    d = new Float32Array(a.count * 4);
  for (let e = 0; e < a.count; e++) {
    let n = a.getX(e),
      r = a.getY(e),
      i = a.getZ(e),
      o = n * G.r,
      s = i * G.r,
      f = r * G.r * 0.5;
    (u[e * 3] = o),
      (u[e * 3 + 1] = s),
      (u[e * 3 + 2] = f * t),
      (d[e * 4] = Math.acos(R(r, -1, 1)) / Math.PI),
      (d[e * 4 + 1] = Math.atan2(i, n)),
      (d[e * 4 + 2] = 0.5 - n * 0.5),
      (d[e * 4 + 3] = 0.5 + i * 0.5),
      (l[e * 3] = c.x + o),
      (l[e * 3 + 1] = c.y + s),
      (l[e * 3 + 2] = c.z + f * t);
  }
  let p = new _();
  p.setAttribute(`position`, new f(l, 3).setUsage(s)),
    p.setAttribute(`aEye`, new f(d, 4)),
    p.setAttribute(`aPart`, new x(Array(a.count).fill(6), 1));
  let h = i.getIndex(),
    g = Array.from(h.array);
  if (t > 0)
    for (let e = 0; e < g.length; e += 3)
      [g[e + 1], g[e + 2]] = [g[e + 2], g[e + 1]];
  return (
    p.setIndex(g),
    p.computeVertexNormals(),
    (p.boundingSphere = new e(z(0, 0, 0), 1)),
    i.dispose(),
    {
      geo: p,
      local: u,
      localN: Float32Array.from(p.getAttribute(`normal`).array),
      center: c,
      side: t,
    }
  );
}
function tt(e, t, n) {
  let r = document.createElement(`canvas`);
  (r.width = t), (r.height = n);
  let i = document.createElement(`canvas`);
  (i.width = t), (i.height = n);
  let a = r.getContext(`2d`),
    o = i.getContext(`2d`),
    s = a.createImageData(t, n),
    c = o.createImageData(t, n);
  for (let r = 0; r < n; r++) {
    let i = X.y1 - ((r + 0.5) / n) * (X.y1 - X.y0);
    for (let n = 0; n < t; n++) {
      let a = X.d0 + ((n + 0.5) / t) * (X.d1 - X.d0),
        o = R(a, 0, F),
        l = a >= 0 && a <= F && i <= H(o) && i >= U(o),
        u = (r * t + n) * 4,
        d = l ? (i - U(o)) / (H(o) - U(o)) : 0.5,
        f = d > 0.7 ? [0.42, 0.45, 0.28] : [0.78, 0.8, 0.8];
      e === `male` &&
        l &&
        d > 0.3 &&
        d < 0.75 &&
        a > 0.2 &&
        a < 0.72 &&
        (f = Math.sin(a * 70) > 0.6 ? [0.85, 0.45, 0.25] : [0.35, 0.7, 0.72]),
        l || (f = [0.6, 0.6, 0.6]),
        (s.data[u] = f[0] * 255),
        (s.data[u + 1] = f[1] * 255),
        (s.data[u + 2] = f[2] * 255),
        (s.data[u + 3] = (l ? 1 : 0.5) * 255),
        (c.data[u] = (l ? 0.5 : 0) * 255),
        (c.data[u + 3] = 255);
    }
  }
  return a.putImageData(s, 0, 0), o.putImageData(c, 0, 0), { col: r, msk: i };
}
function nt() {
  return {
    uTime: { value: 0 },
    uMouth: { value: 0 },
    uGill: { value: 0 },
    uFloor: { value: 0 },
    uHead: { value: 1 },
    uPower: { value: 0 },
    uLam: { value: 0.95 },
    uSwim: { value: new b() },
    uNeck: { value: new b() },
    uEnv: { value: new t(0.02, -0.08, 0.16) },
    uJaw: { value: new l(B(W.joint[0]), W.joint[1]) },
  };
}
function rt(e, t, n, r, i, a) {
  e.onBeforeCompile = (e) => {
    Object.assign(e.uniforms, t, r);
    let a = n.map((e) => `#define ${e}\n`).join(``);
    (e.vertexShader =
      a +
      w +
      e.vertexShader
        .replace(`#include <beginnormal_vertex>`, D)
        .replace(`#include <begin_vertex>`, `vec3 transformed = fishP;`)),
      (e.fragmentShader = a + i(e.fragmentShader));
  };
  let o = ve;
  e.customProgramCacheKey = () => `oikawa-` + o + `-` + a + `-` + n.join(`-`);
}
var Q = {
    iri: { value: 0.14 },
    iriMix: { value: 0.45 },
    iriEdge: { value: 0.3 },
    iriA: { value: new d().setRGB(0.85, 0.95, 1) },
    iriB: { value: new d().setRGB(0.25, 0.85, 0.85) },
    iriC: { value: new d().setRGB(0.15, 0.4, 0.9) },
    glint: { value: 0 },
    glintSize: { value: 0.012 },
    glow: { value: 0 },
    spec: { value: 2.5 },
    env: { value: 3.5 },
    silverMetal: { value: 0.1 },
    silverRough: { value: 0.42 },
    lift: { value: 0.16 },
    finGlow: { value: 1 },
    fishKey: { value: new d(0, 0, 0) },
    fishKeyDir: { value: new t(0, 1, 0.3).normalize() },
  },
  it = {
    uIri: Q.iri,
    uIriMix: Q.iriMix,
    uIriEdge: Q.iriEdge,
    uIriA: Q.iriA,
    uIriB: Q.iriB,
    uIriC: Q.iriC,
    uGlint: Q.glint,
    uGlintSize: Q.glintSize,
    uIriGlow: Q.glow,
    uSpecK: Q.spec,
    uEnvK: Q.env,
    uSilverMetal: Q.silverMetal,
    uSilverRough: Q.silverRough,
    uLift: Q.lift,
    uFinGlowK: Q.finGlow,
    uFkCol: Q.fishKey,
    uFkDir: Q.fishKeyDir,
  },
  at = `
uniform float uIri;
uniform float uIriMix;
uniform float uIriEdge;
uniform vec3 uIriA;
uniform vec3 uIriB;
uniform vec3 uIriC;
uniform float uGlint;
uniform float uGlintSize;
uniform float uIriGlow;
uniform float uSpecK;
uniform float uEnvK;
uniform float uSilverMetal;
uniform float uSilverRough;
uniform float uLift;
uniform float uFinGlowK;
uniform vec3 uFkCol;
uniform vec3 uFkDir;
`,
  ot = `
reflectedLight.directSpecular *= uSpecK;
reflectedLight.indirectSpecular *= uEnvK;
#ifdef USE_CLEARCOAT
clearcoatSpecularDirect *= uSpecK;
clearcoatSpecularIndirect *= uEnvK;
#endif
{
  vec3 fkL = normalize((viewMatrix * vec4(uFkDir, 0.0)).xyz);
  reflectedLight.directDiffuse += uFkCol * max(dot(normal, fkL), 0.0) * diffuseColor.rgb * RECIPROCAL_PI;
}
`,
  st = `
{
  vec3 E = (reflectedLight.directDiffuse + reflectedLight.indirectDiffuse) / max(diffuseColor.rgb, vec3(0.04));
  float e = dot(E, vec3(0.2126, 0.7152, 0.0722));
  vec3 V = normalize(vViewPosition);
  float nv = clamp(dot(normal, V), 0.0, 1.0);
  // 色：写真の色を土台に、正面からは明るい青緑、斜めほど深い青から紫へ寄せる（色だけを足すと、白っぽい水色に浮いた）
  vec3 iri = nv > 0.5 ? mix(uIriB, uIriA, (nv - 0.5) / 0.5) : mix(uIriC, uIriB, nv / 0.5);
  iri = mix(diffuseColor.rgb, iri, uIriMix);
  // うろこの明るい所ほど光る（写真のうろこの模様のまま。升目で光らせると、升目がモザイクのように見えた）
  float sparkle = clamp(dot(diffuseColor.rgb, vec3(0.3, 0.5, 0.2)) * 1.6 - 0.15, 0.35, 1.3);
  // うろこごとのきらめき（カージナルテトラと同じ。ふだんは 0）
  if (uGlint > 0.0) {
    vec2 sc = floor(vModel.xy / uGlintSize);
    float o = fract(sin(dot(sc, vec2(12.9898, 78.233))) * 43758.5453);
    sparkle += uGlint * pow(max(0.0, cos(18.0 * (nv - 0.45 - 0.5 * o))), 6.0);
  }
  totalEmissiveRadiance += tMask.r * iri * (uIriEdge + (1.0 - uIriEdge) * pow(nv, 0.6)) * sparkle * e * uIri;
  totalEmissiveRadiance += tMask.r * iri * uIriGlow;
}
`,
  ct = {
    roughness: 0.52,
    metalness: 0,
    clearcoat: 0.12,
    clearcoatRoughness: 0.35,
    specularIntensity: 0.45,
  };
function lt(e, t, n) {
  let r = new g({ map: t.col, bumpMap: t.bmp ?? null, bumpScale: 0.3, ...ct });
  return (
    rt(
      r,
      e,
      n === `body` ? [`T_BODY`, `T_JAW`] : [`T_GILL`],
      { uMask: { value: t.msk }, ...it },
      (e) =>
        `uniform sampler2D uMask;\n${at}varying vec3 vModel;\nvarying vec3 vObjN;\n#ifdef T_BODY\nvarying float vGill;\n#endif\n` +
        e
          .replace(
            `#include <map_fragment>`,
            `
// 背中・お腹の真上は、横から写した絵がのびて筋になるので、ぼかして読む
float topK = smoothstep(0.6, 0.95, abs(normalize(vObjN).y));
vec4 sampledDiffuseColor = texture2D(map, vMapUv, topK * 3.0);
diffuseColor.rgb *= sampledDiffuseColor.rgb;
vec4 tMask = texture2D(uMask, vMapUv, topK * 3.0);
#ifdef T_BODY
if (vGill > 0.02) {
  float fil = 0.5 + 0.5 * sin(vModel.y * 700.0 + sin(vModel.x * 260.0) * 2.0);
  vec3 gill = mix(vec3(0.3, 0.02, 0.03), vec3(0.72, 0.08, 0.08), fil);
  diffuseColor.rgb = mix(diffuseColor.rgb, gill, smoothstep(0.02, 0.6, vGill));
}
#endif
`,
          )
          .replace(
            `#include <metalnessmap_fragment>`,
            `#include <metalnessmap_fragment>
metalnessFactor = uSilverMetal * tMask.r;
roughnessFactor = mix(roughnessFactor, uSilverRough, tMask.r);
`,
          )
          .replace(
            `#include <aomap_fragment>`,
            `#include <aomap_fragment>
` +
              ot +
              st +
              `totalEmissiveRadiance += diffuseColor.rgb * uLift;
`,
          ),
      `body`,
    ),
    (r.userData.oikawa = `body`),
    r
  );
}
function ut(e) {
  let t = new o({ color: new d(0.32, 0.14, 0.15), roughness: 0.9, side: 2 });
  return (
    rt(
      t,
      e,
      [`T_JAW`],
      {},
      (e) =>
        `varying vec3 vModel;
` +
        e.replace(
          `#include <color_fragment>`,
          `#include <color_fragment>
diffuseColor.rgb *= mix(1.0, 0.25, smoothstep(0.006, ${(W.throat * 0.8).toFixed(3)}, ${P.toFixed(3)} - vModel.x));`,
        ),
      `mouth`,
    ),
    t
  );
}
function dt(e, t) {
  let n = new g({
    color: 16777215,
    roughness: 0.3,
    clearcoat: 1,
    clearcoatRoughness: 0.03,
    metalness: 0,
  });
  return (
    rt(
      n,
      e,
      t ? [`T_EYE`, `T_EYEPHOTO`] : [`T_EYE`],
      { uEyeTex: { value: t } },
      (e) =>
        `varying vec3 vModel;
varying vec4 vEye;
uniform sampler2D uEyeTex;
` +
        e.replace(
          `#include <color_fragment>`,
          `#include <color_fragment>
{
  float r = vEye.x;
  float a = vEye.y;
  float pupil = 0.17;
  float iris = 0.36;
  vec3 c;
  if (r < pupil) c = vec3(0.004);
  else if (r < iris) {
    float k = (r - pupil) / (iris - pupil);
    float rad = 0.5 + 0.5 * sin(a * 41.0 + sin(a * 13.0) * 2.0);
    c = mix(vec3(0.62, 0.6, 0.5), vec3(0.85, 0.78, 0.55), rad * 0.6 + 0.2 * k);
    // 上の縁の赤い点
    c = mix(c, vec3(0.8, 0.08, 0.05), smoothstep(0.55, 0.85, cos(a - 1.5708)) * smoothstep(0.4, 0.75, k));
    // 瞳のまわりは金色の細い輪
    c = mix(vec3(0.75, 0.55, 0.25), c, smoothstep(0.0, 0.12, k));
    c *= mix(1.0, 0.55, smoothstep(0.82, 1.0, k));
  } else c = vec3(0.32, 0.36, 0.4);
#ifdef T_EYEPHOTO
  if (r < 0.5) c = texture2D(uEyeTex, vEye.zw).rgb;
#endif
  diffuseColor.rgb = c;
}
`,
        ),
      `eye`,
    ),
    n
  );
}
var ft = {
  male: {
    dorsal: {
      base: [0.36, 0.39, 0.42],
      alpha: 0.42,
      lead: [0.95, 0.36, 0.12],
      leadW: 0.2,
      root: [0.55, 0.5, 0.35],
      rootW: 0.25,
      rootK: 0.3,
    },
    anal: {
      base: [0.82, 0.8, 0.82],
      alpha: 0.34,
      lead: [1, 0.45, 0.16],
      leadW: 0.13,
      root: [1, 0.62, 0.42],
      rootW: 0.22,
      rootK: 0.35,
    },
    caudal: {
      base: [0.6, 0.62, 0.5],
      alpha: 0.38,
      lead: [0.6, 0.62, 0.5],
      leadW: 0,
      root: [0.85, 0.8, 0.35],
      rootW: 0.45,
      rootK: 0.6,
    },
    pelvic: {
      base: [0.86, 0.84, 0.82],
      alpha: 0.36,
      lead: [1, 0.45, 0.16],
      leadW: 0.25,
      root: [0.86, 0.84, 0.82],
      rootW: 0.2,
      rootK: 0,
    },
    pectoral: {
      base: [1, 0.66, 0.42],
      alpha: 0.34,
      lead: [1, 0.5, 0.2],
      leadW: 0.15,
      root: [1, 0.66, 0.42],
      rootW: 0.2,
      rootK: 0,
    },
  },
  female: {
    dorsal: {
      base: [0.82, 0.82, 0.68],
      alpha: 0.26,
      lead: [0.82, 0.82, 0.68],
      leadW: 0,
      root: [0.7, 0.7, 0.5],
      rootW: 0.2,
      rootK: 0.2,
    },
    anal: {
      base: [0.88, 0.88, 0.78],
      alpha: 0.26,
      lead: [0.88, 0.88, 0.78],
      leadW: 0,
      root: [0.88, 0.88, 0.78],
      rootW: 0.2,
      rootK: 0,
    },
    caudal: {
      base: [0.8, 0.78, 0.5],
      alpha: 0.34,
      lead: [0.8, 0.78, 0.5],
      leadW: 0,
      root: [0.8, 0.78, 0.5],
      rootW: 0.2,
      rootK: 0,
    },
    pelvic: {
      base: [0.9, 0.88, 0.76],
      alpha: 0.26,
      lead: [0.9, 0.88, 0.76],
      leadW: 0,
      root: [0.9, 0.88, 0.76],
      rootW: 0.2,
      rootK: 0,
    },
    pectoral: {
      base: [0.88, 0.86, 0.72],
      alpha: 0.26,
      lead: [0.88, 0.86, 0.72],
      leadW: 0,
      root: [0.88, 0.86, 0.72],
      rootW: 0.2,
      rootK: 0,
    },
  },
};
function $(e, t, n, r, i = !1, a = null, o = 0) {
  let s = new g({
      color: 16777215,
      map: a ? (t?.fins ?? null) : (t?.col ?? null),
      roughness: 0.35,
      metalness: 0,
      clearcoat: 0.1,
      clearcoatRoughness: 0.3,
      specularIntensity: 0.4,
      transparent: !0,
      side: 2,
      depthWrite: !1,
    }),
    c = (e) => ({ value: new d().setRGB(e[0], e[1], e[2]) });
  return (
    rt(
      s,
      e,
      a
        ? [
            `T_FIN`,
            `FIN_PHOTO`,
            ...(a === `solid` ? [`FIN_SOLID`] : []),
            ...(i && a === `alpha` ? [`FIN_TAIL`] : []),
          ]
        : [`T_FIN`],
      {
        uMask: { value: t?.msk ?? null },
        ...it,
        uGlow: { value: o },
        uFinBase: c(n.base),
        uFinLead: c(n.lead),
        uFinRoot: c(n.root),
        uFinA: { value: n.alpha },
        uLeadW: { value: n.leadW },
        uRootW: { value: n.rootW },
        uRootK: { value: n.rootK },
        uNR: { value: r - 1 },
        uEdges: { value: +!!i },
      },
      (e) =>
        `uniform sampler2D uMask;
` +
        at +
        `uniform float uGlow;
uniform vec3 uFinBase;
uniform vec3 uFinLead;
uniform vec3 uFinRoot;
uniform float uFinA;
uniform float uLeadW;
uniform float uRootW;
uniform float uRootK;
uniform float uNR;
uniform float uEdges;
varying vec3 vModel;
varying vec4 vFin;
varying vec4 vFinGap;
` +
        e
          .replace(
            `#include <color_fragment>`,
            `#include <color_fragment>
vec4 tMask = vec4(0.0);
float bodyK = 0.0;
float skinR = 0.0;
{
  float rc = vFin.x, s = vFin.y;
  float gap = max(vFinGap.x, 1e-5);
  float ri = floor(rc + 0.5);
  // 骨の筋（先の 6 割で 2 本に枝分かれ、節がある）
  float w = mix(0.0014, 0.0006, s);
  float line = 0.0;
  bool br = ri >= vFin.z && ri <= vFin.w;
  float sb = 0.45;
  float off = br && s > sb ? 0.16 * (s - sb) / (1.0 - sb) : 0.0;
  for (int k = -1; k <= 1; k += 2) {
    float dr = abs(rc - (ri + float(k) * off)) * gap;
    float aa = fwidth(rc) * gap + 1e-5;
    line = max(line, 1.0 - smoothstep(w * (off > 0.0 ? 0.75 : 1.0) - aa * 0.5, w + aa, dr));
  }
  float segm = abs(fract(s * 18.0 + ri * 0.37) - 0.5);
  line *= 0.8 + 0.35 * smoothstep(0.42, 0.5, segm);
  line *= clamp(w * 2.0 / (fwidth(rc) * gap + 1e-6), 0.25, 1.0);
  vec3 V = normalize(vViewPosition);
  float nv = abs(dot(normalize(vNormal), V));
  float fres = pow(1.0 - nv, 2.0);
  // 前の縁（骨の並びの前から uLeadW まで。尾びれは上下の縁）
  float idx = clamp(rc / max(uNR, 1.0), 0.0, 1.0);
  float e = uEdges > 0.5 ? min(idx, 1.0 - idx) * 2.0 : idx;
  float lead = uLeadW > 0.0 ? (1.0 - smoothstep(uLeadW * 0.45, uLeadW, e)) * smoothstep(0.04, 0.3, s) : 0.0;
  vec3 col = uFinBase;
  col = mix(col, uFinRoot, uRootK * (1.0 - smoothstep(uRootW * 0.4, uRootW, s)));
  col = mix(col, uFinLead, lead * 0.9);
  // 骨は少し濃く
  col *= 0.9 + 0.15 * line;
  float memb = uFinA + 0.12 * fres + 0.1 * vFinGap.y + 0.12 * (1.0 - smoothstep(0.0, 0.3, s)) + 0.3 * lead;
  float a = clamp(max(memb, uFinA + 0.5 * line), 0.0, 1.0);
  // 先の縁は薄く
  a *= 1.0 - 0.3 * smoothstep(0.85, 1.0, s);
#ifdef FIN_PHOTO
  // 本物の写真のひれ（色と透け方は写真。骨の筋は写真に写っているので、ほんの少し足すだけ）
  vec4 tp = texture2D(map, vMapUv);
  col = tp.rgb * (0.96 + 0.08 * line);
#ifdef FIN_SOLID
  a = clamp(uFinA + 0.12 * fres + 0.12 * (1.0 - smoothstep(0.0, 0.3, s)) + 0.2 * line, 0.0, 1.0) * (1.0 - 0.25 * smoothstep(0.88, 1.0, s));
#else
  // 写真の半透明の所は少し濃く（暗い水槽で縁が背景を透かして薄く見えないように。ディスカスと同じ）
  a = 1.0 - pow(1.0 - tp.a, 1.4);
#endif
#ifdef FIN_TAIL
  // 尾びれの付け根（写真ではうろこが続く所）は、体と同じ描き方へなだらかに移す：体の照り（mask）・透ける光（uLift）・不透明・皮のつや。
  // 前は写真の色だけで描いていて、体の後ろの端で明るさと色が段になった（使う人の意見「本体と尾びれの間の色の微妙な差」。光の当たらない側ほど目立つ）
  {
    float dd = ${P.toFixed(3)} - vModel.x;
    bodyK = 1.0 - smoothstep(${(0.816).toFixed(3)}, ${(0.865).toFixed(3)}, dd);
    vec4 m = texture2D(uMask, vMapUv);
    skinR = m.r;
    tMask = m * bodyK;
    a = mix(a, 1.0, bodyK);
  }
#endif
#elif defined(USE_MAP)
  // 付け根は体の皮の続き（不透明・骨の筋なし・体の写真の色）
  float root = 1.0 - smoothstep(0.02, 0.12, s);
  {
    float dd = ${P.toFixed(3)} - vModel.x;
    float tailRoot = (1.0 - smoothstep(${(0.828).toFixed(3)}, ${(0.855).toFixed(3)}, dd)) * step(${(0.7999999999999999).toFixed(3)}, dd);
    tailRoot *= 1.0 - smoothstep(0.03, 0.05, abs(vModel.y - ${q.toFixed(3)}));
    root = max(root, tailRoot);
  }
  vec3 skin = texture2D(map, vMapUv).rgb;
  col = mix(col, skin, root);
  a = mix(a, 1.0, root);
  tMask = texture2D(uMask, vMapUv) * root;
#endif
  diffuseColor.rgb = col;
  // opacity：ふつうは 1。オイカワの水槽で、ぼけの前とあとに分けて描くひれの割合（oikawa-tank/school.ts の lod）
  diffuseColor.a = a * opacity;
}
`,
          )
          .replace(
            `#include <metalnessmap_fragment>`,
            `#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, uSilverMetal * skinR, bodyK);
roughnessFactor = mix(roughnessFactor, mix(${ct.roughness.toFixed(2)}, uSilverRough, skinR), bodyK);
`,
          )
          .replace(
            `#include <aomap_fragment>`,
            `#include <aomap_fragment>
` +
              ot +
              `#ifdef USE_MAP
` +
              st +
              `totalEmissiveRadiance += diffuseColor.rgb * uLift * tMask.a;
#endif
totalEmissiveRadiance += diffuseColor.rgb * uGlow * uFinGlowK;
`,
          ),
      `fin` + (a ? `-photo-` + a : t ? `-map` : ``),
    ),
    (s.userData.oikawa = `fin`),
    s
  );
}
var pt = {},
  mt = {};
async function ht(e, t) {
  if (pt[e]) return;
  let n = new y(),
    r = async (e, r) => {
      let i = await n.loadAsync(t(e));
      return (
        (i.colorSpace = r ? a : ``),
        (i.anisotropy = 8),
        (i.wrapS = i.wrapT = h),
        i
      );
    };
  try {
    let t = `oikawa_${e}_`,
      [n, i, a, o, s, c] = await Promise.all([
        r(t + `body.webp`, !0),
        r(t + `mask.webp`, !1),
        r(t + `bump.webp`, !1),
        r(t + `eye.webp`, !0),
        r(t + `fins.webp`, !0).catch(() => void 0),
        Se[e].pectImg ? r(t + `pect.webp`, !0).catch(() => void 0) : void 0,
      ]);
    pt[e] = { col: n, msk: i, bmp: a, eye: o, fins: s, pect: c };
  } catch {}
}
var gt =
  typeof location < `u` && new URLSearchParams(location.search).has(`clay`);
function _t(e) {
  if (gt) return yt();
  let t = pt[e];
  if (t) return t;
  let n = mt[e];
  if (n) return n;
  let { col: r, msk: i } = tt(e, 1024, 896),
    o = (e, t) => {
      let n = new p(e);
      return (
        (n.colorSpace = t ? a : ``),
        (n.anisotropy = 8),
        (n.wrapS = n.wrapT = h),
        n
      );
    };
  return (mt[e] = { col: o(r, !0), msk: o(i, !1) });
}
var vt = null;
function yt() {
  if (vt) return vt;
  let e = document.createElement(`canvas`);
  e.width = e.height = 4;
  let t = e.getContext(`2d`);
  (t.fillStyle = `rgb(150,150,150)`), t.fillRect(0, 0, 4, 4);
  let n = new p(e);
  n.colorSpace = a;
  let r = document.createElement(`canvas`);
  return (r.width = r.height = 4), (vt = { col: n, msk: new p(r) });
}
var bt = {};
function xt(e) {
  be(e);
  let t = xe[e];
  return (bt[e] ??= {
    hi: je(26, 22, 30, 0.005, t),
    lo: je(12, 10, 14, 0.013, t),
  });
}
function St(e) {
  be(e);
  let t = Se[e],
    r = Pe(`dorsal`, 1, t.dorsal, 3, 12),
    i = Pe(`anal`, -1, t.anal, 3, 12),
    a = We(),
    o = (e, t, r, i, a = Xe) => {
      let o = r.length,
        s = [],
        c = [];
      return (
        r.forEach(([r, l], u) => {
          let d = u / (o - 1),
            f = 0;
          for (let e = 0; e < 12; e++)
            f += Math.cos(I(i) + Ze(a, d, (e + 0.5) / 12)) / 12;
          let p = Ke(L(e[0], t[0], d), L(e[1], t[1], d), 1),
            m = r - (P - p.p.x),
            h = (p.p.y - l) / f;
          s.push(Math.hypot(m, h)), c.push(n.radToDeg(Math.atan2(h, m)));
        }),
        { lens: s, psi: c }
      );
    },
    s = [0.178, we(0.178, -0.055)],
    c = [0.19, we(0.19, -0.072)],
    l = t.pectShape
      ? {
          twist: I(t.pectShape.twist),
          flare: I(t.pectShape.flare),
          cup: I(t.pectShape.cup),
        }
      : Xe,
    u = t.pectTips ? o(s, c, t.pectTips, t.pectBeta ?? 25, l) : null,
    d = t.pectImg && u ? Ct(u.lens[0], u.psi[0]) : null,
    f = [1, -1].map((e) =>
      d
        ? {
            ...Z(
              e,
              s,
              c,
              d.lens,
              d.psi,
              d.psi.map((e) => 0.38 * e - 9),
              t.pectBeta ?? 25,
              0,
              `pectoral`,
              l,
              d.bend,
            ),
            hug: !0,
          }
        : u
          ? Z(
              e,
              s,
              c,
              u.lens,
              u.psi,
              u.psi.map((e) => 4 + 0.3 * e),
              t.pectBeta ?? 25,
              5,
              `pectoral`,
              l,
            )
          : Z(
              e,
              s,
              c,
              t.pect,
              [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39],
              [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
              48,
              6,
              `pectoral`,
            ),
    ),
    p = [0.4, 0.07],
    m = [0.415, 0.025],
    h = t.pelvTips ? o(p, m, t.pelvTips, t.pelvBeta ?? 25) : null;
  return {
    dorsal: r,
    anal: i,
    caudal: a,
    pect: f,
    pelv: [1, -1].map((e) =>
      h
        ? Z(
            e,
            p,
            m,
            h.lens,
            h.psi,
            h.psi.map((e) => 4 + 0.25 * e),
            t.pelvBeta ?? 25,
            5,
          )
        : Z(
            e,
            p,
            m,
            t.pelv,
            [16, 20, 24, 28, 31, 34, 37, 40, 43],
            [6, 7, 8, 9, 10, 11, 12, 13, 14],
            32,
            6,
          ),
    ),
  };
}
function Ct(e, t) {
  let r = Je,
    i = r.tips.length,
    a = I(t),
    o = [],
    s = [],
    c = [];
  for (let t = 0; t < i; t++) {
    let l = t / (i - 1),
      u = r.tips[t][0] - r.base[0] * l,
      d = r.tips[t][1] - r.base[1] * l,
      f = I(r.bend) * (1 - l) ** r.bendP,
      p = Ye(f, 12);
    o.push(Math.hypot(u, d) * e * p.scale),
      s.push(n.radToDeg(Math.atan2(d, u) + a - p.off)),
      c.push(f);
  }
  return { lens: o, psi: s, bend: c };
}
function wt(e) {
  let t = Je,
    n = e.n,
    r = e.seg,
    i = [-t.ex[1], t.ex[0]],
    a = [];
  for (let e = 0; e < n; e++) {
    let i = e / (n - 1),
      o = t.base[0] * i,
      s = t.base[1] * i,
      c = t.tips[e][0] - o,
      l = t.tips[e][1] - s,
      u = I(t.bend) * (1 - i) ** t.bendP,
      d = Ye(u, r),
      f = Math.atan2(l, c) - d.off,
      p = (Math.hypot(c, l) * d.scale) / r,
      m = o,
      h = s,
      g = [[m, h]];
    for (let e = 1; e <= r; e++) {
      let t = (e - 0.5) / r,
        n = f + u * (t * t - 1 / 3);
      (m += p * Math.cos(n)), (h += p * Math.sin(n)), g.push([m, h]);
    }
    a.push(g);
  }
  let o = r + 1,
    s = 2 * n - 1,
    c = new Float32Array(s * o * 2);
  for (let e = 0; e < s; e++)
    for (let s = 0; s <= r; s++) {
      let r = Math.floor(e / 2),
        l = Math.min(n - 1, Math.ceil(e / 2)),
        u = (a[r][s][0] + a[l][s][0]) / 2,
        d = (a[r][s][1] + a[l][s][1]) / 2,
        f = t.bt[0] + t.len * (u * t.ex[0] + d * i[0]),
        p = t.bt[1] + t.len * (u * t.ex[1] + d * i[1]),
        m = e * o + s;
      (c[m * 2] = f / t.size[0]), (c[m * 2 + 1] = 1 - p / t.size[1]);
    }
  e.geo.setAttribute(`uv`, new f(c, 2));
}
function Tt(e) {
  let t = e.geo.getAttribute(`position`),
    n = new Float32Array(t.count * 2);
  for (let e = 0; e < t.count; e++) {
    let [r, i] = Ae(P - t.getX(e), t.getY(e));
    (n[e * 2] = r), (n[e * 2 + 1] = i);
  }
  e.geo.setAttribute(`uv`, new f(n, 2));
}
function Et(e, t) {
  be(t);
  let n = nt(),
    a = _t(t),
    o = lt(n, a, `body`),
    s = lt(n, a, `gill`),
    c = ut(n),
    l = dt(n, pt[t]?.eye ?? null),
    { dorsal: d, anal: f, caudal: p, pect: m, pelv: h } = St(t),
    g = ft[t],
    _ = !!a.fins,
    y = $(n, a, g.dorsal, d.fin.n, !1, _ ? `alpha` : null),
    b = $(n, a, g.anal, f.fin.n, !1, _ ? `alpha` : null),
    x = $(n, a, g.caudal, p.fin.n, !0, _ ? `alpha` : null),
    w = $(
      n,
      _ ? a : null,
      { ...g.pelvic, alpha: _ ? 0.62 : g.pelvic.alpha },
      h[0].fin.n,
      !1,
      _ ? `solid` : null,
      0.12,
    ),
    E = !!a.pect && !!Se[t].pectImg,
    D = E
      ? $(n, { ...a, fins: a.pect }, g.pectoral, m[0].fin.n, !1, `alpha`, 0.18)
      : $(
          n,
          _ ? a : null,
          { ...g.pectoral, alpha: _ ? 0.72 : g.pectoral.alpha },
          m[0].fin.n,
          !1,
          _ ? `solid` : null,
          0.18,
        );
  Ue(d, 0, 0, He),
    d.fin.commit(!0),
    Ue(f, 0, 0, He),
    f.fin.commit(!0),
    Ge(p, 0, 0, He),
    p.fin.commit(!0);
  for (let e of [d.fin, f.fin, p.fin]) Tt(e);
  for (let e of m) $e(e, 1, 0, 0, 0, 0), e.fin.commit(!0);
  for (let e of h) $e(e, 1, 0, 0, 0, 0), e.fin.commit(!0);
  for (let e of [...m, ...h]) Tt(e.fin);
  if (E) for (let e of m) wt(e.fin);
  let k = [1, -1].map((e) => et(e)),
    A = [1, -1].map((e) => et(e, 12, 8)),
    j = new i(),
    M = new v();
  M.scale.setScalar(e), (M.rotation.y = -Math.PI / 2);
  let ee = z(),
    N = z(0, 0, 3),
    te = new u(),
    ne = (e, t) => {
      let n = new i(),
        a = new r(e.body, o);
      n.add(a), n.add(new r(e.gill, s)), t || n.add(new r(e.mouth, c));
      for (let e of t ? A : k) n.add(new r(e.geo, l));
      let u = [[d.fin, y], [f.fin, b], [p.fin, x], ...h.map((e) => [e.fin, w])];
      for (let [e, t] of u) {
        let i = new r(e.geo, t);
        (i.renderOrder = 1), n.add(i);
      }
      for (let e of m) {
        let t = new r(e.fin.geo, D);
        (t.renderOrder = 2), n.add(t);
      }
      return (
        n.traverse((e) => (e.frustumCulled = !1)),
        (a.onBeforeRender = (e, t, n) => {
          ee.setFromMatrixPosition(n.matrixWorld),
            a.updateWorldMatrix(!0, !1),
            N.copy(ee).applyMatrix4(te.copy(a.matrixWorld).invert());
        }),
        n
      );
    },
    { hi: P, lo: F } = xt(t);
  M.addLevel(ne(P, !1), 0);
  let I = 2.5 + e * 8;
  M.addLevel(ne(F, !0), I, 0.1);
  for (let e of M.levels) re(e.object);
  j.add(M);
  let B = { ph: 0, amp: 0, sweep: 0, cup: 0.6, ripple: 0.1, wide: 0 },
    V = {
      finClock: 0,
      tilt: 0,
      fold: 0.2,
      steer: 0,
      wobble: 0,
      pect: 0.15,
      whim: 0,
      flut: 0,
      flag: 0,
      seed: Math.random(),
      look: 0,
      every: 1,
      tick: Math.floor(Math.random() * 30),
      time: 0,
      lastTime: -1,
      ribAmp: 0.08,
      ribPhase: Math.random() * 10,
      ribWaves: 0.9,
      ribExt: !1,
      wave: {
        cyc: 0,
        amp: 0,
        head: 1,
        power: 0,
        env: n.uEnv.value,
        lam: n.uLam.value,
      },
      sway: { body: null, idle: 0, idlePh: 0, idleWaves: 1, flut: 0, t: 0 },
      pectPh: [Math.random() * 10, Math.random() * 10],
      pectAmp: 0.15,
      pectOpen: 0.75,
      pectExt: !1,
      pectTurn: 0,
      pectWide: [0, 0],
      pelvOpen: 0.85,
      cup: 0,
      trail: 0.15,
    },
    ie = new u(),
    ae = new u(),
    oe = (e) => {
      be(t);
      let r = M.levels[0].object.visible,
        i = V.finClock,
        a = V.seed,
        o = (e) => {
          let t = L(0.2, 0.5, S(e * 9 + a * 13)),
            n = Math.PI * 2 * (t * i + S(e * 4 + a * 3)),
            r =
              V.fold +
              V.wobble * (0.7 * Math.sin(n) + 0.3 * Math.sin(2.6 * n + 0.8));
          return (r += V.whim * T(e + a * 3.1, i)), R(r, 0, 1);
        },
        s = (e, t) => {
          let n = L(0.3, 0.6, S(e * 5 + a * 11)),
            r = Math.PI * 2 * (n * i + S(e * 3 + a * 5));
          return (
            t *
            (V.tilt * (Math.sin(r) + 0.5 * Math.sin(2.3 * r + 1.1)) + V.steer)
          );
        },
        c = V.flut * 0.6 + V.flag * 0.18,
        l = V.wave;
      (l.cyc = n.uSwim.value.x),
        (l.amp = n.uSwim.value.y),
        (l.head = n.uHead.value),
        (l.power = n.uPower.value);
      let u = V.ribAmp * (0.6 + 0.4 * Math.sin(e * 0.31 + a * 11)),
        g = V.sway;
      (g.body = l),
        (g.idle = u),
        (g.idlePh = V.ribPhase),
        (g.idleWaves = V.ribWaves),
        (g.flut = c),
        (g.t = i + a * 10),
        Ue(d, o(0.11), s(0.11, 1), g),
        d.fin.commit(),
        (g.idlePh = V.ribPhase + Math.PI),
        (g.flut = c * 0.8),
        (g.t = i * 0.9 + a * 7),
        Ue(f, o(0.37), s(0.37, -1), g),
        f.fin.commit();
      let _ = R(o(0.63) * 0.6 + V.fold * 0.4, 0, 1);
      if (
        ((g.idlePh = V.ribPhase + 1.1),
        (g.flut = c * 0.6),
        (g.t = i * 1.1 + a * 5),
        Ge(p, C(_, 0.65, 1), V.cup, g),
        p.fin.commit(),
        m.forEach((e, t) => {
          let n = R(V.pectOpen + V.pectTurn * e.side, 0.05, 1);
          (B.ph = V.pectPh[t]),
            (B.amp = V.pectAmp),
            (B.sweep = 0.9 * V.pectAmp),
            (B.wide = V.pectWide[t]),
            $e(e, n, 0.05, i + a * 3 + t, c * 0.35, t * 1.7, 0, B),
            e.fin.commit();
        }),
        r &&
          h.forEach((t, n) => {
            let r = R(
              V.pelvOpen + 0.06 * Math.sin(e * 1.3 + n * 2.1 + a * 9),
              0,
              1,
            );
            (g.idle = u * 2),
              (g.idlePh = V.ribPhase * 0.9),
              (g.flut = c * 0.5),
              (g.t = i + n * 0.8 + a * 4),
              $e(t, r, V.trail, i + n * 0.8, c * 0.5, n * 2.3, 0, null, g),
              t.fin.commit();
          }),
        r)
      )
        for (let t of k) {
          let n = a * 7.13 + (t.side > 0 ? 0 : 3.7),
            r = O(n, 0.5 + 1.2 * S(n), e),
            i = O(n + 5.3, 0.25 + 0.4 * S(n + 2), e),
            o = (r[0] + 0.3 * i[0]) * 0.5,
            s = (r[1] + 0.3 * i[1]) * 0.28;
          if (V.look > 0) {
            let e = N.clone().sub(t.center),
              n = e.z * t.side,
              r = Math.hypot(e.x, n),
              i = V.look * C(n / Math.max(e.length(), 1e-4), 0, 0.35);
            (o = L(o, R(Math.atan2(e.x, n), -0.5, 0.5), i)),
              (s = L(s, R(Math.atan2(e.y, r), -0.35, 0.35), i));
          }
          let c = ie
              .makeRotationY(t.side * -o)
              .multiply(ae.makeRotationX(-t.side * s)).elements,
            l = t.geo.getAttribute(`position`),
            u = t.geo.getAttribute(`normal`),
            d = l.array,
            f = u.array,
            { local: p, localN: m, center: h } = t;
          for (let e = 0; e < l.count * 3; e += 3) {
            let t = p[e],
              n = p[e + 1],
              r = p[e + 2];
            (d[e] = c[0] * t + c[4] * n + c[8] * r + h.x),
              (d[e + 1] = c[1] * t + c[5] * n + c[9] * r + h.y),
              (d[e + 2] = c[2] * t + c[6] * n + c[10] * r + h.z);
            let i = m[e],
              a = m[e + 1],
              o = m[e + 2];
            (f[e] = c[0] * i + c[4] * a + c[8] * o),
              (f[e + 1] = c[1] * i + c[5] * a + c[9] * o),
              (f[e + 2] = c[2] * i + c[6] * a + c[10] * o);
          }
          (l.needsUpdate = !0), (u.needsUpdate = !0);
        }
    };
  oe(0);
  let se = 0.5;
  return {
    root: j,
    shadows: [],
    detail(e) {
      let t = M.levels[1];
      t && (t.distance = e ? I : 0);
    },
    uniforms: n,
    shade(e) {},
    swim(t, r, i = 0, a = performance.now() / 1e3) {
      let o = t / (Math.PI * 2),
        s = V.lastTime < 0 ? 0 : R(a - V.lastTime, 0, 0.1);
      (V.lastTime = a),
        V.pectExt ||
          ((V.pectPh[0] += s * Math.PI * 2 * 2.5),
          (V.pectPh[1] += s * Math.PI * 2 * 2.5)),
        V.ribExt ||
          (V.ribPhase +=
            s *
            Math.PI *
            2 *
            0.7 *
            (1 + 0.3 * Math.sin(a * 0.23 + V.seed * 7))),
        (n.uTime.value = a),
        n.uSwim.value.set(o, r, R(i * e, -1.6, 1.6), 0),
        ++V.tick >= V.every && ((V.tick = 0), oe(a));
    },
    pectoral(e, t = 0, n = 0.35, r = 0.75, i = 0, a = 0, o = 0) {
      (V.pectTurn = i),
        (V.pectWide[0] = a),
        (V.pectWide[1] = o),
        (V.pectExt = e !== null),
        e !== null && ((V.pectPh[0] = e), (V.pectPh[1] = t)),
        (V.pectAmp = n),
        (V.pectOpen = r);
    },
    ribbon(e, t, n = 1.6) {
      (V.ribAmp = e),
        (V.ribExt = t !== null),
        t !== null && (V.ribPhase = t),
        (V.ribWaves = n);
    },
    pelvic(e, t = 0.15, n = 0) {
      (V.pelvOpen = e), (V.trail = t), (V.cup = n);
    },
    finEvery(e) {
      V.every = Math.max(1, Math.round(e));
    },
    lieOnFloor(e) {
      n.uFloor.value = e;
    },
    lookAtViewer(e) {
      V.look = e;
    },
    air(e) {},
    finMove(e, t, n, r, i = 0, a = 0, o = 0) {
      (V.finClock = e),
        (V.tilt = t),
        (V.fold = n),
        (V.steer = r),
        (V.wobble = i),
        (V.whim = o),
        V.pectExt ||
          ((V.pectOpen = R(0.02 + a * 1.2, 0.02, 1)),
          (V.pectAmp = 0.03 + 0.3 * V.pectOpen));
    },
    mouth(e) {
      n.uMouth.value = R(e, 0, se);
    },
    mouthMax: se,
    gill(e) {
      n.uGill.value = R(e, 0, 0.32);
    },
    flutter(e, t, n = 0, r = 0) {
      (V.finClock = e), (V.flut = t), (V.flag = n);
    },
    flex(t, r, i, a, o, s = 0) {
      n.uNeck.value.set(t, r, i, R(a, -4, 4) * e),
        (n.uHead.value = o),
        (n.uPower.value = s);
    },
  };
}
function Dt() {
  let { hi: e, lo: t } = xt(`female`),
    n = (e) => (e.index ? e.index.count : e.attributes.position.count) / 3,
    r = (e) => n(e.body) + n(e.gill) + n(e.mouth);
  return { hi: r(e), lo: r(t), texture: `${Oe}×${ke}` };
}
export { re as a, Dt as i, Et as n, ht as r, Q as t };
