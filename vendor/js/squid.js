import {
  $n as e,
  Cr as t,
  Ct as n,
  Et as r,
  F as i,
  G as a,
  Kn as o,
  Mt as s,
  P as c,
  Sr as l,
  Tt as u,
  _ as d,
  c as f,
  er as p,
  jt as m,
  l as h,
  qt as g,
  sr as _,
  w as v,
  wr as y,
  wt as b,
  y as x,
} from "./three.core.js";
var S = (e, t, n) => {
    let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
    return r * r * (3 - 2 * r);
  },
  C = {
    aori: {
      id: `aori`,
      name: `アオリイカ`,
      ml: 0.3,
      mantleW: 0.13,
      mantleH: 0.115,
      profile: (e) => {
        if (e < 0.18) return 0.9 + 0.1 * S(0, 0.18, e);
        let t = (e - 0.18) / 0.82;
        return Math.max(0, 1 - t ** 1.9) ** 0.72;
      },
      belly: 0.92,
      spine: 0,
      dorsalSqueeze: 1,
      headLen: 0.2,
      headW: 0.105,
      headH: 0.085,
      eyeR: 0.05,
      pupil: `round`,
      fin0: 0.03,
      fin1: 0.99,
      finW: 0.19,
      finShape: (e) =>
        Math.sin(Math.PI * e ** 0.85) ** 0.75 * (0.55 + 0.45 * S(0, 0.6, e)),
      finWaves: 0.4,
      finAmp: 0.85,
      finFreq: 2,
      finAt: 0.08,
      arms: [0.3, 0.4, 0.45, 0.42],
      armR: 0.03,
      tentRest: 0.45,
      tentMax: 1.6,
      tentR: 0.011,
      clubR: 0.024,
      base: [0.8, 0.74, 0.68],
      belly_: [0.9, 0.88, 0.86],
      spot: [0.45, 0.2, 0.12],
      spotDense: 1,
      shine: [0.25, 0.85, 0.75],
      pattern: 0,
      finOpacity: 0.82,
      inkSpread: 0,
      jet: 1,
      armRatio: [0.72, 0.86, 1, 0.94],
      armFix: 1.3,
      armRFrac: 0.17,
      heightFix: 1,
    },
    kouika: {
      id: `kouika`,
      name: `コウイカ`,
      ml: 0.18,
      mantleW: 0.27,
      mantleH: 0.14,
      profile: (e) => {
        let t = (e - 0.42) / 0.58,
          n = Math.sqrt(Math.max(0, 1 - Math.min(1, Math.abs(t)) ** 2.2));
        return e < 0.42
          ? 0.78 + 0.22 * Math.sqrt(Math.max(0, 1 - ((0.42 - e) / 0.42) ** 2))
          : n;
      },
      belly: 0.62,
      spine: 0,
      dorsalSqueeze: 0.3,
      headLen: 0.22,
      headW: 0.2,
      headH: 0.12,
      eyeR: 0.056,
      pupil: `w`,
      fin0: 0.02,
      fin1: 0.985,
      finW: 0.075,
      finShape: (e) => Math.sin(Math.PI * e) ** 0.28,
      finWaves: 2.6,
      finAmp: 0.45,
      finFreq: 3.2,
      finAt: -0.05,
      arms: [0.28, 0.3, 0.32, 0.34],
      armR: 0.04,
      tentRest: 0,
      tentMax: 1.25,
      tentR: 0.012,
      clubR: 0.03,
      base: [0.52, 0.38, 0.27],
      belly_: [0.88, 0.84, 0.78],
      spot: [0.22, 0.12, 0.07],
      spotDense: 1.3,
      shine: [0.85, 0.82, 0.7],
      pattern: 1,
      finOpacity: 0.92,
      inkSpread: 1,
      jet: 0.55,
      armRatio: [0.9, 0.88, 0.94, 1],
      armFix: 1.12,
      armRFrac: 0.2,
      heightFix: 0.8,
    },
  },
  w = {
    mantle: 0,
    breathe: 1,
    headPitch: 0,
    headYaw: 0,
    eyeYaw: 0.15,
    eyePitch: 0,
    pupil: 0.6,
    finAmp: 1.5,
    finFreq: 0.8,
    finDir: 1,
    finFold: 0,
    finLift: 0,
    finTurn: 0,
    armSpread: 0.12,
    armCurl: -0.15,
    armTip: 0.25,
    armWave: 0.15,
    armPitch: 0.12,
    armGather: 0.2,
    armRaise: 0,
    armIdle: 1,
    armPinch: 0.6,
    armDroop: 0,
    armBundle: 0,
    armFlare: 0,
    wrap: 0,
    tentOut: 0,
    tentShow: 1,
    funnelAim: 0.25,
    funnelOpen: 0.3,
    dark: 0.25,
    pale: 0,
    cloud: 0,
    flicker: 0,
    sag: 0,
    flat: 0,
    colorLife: 1,
    bendX: 0,
    bendY: 0,
    armDragX: 0,
    armDragY: 0,
    tailFlex: 1,
    armBendDown: 0,
    armBendSide: 0,
    armBendWave: 0,
    armWiggle: 0,
    armSplay: 0,
  },
  T = {
    mantle: 14,
    pale: 10,
    dark: 3,
    tentOut: 30,
    finFold: 6,
    armGather: 5,
    wrap: 3,
    pupil: 3,
    eyeYaw: 7,
    eyePitch: 7,
    cloud: 2,
    flicker: 3,
    flat: 2,
    armPinch: 1.5,
    armDroop: 1.2,
    armBundle: 6,
    armFlare: 8,
    colorLife: 2,
  },
  E = { mantle: 0, head: 1, arm: 2, tentacle: 3, fin: 4, funnel: 5, spine: 6 },
  D = ([e, t]) => e + Math.random() * (t - e),
  O = (e, t, n) => {
    let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
    return r * r * (3 - 2 * r);
  },
  k = new Map();
function A(e, t) {
  let n = k.get(e);
  if (!n) {
    let r = t ?? ((e) => `./squid/` + e),
      i = new _(),
      a = async (t) => {
        let n = await i.loadAsync(r(`${e}_${t}.webp`));
        return (n.colorSpace = o), (n.anisotropy = 4), n;
      };
    (n = (async () => {
      try {
        let t = await fetch(r(`${e}.json`));
        if (!t.ok) return null;
        let n = await t.json(),
          [i, o, s] = await Promise.all([a(`dorsal`), a(`ventral`), a(`side`)]);
        return { shape: n, tex: { dorsal: i, ventral: o, side: s } };
      } catch {
        return null;
      }
    })()),
      k.set(e, n);
  }
  return n;
}
var j = (e, t) => {
  let n = Math.min(1, Math.max(0, t)) * (e.length - 1),
    r = Math.min(e.length - 2, Math.floor(n));
  return e[r] + (e[r + 1] - e[r]) * (n - r);
};
function M(e, t) {
  let n = e.ml;
  if (!t) {
    let t = (e) => 0.94 + 0.06 * O(-0.1, 0.35, e) - 0.36 * O(0.62, 1, e);
    return {
      mlen: n,
      a: (t) => e.mantleW * n * e.profile(t),
      top: (t) => e.mantleH * n * e.profile(t),
      bot: (t) => e.mantleH * n * e.profile(t) * e.belly,
      headLen: e.headLen * n,
      hw: (r) => e.headW * n * t(r),
      ht: (r) => e.headH * n * t(r),
      hb: (r) => e.headH * n * t(r) * 0.85,
      fin0: e.fin0,
      fin1: e.fin1,
      finW: (t) => e.finW * n * e.finShape(t),
      finAt: e.finAt,
      arms: e.arms.map((e) => e * n),
      armR: e.armR * n,
      eye: {
        x: e.headW * n * 0.98 - e.eyeR * n * 0.62,
        y: e.headH * n * 0.22,
        z: e.headLen * n * 0.4,
        R: e.eyeR * n,
      },
      spine: e.spine * n,
      strip: null,
    };
  }
  let r = t.mantle,
    i = t.head,
    a = e.heightFix,
    o = (e, t) => j(e, (t + 0.15) / 1.15),
    s = t.arms.len * e.armFix,
    c = t.eye ? t.eye.r * 1.12 : e.eyeR * n;
  return {
    mlen: r.len,
    a: (e) => j(r.w, e),
    top: (e) => j(r.top, e) * a,
    bot: (e) => j(r.bot, e) * a,
    headLen: i.len,
    hw: (e) => o(i.w, e),
    ht: (e) => o(i.top, e) * a,
    hb: (e) => o(i.bot, e) * a,
    fin0: t.fin.s0,
    fin1: t.fin.s1,
    finW: (e) => j(t.fin.w, e),
    finAt: 0,
    arms: e.armRatio.map((e) => e * s),
    armR: t.arms.bundle * e.armRFrac,
    eye: t.eye
      ? { x: t.eye.x - c * 0.62, y: t.eye.y * a, z: t.eye.z, R: c }
      : { x: o(i.w, 0.4), y: 0, z: i.len * 0.4, R: c },
    spine: e.spine > 0 ? t.spine : 0,
    strip: {
      tipX: t.arms.tipX,
      baseX: t.arms.baseX,
      half: (t.arms.bundle * t.dorsal.k) / 2,
    },
  };
}
var N = { parts: { value: 0 }, noPhoto: { value: 0 }, shade: 1 },
  P = {
    skinGain: { value: 1 },
    skinSat: { value: 1 },
    paleDesat: { value: 0.35 },
    paleGain: { value: 1.22 },
    paleLift: { value: 0.015 },
  },
  F = {
    paleShare: 0.6,
    paleMax: 0.9,
    gap: [5, 14],
    paleLen: [2.5, 4.5],
    brownLen: [2.5, 5],
    paleBase: 0,
    darkAdd: 0,
    paleFix: -1,
  },
  I = `
uniform float uDevParts; uniform float uDevNoPhoto;
uniform vec3 uBase; uniform vec3 uBelly; uniform vec3 uSpot; uniform vec3 uShine;
uniform float uDark; uniform float uPale; uniform float uCloud; uniform float uFlicker; uniform float uTime;
uniform float uDense; uniform float uPattern; uniform float uMale; uniform float uParts;
uniform float uPhoto; uniform sampler2D uTexT; uniform sampler2D uTexB; uniform sampler2D uTexS;
uniform vec3 uBg; uniform float uFinLum; uniform float uFinMin; uniform float uWet;
uniform float uArmWhite; uniform vec3 uArmLight; uniform vec3 uArmBrown;
uniform float uDash; uniform vec2 uDashS; uniform float uClear; uniform float uFinOp;
uniform float uSkinGain; uniform float uSkinSat; uniform float uPaleDesat; uniform float uPaleGain; uniform float uPaleLift;
varying vec4 vSkin; varying vec2 vUvT; varying vec2 vUvB; varying vec2 vUvS; varying vec3 vW;
float sqH(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float chromo(vec2 p, float grow, float seed) {
  vec2 i = floor(p), f = fract(p);
  float acc = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    float r = sqH(i + g + seed);
    vec2 o = vec2(sqH(i + g + 3.1 + seed), sqH(i + g + 7.7 + seed)) * 0.8 + 0.1;
    float d = length(g + o - f);
    float beat = 1.0 + uFlicker * 0.55 * sin(uTime * (6.0 + 5.0 * r) + r * 40.0);
    float size = (0.07 + 0.2 * grow * (0.55 + 0.9 * r)) * beat;
    acc = max(acc, smoothstep(size, size * 0.55, d));
  }
  return acc;
}
vec3 partColor(float k) {
  return k < 0.5 ? vec3(0.9, 0.2, 0.2) : k < 1.5 ? vec3(0.95, 0.75, 0.2) : k < 2.5 ? vec3(0.2, 0.75, 0.3)
    : k < 3.5 ? vec3(0.2, 0.85, 0.9) : k < 4.5 ? vec3(0.3, 0.4, 0.95) : k < 5.5 ? vec3(0.85, 0.35, 0.9) : vec3(0.95, 0.95, 0.9);
}
float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,
  L = `
#include <color_fragment>
float sqDash = 0.0;
float sqDashR = 0.0;
{
  float part = vSkin.w;
  float side = vSkin.z;               // 胴・頭・ひれ：+1 背中〜−1 お腹。腕・触腕：+1 口の側（吸盤）
  vec2 p = vSkin.xy;                   // 胴長で割った皮の上の長さ（前後・まわり）
  bool limb = part > 1.5 && part < 3.5;
  bool fin = part > 3.5 && part < 4.5;
  float back = limb ? 1.0 - smoothstep(-0.2, 0.7, side) : smoothstep(-0.65, -0.05, side);
  // 流れる雲：濃さはこのまま（濃くしすぎない）。見える時間は Squid.update の色のゆらぎで長くしている
  float band = uCloud * smoothstep(0.2, 0.95, sin(p.x * 13.0 - uTime * 4.5));
  vec3 col;
  float alpha = 1.0;
  if (uPhoto > 0.5 && uDevNoPhoto < 0.5) {
    vec3 w = vW;
    // ひれは 1 枚の板の表と裏：上を向いた面は背中の写真、下を向いた面はお腹の写真
    if (fin) w = ((vW.x > 0.0) == gl_FrontFacing) ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    col = texture2D(uTexT, vUvT).rgb * w.x + texture2D(uTexB, vUvB).rgb * w.y + texture2D(uTexS, vUvS).rgb * w.z;
    // 写真の明るさ・色の濃さ（SQUID_SKIN_TUNE。ふだんは 1 で写真のまま）
    col = mix(vec3(lum(col)), col, uSkinSat) * uSkinGain;
    if (part > 2.5 && part < 3.5) col = mix(col, col * 1.25 + 0.04, 0.5);
    // 透けたひれ：写真は暗い背景に透けた膜なので、膜の色と透け具合に分ける（C = a·F + (1 − a)·bg）
    if (fin) {
      float a = clamp((lum(col) - lum(uBg)) / max(0.05, uFinLum - lum(uBg)), uFinMin, 1.0);
      col = clamp((col - (1.0 - a) * uBg) / a, 0.0, 1.0);
      alpha = a;
    }
    // 腕の色を白っぽく（コウイカ：写真の腕は赤橙が強すぎる）。写真の明るさの濃淡は残し、暗い所は薄い茶色に
    if (limb && uArmWhite > 0.0) {
      float l = lum(col);
      vec3 w = mix(uArmBrown, uArmLight, smoothstep(0.04, 0.32, l));
      // 頭から出たすぐの所は半分だけ（つなぎ目に色の段を作らない）
      col = mix(col, w * (0.8 + 0.5 * smoothstep(0.1, 0.5, l)), uArmWhite * mix(0.55, 1.0, smoothstep(0.03, 0.12, p.x)));
    }
    // 腕の口の側は、白っぽい皮と吸盤
    if (limb) {
      vec2 q = vec2(p.x * 70.0, p.y * 70.0);
      float d = length(fract(q) - 0.5);
      float oral = smoothstep(0.35, 0.8, side);
      col = mix(col, mix(uBelly, col, 0.35), oral * 0.8);
      col = mix(col, col * 0.62, oral * smoothstep(0.38, 0.28, d) * 0.7);
    }
    // 色素胞：濃くなると粒が広がってつながり、薄いと縮んで透ける
    // 白く抜けると色素胞は縮むが、流れる雲（band）の通る所だけは少し開いて、斑点がうっすら流れて見える
    float dd = uDark - 0.3;
    float wgt = 0.3 + 0.7 * back;
    float keep = 1.0 - uPale;
    float bandW = band * (1.0 - 0.15 * uPale);
    vec3 deep = uSpot * (0.75 + 0.5 * lum(col));
    col = mix(col, deep, clamp(dd * 1.1 * keep + bandW * 0.55, 0.0, 1.0) * 0.6 * wgt * (1.0 - 0.3 * uPale));
    // 斑点の粒は重い（イカを描く重さの 6 割強）。ふだんの色（斑点の濃さ 0）では、計算しても絵が変わらないので飛ばす
    float spotW = clamp((dd * 1.6 + uFlicker * 0.25) * keep + bandW, 0.0, 1.0) * 0.75 * wgt;
    float spotPale = 0.0;
    if (spotW > 0.0) {
      float grow = clamp(dd * 1.4 * keep + bandW, 0.0, 1.2);
      float spots = max(chromo(p * 30.0 * uDense, grow, 0.0), 0.75 * chromo(p * 62.0 * uDense + 17.0, grow * 0.85, 5.0));
      col = mix(col, uSpot * 0.85, spots * spotW);
      // 白く抜けるときの明るくする混ぜで斑点まで薄まらないよう、雲の斑点の所は白さを少し弱める
      spotPale = spots * bandW * 0.6 * uPale;
    }
    // 白っぽくなる：色素胞が縮んで透け、腹の色の方へ少し寄る。真っ白にはせず、写真の模様は残す
    // 写真の色そのものを少し明るく、少し色を抜く（掛け算なので模様は残る。白へ混ぜると模様が消えて真っ白になる）
    vec3 pl = mix(col, vec3(lum(col)), uPaleDesat) * uPaleGain + uPaleLift;
    col = mix(col, pl, clamp(uPale + max(0.0, -dd) * 0.8, 0.0, 1.0) * (1.0 - clamp(spotPale, 0.0, 1.0)));
  } else {
    col = mix(uBelly, uBase, back);
    float grow = clamp(uDark * (0.35 + 0.65 * back) + 0.1 + band * 0.9, 0.0, 1.25);
    col = mix(col, uSpot * 1.25, clamp((uDark - 0.2) * (1.0 - uPale) + band * 0.6 * (1.0 - 0.15 * uPale), 0.0, 1.0) * 0.6 * (0.25 + 0.75 * back));
    float spots = max(chromo(p * 30.0 * uDense, grow, 0.0), 0.75 * chromo(p * 62.0 * uDense + 17.0, grow * 0.85, 5.0));
    col = mix(col, uSpot * (1.15 - 0.5 * grow), spots * (0.55 + 0.45 * grow) * (0.95 - 0.6 * uPale) * (0.35 + 0.65 * back));
    if (uPattern > 0.5 && part < 1.5) {
      float w = fract(p.x * 19.0 + 0.22 * sin(p.y * 26.0 + p.x * 4.0));
      float line = smoothstep(0.78, 0.86, w) * (1.0 - smoothstep(0.9, 0.98, w)) * smoothstep(0.15, 0.6, side);
      col = mix(col, uShine, line * (0.75 - 0.35 * uDark));
    }
    if (fin) {
      col = mix(col, uShine, smoothstep(0.03, 0.0, abs(p.y - 0.012)) * 0.55);
      alpha = uFinOp;
    }
    if (limb) {
      vec2 q = vec2(p.x * 70.0, p.y * 70.0);
      float d = length(fract(q) - 0.5);
      float suck = smoothstep(0.35, 0.6, side) * smoothstep(0.38, 0.28, d);
      col = mix(col, vec3(0.92, 0.85, 0.82), smoothstep(0.3, 0.7, side) * 0.6);
      col = mix(col, vec3(0.62, 0.5, 0.48), suck * 0.6);
    }
    col = mix(col, mix(col, uBelly, 0.6), uPale * 0.45);
  }
  // アオリのオス：背中の白い点
  if (uMale > 0.5 && part < 0.5) {
    vec2 q = p * vec2(9.0, 7.0);
    float s = sqH(floor(q));
    float d = length(fract(q) - 0.5);
    col = mix(col, vec3(0.95), smoothstep(0.22, 0.14, d) * step(0.55, s) * smoothstep(0.2, 0.6, side) * (1.0 - 0.6 * uDark));
  }
  // アオリ：背中全体に横向き（胴のまわりの向き）に入った、光る短い線（虹色素胞）。前から後ろへ 1cm ほどおきの列に、
  // ずらして並ぶ。線ごとに青白〜黄白で、見る角度で光る線が入れ替わる（光り方は SKIN_DASH）。色素胞が広がると少し隠れる
  if (uDash > 0.0 && part < 0.5) {
    float sb = (p.x - uDashS.x) / uDashS.y;
    float along = smoothstep(0.03, 0.1, sb) * (1.0 - smoothstep(0.85, 0.95, sb));
    float dorsal = smoothstep(0.1, 0.4, side);
    vec2 q = vec2(p.x / 0.03, p.y / 0.062);
    vec2 c = floor(q);
    vec2 f = fract(q);
    float rr = sqH(c + 11.0);
    float cx = 0.5 + (sqH(c + 3.0) - 0.5) * 0.4;
    float cy = 0.5 + (sqH(c + 7.0) - 0.5) * 0.35;
    float hl = 0.24 + 0.18 * sqH(c + 5.0);
    // 線はまん中ほど太く明るく、両端へ細く消える。少し弓なり
    float dy = abs(f.y - cy) / hl;
    float bend = (f.y - cy) * (f.y - cy) * 0.25;
    float w = 0.0013 * (1.0 - 0.7 * dy * dy);
    float aa = fwidth(p.x) * 0.8;
    float dash = smoothstep(w + aa, w * 0.2, abs(f.x - cx - bend) * 0.03) * smoothstep(1.0, 0.5, dy) * step(0.22, rr);
    // 明るさは線ごとにばらつく
    dash *= 0.35 + 0.65 * sqH(c + 23.0);
    sqDash = dash * dorsal * along * uDash * (1.0 - 0.5 * clamp(uDark - 0.3, 0.0, 1.0));
    sqDashR = sqH(c + 17.0);
    // 線の所は下の肌を暗めにする（明るい肌に光を足すと色が飛んで白くなる。光の色をそのまま見せる）
    col = mix(col, col * 0.35, sqDash * 0.7);
  }
  // 透明感：腕と触腕の先だけ透ける（根元から胴長の 14% までは透けず、32% から先がいちばん透ける）。胴・頭・漏斗は透けない。
  // ふち（斜めに見える所）ほど透け、正面は少しだけ。色の濃い所（色素胞の斑点・濃い模様）は透けにくく、白く抜けるともっと透ける。
  // ひれは画像から決めた透け方のまま
  if (limb && uClear > 0.0) {
    vec3 vn = normalize(vNormal);
    float facing = abs(dot(vn, normalize(vViewPosition)));
    float center = 1.0 - (limb ? 0.65 : 0.55) * uClear;
    float edge = 1.0 - 0.92 * uClear;
    float a = mix(edge, center, smoothstep(0.05, 0.85, facing));
    a -= 0.15 * uPale * uClear;
    // 濃い所：本当に濃い斑点（linear の明るさで 0.15 より暗い）と、色が濃くなったとき
    float pig = clamp((0.15 - lum(col)) * 7.0, 0.0, 1.0) + clamp(uDark - 0.45, 0.0, 1.0) * 0.5;
    a = mix(a, 1.0, clamp(pig, 0.0, 1.0) * 0.7);
    alpha = mix(1.0, clamp(a, 0.08, 1.0), smoothstep(0.14, 0.32, p.x));
  }
  // コウイカの甲の針：骨の色
  if (part > 5.5) { col = vec3(0.79, 0.72, 0.6); alpha = 1.0; sqDash = 0.0; }
  if (uParts > 0.5 || uDevParts > 0.5) { col = partColor(part); alpha = 1.0; sqDash = 0.0; }
  diffuseColor.rgb = col;
  diffuseColor.a *= alpha;
}
`,
  R = `
#include <emissivemap_fragment>
if (sqDash > 0.0) {
  vec3 dn = normalize(normal);
  vec3 dv = normalize(vViewPosition);
  float glint = 0.5 + 0.5 * sin(dot(dn, vec3(9.0, 7.0, 5.0)) + dot(dv, vec3(6.0, -8.0, 4.0)) + sqDashR * 40.0);
  glint = 0.25 + 0.75 * smoothstep(0.35, 0.95, glint);
  // 色は見る角度で、青 → 緑 → 金色と移り変わる（線ごとにずれる）
  float hue = fract(sqDashR + dot(dv, vec3(0.35, 0.5, 0.25)) + dot(dn, vec3(0.2, -0.3, 0.25)));
  vec3 iri = hue < 0.33 ? mix(vec3(0.35, 0.65, 1.0), vec3(0.3, 1.0, 0.45), hue / 0.33)
    : hue < 0.66 ? mix(vec3(0.3, 1.0, 0.45), vec3(1.0, 0.85, 0.35), (hue - 0.33) / 0.33)
    : mix(vec3(1.0, 0.85, 0.35), vec3(0.35, 0.65, 1.0), (hue - 0.66) / 0.34);
  totalEmissiveRadiance += iri * sqDash * glint * 1.15;
}
`,
  z = (e) => new d().setRGB(e[0], e[1], e[2], o);
function B(e, t) {
  let n = t ? z(t.shape.bg) : new d(0, 0, 0);
  return {
    uBase: { value: z(e.base) },
    uBelly: { value: z(e.belly_) },
    uSpot: { value: z(e.spot) },
    uShine: { value: z(e.shine) },
    uDark: { value: 0.25 },
    uPale: { value: 0 },
    uCloud: { value: 0 },
    uFlicker: { value: 0 },
    uTime: { value: 0 },
    uDense: { value: e.spotDense },
    uPattern: { value: e.pattern },
    uMale: { value: 0 },
    uParts: { value: 0 },
    uPhoto: { value: +!!t },
    uTexT: { value: t?.tex.dorsal ?? null },
    uTexB: { value: t?.tex.ventral ?? null },
    uTexS: { value: t?.tex.side ?? null },
    uBg: { value: n },
    uFinLum: { value: e.id === `aori` ? 0.19 : 0.22 },
    uFinMin: { value: e.id === `aori` ? 0.6 : 0.68 },
    uWet: { value: 0 },
    uArmWhite: { value: e.id === `kouika` ? 0.85 : 0 },
    uArmLight: { value: z([0.9, 0.86, 0.79]) },
    uArmBrown: { value: z([0.56, 0.44, 0.32]) },
    uDash: { value: +(e.id === `aori`) },
    uClear: { value: e.id === `aori` ? 0.6 : 0.35 },
    uFinOp: { value: e.finOpacity },
    uDashS: { value: new l(0, 1) },
  };
}
function V(e, t) {
  let n = new s({ roughness: 0.38, metalness: 0, ...t });
  return (
    (n.onBeforeCompile = (t) => {
      Object.assign(t.uniforms, e),
        (t.uniforms.uDevParts = N.parts),
        (t.uniforms.uDevNoPhoto = N.noPhoto),
        (t.uniforms.uSkinGain = P.skinGain),
        (t.uniforms.uSkinSat = P.skinSat),
        (t.uniforms.uPaleDesat = P.paleDesat),
        (t.uniforms.uPaleGain = P.paleGain),
        (t.uniforms.uPaleLift = P.paleLift),
        (t.vertexShader =
          `attribute vec4 aSkin; attribute vec2 aUvT; attribute vec2 aUvB; attribute vec2 aUvS; attribute vec3 aW;
varying vec4 vSkin; varying vec2 vUvT; varying vec2 vUvB; varying vec2 vUvS; varying vec3 vW;
` +
          t.vertexShader.replace(
            `#include <begin_vertex>`,
            `#include <begin_vertex>
vSkin = aSkin; vUvT = aUvT; vUvB = aUvB; vUvS = aUvS; vW = aW;`,
          )),
        (t.fragmentShader =
          I +
          t.fragmentShader
            .replace(`#include <color_fragment>`, L)
            .replace(`#include <emissivemap_fragment>`, R));
    }),
    (n.customProgramCacheKey = () => `squid-skin2`),
    n
  );
}
function H(e, t, n, r) {
  let i = new s({ roughness: 0.06, metalness: 0, color: 16777215 }),
    a = z(e.pupil === `w` ? [0.72, 0.6, 0.3] : [0.1, 0.13, 0.17]),
    o = z(e.pupil === `w` ? [0.9, 0.78, 0.45] : [0.25, 0.85, 0.75]),
    c = z(e.base),
    l = t?.shape.eye,
    u = t?.shape.side,
    d =
      l && u
        ? new y(
            l.px[0] / u.w,
            l.px[1] / u.h,
            l.px[2] / 0.85 / u.w,
            l.px[2] / 0.85 / u.h,
          )
        : new y();
  return (
    (i.onBeforeCompile = (i) => {
      (i.uniforms.uPupil = n),
        (i.uniforms.uParts = r),
        (i.uniforms.uDevParts = N.parts),
        (i.uniforms.uDevNoPhoto = N.noPhoto),
        (i.uniforms.uIris = { value: a }),
        (i.uniforms.uRing = { value: o }),
        (i.uniforms.uLid = { value: c }),
        (i.uniforms.uW = { value: +(e.pupil === `w`) }),
        (i.uniforms.uPhoto = { value: +!!t }),
        (i.uniforms.uTexS = { value: t?.tex.side ?? null }),
        (i.uniforms.uEye = { value: d }),
        (i.vertexShader =
          `attribute vec4 aEye;
varying vec3 vEyeP; varying float vMirror;
` +
          i.vertexShader.replace(
            `#include <begin_vertex>`,
            `#include <begin_vertex>
vEyeP = aEye.xyz; vMirror = aEye.w;`,
          )),
        (i.fragmentShader =
          `uniform float uDevParts; uniform float uDevNoPhoto;
uniform float uPupil; uniform float uParts; uniform vec3 uIris; uniform vec3 uRing; uniform vec3 uLid; uniform float uW;
uniform float uPhoto; uniform sampler2D uTexS; uniform vec4 uEye;
varying vec3 vEyeP; varying float vMirror;
` +
          i.fragmentShader.replace(
            `#include <color_fragment>`,
            `#include <color_fragment>
        {
          vec3 d = normalize(vEyeP);
          float rr = length(d.xy);
          vec3 col;
          if (uPhoto > 0.5 && uDevNoPhoto < 0.5) {
            vec2 uv = vec2(uEye.x + vMirror * d.x * uEye.z, 1.0 - (uEye.y - d.y * uEye.w));
            col = texture2D(uTexS, uv).rgb;
            // 丸い瞳は、開くと写真の瞳より大きく黒くなる（コウイカの W の瞳は写真のまま）
            if (uW < 0.5) col = mix(col, vec3(0.005), smoothstep(0.03, 0.0, rr - (0.18 + 0.3 * uPupil)) * smoothstep(0.55, 0.75, uPupil));
          } else {
            col = mix(uIris * 0.75, uIris * 1.2, smoothstep(0.15, 0.6, rr));
            col = mix(col, uRing, smoothstep(0.52, 0.62, rr) * (1.0 - smoothstep(0.72, 0.8, rr)) * (0.6 + 0.4 * smoothstep(-0.5, 0.5, d.y)));
            float pup;
            if (uW > 0.5) {
              vec2 q = d.xy / 0.62;
              float yc = 0.11 * cos(q.x * 12.566) - 0.02;
              float t = 0.035 + 0.09 * uPupil;
              pup = smoothstep(t + 0.02, t, abs(q.y - yc)) * smoothstep(0.52, 0.46, abs(q.x));
            } else {
              float r = 0.15 + 0.2 * uPupil;
              pup = smoothstep(r + 0.03, r, length(d.xy * vec2(0.9, 1.0)));
            }
            col = mix(col, vec3(0.01), pup);
            col = mix(uLid, col, smoothstep(0.5, 0.6, d.z));
          }
          if (uParts > 0.5 || uDevParts > 0.5) col = vec3(0.1);
          diffuseColor.rgb = col;
        }`,
          ));
    }),
    (i.customProgramCacheKey = () =>
      `squid-eye3-` + e.pupil + (t ? `-photo` : ``)),
    i
  );
}
function U(e, t, n = !1) {
  let r = [];
  for (let i = 0; i < e - 1; i++)
    for (let e = 0; e < t - 1; e++) {
      let a = i * t + e,
        o = a + t;
      n
        ? r.push(a, a + 1, o, a + 1, o + 1, o)
        : r.push(a, o, a + 1, a + 1, o, o + 1);
    }
  return r;
}
function W(e, t, n = !1) {
  let r = new h(),
    i = e * t;
  return (
    r.setAttribute(`position`, new f(new Float32Array(i * 3), 3).setUsage(c)),
    r.setAttribute(`normal`, new f(new Float32Array(i * 3), 3).setUsage(c)),
    r.setAttribute(`aSkin`, new f(new Float32Array(i * 4), 4)),
    G(r),
    r.setIndex(U(e, t, n)),
    r
  );
}
function G(e) {
  let t = e.attributes.position.count;
  e.setAttribute(`aUvT`, new f(new Float32Array(t * 2), 2)),
    e.setAttribute(`aUvB`, new f(new Float32Array(t * 2), 2)),
    e.setAttribute(`aUvS`, new f(new Float32Array(t * 2), 2)),
    e.setAttribute(`aW`, new f(new Float32Array(t * 3), 3));
}
function K(e, n, r, i, a = !1) {
  let o = e.attributes.position,
    s = e.attributes.normal,
    c = e.attributes.aUvT.array,
    l = e.attributes.aUvB.array,
    u = e.attributes.aUvS.array,
    d = e.attributes.aW.array,
    f = new t(),
    p = new t(),
    m = i ? new b().getNormalMatrix(i) : null,
    { dorsal: h, ventral: g, side: _ } = n;
  for (let e = 0; e < o.count; e++) {
    if (
      (f.fromBufferAttribute(o, e),
      p.fromBufferAttribute(s, e),
      i && f.applyMatrix4(i),
      m && p.applyMatrix3(m).normalize(),
      (c[e * 2] = (h.x0 - f.z * h.k) / h.w),
      (c[e * 2 + 1] = 1 - (h.yc + f.x * h.k) / h.h),
      (l[e * 2] = (g.x0 - f.z * g.k) / g.w),
      (l[e * 2 + 1] = 1 - (g.yc + f.x * g.k) / g.h),
      (u[e * 2] = (_.x0 - f.z * _.k) / _.w),
      (u[e * 2 + 1] = 1 - (_.yc - (f.y / r) * _.k) / _.h),
      a)
    ) {
      (d[e * 3] = p.y >= 0 ? 1 : -1), (d[e * 3 + 1] = 0), (d[e * 3 + 2] = 0);
      continue;
    }
    let t = Math.max(0, p.y) ** 3,
      n = Math.max(0, -p.y) ** 3,
      v = Math.abs(p.x) ** 3 * 1.1,
      y = t + n + v || 1;
    (d[e * 3] = t / y), (d[e * 3 + 1] = n / y), (d[e * 3 + 2] = v / y);
  }
  for (let t of [`aUvT`, `aUvB`, `aUvS`, `aW`])
    e.attributes[t].needsUpdate = !0;
}
function q(e) {
  let t = e.attributes.position.array,
    n = e.attributes.normal.array,
    r = e.index.array;
  n.fill(0);
  for (let e = 0; e < r.length; e += 3) {
    let i = r[e] * 3,
      a = r[e + 1] * 3,
      o = r[e + 2] * 3,
      s = t[o] - t[a],
      c = t[o + 1] - t[a + 1],
      l = t[o + 2] - t[a + 2],
      u = t[i] - t[a],
      d = t[i + 1] - t[a + 1],
      f = t[i + 2] - t[a + 2],
      p = c * f - l * d,
      m = l * u - s * f,
      h = s * d - c * u;
    (n[i] += p),
      (n[i + 1] += m),
      (n[i + 2] += h),
      (n[a] += p),
      (n[a + 1] += m),
      (n[a + 2] += h),
      (n[o] += p),
      (n[o + 1] += m),
      (n[o + 2] += h);
  }
  for (let e = 0; e < n.length; e += 3) {
    let t =
      1 /
      (Math.sqrt(n[e] * n[e] + n[e + 1] * n[e + 1] + n[e + 2] * n[e + 2]) || 1);
    (n[e] *= t), (n[e + 1] *= t), (n[e + 2] *= t);
  }
  e.attributes.normal.needsUpdate = !0;
}
var J = class {
    geo;
    n;
    m;
    T = new t();
    N = new t();
    B = new t();
    D = new t();
    ang;
    cos;
    sin;
    constructor(e, t) {
      (this.n = e),
        (this.m = t),
        (this.geo = W(e, t + 1, !0)),
        (this.ang = new Float64Array(t + 1)),
        (this.cos = new Float64Array(t + 1)),
        (this.sin = new Float64Array(t + 1));
      for (let e = 0; e <= t; e++) {
        let n = (e / t) * Math.PI * 2;
        (this.ang[e] = n),
          (this.cos[e] = Math.cos(n)),
          (this.sin[e] = Math.sin(n));
      }
    }
    setPhoto(e) {
      let t = this.geo.attributes.aUvT.array,
        n = this.geo.attributes.aW.array;
      for (let r = 0; r < this.n; r++)
        for (let i = 0; i <= this.m; i++) {
          let a = r * (this.m + 1) + i,
            [o, s] = e(r / (this.n - 1), (i / this.m) * Math.PI * 2);
          (t[a * 2] = o), (t[a * 2 + 1] = s), (n[a * 3] = 1);
        }
      (this.geo.attributes.aUvT.needsUpdate = !0),
        (this.geo.attributes.aW.needsUpdate = !0);
    }
    set(e, t, n, r, i, a) {
      let { n: o, m: s, T: c, N: l, B: u, D: d } = this,
        f = this.geo.attributes.position.array,
        p = this.geo.attributes.normal.array,
        m = this.geo.attributes.aSkin.array;
      l.copy(r);
      let h = 0;
      for (let r = 0; r < o; r++) {
        let g = e[Math.max(0, r - 1)],
          _ = e[Math.min(o - 1, r + 1)];
        c.subVectors(_, g),
          c.lengthSq() < 1e-12 && c.set(0, 0, 1),
          c.normalize(),
          l.addScaledVector(c, -l.dot(c)),
          l.lengthSq() < 1e-10 && l.set(1, 0, 0).addScaledVector(c, -c.x),
          l.normalize(),
          u.crossVectors(c, l),
          r > 0 && (h += e[r].distanceTo(e[r - 1]));
        let v = t(r),
          y = n(r);
        for (let t = 0; t <= s; t++) {
          let n = this.ang[t],
            o = this.cos[t],
            c = this.sin[t];
          d.copy(l)
            .multiplyScalar(o * y)
            .addScaledVector(u, c);
          let g = (r * (s + 1) + t) * 3;
          (f[g] = e[r].x + d.x * v),
            (f[g + 1] = e[r].y + d.y * v),
            (f[g + 2] = e[r].z + d.z * v),
            d
              .copy(l)
              .multiplyScalar(o)
              .addScaledVector(u, c * y)
              .normalize(),
            (p[g] = d.x),
            (p[g + 1] = d.y),
            (p[g + 2] = d.z);
          let _ = (r * (s + 1) + t) * 4;
          (m[_] = h / a),
            (m[_ + 1] = (n * Math.max(v, 0.002)) / a),
            (m[_ + 2] = o),
            (m[_ + 3] = i);
        }
      }
      (this.geo.attributes.position.needsUpdate = !0),
        (this.geo.attributes.normal.needsUpdate = !0),
        (this.geo.attributes.aSkin.needsUpdate = !0);
    }
  },
  Y = (e, t) => -Math.PI / 2 + (e / t) * Math.PI * 2;
new t(0.055, 0.047, 0.055);
var X = {
    full: {
      MS: 46,
      MA: 36,
      FU: 34,
      FV: 7,
      HR: 22,
      ARM_N: 20,
      TENT_N: 28,
      TUBE_M: 8,
      EYE: [28, 18],
      FUN: 14,
    },
    lite: {
      MS: 14,
      MA: 12,
      FU: 14,
      FV: 3,
      HR: 6,
      ARM_N: 7,
      TENT_N: 8,
      TUBE_M: 4,
      EYE: [10, 6],
      FUN: 6,
    },
  },
  Z = class {
    sp;
    ml;
    look;
    form;
    root = new a();
    head = new a();
    pose = { ...w };
    target = { ...w };
    direct = new Set();
    tentTarget = new t();
    hold = null;
    jolt = { yaw: 0, pitch: 0 };
    ground = null;
    uniforms;
    pupilU = { value: 0.6 };
    time = 0;
    ep = null;
    epAge = 0;
    epLen = 0;
    epT = 2 + Math.random() * 8;
    finPhase = 0;
    finWavesMul = 1;
    breathPhase = 0;
    resting = !1;
    mantleGeo;
    finGeo = [];
    arms = [];
    tents = [];
    eyes = [];
    funnel;
    funnelMesh;
    funnelLen;
    funBase;
    funTip = new t();
    funDir = new t(0, 0, 1);
    funPrev = NaN;
    funLag = 0;
    funSeed = Math.random() * 10;
    gBody = new t();
    gHead = new t();
    meshes = [];
    organs = [];
    parts = [];
    bodyMaterial;
    eyeMaterial;
    bodySegs = [];
    eyeSegs = [];
    mtx = new u();
    nmx = new b();
    mInv = new u();
    kW = new t();
    hh = { a: new t(), b: new t(), r: 0 };
    fv = { root: new t(), ahead: new t(), N: new t(), D: new t(), P: new t() };
    finPts = [];
    sa = {
      T: new t(),
      R: new t(),
      B: new t(),
      tmp: new t(),
      radial: new t(),
      axis: new t(),
      line: new t(),
      xAxis: new t(1, 0, 0),
      pinchDir: new t(),
      tipP: new t(),
      tipB: new t(),
    };
    st = {
      goal: new t(),
      rest: new t(),
      dir: new t(),
      tmp: new t(),
      radial: new t(),
      base: new t(),
      off: new t(),
      side: new t(),
      up: new t(0, 1, 0),
    };
    phiTab = null;
    every = 1;
    tick = 0;
    lag = 0;
    res;
    constructor(e, n = null, i = `full`) {
      let o = (this.res = X[i]),
        { MS: s, MA: c, FU: l, FV: u, ARM_N: d, TENT_N: m, TUBE_M: h } = o,
        g = (this.sp = C[e]),
        _ = (this.ml = g.ml);
      this.look = n;
      let y = (this.form = M(g, n?.shape ?? null));
      (this.uniforms = B(g, n)),
        this.uniforms.uDashS.value.set(y.headLen / _, y.mlen / _);
      let b = (this.bodyMaterial = V(this.uniforms, {
        side: 2,
        transparent: !0,
      }));
      b.forceSinglePass = !0;
      let S = b,
        w = b;
      i === `lite` && (this.uniforms.uClear.value = 0),
        (this.mantleGeo = W(s, c + 1)),
        this.add(new r(this.mantleGeo, w), this.root);
      for (let e = 0; e < 2; e++) {
        let e = W(l, u);
        this.finGeo.push(e);
        let t = new r(e, S);
        (t.renderOrder = 1), this.add(t, this.root);
      }
      if (y.spine > 0) {
        let e = new x(0.008 * _, y.spine * 1.3, 8);
        e.rotateX(-Math.PI / 2), G(e);
        let t = new Float32Array(e.attributes.position.count * 4);
        for (let e = 3; e < t.length; e += 4) t[e] = E.spine;
        e.setAttribute(`aSkin`, new f(t, 4));
        let n = new r(e, b);
        n.position.set(0, 0, -y.mlen - y.spine * 0.45),
          n.updateMatrix(),
          this.add(n, this.root);
      }
      this.root.add(this.head),
        this.add(new r(this.headGeometry(), b), this.head),
        (this.eyeMaterial = H(g, n, this.pupilU, this.uniforms.uParts));
      for (let e of [1, -1]) {
        let t = new p(y.eye.R, o.EYE[0], o.EYE[1]),
          n = t.attributes.position,
          i = new Float32Array(n.count * 4);
        for (let t = 0; t < n.count; t++)
          (i[t * 4] = n.getX(t)),
            (i[t * 4 + 1] = n.getY(t)),
            (i[t * 4 + 2] = n.getZ(t)),
            (i[t * 4 + 3] = e);
        t.setAttribute(`aEye`, new f(i, 4));
        let a = new r(t, this.eyeMaterial);
        a.position.set(e * y.eye.x, y.eye.y, y.eye.z),
          (a.rotation.order = `YXZ`),
          (a.userData.side = e),
          this.eyes.push(a),
          this.add(a, this.head);
      }
      let T = (e) =>
          Math.sin(e * 12.9898) * 43758.5453 -
          Math.floor(Math.sin(e * 12.9898) * 43758.5453),
        D = n?.shape.dorsal,
        O = y.strip,
        k = n?.shape.armTracks,
        A = (e, t) => {
          if (!k || !D) return null;
          let n = k.tracks
            .filter((t) => (t.y[0] - D.yc) * e > 0)
            .sort((e, t) => Math.abs(e.y[0] - D.yc) - Math.abs(t.y[0] - D.yc));
          return n.length ? n[Math.min(t, n.length - 1)] : null;
        },
        N = (e, t, n) => {
          if (!e || !k || !D) return [0, 0];
          let r = j(k.x, t),
            i = j(e.y, t) + Math.sin(n) * e.hw * 0.75 * (1 - 0.5 * t);
          return [r / D.w, 1 - i / D.h];
        };
      for (let e = 0; e < 4; e++)
        for (let n of [1, -1]) {
          let i = new J(d, h),
            a = A(n, e);
          O && i.setPhoto((e, t) => N(a, e, t));
          let o = new r(i.geo, b);
          (o.frustumCulled = !1), (o.renderOrder = 1), this.add(o, this.head);
          let s = Math.PI / 2 - n * (Math.PI / 8 + (e * Math.PI) / 4);
          this.arms.push({
            k: e,
            side: n,
            psi: s,
            len: y.arms[e],
            phase: T(e * 2 + (n > 0 ? 0 : 1)) * 6.28,
            tube: i,
            mesh: o,
            pts: Array.from({ length: d }, () => new t()),
          });
        }
      for (let e of [1, -1]) {
        let n = new J(m, h),
          i = A(e, 1);
        O && n.setPhoto((e, t) => N(i, Math.min(1, e * 0.9), t));
        let a = new r(n.geo, b);
        (a.frustumCulled = !1),
          (a.renderOrder = 1),
          this.add(a, this.head),
          this.tents.push({
            side: e,
            psi: Math.PI / 2 - Math.PI * 0.75 * e,
            tube: n,
            mesh: a,
            pts: Array.from({ length: m }, () => new t()),
            tip: new t(),
          });
      }
      (this.funnel = new a()),
        this.funnel.position.set(0, -y.hb(0.05) * 0.82, -0.02 * _);
      let P = (this.funnelLen = 0.12 * _),
        F = y.hw(0.05) * 0.34,
        I = new v(F * 0.45, F, P, o.FUN, o.FUN > 8 ? 7 : 2, !0);
      I.rotateX(Math.PI / 2),
        I.translate(0, 0, P / 2),
        (this.funBase = {
          pos: I.attributes.position.array.slice(),
          nrm: I.attributes.normal.array.slice(),
        }),
        this.funTip.set(0, 0, P);
      let L = I.attributes.position,
        R = new Float32Array(L.count * 4);
      for (let e = 0; e < L.count; e++)
        (R[e * 4] = L.getZ(e) / _),
          (R[e * 4 + 1] = Math.atan2(L.getY(e), L.getX(e)) * 0.03),
          (R[e * 4 + 2] = -0.8),
          (R[e * 4 + 3] = E.funnel);
      if (
        (I.setAttribute(`aSkin`, new f(R, 4)),
        G(I),
        (this.funnelMesh = new r(I, w)),
        this.root.add(this.funnel),
        this.add(this.funnelMesh, this.funnel),
        (this.resting = !0),
        this.update(0),
        (this.resting = !1),
        n)
      ) {
        let e = g.heightFix;
        K(this.mantleGeo, n.shape, e);
        for (let t of this.finGeo) K(t, n.shape, e, void 0, !0);
        K(
          this.funnelMesh.geometry,
          n.shape,
          e,
          this.funnel.matrix.clone().multiply(this.funnelMesh.matrix),
        );
        let t = this.head.children[0];
        K(t.geometry, n.shape, e);
      }
      this.buildMerged(), this.buildOrgans(), this.update(0);
    }
    add(e, t) {
      t.add(e), (e.visible = !1), this.parts.push(e);
    }
    buildMerged() {
      let n = (e) => e.geometry.attributes.aSkin.getW(0),
        i = [0, 3, 4, 5, 6, 1, 2],
        a = this.parts
          .filter((e) => !e.geometry.attributes.aEye)
          .sort((e, t) => i[n(e)] - i[n(t)]),
        o = this.parts.filter((e) => e.geometry.attributes.aEye),
        s = this.form,
        l =
          s.mlen +
          s.spine * 1.3 +
          s.headLen +
          Math.max(this.armMax, this.tentReach) +
          0.02 * this.ml,
        u = (i, a, o, s) => {
          let u = [],
            d = 0;
          for (let e of i) {
            let t = e.geometry.attributes.position.count,
              r = o ? n(e) : -1;
            u.push({
              mesh: e,
              off: d,
              n: t,
              ident: r === E.mantle || r === E.fin,
              dyn:
                r === E.mantle ||
                r === E.fin ||
                r === E.arm ||
                r === E.tentacle,
            }),
              (d += t);
          }
          let p = new h();
          for (let e of a) {
            let t = i[0].geometry.attributes[e].itemSize,
              n = new Float32Array(d * t);
            for (let r of u)
              n.set(r.mesh.geometry.attributes[e].array, r.off * t);
            let r = new f(n, t);
            (e === `position` || e === `normal` || e === `aSkin`) &&
              r.setUsage(c),
              p.setAttribute(e, r);
          }
          let m = [];
          for (let e of u) {
            let t = e.mesh.geometry.index;
            for (let n = 0; n < t.count; n++) m.push(t.getX(n) + e.off);
          }
          p.setIndex(m), (p.boundingSphere = new e(new t(), l));
          let g = new r(p, s);
          return this.root.add(g), this.meshes.push(g), u;
        };
      (this.bodySegs = u(
        a,
        [`position`, `normal`, `aSkin`, `aUvT`, `aUvB`, `aUvS`, `aW`],
        !0,
        this.bodyMaterial,
      )),
        (this.eyeSegs = u(
          o,
          [`position`, `normal`, `aEye`],
          !1,
          this.eyeMaterial,
        ));
    }
    dispose() {
      this.root.removeFromParent();
      for (let e of [...this.parts, ...this.meshes]) e.geometry.dispose();
      this.bodyMaterial.dispose(), this.eyeMaterial.dispose();
    }
    toRoot(e, t) {
      t.copy(e.matrix);
      for (let n = e.parent; n && n !== this.root; n = n.parent)
        t.premultiply(n.matrix);
      return t;
    }
    sync() {
      for (let [e, t] of [
        [this.bodySegs, this.meshes[0]],
        [this.eyeSegs, this.meshes[1]],
      ]) {
        let n = t.geometry.attributes,
          r = n.position.array,
          i = n.normal.array,
          a = n.aSkin ? n.aSkin.array : null;
        for (let t of e) {
          let e = t.mesh.geometry.attributes,
            n = e.position.array,
            o = e.normal.array;
          if (t.ident) r.set(n, t.off * 3), i.set(o, t.off * 3);
          else {
            let e = this.toRoot(t.mesh, this.mtx).elements,
              a = this.nmx.getNormalMatrix(this.mtx).elements;
            for (let s = 0, c = t.off * 3; s < t.n * 3; s += 3, c += 3) {
              let t = n[s],
                l = n[s + 1],
                u = n[s + 2];
              (r[c] = e[0] * t + e[4] * l + e[8] * u + e[12]),
                (r[c + 1] = e[1] * t + e[5] * l + e[9] * u + e[13]),
                (r[c + 2] = e[2] * t + e[6] * l + e[10] * u + e[14]);
              let d = o[s],
                f = o[s + 1],
                p = o[s + 2],
                m = a[0] * d + a[3] * f + a[6] * p,
                h = a[1] * d + a[4] * f + a[7] * p,
                g = a[2] * d + a[5] * f + a[8] * p,
                _ = 1 / (Math.sqrt(m * m + h * h + g * g) || 1);
              (i[c] = m * _), (i[c + 1] = h * _), (i[c + 2] = g * _);
            }
          }
          t.dyn && a && a.set(e.aSkin.array, t.off * 4);
        }
        (n.position.needsUpdate = !0),
          (n.normal.needsUpdate = !0),
          a && (n.aSkin.needsUpdate = !0);
      }
    }
    get triangles() {
      let e = 0;
      for (let t of this.meshes)
        e +=
          (t.geometry.index
            ? t.geometry.index.count
            : t.geometry.attributes.position.count) / 3;
      return Math.round(e);
    }
    get armBaseZ() {
      return this.form.headLen;
    }
    get armMax() {
      return Math.max(...this.form.arms);
    }
    get tentReach() {
      return this.sp.tentMax * this.ml;
    }
    get mantleLen() {
      return this.form.mlen;
    }
    get finRange() {
      return [this.form.fin0, this.form.fin1];
    }
    get bellyDepth() {
      let e = 0;
      for (let t = 0; t <= 10; t++) e = Math.max(e, this.form.bot(t / 10));
      return e;
    }
    get halfWidth() {
      let e = 0;
      for (let t = 0; t <= 10; t++) e = Math.max(e, this.form.a(t / 10));
      return e;
    }
    mantlePoint(e, t, n) {
      let { sp: r, form: i, pose: a } = this,
        o = Math.min(1, Math.max(0, e)),
        s = i.a(o),
        c = Math.sin(t),
        l = c >= 0 ? i.top(o) : i.bot(o),
        u = 1 - 0.45 * O(0.6, 1, e),
        d = this.resting ? 0 : 0.035 * a.breathe * Math.sin(this.breathPhase),
        f = this.resting ? 0 : a.mantle,
        p = c > 0 ? 1 + (r.dorsalSqueeze - 1) * c : 1;
      if (
        ((s *= 1 + (f + d) * u * p),
        (l *= 1 + (f + d) * u * (c > 0 ? p : 1)),
        !this.resting &&
          a.flat > 0 &&
          ((l *= 1 - 0.32 * a.flat), (s *= 1 + 0.12 * a.flat)),
        e < 0)
      ) {
        let t = -e / 0.035;
        (s += (i.hw(0) * 0.97 - s) * t),
          (l += ((c >= 0 ? i.ht(0) : i.hb(0)) * 0.97 - l) * t);
      }
      return (
        n.set(s * Math.cos(t), l * c, -e * i.mlen),
        !this.resting &&
          e > 0 &&
          (this.bendAt(e), (n.x += this.bx), (n.y += this.by)),
        n
      );
    }
    bx = 0;
    by = 0;
    armWs = Array.from({ length: 32 }, () => new t());
    armSeg = new t();
    armQ = new g();
    armE = new i();
    buildOrgans() {
      let e = (e, t, n, r) => {
          let i = new s({
            color: e,
            roughness: 0.55,
            metalness: 0,
            transparent: !0,
            depthWrite: !1,
          });
          return (
            (i.onBeforeCompile = (e) => {
              (e.uniforms.uDark = { value: t }),
                (e.uniforms.uSc = { value: n }),
                (e.uniforms.uGlow = { value: r }),
                (e.vertexShader =
                  `varying vec3 vOp;
` +
                  e.vertexShader.replace(
                    `#include <begin_vertex>`,
                    `#include <begin_vertex>
vOp = position;`,
                  )),
                (e.fragmentShader =
                  `uniform vec3 uDark; uniform float uSc; uniform float uGlow; varying vec3 vOp;
float oh(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
float on3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(oh(i), oh(i + vec3(1,0,0)), f.x), mix(oh(i + vec3(0,1,0)), oh(i + vec3(1,1,0)), f.x), f.y), mix(mix(oh(i + vec3(0,0,1)), oh(i + vec3(1,0,1)), f.x), mix(oh(i + vec3(0,1,1)), oh(i + vec3(1,1,1)), f.x), f.y), f.z); }
` +
                  e.fragmentShader
                    .replace(
                      `#include <color_fragment>`,
                      `#include <color_fragment>
              {
                float n = on3(vOp * uSc) * 0.6 + on3(vOp * uSc * 2.7 + 3.0) * 0.4;
                diffuseColor.rgb = mix(diffuseColor.rgb, uDark, smoothstep(0.35, 0.75, n) * 0.7);
              }`,
                    )
                    .replace(
                      `#include <emissivemap_fragment>`,
                      `#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * uGlow;`,
                    )
                    .replace(
                      `#include <opaque_fragment>`,
                      `#include <opaque_fragment>
gl_FragColor.a *= smoothstep(0.05, 0.75, abs(dot(normalize(vNormal), normalize(vViewPosition)))) * 0.8;`,
                    ));
            }),
            i
          );
        },
        t = (e, t, n) => new d().setRGB(e, t, n, o),
        n = new p(1, 24, 16),
        i = (e, t, i, a, o, s, c = 0, l = n) => {
          let u = new r(l, e);
          (u.matrixAutoUpdate = !1),
            (u.renderOrder = -1),
            this.root.add(u),
            this.organs.push({ mesh: u, s0: t, s1: i, w: a, h: o, y: s, x: c });
        };
      i(
        e(t(0.5, 0.33, 0.24), t(0.28, 0.16, 0.1), 9, 0.12),
        0.1,
        0.56,
        0.28,
        0.32,
        0.12,
      );
      let a = new m({
        color: t(0.12, 0.12, 0.14),
        roughness: 0.35,
        metalness: 0.4,
        iridescence: 0.8,
        iridescenceIOR: 1.6,
        iridescenceThicknessRange: [180, 520],
        transparent: !0,
        depthWrite: !1,
      });
      (a.onBeforeCompile = (e) => {
        e.fragmentShader = e.fragmentShader.replace(
          `#include <opaque_fragment>`,
          `#include <opaque_fragment>
gl_FragColor.a *= smoothstep(0.05, 0.75, abs(dot(normalize(vNormal), normalize(vViewPosition)))) * 0.8;`,
        );
      }),
        i(a, 0.2, 0.44, 0.15, 0.15, -0.36),
        i(
          e(t(0.6, 0.58, 0.6), t(0.45, 0.42, 0.45), 6, 0.12),
          0.48,
          0.86,
          0.25,
          0.26,
          -0.05,
        ),
        i(
          e(t(0.7, 0.64, 0.52), t(0.55, 0.48, 0.38), 14, 0.12),
          0.62,
          0.95,
          0.15,
          0.17,
          0.2,
        );
      let c = e(t(0.5, 0.5, 0.56), t(0.42, 0.42, 0.48), 12, 0.06);
      (c.opacity = 0.45),
        i(c, 0.05, 0.36, 0.1, 0.07, -0.25, 0.42),
        i(c, 0.05, 0.36, 0.1, 0.07, -0.25, -0.42),
        i(
          e(t(0.6, 0.5, 0.45), t(0.45, 0.35, 0.32), 10, 0.12),
          0.03,
          0.5,
          0.04,
          0.04,
          0.3,
        ),
        i(
          new m({
            color: t(0.9, 0.78, 0.5),
            roughness: 0.2,
            metalness: 0,
            transparent: !0,
            opacity: 0.3,
            depthWrite: !1,
            side: 2,
            emissive: t(0.3, 0.24, 0.13),
            emissiveIntensity: 0.4,
          }),
          0.04,
          0.8,
          0.08,
          0.012,
          0.62,
        ),
        this.updateOrgans();
    }
    updateOrgans() {
      if (!this.organs.length) return;
      let { form: e, pose: t } = this,
        n = this.resting ? 0 : t.mantle,
        r = this.orgQ,
        i = this.orgA,
        a = this.orgB;
      for (let t of this.organs) {
        let o = (t.s0 + t.s1) / 2,
          s = Math.min(1, Math.max(0, o)),
          c = (t, n) => {
            let r = Math.min(1, Math.max(0.001, t));
            return this.bendAt(r), n.set(this.bx, this.by, -t * e.mlen);
          };
        c(t.s0, i), c(t.s1, a);
        let l = Math.max(e.top(s), e.bot(s)),
          u = 1 + n * 0.8,
          d = (i.x + a.x) / 2 + t.x * e.a(s),
          f = (i.y + a.y) / 2 + t.y * (t.y > 0 ? e.top(s) : e.bot(s)),
          p = (i.z + a.z) / 2;
        this.orgD.subVectors(i, a).normalize(),
          r.setFromUnitVectors(this.orgZ, this.orgD),
          this.orgS.set(
            t.w * e.a(s) * u,
            t.h * l * u,
            Math.abs(t.s1 - t.s0) * e.mlen * 0.5,
          ),
          t.mesh.matrix.compose(this.orgP.set(d, f, p), r, this.orgS);
      }
    }
    orgQ = new g();
    orgA = new t();
    orgB = new t();
    orgD = new t();
    orgP = new t();
    orgS = new t();
    orgZ = new t(0, 0, 1);
    bendAt(e) {
      let { pose: t, form: n } = this,
        r = e * e * n.mlen * 0.5,
        i = O(0.4, 1, e) ** 1.5 * t.tailFlex * 0.035 * n.mlen;
      (this.bx = t.bendX * r),
        (this.by = t.bendY * r + i * Math.sin(this.finPhase - 1.3 - e * 1.6));
    }
    get finPh() {
      return this.finPhase;
    }
    headGeometry() {
      let { HR: e, MA: t } = this.res,
        { form: n, ml: r } = this,
        i = W(e + 1, t + 1, !0),
        a = i.attributes.position.array,
        o = i.attributes.aSkin.array,
        s = n.headLen;
      for (let i = 0; i <= e; i++) {
        let c = -0.15 + (1.15 * i) / e,
          l = i === e ? 0.05 : 1;
        for (let u = 0; u <= t; u++) {
          let d = Y(u, t),
            f = Math.sin(d),
            p = (i * (t + 1) + u) * 3;
          (a[p] = n.hw(c) * l * Math.cos(d)),
            (a[p + 1] = (f >= 0 ? n.ht(c) : n.hb(c)) * l * f),
            (a[p + 2] = c * s + (i === e ? 0.01 * r : 0));
          let m = (i * (t + 1) + u) * 4;
          (o[m] = (-c * s) / r),
            (o[m + 1] = ((u / t) * Math.PI * 2 * n.hw(0.4)) / r),
            (o[m + 2] = f),
            (o[m + 3] = E.head);
        }
      }
      return i.computeVertexNormals(), i;
    }
    tentTip(e, t) {
      return t.copy(this.tents[e].tip).applyMatrix4(this.head.matrixWorld);
    }
    clubCenter(e) {
      return (
        e.copy(this.tents[0].tip).add(this.tents[1].tip).multiplyScalar(0.5),
        e.applyMatrix4(this.head.matrix)
      );
    }
    funnelOut(e, t) {
      this.funnel.updateWorldMatrix(!0, !1),
        this.funnelMesh.updateMatrix(),
        e
          .copy(this.funTip)
          .applyMatrix4(this.funnelMesh.matrix)
          .applyMatrix4(this.funnel.matrixWorld),
        t
          .copy(this.funDir)
          .applyMatrix4(this.mInv.makeScale(1, this.funnelMesh.scale.y, 1))
          .transformDirection(this.funnel.matrixWorld);
    }
    bendFunnel(e, t, r) {
      let i = this.funnelMesh.geometry,
        a = i.attributes.position.array,
        o = i.attributes.normal.array,
        { pos: s, nrm: c } = this.funBase,
        l = this.funnelLen,
        u = 0,
        d = 0,
        f = 1;
      if (!this.resting) {
        let t = 1 - O(0.25, 1.1, e);
        if (((f = 1 - 0.3 * t), r > 0)) {
          let t = Number.isNaN(this.funPrev) ? 0 : (e - this.funPrev) / r,
            i = n.clamp(t * 0.12, -0.6, 0.6);
          this.funLag += (i - this.funLag) * (1 - Math.exp(-6 * r));
        }
        this.funPrev = e;
        let i = this.time + this.funSeed;
        (u =
          0.65 * t +
          this.funLag +
          0.07 * Math.sin(i * 1.9) +
          0.035 * Math.sin(i * 4.3)),
          (d = 0.1 * Math.sin(i * 1.3) + 0.05 * Math.sin(i * 3.1 + 1));
      }
      let p = f * l,
        m = (e, t) => {
          let n = u * e;
          return (
            Math.abs(u) < 1e-4
              ? t.set(0, 0, p * e)
              : t.set(0, (p / u) * (1 - Math.cos(n)), (p / u) * Math.sin(n)),
            (t.x = d * l * e * e),
            n
          );
        },
        h = this.funTip;
      for (let e = 0; e < s.length; e += 3) {
        let n = Math.min(1, Math.max(0, s[e + 2] / l)),
          r = m(n, h),
          i = Math.cos(r),
          u = Math.sin(r),
          d = 1 + (t - 1) * (0.35 + 0.65 * n),
          f = s[e] * d,
          p = s[e + 1] * d;
        (a[e] = h.x + f), (a[e + 1] = h.y + p * i), (a[e + 2] = h.z - p * u);
        let g = c[e + 1],
          _ = c[e + 2];
        (o[e] = c[e]), (o[e + 1] = g * i + _ * u), (o[e + 2] = -g * u + _ * i);
      }
      let g = m(1, h);
      this.funDir.set((2 * d) / f, Math.sin(g), Math.cos(g)).normalize();
    }
    setParts(e) {
      this.uniforms.uParts.value = +!!e;
    }
    setMale(e) {
      this.uniforms.uMale.value = +!!e;
    }
    setPhoto(e) {
      this.uniforms.uPhoto.value = e && this.look ? 1 : 0;
    }
    update(e) {
      if (this.every > 1 && e > 0) {
        if (((this.lag += e), ++this.tick < this.every)) return;
        (this.tick = 0), (e = this.lag), (this.lag = 0);
      }
      let { sp: t, pose: n, target: r } = this;
      this.time += e;
      for (let t of Object.keys(r)) {
        if (this.direct.has(t)) {
          n[t] = r[t];
          continue;
        }
        let i = T[t] ?? 4;
        n[t] += (r[t] - n[t]) * (1 - Math.exp(-i * e));
      }
      (this.finPhase += Math.PI * 2 * t.finFreq * n.finFreq * e),
        (this.breathPhase += Math.PI * 2 * 0.8 * e),
        this.root.updateMatrixWorld(!0),
        this.gBody
          .set(0, -1, 0)
          .transformDirection(this.mInv.copy(this.root.matrixWorld).invert()),
        this.resting
          ? this.head.rotation.set(0, 0, 0)
          : this.head.rotation.set(
              -(n.headPitch + this.jolt.pitch),
              n.headYaw + this.jolt.yaw,
              0,
              `YXZ`,
            ),
        this.head.updateMatrix(),
        this.head.updateMatrixWorld(!0),
        this.gHead
          .set(0, -1, 0)
          .transformDirection(this.mInv.copy(this.head.matrixWorld).invert()),
        this.buildMantle(),
        this.updateOrgans(),
        this.buildFins(),
        this.buildArms(),
        this.buildTentacles(),
        (this.pupilU.value = n.pupil);
      for (let e of this.eyes) {
        let t = e.userData.side;
        e.rotation.set(-n.eyePitch, t * (Math.PI / 2 - n.eyeYaw), 0),
          e.updateMatrix();
      }
      let i = this.resting ? w.funnelAim : n.funnelAim;
      (this.funnel.rotation.x = i),
        this.funnel.updateMatrix(),
        this.funnelMesh.scale.set(1, 0.8, 1),
        this.funnelMesh.updateMatrix(),
        this.bendFunnel(i, this.resting ? 1 : 0.75 + 0.5 * n.funnelOpen, e),
        this.meshes.length && this.sync();
      let a = this.uniforms,
        o = this.resting
          ? 0
          : n.colorLife * (1 - 0.8 * n.flicker) * (1 - n.pale);
      !this.resting &&
        e > 0 &&
        (this.ep
          ? ((this.epAge += e),
            this.epAge >= this.epLen &&
              ((this.ep = null), (this.epT = D(F.gap))))
          : (this.epT -= e) <= 0 &&
            this.colorEpisode(Math.random() < F.paleShare ? `pale` : `brown`));
      let s = this.ep
          ? O(0, this.ep === `pale` ? 0.35 : 0.7, this.epAge) *
            (1 - O(this.epLen - 0.9, this.epLen, this.epAge))
          : 0,
        c = this.ep === `brown` ? s * o : 0,
        l = this.ep === `pale` ? s * o : 0,
        u = F,
        d = Math.max(n.pale, u.paleMax * l, u.paleBase);
      u.paleFix >= 0 && (d = u.paleFix);
      let f = u.paleFix >= 0 ? u.paleFix / 0.9 : l;
      (a.uDark.value = Math.max(
        0,
        Math.max(n.dark, Math.min(0.9, n.dark + 0.55 * c)) * (1 - 0.6 * f) +
          u.darkAdd,
      )),
        (a.uPale.value = d);
      let p = Math.max(n.cloud, t.id === `aori` ? 0.5 * c : 0);
      (p = Math.max(p, Math.min(0.5, p * 4))),
        t.id === `aori` &&
          !this.resting &&
          ((p = Math.max(p, 0.5 * Math.min(1, d * 3))),
          (p = Math.max(
            p,
            0.5 *
              O(-0.9, -0.6, Math.sin(this.time * 0.21 + this.funSeed * 1.7)),
          ))),
        (a.uCloud.value = p),
        (a.uFlicker.value = Math.max(n.flicker, 0.35 * c)),
        (a.uTime.value = this.time);
    }
    colorEpisode(e) {
      (this.ep = e),
        (this.epAge = 0),
        (this.epLen = D(e === `brown` ? F.brownLen : F.paleLen));
    }
    buildMantle() {
      let { MS: e, MA: t } = this.res,
        { sp: n, form: r, ml: i, pose: a } = this,
        o = this.mantleGeo.attributes.position.array,
        s = this.mantleGeo.attributes.aSkin.array,
        c = (this.halfWidth * 0.85 * Math.PI * 2) / i,
        l = this.phiTab;
      if (!l) {
        l = this.phiTab = {
          cos: new Float64Array(t + 1),
          sin: new Float64Array(t + 1),
        };
        for (let e = 0; e <= t; e++) {
          let n = Y(e, t);
          (l.cos[e] = Math.cos(n)), (l.sin[e] = Math.sin(n));
        }
      }
      let u = this.resting ? 0 : 0.035 * a.breathe * Math.sin(this.breathPhase),
        d = this.resting ? 0 : a.mantle,
        f = !this.resting && a.flat > 0 ? a.flat : 0,
        p = r.hw(0) * 0.97,
        m = r.ht(0) * 0.97,
        h = r.hb(0) * 0.97;
      for (let g = 0; g < e; g++) {
        let _ = -0.035 + 1.035 * (1 - (1 - g / (e - 1)) ** 1.35),
          v = Math.min(1, Math.max(0, _)),
          y = r.a(v),
          b = r.top(v),
          x = r.bot(v),
          S = (d + u) * (1 - 0.45 * O(0.6, 1, _)),
          C = _ < 0 ? -_ / 0.035 : 0,
          w = -_ * r.mlen,
          T = (_ * r.mlen + r.headLen) / i,
          D = 0,
          k = 0,
          A = 1;
        !this.resting &&
          _ > 0 &&
          (this.bendAt(_),
          (D = this.bx),
          (k = this.by),
          (A =
            1 +
            0.012 *
              a.tailFlex *
              Math.sin(2 * this.finPhase - _ * 9) *
              O(0.35, 1, _)));
        for (let e = 0; e <= t; e++) {
          let r = l.sin[e],
            i = r > 0 ? 1 + (n.dorsalSqueeze - 1) * r : 1,
            a = y * (1 + S * i),
            u = (r >= 0 ? b : x) * (1 + S * (r > 0 ? i : 1));
          f > 0 && ((u *= 1 - 0.32 * f), (a *= 1 + 0.12 * f)),
            _ < 0 && ((a += (p - a) * C), (u += ((r >= 0 ? m : h) - u) * C));
          let d = (g * (t + 1) + e) * 3;
          (o[d] = a * A * l.cos[e] + D),
            (o[d + 1] = u * A * r + k),
            (o[d + 2] = w);
          let v = (g * (t + 1) + e) * 4;
          (s[v] = T),
            (s[v + 1] = (e / t) * c),
            (s[v + 2] = r),
            (s[v + 3] = E.mantle);
        }
      }
      (this.mantleGeo.attributes.position.needsUpdate = !0),
        (this.mantleGeo.attributes.aSkin.needsUpdate = !0),
        q(this.mantleGeo);
      let g = this.mantleGeo.attributes.normal.array;
      for (let n = 0; n < e; n++) {
        let e = n * (t + 1) * 3,
          r = (n * (t + 1) + t) * 3;
        for (let t = 0; t < 3; t++)
          g[e + t] = g[r + t] = (g[e + t] + g[r + t]) / 2;
      }
    }
    buildFins() {
      let { FU: e, FV: n } = this.res,
        { sp: r, form: i, ml: a, pose: o } = this,
        s = this.resting,
        { root: c, ahead: l, N: u, D: d, P: f } = this.fv,
        p = s ? 0 : r.finAmp * o.finAmp;
      for (let m = 0; m < 2; m++) {
        let h = m === 0 ? 1 : -1,
          g = (1 + Math.max(-1, Math.min(1, o.finDir + h * o.finTurn))) / 2,
          _ = this.finGeo[m],
          v = _.attributes.position.array,
          y = _.attributes.aSkin.array,
          b = h > 0 ? i.finAt : Math.PI - i.finAt;
        for (let t = 0; t < e; t++) {
          let m = t / (e - 1),
            _ = i.fin0 + (i.fin1 - i.fin0) * m;
          this.mantlePoint(_, b, c),
            this.mantlePoint(Math.min(1.02, _ + 0.01), b, l),
            u.set(-(l.z - c.z), 0, l.x - c.x).multiplyScalar(h),
            u.x * h < 0 && u.multiplyScalar(-1),
            u.lengthSq() < 1e-12 && u.set(h, 0, 0),
            u.normalize();
          let x = i.finW(m),
            S = Math.sin(Math.PI * Math.min(1, Math.max(0, m))) ** 0.5,
            C = 2 * Math.PI * r.finWaves * this.finWavesMul * m,
            w = Math.max(0.02 * a, i.a(_)),
            T = s ? 0 : o.finLift,
            D = s ? 0 : o.finFold;
          f.copy(c);
          let O = 0;
          for (let e = 0; e < n; e++) {
            let r = e / (n - 1);
            if (e > 0) {
              let e = x / (n - 1);
              O += e;
              let t = 0.85 * r,
                i =
                  p *
                  S *
                  (g * Math.sin(this.finPhase - C - t) +
                    (1 - g) * Math.sin(this.finPhase + C - t)),
                a =
                  T +
                  (s ? 0 : 0.12) +
                  i * (0.45 + 1 * r) -
                  D * (0.35 + O / (w * 1.08));
              d.copy(u).multiplyScalar(Math.cos(a)),
                (d.y += Math.sin(a)),
                f.addScaledVector(d, e),
                !s &&
                  o.sag > 0 &&
                  f.addScaledVector(this.gBody, o.sag * e * 0.55 * r);
            }
            let c = (t * n + e) * 3;
            (v[c] = f.x), (v[c + 1] = f.y), (v[c + 2] = f.z);
            let l = (t * n + e) * 4;
            (y[l] = (_ * i.mlen + i.headLen) / a),
              (y[l + 1] = O / a),
              (y[l + 2] = 0.6),
              (y[l + 3] = E.fin);
          }
        }
        if (this.ground !== null && !s) {
          for (; this.finPts.length < v.length / 3; ) this.finPts.push(new t());
          let e = this.finPts;
          for (let t = 0; t < v.length; t += 3)
            e[t / 3].set(v[t], v[t + 1], v[t + 2]);
          this.keepAbove(e, this.root, 0.002),
            e.forEach((e, t) => e.toArray(v, t * 3));
        }
        (_.attributes.position.needsUpdate = !0),
          (_.attributes.aSkin.needsUpdate = !0),
          q(_);
      }
    }
    keepAbove(e, t, n) {
      if (this.ground === null || this.resting) return;
      let r = t.matrixWorld,
        i = this.mInv.copy(r).invert(),
        a = this.kW,
        o = this.ground + n;
      for (let t of e)
        a.copy(t).applyMatrix4(r),
          a.y < o && ((a.y = o), t.copy(a.applyMatrix4(i)));
    }
    holdInHead() {
      if (!this.hold) return null;
      let e = this.mInv.copy(this.head.matrix).invert(),
        t = this.hh;
      return (
        t.a.copy(this.hold.a).applyMatrix4(e),
        t.b.copy(this.hold.b).applyMatrix4(e),
        (t.r = this.hold.r),
        t
      );
    }
    buildArms() {
      let { ARM_N: e } = this.res,
        { form: t, ml: n } = this,
        r = this.resting ? w : this.pose,
        i = 0.8,
        a = t.headLen * i,
        o = t.hw(i),
        s = (t.ht(i) + t.hb(i)) * 0.5,
        c = t.headLen * 0.19999999999999996,
        {
          T: l,
          R: u,
          B: d,
          tmp: f,
          radial: p,
          axis: m,
          line: h,
          xAxis: g,
          tipP: _,
          tipB: v,
        } = this.sa,
        y = this.holdInHead(),
        b = this.time,
        x = this.sa.pinchDir
          .set(0, 0, 1)
          .applyAxisAngle(
            g,
            r.armPitch * (1 - 0.6 * r.wrap) + r.armDroop * 0.7,
          ),
        S = r.armPinch * (1 - r.wrap) * (1 - (0.7 * r.armSpread) / 1.1);
      for (let i of this.arms) {
        let { k: g, psi: C, len: w, phase: T, pts: D } = i;
        p.set(Math.cos(C), Math.sin(C), 0);
        let k = 1 / Math.sqrt((p.x / o) ** 2 + (p.y / s) ** 2),
          A = k * 0.33;
        D[0]
          .copy(p)
          .multiplyScalar(k - A * 0.95)
          .setZ(a);
        let j =
            r.armIdle *
            (0.12 * Math.sin(b * 0.7 + T) + 0.08 * Math.sin(b * 1.9 + T * 2)),
          M = r.armSpread * (1 - r.armGather) - 0.06 * r.armGather + j * 0.3;
        g === 0 && (M += r.armRaise);
        let N = g === 2 ? r.armFlare * r.armBundle * (1 - r.wrap) : 0;
        (M += N * 1.1),
          (M = Math.max(-0.5, Math.min(1.3, M * (1 - r.wrap) + r.wrap * 0.18))),
          l.set(0, 0, 1),
          l.applyAxisAngle(f.set(1, 0, 0), r.armPitch * (1 - 0.6 * r.wrap)),
          u.copy(p).addScaledVector(l, -p.dot(l)).normalize(),
          d.crossVectors(l, u);
        let P =
            (r.armCurl * (1 - r.armGather * 0.8) * (1 - r.wrap) +
              (g === 0 ? r.armRaise * 0.8 : 0) -
              r.wrap * 2.4 +
              j) *
              (1 - r.armBundle) -
            N * 1.5,
          F = r.armTip * (1 - r.wrap) - r.wrap * 1.8,
          I = w + c,
          L = I / (e - 1),
          R = c / I,
          z = (c + w * 0.25) / I,
          B = 0;
        for (let t = 1; t < e; t++) {
          let n = t / (e - 1),
            i = Math.max(0, (n * I - c) / w),
            a = O(R, z, n),
            o = M * (a - B);
          B = a;
          let s =
              o +
              (P * (r.wrap > 0 ? O(0.15, 0.7, i) * 1.6 : 1) +
                F * 2.2 * O(0.55, 1, i)) *
                (L / w),
            f =
              r.armWave *
              2.2 *
              Math.sin(Math.PI * 2 * (i * 0.9 - b * 0.55) + T) *
              i *
              (L / w);
          if ((Q(l, u, s), Q(l, d, f), r.armDroop > 0.001 && i > 0)) {
            m.crossVectors(l, this.gHead);
            let e = m.length();
            if (e > 1e-4) {
              let t = Math.min(
                Math.asin(Math.min(1, e)),
                r.armDroop * 2.4 * (L / w) * (0.4 + 0.6 * O(0, 0.5, i)),
              );
              m.multiplyScalar(1 / e),
                l.applyAxisAngle(m, t),
                u.applyAxisAngle(m, t);
            }
          }
          u.addScaledVector(l, -u.dot(l)).normalize(),
            d.crossVectors(l, u),
            D[t].copy(D[t - 1]).addScaledVector(l, L),
            r.sag > 0 && D[t].addScaledVector(this.gHead, r.sag * L * i * 0.9);
        }
        if (S > 0.001) {
          _.set(0, 0, a)
            .addScaledVector(x, I * 0.95)
            .addScaledVector(p, t.armR * 0.55);
          for (let t = 1; t < e; t++) {
            let n = t / (e - 1);
            h
              .lerpVectors(D[0], _, n)
              .addScaledVector(
                p,
                Math.sin(Math.PI * Math.min(1, n * 1.1)) * k * 0.28,
              ),
              D[t].lerp(h, S * O(0, 0.3, n));
          }
        }
        let V = r.armBundle * (1 - r.wrap) * (1 - N);
        if (V > 0.001) {
          v.set(0, 0, a).addScaledVector(x, I * 0.97);
          let n = k - A * 0.95;
          for (let r = 1; r < e; r++) {
            let i = r / (e - 1),
              o = Math.max(0, (i * I - c) / w),
              s =
                n + (t.armR * (1 - 0.82 * o ** 0.9) * 1.15 - n) * O(0, 0.3, i);
            h.set(0, 0, a).lerp(v, i).addScaledVector(p, s),
              D[r].lerp(h, V * O(0, 0.12, i));
          }
        }
        if (!this.resting) {
          let t = this.armWs;
          for (let n = 0; n < e; n++) t[n].copy(D[n]);
          let n = 1 - 0.65 * r.armBundle,
            i = r.armWiggle * (0.35 + 0.65 * n) * (1 - r.wrap),
            a = r.armBendWave,
            o = this.armQ,
            s = this.armE;
          for (let n = 1; n < e; n++) {
            let l = Math.max(0, ((n / (e - 1)) * I - c) / w),
              u = O(0, 1, l) ** 1.25,
              d = b * 2.4 - l * 2.6,
              f = (r.armBendDown + a * Math.sin(d)) * u,
              p = (r.armBendSide + a * 0.6 * Math.sin(d * 0.83 + 1.3)) * u,
              m = Math.sin(b * (1.6 + 0.3 * g) - l * 7.5 + T),
              h = Math.sin(b * (1.3 + 0.2 * g) - l * 6.5 + T * 1.9);
            (f += i * 0.32 * l * m * (0.6 + 0.4 * l)),
              (p += i * 0.32 * l * h * (0.6 + 0.4 * l)),
              s.set(f * (1 - r.wrap), p * (1 - r.wrap), 0, `YXZ`),
              o.setFromEuler(s),
              this.armSeg.subVectors(t[n], t[n - 1]).applyQuaternion(o),
              D[n].copy(D[n - 1]).add(this.armSeg);
          }
          let l =
            w *
            (0.02 + 0.09 * r.armSplay) *
            (0.55 + 0.45 * Math.sin(b * 0.8 + T * 1.7)) *
            (1 - 0.6 * r.wrap);
          for (let t = 1; t < e; t++) {
            let n = Math.max(0, ((t / (e - 1)) * I - c) / w),
              i = n * n * w;
            (D[t].x += r.armDragX * i),
              (D[t].y += r.armDragY * i),
              D[t].addScaledVector(p, l * n * n * n);
          }
        }
        y && r.wrap > 0.01 && $(D, y, t.armR * 0.7, r.wrap, L),
          this.keepAbove(D, this.head, t.armR * 0.8);
        let H = t.armR * (g === 3 ? 1.1 : g === 0 ? 0.85 : 1);
        i.tube.set(
          D,
          (t) => {
            if (t === e - 1) return 0;
            let n = Math.max(0, ((t / (e - 1)) * I - c) / w);
            return (A + (H - A) * O(0, 0.3, n)) * (1 - 0.82 * n ** 0.9);
          },
          () => 0.85,
          f.copy(p).multiplyScalar(-1),
          E.arm,
          n,
        );
      }
    }
    buildTentacles() {
      let { TENT_N: e } = this.res,
        { sp: t, form: n, ml: r } = this,
        i = this.resting ? w : this.pose,
        a = n.headLen,
        { rest: o, dir: s, tmp: c, up: l } = this.st,
        u = this.st.goal
          .copy(this.tentTarget)
          .applyMatrix4(this.mInv.copy(this.head.matrix).invert()),
        d = this.holdInHead(),
        f = this.time,
        p = n.armR * (t.tentR / t.armR),
        m = n.armR * (t.clubR / t.armR);
      for (let h of this.tents) {
        let g = this.st.radial.set(Math.cos(h.psi), Math.sin(h.psi), 0),
          _ = this.st.base.set(
            n.hw(1) * 0.4 * g.x,
            n.hb(1) * 0.4 * g.y,
            a - 0.02 * r,
          ),
          v = i.armPitch + i.armDroop * 1.1,
          y = i.armBundle * (1 - i.wrap),
          b = (1 - i.armPinch * 0.7) * (1 - y);
        o.set(
          g.x * 0.08 * b,
          g.y * 0.08 * b - Math.sin(v),
          Math.cos(v),
        ).normalize();
        let x = t.tentRest * r * i.tentShow;
        x += (Math.min(x, this.armMax * 0.6) - x) * y;
        let S = this.st.off.copy(u).sub(_);
        S.x += h.side * 0.012 * r;
        let C = Math.min(S.length(), t.tentMax * r),
          w = i.tentOut,
          T = x + (C - x) * w;
        if (
          (s
            .copy(o)
            .lerp(S.normalize(), O(0, 0.6, w))
            .normalize(),
          T <= 0.004)
        ) {
          if ((h.tip.copy(_), !h.hidden)) {
            for (let e of h.pts) e.copy(_);
            h.tube.set(
              h.pts,
              () => 0,
              () => 1,
              c.copy(g).multiplyScalar(-1),
              E.tentacle,
              r,
            ),
              (h.hidden = !0);
          }
          continue;
        }
        h.hidden = !1;
        let D = this.st.side.crossVectors(s, l).normalize();
        for (let t = 0; t < e; t++) {
          let n = t / (e - 1),
            a = h.pts[t].copy(_).addScaledVector(s, T * n),
            o =
              (1 - w) *
              (1 - y) *
              0.04 *
              r *
              Math.sin(n * 5 + f * 1.3 + h.side) *
              n;
          a.addScaledVector(D, o),
            i.sag > 0 && a.addScaledVector(this.gHead, i.sag * T * n * n * 0.5);
        }
        d && i.wrap > 0.01 && $(h.pts, d, p, i.wrap, T / e),
          this.keepAbove(h.pts, this.head, p),
          h.tip.copy(h.pts[e - 1]);
        let k = 0.74;
        h.tube.set(
          h.pts,
          (t) => {
            let n = t / (e - 1);
            if (t === e - 1) return 0;
            let r = O(k, 0.82, n) * (1 - O(0.93, 1, n) * 0.6);
            return p + (m - p) * r;
          },
          (t) => 1 - 0.45 * O(k, 0.82, t / (e - 1)),
          c.copy(g).multiplyScalar(-1),
          E.tentacle,
          r,
        );
      }
    }
  };
function Q(e, t, n) {
  if (n === 0) return;
  let r = Math.cos(n),
    i = Math.sin(n),
    a = e.x * r + t.x * i,
    o = e.y * r + t.y * i,
    s = e.z * r + t.z * i;
  t.set(t.x * r - e.x * i, t.y * r - e.y * i, t.z * r - e.z * i),
    e.set(a, o, s);
}
var ee = new t(),
  te = new t(),
  ne = new t();
function $(e, t, n, r, i) {
  let a = ee.subVectors(t.b, t.a),
    o = a.lengthSq(),
    s = te,
    c = ne,
    l = t.r + n;
  for (let n = 1; n < e.length; n++) {
    let u = e[n];
    c.subVectors(u, e[n - 1]);
    let d = c.length();
    d > 1e-6 && u.copy(e[n - 1]).addScaledVector(c, i / d);
    let f = Math.min(1, Math.max(0, c.subVectors(u, t.a).dot(a) / o));
    s.copy(t.a).addScaledVector(a, f), c.subVectors(u, s);
    let p = c.length(),
      m = r * O(l * 3.2, l, p),
      h = p < l ? l : p + (l - p) * m;
    p > 1e-6 && u.copy(s).addScaledVector(c, h / p);
  }
}
export { A as a, Z as i, F as n, P as r, w as t };
