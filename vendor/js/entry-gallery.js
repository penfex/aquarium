const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = ["./pect-motions.js", "./pect-shader.js", "./three.core.js"]),
) => i.map((i) => d[i]);
import { i as e, r as t, t as n } from "./three.module.js";
import {
  $ as r,
  $n as i,
  Bt as a,
  Cr as o,
  Ct as s,
  Dt as c,
  E as l,
  Et as u,
  F as d,
  G as f,
  Ht as p,
  J as m,
  Jn as h,
  Kn as g,
  Mt as _,
  N as v,
  Nt as y,
  P as b,
  Q as x,
  Sr as S,
  Tt as C,
  Yn as w,
  Z as T,
  _ as E,
  c as D,
  d as O,
  er as ee,
  g as k,
  h as A,
  ht as te,
  jt as ne,
  l as j,
  lr as re,
  lt as ie,
  m as ae,
  mt as oe,
  nr as se,
  o as ce,
  or as le,
  p as ue,
  pr as de,
  q as fe,
  qt as pe,
  sr as me,
  st as he,
  ur as ge,
  ut as _e,
  w as ve,
  wr as ye,
  wt as be,
  y as xe,
  z as Se,
  zn as Ce,
} from "./three.core.js";
import { n as we, t as Te } from "./room-environment.js";
import {
  C as Ee,
  E as De,
  S as Oe,
  T as ke,
  a as Ae,
  c as je,
  i as Me,
  n as Ne,
  o as Pe,
  r as Fe,
  s as Ie,
  t as Le,
  v as Re,
  w as ze,
  x as Be,
} from "./merge.js";
import {
  _ as Ve,
  c as He,
  f as Ue,
  l as We,
  p as Ge,
  s as Ke,
  x as qe,
  y as Je,
} from "./swim-style.js";
import { n as Ye, t as Xe } from "./buffer-geometry-utils.js";
import { a as Ze, i as Qe, n as $e, r as et, t as tt } from "./look.js";
import { a as nt, i as rt, n as it, r as at, t as ot } from "./rocks.js";
import {
  a as st,
  c as ct,
  d as lt,
  f as ut,
  p as dt,
  r as ft,
  u as pt,
} from "./shape.js";
import { t as mt } from "./sword.js";
import { a as ht, i as gt, o as _t, r as vt, t as yt } from "./site.js";
import { t as bt } from "./preload-helper.js";
var xt =
    `aji.seabass.mebaru.kasago.saba.tachiuo.kamasu.sawara.buri.hiramasa.magochi.kihada.kurodai.madai.isaki.katakuchi.onagagure.isaki_young.kuchibuto.shibudai.shiira.bora.tatsunootoshigo.hirame.kinmedai.sanma.shimaaji.nodoguro.mahaze.kijihata.gamingchinanago.nishikianago.chinanago.plush_turq.plush_tetra.plush_blue.itoyori.ikanago.shirozake.sayori.nenbutsu.kyusen.maiwashi.royalgramma.debasuzume.amago.koi_showa.kamatsuka.shimadojou.oyanirami.koi_kohaku.nijimasu.oikawa_male.oikawa_female.ayu.medaka.motsugo.ginbuna.yamame.blackbass.oscar.cardinal.neontetra.ramynose.pandacory.urumeiwashi.kibinago.gonzui.kagokakidai.umazurahagi.kuromutsu.ishigakidai.ishidai.torafugu.suzumedai.nishin.kusafugu.amadai.suketoudara.houbou.kobudai.kuromaguro.shirogisu.kawahagi.kanpachi.katsuo.mahata.shishamo.hatahata.konoshiro.makogarei.hokke.azumanishiki.shubunkin.herabuna.oranda.bluegill.magoi.kamuruchi.kawamutsu.youkihi.koi_ogon.penguintetra.abeny.electricyellow.germanram.clownloach.sterbai.sumatra.espei.zebradanio.dwarfgourami.piranha.maanago.ainame.hatchet.pearlgourami.madara.asianarowana.guppy.neonrainbow.managatsuo.budai.akahata.kue.aigo.shiroguchi.matoudai.akanehanagoi.honsomewake.somewake.napoleon.hatatate.rurisuzume.nanyouhagi.utsubo.tsubameuo.harisenbon.fueyakko.gar.kakurekumanomi.tatejima.kiirohagi.miyuki.ranchu.ryukin.nishikigoi.dojou.comet.garra.donko.wakasagi.iwana.yoshinobori.wakin.discus_turq.discus_blue.discus_red.apisto.swordtail.silverarowana.otocinclus.cherrybarb.akahire.blackmolly.glowlight.platy.congotetra.ugui.angelfish.baratanago.mandarin.yaritanago.unagi.mongara.togecho.minokasago`.split(
      `.`,
    ),
  St = (e, t, n) => {
    let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
    return r * r * (3 - 2 * r);
  },
  Ct = {
    aori: {
      id: `aori`,
      name: `アオリイカ`,
      ml: 0.3,
      mantleW: 0.13,
      mantleH: 0.115,
      profile: (e) => {
        if (e < 0.18) return 0.9 + 0.1 * St(0, 0.18, e);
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
        Math.sin(Math.PI * e ** 0.85) ** 0.75 * (0.55 + 0.45 * St(0, 0.6, e)),
      finWaves: 1.1,
      finAmp: 0.55,
      finFreq: 1.8,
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
      armFix: 1.05,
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
  wt = {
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
  },
  Tt = {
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
  M = { mantle: 0, head: 1, arm: 2, tentacle: 3, fin: 4, funnel: 5, spine: 6 },
  N = (e, t, n) => {
    let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
    return r * r * (3 - 2 * r);
  },
  Et = new Map();
function Dt(e, t) {
  let n = Et.get(e);
  if (!n) {
    let r = t ?? ((e) => `./squid/` + e),
      i = new me(),
      a = async (t) => {
        let n = await i.loadAsync(r(`${e}_${t}.webp`));
        return (n.colorSpace = g), (n.anisotropy = 4), n;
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
      Et.set(e, n);
  }
  return n;
}
var Ot = (e, t) => {
  let n = Math.min(1, Math.max(0, t)) * (e.length - 1),
    r = Math.min(e.length - 2, Math.floor(n));
  return e[r] + (e[r + 1] - e[r]) * (n - r);
};
function kt(e, t) {
  let n = e.ml;
  if (!t) {
    let t = (e) => 0.94 + 0.06 * N(-0.1, 0.35, e) - 0.36 * N(0.62, 1, e);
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
    o = (e, t) => Ot(e, (t + 0.15) / 1.15),
    s = t.arms.len * e.armFix,
    c = t.eye ? t.eye.r * 1.12 : e.eyeR * n;
  return {
    mlen: r.len,
    a: (e) => Ot(r.w, e),
    top: (e) => Ot(r.top, e) * a,
    bot: (e) => Ot(r.bot, e) * a,
    headLen: i.len,
    hw: (e) => o(i.w, e),
    ht: (e) => o(i.top, e) * a,
    hb: (e) => o(i.bot, e) * a,
    fin0: t.fin.s0,
    fin1: t.fin.s1,
    finW: (e) => Ot(t.fin.w, e),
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
var At = { parts: { value: 0 }, noPhoto: { value: 0 }, shade: 1 },
  jt = `
uniform float uDevParts; uniform float uDevNoPhoto;
uniform vec3 uBase; uniform vec3 uBelly; uniform vec3 uSpot; uniform vec3 uShine;
uniform float uDark; uniform float uPale; uniform float uCloud; uniform float uFlicker; uniform float uTime;
uniform float uDense; uniform float uPattern; uniform float uMale; uniform float uParts;
uniform float uPhoto; uniform sampler2D uTexT; uniform sampler2D uTexB; uniform sampler2D uTexS;
uniform vec3 uBg; uniform float uFinLum; uniform float uFinMin; uniform float uWet;
uniform float uArmWhite; uniform vec3 uArmLight; uniform vec3 uArmBrown;
uniform float uDash; uniform vec2 uDashS; uniform float uClear; uniform float uFinOp;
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
  Mt = `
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
    vec3 pl = mix(col, vec3(lum(col)), 0.35) * 1.22 + 0.015;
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
  Nt = `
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
  Pt = (e) => new E().setRGB(e[0], e[1], e[2], g);
function Ft(e, t) {
  let n = t ? Pt(t.shape.bg) : new E(0, 0, 0);
  return {
    uBase: { value: Pt(e.base) },
    uBelly: { value: Pt(e.belly_) },
    uSpot: { value: Pt(e.spot) },
    uShine: { value: Pt(e.shine) },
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
    uArmLight: { value: Pt([0.9, 0.86, 0.79]) },
    uArmBrown: { value: Pt([0.56, 0.44, 0.32]) },
    uDash: { value: +(e.id === `aori`) },
    uClear: { value: e.id === `aori` ? 0.6 : 0.35 },
    uFinOp: { value: e.finOpacity },
    uDashS: { value: new S(0, 1) },
  };
}
function It(e, t) {
  let n = new _({ roughness: 0.38, metalness: 0, ...t });
  return (
    (n.onBeforeCompile = (t) => {
      Object.assign(t.uniforms, e),
        (t.uniforms.uDevParts = At.parts),
        (t.uniforms.uDevNoPhoto = At.noPhoto),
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
          jt +
          t.fragmentShader
            .replace(`#include <color_fragment>`, Mt)
            .replace(`#include <emissivemap_fragment>`, Nt));
    }),
    (n.customProgramCacheKey = () => `squid-skin2`),
    n
  );
}
function Lt(e, t, n, r) {
  let i = new _({ roughness: 0.06, metalness: 0, color: 16777215 }),
    a = Pt(e.pupil === `w` ? [0.72, 0.6, 0.3] : [0.1, 0.13, 0.17]),
    o = Pt(e.pupil === `w` ? [0.9, 0.78, 0.45] : [0.25, 0.85, 0.75]),
    s = Pt(e.base),
    c = t?.shape.eye,
    l = t?.shape.side,
    u =
      c && l
        ? new ye(
            c.px[0] / l.w,
            c.px[1] / l.h,
            c.px[2] / 0.85 / l.w,
            c.px[2] / 0.85 / l.h,
          )
        : new ye();
  return (
    (i.onBeforeCompile = (i) => {
      (i.uniforms.uPupil = n),
        (i.uniforms.uParts = r),
        (i.uniforms.uDevParts = At.parts),
        (i.uniforms.uDevNoPhoto = At.noPhoto),
        (i.uniforms.uIris = { value: a }),
        (i.uniforms.uRing = { value: o }),
        (i.uniforms.uLid = { value: s }),
        (i.uniforms.uW = { value: +(e.pupil === `w`) }),
        (i.uniforms.uPhoto = { value: +!!t }),
        (i.uniforms.uTexS = { value: t?.tex.side ?? null }),
        (i.uniforms.uEye = { value: u }),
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
function Rt(e, t, n = !1) {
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
function zt(e, t, n = !1) {
  let r = new j(),
    i = e * t;
  return (
    r.setAttribute(`position`, new D(new Float32Array(i * 3), 3).setUsage(b)),
    r.setAttribute(`normal`, new D(new Float32Array(i * 3), 3).setUsage(b)),
    r.setAttribute(`aSkin`, new D(new Float32Array(i * 4), 4)),
    Bt(r),
    r.setIndex(Rt(e, t, n)),
    r
  );
}
function Bt(e) {
  let t = e.attributes.position.count;
  e.setAttribute(`aUvT`, new D(new Float32Array(t * 2), 2)),
    e.setAttribute(`aUvB`, new D(new Float32Array(t * 2), 2)),
    e.setAttribute(`aUvS`, new D(new Float32Array(t * 2), 2)),
    e.setAttribute(`aW`, new D(new Float32Array(t * 3), 3));
}
function Vt(e, t, n, r, i = !1) {
  let a = e.attributes.position,
    s = e.attributes.normal,
    c = e.attributes.aUvT.array,
    l = e.attributes.aUvB.array,
    u = e.attributes.aUvS.array,
    d = e.attributes.aW.array,
    f = new o(),
    p = new o(),
    m = r ? new be().getNormalMatrix(r) : null,
    { dorsal: h, ventral: g, side: _ } = t;
  for (let e = 0; e < a.count; e++) {
    if (
      (f.fromBufferAttribute(a, e),
      p.fromBufferAttribute(s, e),
      r && f.applyMatrix4(r),
      m && p.applyMatrix3(m).normalize(),
      (c[e * 2] = (h.x0 - f.z * h.k) / h.w),
      (c[e * 2 + 1] = 1 - (h.yc + f.x * h.k) / h.h),
      (l[e * 2] = (g.x0 - f.z * g.k) / g.w),
      (l[e * 2 + 1] = 1 - (g.yc + f.x * g.k) / g.h),
      (u[e * 2] = (_.x0 - f.z * _.k) / _.w),
      (u[e * 2 + 1] = 1 - (_.yc - (f.y / n) * _.k) / _.h),
      i)
    ) {
      (d[e * 3] = p.y >= 0 ? 1 : -1), (d[e * 3 + 1] = 0), (d[e * 3 + 2] = 0);
      continue;
    }
    let t = Math.max(0, p.y) ** 3,
      o = Math.max(0, -p.y) ** 3,
      v = Math.abs(p.x) ** 3 * 1.1,
      y = t + o + v || 1;
    (d[e * 3] = t / y), (d[e * 3 + 1] = o / y), (d[e * 3 + 2] = v / y);
  }
  for (let t of [`aUvT`, `aUvB`, `aUvS`, `aW`])
    e.attributes[t].needsUpdate = !0;
}
function Ht(e) {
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
var Ut = class {
    geo;
    n;
    m;
    T = new o();
    N = new o();
    B = new o();
    D = new o();
    ang;
    cos;
    sin;
    constructor(e, t) {
      (this.n = e),
        (this.m = t),
        (this.geo = zt(e, t + 1, !0)),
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
  Wt = (e, t) => -Math.PI / 2 + (e / t) * Math.PI * 2,
  Gt = { soft: 0, ink: 1, streak: 5 },
  Kt = (() => {
    let e = null;
    return () => {
      if (e) return e;
      let t = document.createElement(`canvas`);
      (t.width = 512), (t.height = 256);
      let n = t.getContext(`2d`),
        r = n.createImageData(512, 256),
        i = (e, t) => {
          let n = (e % 4) * 128,
            i = (1 - Math.floor(e / 4)) * 128;
          for (let e = 0; e < 128; e++)
            for (let a = 0; a < 128; a++) {
              let o = Math.max(
                  0,
                  Math.min(
                    1,
                    t((a / 128) * 2 - 1, (e / 128) * 2 - 1, a / 128, e / 128),
                  ),
                ),
                s = ((i + e) * 128 * 4 + n + a) * 4;
              (r.data[s] = r.data[s + 1] = r.data[s + 2] = 255),
                (r.data[s + 3] = Math.round(o * 255));
            }
        },
        a = (e, t) => {
          let n = Math.hypot(e, t);
          return n < 0.45
            ? 1 - (0.3 * n) / 0.45
            : 0.7 * Math.max(0, 1 - (n - 0.45) / 0.55);
        };
      i(0, a), i(7, a);
      for (let e = 0; e < 6; e++) {
        let t = 17.3 + e * 41.7,
          n = (e, n) => {
            let r = Math.sin(e * 127.1 + n * 311.7 + t * 74.7) * 43758.5453;
            return r - Math.floor(r);
          },
          r = (e, t) => {
            let r = Math.floor(e),
              i = Math.floor(t),
              a = e - r,
              o = t - i,
              s = a * a * (3 - 2 * a),
              c = o * o * (3 - 2 * o),
              l = n(r, i) + (n(r + 1, i) - n(r, i)) * s;
            return (
              l + (n(r, i + 1) + (n(r + 1, i + 1) - n(r, i + 1)) * s - l) * c
            );
          },
          a = (e, t) => {
            let n = 0,
              i = 0.5,
              a = 1;
            for (let o = 0; o < 4; o++)
              (n += i * r(e * a, t * a)), (i *= 0.5), (a *= 2.03);
            return n / 0.94;
          },
          o = e >= 4;
        i(1 + e, (e, t, n, r) => {
          let i = o ? n * 1.2 : n * 2.2,
            s = o ? r * 6 : r * 2.2,
            c = a(i + 3.1, s + 1.7) * 1.6,
            l = a(i + 8.3, s + 4.2) * 1.6,
            u = a(i + c, s + l),
            d = a(i * 2.3 + 11, s * 2.3 + 5);
          return (
            (1 -
              N(
                0.2,
                1,
                (o ? Math.hypot(e * 0.85, t * 2.4) : Math.hypot(e, t)) +
                  (u - 0.5) * 0.7,
              )) *
            (0.28 + 0.72 * N(0.28, 0.75, u * 0.85 + d * 0.15))
          );
        });
      }
      return n.putImageData(r, 0, 0), (e = new O(t)), (e.colorSpace = g), e;
    };
  })(),
  qt = `
attribute vec3 aPos;
attribute float aSize;
attribute float aRot;
attribute vec3 aCol;
attribute float aAlpha;
attribute float aTile;
varying vec2 vUv;
varying vec3 vCol;
varying float vAlpha;
#include <fog_pars_vertex>
void main() {
  vec4 mvPosition = modelViewMatrix * vec4(aPos, 1.0);
  float c = cos(aRot);
  float s = sin(aRot);
  vec2 q = position.xy;
  mvPosition.xy += vec2(c * q.x - s * q.y, s * q.x + c * q.y) * aSize;
  gl_Position = projectionMatrix * mvPosition;
  vUv = (vec2(mod(aTile, 4.0), floor(aTile / 4.0)) + uv) / vec2(4.0, 2.0);
  vCol = aCol;
  // カメラのすぐ前の粒は薄くする（VR で頭が墨の雲に入っても、大きな板が画面いっぱいに何枚も重ならない）
  float d = -mvPosition.z;
  vAlpha = aAlpha * smoothstep(0.06, 0.06 + aSize * 0.9, d);
  #include <fog_vertex>
}`,
  Jt = `
uniform sampler2D map;
varying vec2 vUv;
varying vec3 vCol;
varying float vAlpha;
#include <common>
#include <fog_pars_fragment>
void main() {
  vec4 t = texture2D(map, vUv);
  float a = t.a * vAlpha;
  if (a < 0.003) discard;
  gl_FragColor = vec4(vCol * t.rgb, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`,
  Yt = 700,
  Xt = 300,
  P = {
    waterAmount: 2.75,
    waterSize: 3,
    waterSpread: 3,
    waterLife: 1.05,
    waterDark: 0.56,
    waterSpeed: 1.7,
    airInk: 1,
    airPower: 1,
    airSize: 1,
    airEvery: 3,
    stainSize: 1,
    stainDark: 1,
    stainLife: 30,
  };
({ ...P });
var Zt = (() => {
  let e = null;
  return () => {
    if (e) return e;
    let t = document.createElement(`canvas`);
    t.width = t.height = 128;
    let n = t.getContext(`2d`),
      r = 5,
      i = () => (r = (r * 16807) % 2147483647) / 2147483647,
      a = (e, t, r, i) => {
        let a = n.createRadialGradient(e, t, 0, e, t, r);
        a.addColorStop(0, `rgba(255,255,255,` + i + `)`),
          a.addColorStop(0.7, `rgba(255,255,255,` + i * 0.9 + `)`),
          a.addColorStop(1, `rgba(255,255,255,0)`),
          (n.fillStyle = a),
          n.beginPath(),
          n.arc(e, t, r, 0, Math.PI * 2),
          n.fill();
      };
    for (let e = 0; e < 9; e++)
      a(64 + (i() - 0.5) * 30, 64 + (i() - 0.5) * 30, 14 + i() * 16, 0.9);
    for (let e = 0; e < 14; e++) {
      let e = i() * Math.PI * 2,
        t = 34 + i() * 24;
      a(64 + Math.cos(e) * t, 64 + Math.sin(e) * t, 2 + i() * 4, 0.85);
    }
    return (e = new O(t)), e;
  };
})();
function Qt(e) {
  let t = new p(1, 1).rotateX(-Math.PI / 2),
    n = new T(new Float32Array(Xt), 1);
  n.setUsage(b), t.setAttribute(`aAlpha`, n);
  let i = new _({
    color: e
      ? new E().setRGB(0.32, 0.32, 0.31, g)
      : new E().setRGB(0.02, 0.018, 0.022, g),
    map: Zt(),
    transparent: !0,
    roughness: e ? 0.6 : 0.12,
    envMapIntensity: e ? 0.3 : 1,
    metalness: 0,
    depthWrite: !1,
    polygonOffset: !0,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  (i.onBeforeCompile = (e) => {
    (e.vertexShader =
      `attribute float aAlpha;
varying float vStainA;
` +
      e.vertexShader.replace(
        `#include <begin_vertex>`,
        `#include <begin_vertex>
vStainA = aAlpha;`,
      )),
      (e.fragmentShader =
        `varying float vStainA;
` +
        e.fragmentShader.replace(
          `#include <color_fragment>`,
          `#include <color_fragment>
diffuseColor.a *= vStainA;`,
        ));
  }),
    (i.customProgramCacheKey = () => `squid-stain`);
  let a = new r(t, i, Xt);
  return (
    a.instanceMatrix.setUsage(b),
    (a.count = 0),
    (a.frustumCulled = !1),
    (a.renderOrder = e ? 3 : 4),
    { mesh: a, alpha: n }
  );
}
function $t(e) {
  let t = (t, n) => {
      let r = Math.sin(t * 127.1 + n * 311.7 + e * 74.7) * 43758.5453;
      return r - Math.floor(r);
    },
    n = (e, n) => {
      let r = Math.floor(e),
        i = Math.floor(n),
        a = e - r,
        o = n - i,
        s = a * a * (3 - 2 * a),
        c = o * o * (3 - 2 * o),
        l = t(r, i) + (t(r + 1, i) - t(r, i)) * s;
      return l + (t(r, i + 1) + (t(r + 1, i + 1) - t(r, i + 1)) * s - l) * c;
    };
  return (e, t) => {
    let r = 0,
      i = 0.5,
      a = 1;
    for (let o = 0; o < 4; o++)
      (r += i * n(e * a, t * a)), (i *= 0.5), (a *= 2.03);
    return r / 0.94;
  };
}
var en = (() => {
    let e = null;
    return () => {
      if (e) return e;
      e = [];
      for (let t = 0; t < 4; t++) {
        let n = $t(5.1 + t * 13.7),
          r = document.createElement(`canvas`);
        r.width = r.height = 128;
        let i = r.getContext(`2d`),
          a = i.createImageData(128, 128);
        for (let e = 0; e < 128; e++)
          for (let t = 0; t < 128; t++) {
            let r = (t / 128) * 2 - 1,
              i = (e / 128) * 2 - 1,
              o = n((t / 128) * 3 + 1.3, (e / 128) * 3 + 7.1),
              s = n((t / 128) * 7 + 4.2, (e / 128) * 7 + 2.6),
              c =
                (1 - N(0.58, 0.72, Math.hypot(r, i) + (o - 0.5) * 1.1)) *
                (0.3 + 0.7 * N(0.35, 0.65, s * 0.6 + o * 0.4)),
              l = (e * 128 + t) * 4;
            (a.data[l] = 14),
              (a.data[l + 1] = 12),
              (a.data[l + 2] = 14),
              (a.data[l + 3] = Math.round(Math.max(0, Math.min(1, c)) * 255));
          }
        i.putImageData(a, 0, 0), e.push(r);
      }
      return e;
    };
  })(),
  tn = [
    [0, 0.7, 0.85],
    [0.15, 0.9, 0.4],
    [0.5, 1.05, 0.2],
    [1.5, 1.2, 0.1],
  ],
  nn = new o(0.055, 0.047, 0.055),
  rn = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,
  an = `
uniform sampler2D map;
uniform vec3 uInk;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  float a = texture2D(map, vUv).a * uOpacity;
  if (a < 0.004) discard;
  gl_FragColor = vec4(mix(vec3(1.0), uInk, a), 1.0);
}`,
  on = null,
  sn = class e {
    persist;
    maxTiles;
    floorY;
    static TILE = 2;
    static PX = 512;
    group = new f();
    tiles = new Map();
    splats = [];
    opacity = { value: 1 };
    upT = 0;
    fadeT = 0;
    clockLast = -1;
    time = 0;
    constructor(e = !1, t = e ? 9 : 4, n) {
      (this.persist = e),
        (this.maxTiles = t),
        (this.floorY = n),
        (this.group.name = `ink-floor`),
        en();
    }
    drop(e, t, n, r) {
      let i = Math.hypot(n, r);
      this.add(
        e,
        t * 2.4 * P.stainSize,
        i > 1e-4 ? Math.atan2(r, n) : Math.random() * Math.PI * 2,
        1 + Math.min(1.4, i * 0.6),
      );
      for (let i = 0, a = Math.floor(Math.random() * 3); i < a; i++) {
        let i = Math.atan2(r, n) + (Math.random() - 0.5) * 1.2,
          a = t * (2 + Math.random() * 3);
        this.add(
          e.clone().add(new o(Math.cos(i) * a, 0, Math.sin(i) * a)),
          t * (0.4 + Math.random() * 0.5) * P.stainSize,
          i,
          1,
        );
      }
    }
    pool(e, t) {
      this.add(
        e,
        t * P.stainSize,
        Math.random() * Math.PI * 2,
        1.1 + Math.random() * 0.4,
      );
    }
    add(e, t, n, r) {
      this.splats.push({
        x: e.x,
        z: e.z,
        y: e.y,
        r: t,
        ang: n,
        el: r,
        age: 0,
        k: Math.floor(Math.random() * 4),
        stage: 0,
      }),
        (this.fadeT = 0),
        (this.opacity.value = 1);
    }
    tile(t, n, r) {
      let i = t + `,` + n,
        a = this.tiles.get(i);
      if (a) return a;
      if (this.tiles.size >= this.maxTiles) {
        let e = ``,
          t = 1 / 0;
        for (let [n, r] of this.tiles) r.last < t && ((t = r.last), (e = n));
        this.removeTile(e);
      }
      let o = e.TILE,
        s = document.createElement(`canvas`);
      s.width = s.height = e.PX;
      let c = new O(s);
      c.anisotropy = 4;
      let l = new w({
        uniforms: {
          map: { value: c },
          uInk: { value: nn },
          uOpacity: this.opacity,
        },
        vertexShader: rn,
        fragmentShader: an,
        transparent: !0,
        depthWrite: !1,
        blending: 5,
        blendEquation: 100,
        blendSrc: 200,
        blendDst: 202,
        blendSrcAlpha: 200,
        blendDstAlpha: 201,
        polygonOffset: !0,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      });
      on ??= new p(o, o).rotateX(-Math.PI / 2);
      let d = new u(on, l);
      return (
        d.position.set(
          (t + 0.5) * o,
          this.floorY ? this.floorY() + 5e-4 : r + 6e-4,
          (n + 0.5) * o,
        ),
        (d.renderOrder = -1),
        (d.frustumCulled = !1),
        this.persist && (d.onBeforeRender = () => this.tick()),
        this.group.add(d),
        (a = {
          mesh: d,
          g: s.getContext(`2d`),
          tex: c,
          x0: t * o,
          z0: n * o,
          dirty: !1,
          last: this.time,
        }),
        this.tiles.set(i, a),
        a
      );
    }
    removeTile(e) {
      let t = this.tiles.get(e);
      t &&
        (this.tiles.delete(e),
        this.group.remove(t.mesh),
        t.tex.dispose(),
        t.mesh.material.dispose());
    }
    tick() {
      let e = performance.now() / 1e3,
        t = this.clockLast < 0 ? 0 : Math.min(0.1, e - this.clockLast);
      (this.clockLast = e), t > 0 && this.update(t);
    }
    update(t) {
      if (((this.time += t), this.splats.length === 0 && this.tiles.size === 0))
        return;
      let n = e.PX,
        r = e.TILE,
        i = en();
      for (let e = this.splats.length - 1; e >= 0; e--) {
        let a = this.splats[e];
        for (a.age += t; a.stage < tn.length && a.age >= tn[a.stage][0]; ) {
          let [, e, t] = tn[a.stage++],
            o = a.r * e,
            s = (o / r) * n,
            c = o * Math.max(1, a.el);
          for (
            let e = Math.floor((a.x - c) / r);
            e <= Math.floor((a.x + c) / r);
            e++
          )
            for (
              let o = Math.floor((a.z - c) / r);
              o <= Math.floor((a.z + c) / r);
              o++
            ) {
              let c = this.tile(e, o, a.y),
                l = c.g;
              l.save(),
                l.translate(((a.x - c.x0) / r) * n, ((a.z - c.z0) / r) * n),
                l.rotate(a.ang + a.stage * 0.4),
                l.scale(a.el, 1),
                (l.globalAlpha = Math.min(1, t * P.stainDark)),
                l.drawImage(i[(a.k + a.stage) % 4], -s, -s, 2 * s, 2 * s),
                l.restore(),
                (c.dirty = !0),
                (c.last = this.time);
            }
        }
        a.stage >= tn.length && this.splats.splice(e, 1);
      }
      if (!this.persist) {
        this.fadeT += t;
        let e = Math.max(1, P.stainLife);
        if (
          ((this.opacity.value = 1 - N(0.7, 1, this.fadeT / e)),
          this.fadeT >= e)
        ) {
          this.clear();
          return;
        }
      }
      if (((this.upT -= t), this.upT <= 0)) {
        let e = !1;
        for (let t of this.tiles.values())
          t.dirty && ((t.tex.needsUpdate = !0), (t.dirty = !1), (e = !0));
        e && (this.upT = 1 / 20);
      }
    }
    get tileCount() {
      return this.tiles.size;
    }
    clear() {
      for (let e of [...this.tiles.keys()]) this.removeTile(e);
      this.splats = [];
    }
    dispose() {
      this.clear(), this.group.removeFromParent();
    }
  },
  cn = class {
    group = new f();
    puffs = [];
    floorY = -1e9;
    hard = !1;
    stains = [];
    time = 0;
    mesh;
    geo;
    at;
    view = new C();
    ground;
    ownGround;
    wetStains = Qt(!0);
    constructor(e) {
      (this.ownGround = !e), (this.ground = e ?? new sn());
      let n = new x(),
        r = new p(1, 1);
      (n.index = r.index),
        n.setAttribute(`position`, r.attributes.position),
        n.setAttribute(`uv`, r.attributes.uv);
      let i = (e) => {
        let t = new T(new Float32Array(Yt * e), e);
        return t.setUsage(b), t;
      };
      this.at = {
        aPos: i(3),
        aSize: i(1),
        aRot: i(1),
        aCol: i(3),
        aAlpha: i(1),
        aTile: i(1),
      };
      for (let [e, t] of Object.entries(this.at)) n.setAttribute(e, t);
      (n.instanceCount = 0), (this.geo = n);
      let a = new w({
        uniforms: de.merge([t.fog, { map: { value: null } }]),
        vertexShader: qt,
        fragmentShader: Jt,
        transparent: !0,
        depthWrite: !1,
        fog: !0,
      });
      (a.uniforms.map.value = Kt()),
        (this.mesh = new u(n, a)),
        (this.mesh.frustumCulled = !1),
        (this.mesh.renderOrder = 5),
        (this.mesh.onBeforeRender = (e, t, n) =>
          this.view.copy(n.matrixWorldInverse)),
        this.group.add(this.mesh, this.wetStains.mesh),
        this.ownGround && this.group.add(this.ground.group);
    }
    ink(e, t, n, r) {
      let i = P,
        a = r < 0.5,
        o = Math.max(3, Math.round((a ? 30 : 42) * i.waterAmount)),
        s = t.clone().normalize();
      n *= i.waterSize;
      let c = (a ? 0.3 : 0.6) * i.waterSpeed,
        l = Math.random;
      for (let t = 0; t < o; t++) {
        let r = t / Math.max(1, o - 1),
          u = l(),
          d = u < (a ? 0.3 : 0.18),
          f = !d && u > (a ? 0.65 : 0.72),
          p = s
            .clone()
            .multiplyScalar(c * (0.12 + 0.88 * (1 - r)) * (0.75 + l() * 0.5)),
          m = (a ? 0.05 : 0.12) * (f ? 2 : 1);
        (p.x += (l() - 0.5) * m),
          (p.y += (l() - 0.5) * m),
          (p.z += (l() - 0.5) * m);
        let h = d
            ? [0.035, 0.026, 0.022]
            : f
              ? [0.17, 0.115, 0.075]
              : [0.09, 0.062, 0.045],
          _ = 0.75 + l() * 0.5,
          v = new E().setRGB(h[0] * _, h[1] * _, h[2] * _, g),
          y = Math.min(1, (d ? 0.78 : f || a ? 0.5 : 0.48) * i.waterDark),
          b = a
            ? n *
              (d ? 0.3 + l() * 0.15 : f ? 0.2 + l() * 0.15 : 0.35 + l() * 0.25)
            : n *
              (d ? 0.35 + l() * 0.15 : f ? 0.3 + l() * 0.2 : 0.45 + l() * 0.35),
          x = a ? (d ? 1.5 : f ? 3 : 2.2) : d ? 3 : f ? 6 : 5,
          S = (a ? 10 + l() * 5 : 7 + l() * 4) * (f ? 0.75 : 1) * i.waterLife,
          C = f
            ? Gt.streak + Math.floor(l() * 2)
            : Gt.ink + Math.floor(l() * 4),
          w = this.add(
            e,
            p,
            v,
            y,
            b,
            b * (1 + (x - 1) * i.waterSpread),
            S,
            0.01,
            2.4,
            C,
          );
        (w.age = -r * 0.3),
          (w.grow = a ? 1.8 : 2.6),
          (w.spin = (l() - 0.5) * (f ? 0.25 : 0.6)),
          (w.swirl = (a ? 0.035 : 0.07) * (0.6 + l() * 0.8)),
          (w.ph = l() * 100),
          (w.fadeIn = 0.06 + l() * 0.08),
          (w.fadeOut = a ? 0.45 : 0.3),
          (w.rot = l() * Math.PI * 2),
          w.p.addScaledVector(s, (l() - 0.3) * n * 0.15);
      }
    }
    squirt(e, t, n, r = 1) {
      let i = P;
      (e = e.clone()),
        (e.y = Math.max(e.y, this.floorY + 0.008)),
        n &&
          this.hard &&
          e.y < this.floorY + 0.03 &&
          this.ground.pool(
            new o(e.x, this.floorY, e.z).addScaledVector(t, 0.03),
            0.06,
          );
      for (let a = 0; a < 18; a++) {
        let a = n && Math.random() < 0.5 * i.airInk,
          o = t
            .clone()
            .multiplyScalar(
              (1.2 + Math.random() * 1.4) * r * i.airPower * (a ? 0.45 : 1),
            ),
          s = a ? 0.4 : 1;
        (o.x += (Math.random() - 0.5) * 0.35 * s),
          (o.y += (Math.random() - 0.5) * 0.3 * s),
          (o.z += (Math.random() - 0.5) * 0.35 * s);
        let c = a ? new E(0.04, 0.03, 0.04) : new E(0.85, 0.92, 1),
          l = (a ? i.airSize : 1) * (0.7 + Math.random() * 0.6),
          u = this.add(
            e,
            o,
            c,
            a ? 0.9 : 0.55,
            0.006 * l,
            0.012 * l,
            0.9,
            9.8,
            0.2,
          );
        u.stain = a ? `ink` : `wet`;
      }
    }
    splash(e, t = 1) {
      for (let n = 0; n < 26; n++) {
        let n = Math.random() * Math.PI * 2,
          r = new o(
            Math.cos(n) * 0.5,
            1.2 + Math.random() * 1.4,
            Math.sin(n) * 0.5,
          ).multiplyScalar(t);
        this.add(e, r, new E(0.88, 0.94, 1), 0.6, 0.008, 0.016, 0.8, 9.8, 0.3);
      }
    }
    sand(e, t) {
      for (let n = 0; n < 4; n++) {
        let n = new o(
          (Math.random() - 0.5) * 0.15,
          0.03 + Math.random() * 0.05,
          (Math.random() - 0.5) * 0.15,
        );
        this.add(
          e,
          n,
          new E().setRGB(0.72, 0.65, 0.5, g),
          0.5,
          t * 0.4,
          t * 1.6,
          2 + Math.random(),
          -0.02,
          1.5,
        );
      }
    }
    add(e, t, n, r, i, a, o, s, c, l = Gt.soft) {
      this.puffs.length >= Yt && this.puffs.shift();
      let u = {
        p: e.clone(),
        v: t,
        age: 0,
        life: o,
        size0: i,
        size1: a,
        grav: s,
        drag: c,
        alpha: r,
        floor: this.floorY,
        col: n,
        tile: l,
        rot: 0,
        size: i,
        a: 0,
        depth: 0,
      };
      return this.puffs.push(u), u;
    }
    update(e) {
      this.time += e;
      let t = P;
      for (let n = this.stains.length - 1; n >= 0; n--) {
        let r = this.stains[n];
        (r.age += e),
          r.age >= Math.max(1, t.stainLife) * (r.kind === `wet` ? 0.5 : 1) &&
            this.stains.splice(n, 1);
      }
      this.writeStains(),
        this.ownGround ? this.ground.update(e) : this.ground.tick();
      let n = this.time;
      for (let t = this.puffs.length - 1; t >= 0; t--) {
        let r = this.puffs[t];
        if (((r.age += e), r.age < 0)) continue;
        r.v.multiplyScalar(Math.exp(-r.drag * e)), (r.v.y -= r.grav * e);
        let i = r.p;
        if (r.swirl) {
          let t = r.swirl * e,
            a = r.ph ?? 0;
          (r.v.x += Math.sin(i.y * 17 + n * 0.7 + a) * t),
            (r.v.y += Math.sin(i.z * 15 + n * 0.9 + a * 1.3) * t * 0.5),
            (r.v.z += Math.sin(i.x * 19 + n * 0.8 + a * 0.7) * t);
        }
        if ((i.addScaledVector(r.v, e), i.y < r.floor)) {
          let e = r.v.x,
            t = r.v.z;
          (i.y = r.floor),
            r.v.set(0, 0, 0),
            r.stain &&
              this.hard &&
              (this.addStain(i, r.size1, e, t, r.stain),
              (r.stain = void 0),
              (r.age = r.life));
        }
        let a = r.age / r.life;
        (r.size =
          r.size0 + (r.size1 - r.size0) * (1 - Math.exp(-(r.grow ?? 4) * a))),
          r.spin && (r.rot += r.spin * e);
        let o = r.grow ? (r.size0 / r.size) ** 0.55 : 1;
        (r.a =
          r.alpha *
          o *
          N(0, r.fadeIn ?? 1e-4, r.age) *
          (1 - N(r.fadeOut ?? 0.5, 1, a))),
          a >= 1 && this.puffs.splice(t, 1);
      }
      this.upload();
    }
    upload() {
      let e = this.view.elements,
        t = [];
      for (let n of this.puffs)
        n.age < 0 ||
          n.a <= 0.002 ||
          ((n.depth = -(e[2] * n.p.x + e[6] * n.p.y + e[10] * n.p.z + e[14])),
          t.push(n));
      t.sort((e, t) => t.depth - e.depth);
      let n = this.at,
        r = n.aPos.array,
        i = n.aCol.array,
        a = n.aSize.array,
        o = n.aRot.array,
        s = n.aAlpha.array,
        c = n.aTile.array;
      if (
        (t.forEach((e, t) => {
          (r[t * 3] = e.p.x),
            (r[t * 3 + 1] = e.p.y),
            (r[t * 3 + 2] = e.p.z),
            (i[t * 3] = e.col.r),
            (i[t * 3 + 1] = e.col.g),
            (i[t * 3 + 2] = e.col.b),
            (a[t] = e.size),
            (o[t] = e.rot),
            (s[t] = e.a),
            (c[t] = e.tile);
        }),
        t.length > 0)
      )
        for (let e of Object.values(n))
          e.clearUpdateRanges(),
            e.addUpdateRange(0, t.length * e.itemSize),
            (e.needsUpdate = !0);
      (this.geo.instanceCount = t.length), (this.mesh.visible = t.length > 0);
    }
    clear() {
      (this.puffs = []), this.upload(), this.clearStains();
    }
    clearStains() {
      (this.stains = []),
        this.writeStains(),
        this.ownGround && this.ground.clear();
    }
    addStain(e, t, n, r, i) {
      if (i === `ink`) {
        this.ground.drop(e, t, n, r);
        return;
      }
      let a = P,
        s = i === `wet`,
        c = Math.hypot(n, r),
        l = t * 2.6 * (s ? 1.3 : a.stainSize) * (0.7 + Math.random() * 0.6),
        u = l * (1 + Math.min(1.6, c * 0.7)),
        d = new o(e.x, e.y + (s ? 4e-4 : 6e-4), e.z);
      c > 1e-4 && d.add(new o(n, 0, r).multiplyScalar(((u - l) * 0.4) / c)),
        this.stains.push({
          p: d,
          yaw: c > 1e-4 ? Math.atan2(-r, n) : Math.random() * Math.PI * 2,
          size: l,
          len: u,
          age: 0,
          kind: i,
        }),
        this.stains.filter((e) => e.kind === i).length > Xt &&
          this.stains.splice(
            this.stains.findIndex((e) => e.kind === i),
            1,
          );
    }
    sm = new C();
    sq = new pe();
    ss = new o();
    up = new o(0, 1, 0);
    writeStains() {
      let e = P,
        t = { ink: 0, wet: 0 },
        n = this.wetStains;
      for (let r of this.stains) {
        let i = t[r.kind]++,
          a = Math.max(1, e.stainLife) * (r.kind === `wet` ? 0.5 : 1),
          o = 0.55 + 0.45 * (1 - Math.exp(-r.age / 0.25));
        this.sq.setFromAxisAngle(this.up, r.yaw),
          this.ss.set(r.len * o, 1, r.size * o),
          n.mesh.setMatrixAt(i, this.sm.compose(r.p, this.sq, this.ss));
        let s = r.kind === `wet` ? 0.18 : Math.min(1, 0.85 * e.stainDark);
        n.alpha.setX(i, s * N(0, 0.05, r.age) * (1 - N(0.6, 1, r.age / a)));
      }
      let r = n.mesh.count;
      (n.mesh.count = t.wet),
        (n.mesh.visible = t.wet > 0),
        t.wet !== 0 &&
          (n.mesh.instanceMatrix.clearUpdateRanges(),
          n.mesh.instanceMatrix.addUpdateRange(0, Math.max(t.wet, r) * 16),
          (n.mesh.instanceMatrix.needsUpdate = !0),
          n.alpha.clearUpdateRanges(),
          n.alpha.addUpdateRange(0, Math.max(t.wet, r)),
          (n.alpha.needsUpdate = !0));
    }
    dispose() {
      (this.puffs = []),
        (this.stains = []),
        this.group.removeFromParent(),
        this.geo.dispose(),
        this.mesh.material.dispose(),
        this.ownGround && this.ground.dispose(),
        this.wetStains.mesh.geometry.dispose(),
        this.wetStains.mesh.material.dispose(),
        this.wetStains.mesh.dispose();
    }
  },
  ln = {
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
  un = class {
    sp;
    ml;
    look;
    form;
    root = new f();
    head = new f();
    pose = { ...wt };
    target = { ...wt };
    direct = new Set();
    tentTarget = new o();
    hold = null;
    ground = null;
    uniforms;
    pupilU = { value: 0.6 };
    time = 0;
    ep = null;
    epAge = 0;
    epLen = 0;
    epT = 2 + Math.random() * 8;
    finPhase = 0;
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
    funTip = new o();
    funDir = new o(0, 0, 1);
    funPrev = NaN;
    funLag = 0;
    funSeed = Math.random() * 10;
    gBody = new o();
    gHead = new o();
    meshes = [];
    parts = [];
    bodyMaterial;
    eyeMaterial;
    bodySegs = [];
    eyeSegs = [];
    mtx = new C();
    nmx = new be();
    mInv = new C();
    kW = new o();
    hh = { a: new o(), b: new o(), r: 0 };
    fv = { root: new o(), ahead: new o(), N: new o(), D: new o(), P: new o() };
    finPts = [];
    sa = {
      T: new o(),
      R: new o(),
      B: new o(),
      tmp: new o(),
      radial: new o(),
      axis: new o(),
      line: new o(),
      xAxis: new o(1, 0, 0),
      pinchDir: new o(),
      tipP: new o(),
      tipB: new o(),
    };
    st = {
      goal: new o(),
      rest: new o(),
      dir: new o(),
      tmp: new o(),
      radial: new o(),
      base: new o(),
      off: new o(),
      side: new o(),
      up: new o(0, 1, 0),
    };
    phiTab = null;
    every = 1;
    tick = 0;
    lag = 0;
    res;
    constructor(e, t = null, n = `full`) {
      let r = (this.res = ln[n]),
        { MS: i, MA: a, FU: s, FV: c, ARM_N: l, TENT_N: d, TUBE_M: p } = r,
        m = (this.sp = Ct[e]),
        h = (this.ml = m.ml);
      this.look = t;
      let g = (this.form = kt(m, t?.shape ?? null));
      (this.uniforms = Ft(m, t)),
        this.uniforms.uDashS.value.set(g.headLen / h, g.mlen / h);
      let _ = (this.bodyMaterial = It(this.uniforms, {
        side: 2,
        transparent: !0,
      }));
      _.forceSinglePass = !0;
      let v = _,
        y = _;
      n === `lite` && (this.uniforms.uClear.value = 0),
        (this.mantleGeo = zt(i, a + 1)),
        this.add(new u(this.mantleGeo, y), this.root);
      for (let e = 0; e < 2; e++) {
        let e = zt(s, c);
        this.finGeo.push(e);
        let t = new u(e, v);
        (t.renderOrder = 1), this.add(t, this.root);
      }
      if (g.spine > 0) {
        let e = new xe(0.008 * h, g.spine * 1.3, 8);
        e.rotateX(-Math.PI / 2), Bt(e);
        let t = new Float32Array(e.attributes.position.count * 4);
        for (let e = 3; e < t.length; e += 4) t[e] = M.spine;
        e.setAttribute(`aSkin`, new D(t, 4));
        let n = new u(e, _);
        n.position.set(0, 0, -g.mlen - g.spine * 0.45),
          n.updateMatrix(),
          this.add(n, this.root);
      }
      this.root.add(this.head),
        this.add(new u(this.headGeometry(), _), this.head),
        (this.eyeMaterial = Lt(m, t, this.pupilU, this.uniforms.uParts));
      for (let e of [1, -1]) {
        let t = new ee(g.eye.R, r.EYE[0], r.EYE[1]),
          n = t.attributes.position,
          i = new Float32Array(n.count * 4);
        for (let t = 0; t < n.count; t++)
          (i[t * 4] = n.getX(t)),
            (i[t * 4 + 1] = n.getY(t)),
            (i[t * 4 + 2] = n.getZ(t)),
            (i[t * 4 + 3] = e);
        t.setAttribute(`aEye`, new D(i, 4));
        let a = new u(t, this.eyeMaterial);
        a.position.set(e * g.eye.x, g.eye.y, g.eye.z),
          (a.rotation.order = `YXZ`),
          (a.userData.side = e),
          this.eyes.push(a),
          this.add(a, this.head);
      }
      let b = (e) =>
          Math.sin(e * 12.9898) * 43758.5453 -
          Math.floor(Math.sin(e * 12.9898) * 43758.5453),
        x = t?.shape.dorsal,
        S = g.strip,
        C = t?.shape.armTracks,
        w = (e, t) => {
          if (!C || !x) return null;
          let n = C.tracks
            .filter((t) => (t.y[0] - x.yc) * e > 0)
            .sort((e, t) => Math.abs(e.y[0] - x.yc) - Math.abs(t.y[0] - x.yc));
          return n.length ? n[Math.min(t, n.length - 1)] : null;
        },
        T = (e, t, n) => {
          if (!e || !C || !x) return [0, 0];
          let r = Ot(C.x, t),
            i = Ot(e.y, t) + Math.sin(n) * e.hw * 0.75 * (1 - 0.5 * t);
          return [r / x.w, 1 - i / x.h];
        };
      for (let e = 0; e < 4; e++)
        for (let t of [1, -1]) {
          let n = new Ut(l, p),
            r = w(t, e);
          S && n.setPhoto((e, t) => T(r, e, t));
          let i = new u(n.geo, _);
          (i.frustumCulled = !1), (i.renderOrder = 1), this.add(i, this.head);
          let a = Math.PI / 2 - t * (Math.PI / 8 + (e * Math.PI) / 4);
          this.arms.push({
            k: e,
            side: t,
            psi: a,
            len: g.arms[e],
            phase: b(e * 2 + (t > 0 ? 0 : 1)) * 6.28,
            tube: n,
            mesh: i,
            pts: Array.from({ length: l }, () => new o()),
          });
        }
      for (let e of [1, -1]) {
        let t = new Ut(d, p),
          n = w(e, 1);
        S && t.setPhoto((e, t) => T(n, Math.min(1, e * 0.9), t));
        let r = new u(t.geo, _);
        (r.frustumCulled = !1),
          (r.renderOrder = 1),
          this.add(r, this.head),
          this.tents.push({
            side: e,
            psi: Math.PI / 2 - Math.PI * 0.75 * e,
            tube: t,
            mesh: r,
            pts: Array.from({ length: d }, () => new o()),
            tip: new o(),
          });
      }
      (this.funnel = new f()),
        this.funnel.position.set(0, -g.hb(0.05) * 0.82, -0.02 * h);
      let E = (this.funnelLen = 0.12 * h),
        O = g.hw(0.05) * 0.34,
        k = new ve(O * 0.45, O, E, r.FUN, r.FUN > 8 ? 7 : 2, !0);
      k.rotateX(Math.PI / 2),
        k.translate(0, 0, E / 2),
        (this.funBase = {
          pos: k.attributes.position.array.slice(),
          nrm: k.attributes.normal.array.slice(),
        }),
        this.funTip.set(0, 0, E);
      let A = k.attributes.position,
        te = new Float32Array(A.count * 4);
      for (let e = 0; e < A.count; e++)
        (te[e * 4] = A.getZ(e) / h),
          (te[e * 4 + 1] = Math.atan2(A.getY(e), A.getX(e)) * 0.03),
          (te[e * 4 + 2] = -0.8),
          (te[e * 4 + 3] = M.funnel);
      if (
        (k.setAttribute(`aSkin`, new D(te, 4)),
        Bt(k),
        (this.funnelMesh = new u(k, y)),
        this.root.add(this.funnel),
        this.add(this.funnelMesh, this.funnel),
        (this.resting = !0),
        this.update(0),
        (this.resting = !1),
        t)
      ) {
        let e = m.heightFix;
        Vt(this.mantleGeo, t.shape, e);
        for (let n of this.finGeo) Vt(n, t.shape, e, void 0, !0);
        Vt(
          this.funnelMesh.geometry,
          t.shape,
          e,
          this.funnel.matrix.clone().multiply(this.funnelMesh.matrix),
        );
        let n = this.head.children[0];
        Vt(n.geometry, t.shape, e);
      }
      this.buildMerged(), this.update(0);
    }
    add(e, t) {
      t.add(e), (e.visible = !1), this.parts.push(e);
    }
    buildMerged() {
      let e = (e) => e.geometry.attributes.aSkin.getW(0),
        t = [0, 3, 4, 5, 6, 1, 2],
        n = this.parts
          .filter((e) => !e.geometry.attributes.aEye)
          .sort((n, r) => t[e(n)] - t[e(r)]),
        r = this.parts.filter((e) => e.geometry.attributes.aEye),
        a = this.form,
        s =
          a.mlen +
          a.spine * 1.3 +
          a.headLen +
          Math.max(this.armMax, this.tentReach) +
          0.02 * this.ml,
        c = (t, n, r, a) => {
          let c = [],
            l = 0;
          for (let n of t) {
            let t = n.geometry.attributes.position.count,
              i = r ? e(n) : -1;
            c.push({
              mesh: n,
              off: l,
              n: t,
              ident: i === M.mantle || i === M.fin,
              dyn:
                i === M.mantle ||
                i === M.fin ||
                i === M.arm ||
                i === M.tentacle,
            }),
              (l += t);
          }
          let d = new j();
          for (let e of n) {
            let n = t[0].geometry.attributes[e].itemSize,
              r = new Float32Array(l * n);
            for (let t of c)
              r.set(t.mesh.geometry.attributes[e].array, t.off * n);
            let i = new D(r, n);
            (e === `position` || e === `normal` || e === `aSkin`) &&
              i.setUsage(b),
              d.setAttribute(e, i);
          }
          let f = [];
          for (let e of c) {
            let t = e.mesh.geometry.index;
            for (let n = 0; n < t.count; n++) f.push(t.getX(n) + e.off);
          }
          d.setIndex(f), (d.boundingSphere = new i(new o(), s));
          let p = new u(d, a);
          return this.root.add(p), this.meshes.push(p), c;
        };
      (this.bodySegs = c(
        n,
        [`position`, `normal`, `aSkin`, `aUvT`, `aUvB`, `aUvS`, `aW`],
        !0,
        this.bodyMaterial,
      )),
        (this.eyeSegs = c(
          r,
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
        u = 1 - 0.45 * N(0.6, 1, e),
        d = this.resting ? 0 : 0.025 * a.breathe * Math.sin(this.breathPhase),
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
      return n.set(s * Math.cos(t), l * c, -e * i.mlen), n;
    }
    headGeometry() {
      let { HR: e, MA: t } = this.res,
        { form: n, ml: r } = this,
        i = zt(e + 1, t + 1, !0),
        a = i.attributes.position.array,
        o = i.attributes.aSkin.array,
        s = n.headLen;
      for (let i = 0; i <= e; i++) {
        let c = -0.15 + (1.15 * i) / e,
          l = i === e ? 0.05 : 1;
        for (let u = 0; u <= t; u++) {
          let d = Wt(u, t),
            f = Math.sin(d),
            p = (i * (t + 1) + u) * 3;
          (a[p] = n.hw(c) * l * Math.cos(d)),
            (a[p + 1] = (f >= 0 ? n.ht(c) : n.hb(c)) * l * f),
            (a[p + 2] = c * s + (i === e ? 0.01 * r : 0));
          let m = (i * (t + 1) + u) * 4;
          (o[m] = (-c * s) / r),
            (o[m + 1] = ((u / t) * Math.PI * 2 * n.hw(0.4)) / r),
            (o[m + 2] = f),
            (o[m + 3] = M.head);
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
    bendFunnel(e, t, n) {
      let r = this.funnelMesh.geometry,
        i = r.attributes.position.array,
        a = r.attributes.normal.array,
        { pos: o, nrm: c } = this.funBase,
        l = this.funnelLen,
        u = 0,
        d = 0,
        f = 1;
      if (!this.resting) {
        let t = 1 - N(0.25, 1.1, e);
        if (((f = 1 - 0.3 * t), n > 0)) {
          let t = Number.isNaN(this.funPrev) ? 0 : (e - this.funPrev) / n,
            r = s.clamp(t * 0.12, -0.6, 0.6);
          this.funLag += (r - this.funLag) * (1 - Math.exp(-6 * n));
        }
        this.funPrev = e;
        let r = this.time + this.funSeed;
        (u =
          0.65 * t +
          this.funLag +
          0.07 * Math.sin(r * 1.9) +
          0.035 * Math.sin(r * 4.3)),
          (d = 0.1 * Math.sin(r * 1.3) + 0.05 * Math.sin(r * 3.1 + 1));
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
      for (let e = 0; e < o.length; e += 3) {
        let n = Math.min(1, Math.max(0, o[e + 2] / l)),
          r = m(n, h),
          s = Math.cos(r),
          u = Math.sin(r),
          d = 1 + (t - 1) * (0.35 + 0.65 * n),
          f = o[e] * d,
          p = o[e + 1] * d;
        (i[e] = h.x + f), (i[e + 1] = h.y + p * s), (i[e + 2] = h.z - p * u);
        let g = c[e + 1],
          _ = c[e + 2];
        (a[e] = c[e]), (a[e + 1] = g * s + _ * u), (a[e + 2] = -g * u + _ * s);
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
        let i = Tt[t] ?? 4;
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
          : this.head.rotation.set(-n.headPitch, n.headYaw, 0, `YXZ`),
        this.head.updateMatrix(),
        this.head.updateMatrixWorld(!0),
        this.gHead
          .set(0, -1, 0)
          .transformDirection(this.mInv.copy(this.head.matrixWorld).invert()),
        this.buildMantle(),
        this.buildFins(),
        this.buildArms(),
        this.buildTentacles(),
        (this.pupilU.value = n.pupil);
      for (let e of this.eyes) {
        let t = e.userData.side;
        e.rotation.set(-n.eyePitch, t * (Math.PI / 2 - n.eyeYaw), 0),
          e.updateMatrix();
      }
      let i = this.resting ? wt.funnelAim : n.funnelAim;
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
              ((this.ep = null), (this.epT = 5 + Math.random() * 9)))
          : (this.epT -= e) <= 0 &&
            ((this.ep = Math.random() < 0.4 ? `brown` : `pale`),
            (this.epAge = 0),
            (this.epLen =
              this.ep === `brown`
                ? 2.5 + Math.random() * 2.5
                : 2.5 + Math.random() * 2)));
      let s = this.ep
          ? N(0, this.ep === `pale` ? 0.35 : 0.7, this.epAge) *
            (1 - N(this.epLen - 0.9, this.epLen, this.epAge))
          : 0,
        c = this.ep === `brown` ? s * o : 0,
        l = this.ep === `pale` ? s * o : 0;
      a.uDark.value =
        Math.max(n.dark, Math.min(0.9, n.dark + 0.55 * c)) * (1 - 0.6 * l);
      let u = Math.max(n.pale, 0.9 * l);
      a.uPale.value = u;
      let d = Math.max(n.cloud, t.id === `aori` ? 0.5 * c : 0);
      (d = Math.max(d, Math.min(0.5, d * 4))),
        t.id === `aori` &&
          !this.resting &&
          ((d = Math.max(d, 0.5 * Math.min(1, u * 3))),
          (d = Math.max(
            d,
            0.5 *
              N(-0.9, -0.6, Math.sin(this.time * 0.21 + this.funSeed * 1.7)),
          ))),
        (a.uCloud.value = d),
        (a.uFlicker.value = Math.max(n.flicker, 0.35 * c)),
        (a.uTime.value = this.time);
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
          let n = Wt(e, t);
          (l.cos[e] = Math.cos(n)), (l.sin[e] = Math.sin(n));
        }
      }
      let u = this.resting ? 0 : 0.025 * a.breathe * Math.sin(this.breathPhase),
        d = this.resting ? 0 : a.mantle,
        f = !this.resting && a.flat > 0 ? a.flat : 0,
        p = r.hw(0) * 0.97,
        m = r.ht(0) * 0.97,
        h = r.hb(0) * 0.97;
      for (let a = 0; a < e; a++) {
        let g = -0.035 + 1.035 * (1 - (1 - a / (e - 1)) ** 1.35),
          _ = Math.min(1, Math.max(0, g)),
          v = r.a(_),
          y = r.top(_),
          b = r.bot(_),
          x = (d + u) * (1 - 0.45 * N(0.6, 1, g)),
          S = g < 0 ? -g / 0.035 : 0,
          C = -g * r.mlen,
          w = (g * r.mlen + r.headLen) / i;
        for (let e = 0; e <= t; e++) {
          let r = l.sin[e],
            i = r > 0 ? 1 + (n.dorsalSqueeze - 1) * r : 1,
            u = v * (1 + x * i),
            d = (r >= 0 ? y : b) * (1 + x * (r > 0 ? i : 1));
          f > 0 && ((d *= 1 - 0.32 * f), (u *= 1 + 0.12 * f)),
            g < 0 && ((u += (p - u) * S), (d += ((r >= 0 ? m : h) - d) * S));
          let _ = (a * (t + 1) + e) * 3;
          (o[_] = u * l.cos[e]), (o[_ + 1] = d * r), (o[_ + 2] = C);
          let T = (a * (t + 1) + e) * 4;
          (s[T] = w),
            (s[T + 1] = (e / t) * c),
            (s[T + 2] = r),
            (s[T + 3] = M.mantle);
        }
      }
      (this.mantleGeo.attributes.position.needsUpdate = !0),
        (this.mantleGeo.attributes.aSkin.needsUpdate = !0),
        Ht(this.mantleGeo);
      let g = this.mantleGeo.attributes.normal.array;
      for (let n = 0; n < e; n++) {
        let e = n * (t + 1) * 3,
          r = (n * (t + 1) + t) * 3;
        for (let t = 0; t < 3; t++)
          g[e + t] = g[r + t] = (g[e + t] + g[r + t]) / 2;
      }
    }
    buildFins() {
      let { FU: e, FV: t } = this.res,
        { sp: n, form: r, ml: i, pose: a } = this,
        s = this.resting,
        { root: c, ahead: l, N: u, D: d, P: f } = this.fv,
        p = s ? 0 : n.finAmp * a.finAmp;
      for (let m = 0; m < 2; m++) {
        let h = m === 0 ? 1 : -1,
          g = (1 + Math.max(-1, Math.min(1, a.finDir + h * a.finTurn))) / 2,
          _ = this.finGeo[m],
          v = _.attributes.position.array,
          y = _.attributes.aSkin.array,
          b = h > 0 ? r.finAt : Math.PI - r.finAt;
        for (let o = 0; o < e; o++) {
          let m = o / (e - 1),
            _ = r.fin0 + (r.fin1 - r.fin0) * m;
          this.mantlePoint(_, b, c),
            this.mantlePoint(Math.min(1.02, _ + 0.01), b, l),
            u.set(-(l.z - c.z), 0, l.x - c.x).multiplyScalar(h),
            u.x * h < 0 && u.multiplyScalar(-1),
            u.lengthSq() < 1e-12 && u.set(h, 0, 0),
            u.normalize();
          let x = r.finW(m),
            S = Math.sin(Math.PI * Math.min(1, Math.max(0, m))) ** 0.5,
            C = 2 * Math.PI * n.finWaves * m,
            w =
              p *
              S *
              (g * Math.sin(this.finPhase - C) +
                (1 - g) * Math.sin(this.finPhase + C)),
            T = Math.max(0.02 * i, r.a(_)),
            E = s ? 0 : a.finLift,
            D = s ? 0 : a.finFold;
          f.copy(c);
          let O = 0;
          for (let e = 0; e < t; e++) {
            let n = e / (t - 1);
            if (e > 0) {
              let e = x / (t - 1);
              O += e;
              let r = E + w * (0.7 + 0.6 * n) - D * (0.35 + O / (T * 1.08));
              d.copy(u).multiplyScalar(Math.cos(r)),
                (d.y += Math.sin(r)),
                f.addScaledVector(d, e),
                !s &&
                  a.sag > 0 &&
                  f.addScaledVector(this.gBody, a.sag * e * 0.55 * n);
            }
            let c = (o * t + e) * 3;
            (v[c] = f.x), (v[c + 1] = f.y), (v[c + 2] = f.z);
            let l = (o * t + e) * 4;
            (y[l] = (_ * r.mlen + r.headLen) / i),
              (y[l + 1] = O / i),
              (y[l + 2] = 0.6),
              (y[l + 3] = M.fin);
          }
        }
        if (this.ground !== null && !s) {
          for (; this.finPts.length < v.length / 3; ) this.finPts.push(new o());
          let e = this.finPts;
          for (let t = 0; t < v.length; t += 3)
            e[t / 3].set(v[t], v[t + 1], v[t + 2]);
          this.keepAbove(e, this.root, 0.002),
            e.forEach((e, t) => e.toArray(v, t * 3));
        }
        (_.attributes.position.needsUpdate = !0),
          (_.attributes.aSkin.needsUpdate = !0),
          Ht(_);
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
        r = this.resting ? wt : this.pose,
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
        let { k: g, psi: C, len: w, phase: T, pts: E } = i;
        p.set(Math.cos(C), Math.sin(C), 0);
        let D = 1 / Math.sqrt((p.x / o) ** 2 + (p.y / s) ** 2),
          O = D * 0.33;
        E[0]
          .copy(p)
          .multiplyScalar(D - O * 0.95)
          .setZ(a);
        let ee =
            r.armIdle *
            (0.12 * Math.sin(b * 0.7 + T) + 0.08 * Math.sin(b * 1.9 + T * 2)),
          k = r.armSpread * (1 - r.armGather) - 0.06 * r.armGather + ee * 0.3;
        g === 0 && (k += r.armRaise);
        let A = g === 2 ? r.armFlare * r.armBundle * (1 - r.wrap) : 0;
        (k += A * 1.1),
          (k = Math.max(-0.5, Math.min(1.3, k * (1 - r.wrap) + r.wrap * 0.18))),
          l.set(0, 0, 1),
          l.applyAxisAngle(f.set(1, 0, 0), r.armPitch * (1 - 0.6 * r.wrap)),
          u.copy(p).addScaledVector(l, -p.dot(l)).normalize(),
          d.crossVectors(l, u);
        let te =
            (r.armCurl * (1 - r.armGather * 0.8) * (1 - r.wrap) +
              (g === 0 ? r.armRaise * 0.8 : 0) -
              r.wrap * 2.4 +
              ee) *
              (1 - r.armBundle) -
            A * 1.5,
          ne = r.armTip * (1 - r.wrap) - r.wrap * 1.8,
          j = w + c,
          re = j / (e - 1),
          ie = c / j,
          ae = (c + w * 0.25) / j,
          oe = 0;
        for (let t = 1; t < e; t++) {
          let n = t / (e - 1),
            i = Math.max(0, (n * j - c) / w),
            a = N(ie, ae, n),
            o = k * (a - oe);
          oe = a;
          let s =
              o +
              (te * (r.wrap > 0 ? N(0.15, 0.7, i) * 1.6 : 1) +
                ne * 2.2 * N(0.55, 1, i)) *
                (re / w),
            f =
              r.armWave *
              2.2 *
              Math.sin(Math.PI * 2 * (i * 0.9 - b * 0.55) + T) *
              i *
              (re / w);
          if ((dn(l, u, s), dn(l, d, f), r.armDroop > 0.001 && i > 0)) {
            m.crossVectors(l, this.gHead);
            let e = m.length();
            if (e > 1e-4) {
              let t = Math.min(
                Math.asin(Math.min(1, e)),
                r.armDroop * 2.4 * (re / w) * (0.4 + 0.6 * N(0, 0.5, i)),
              );
              m.multiplyScalar(1 / e),
                l.applyAxisAngle(m, t),
                u.applyAxisAngle(m, t);
            }
          }
          u.addScaledVector(l, -u.dot(l)).normalize(),
            d.crossVectors(l, u),
            E[t].copy(E[t - 1]).addScaledVector(l, re),
            r.sag > 0 && E[t].addScaledVector(this.gHead, r.sag * re * i * 0.9);
        }
        if (S > 0.001) {
          _.set(0, 0, a)
            .addScaledVector(x, j * 0.95)
            .addScaledVector(p, t.armR * 0.55);
          for (let t = 1; t < e; t++) {
            let n = t / (e - 1);
            h
              .lerpVectors(E[0], _, n)
              .addScaledVector(
                p,
                Math.sin(Math.PI * Math.min(1, n * 1.1)) * D * 0.28,
              ),
              E[t].lerp(h, S * N(0, 0.3, n));
          }
        }
        let se = r.armBundle * (1 - r.wrap) * (1 - A);
        if (se > 0.001) {
          v.set(0, 0, a).addScaledVector(x, j * 0.97);
          let n = D - O * 0.95;
          for (let r = 1; r < e; r++) {
            let i = r / (e - 1),
              o = Math.max(0, (i * j - c) / w),
              s =
                n + (t.armR * (1 - 0.82 * o ** 0.9) * 1.15 - n) * N(0, 0.3, i);
            h.set(0, 0, a).lerp(v, i).addScaledVector(p, s),
              E[r].lerp(h, se * N(0, 0.12, i));
          }
        }
        y && r.wrap > 0.01 && hn(E, y, t.armR * 0.7, r.wrap, re),
          this.keepAbove(E, this.head, t.armR * 0.8);
        let ce = t.armR * (g === 3 ? 1.1 : g === 0 ? 0.85 : 1);
        i.tube.set(
          E,
          (t) => {
            if (t === e - 1) return 0;
            let n = Math.max(0, ((t / (e - 1)) * j - c) / w);
            return (O + (ce - O) * N(0, 0.3, n)) * (1 - 0.82 * n ** 0.9);
          },
          () => 0.85,
          f.copy(p).multiplyScalar(-1),
          M.arm,
          n,
        );
      }
    }
    buildTentacles() {
      let { TENT_N: e } = this.res,
        { sp: t, form: n, ml: r } = this,
        i = this.resting ? wt : this.pose,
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
            .lerp(S.normalize(), N(0, 0.6, w))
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
              M.tentacle,
              r,
            ),
              (h.hidden = !0);
          }
          continue;
        }
        h.hidden = !1;
        let E = this.st.side.crossVectors(s, l).normalize();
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
          a.addScaledVector(E, o),
            i.sag > 0 && a.addScaledVector(this.gHead, i.sag * T * n * n * 0.5);
        }
        d && i.wrap > 0.01 && hn(h.pts, d, p, i.wrap, T / e),
          this.keepAbove(h.pts, this.head, p),
          h.tip.copy(h.pts[e - 1]);
        let D = 0.74;
        h.tube.set(
          h.pts,
          (t) => {
            let n = t / (e - 1);
            if (t === e - 1) return 0;
            let r = N(D, 0.82, n) * (1 - N(0.93, 1, n) * 0.6);
            return p + (m - p) * r;
          },
          (t) => 1 - 0.45 * N(D, 0.82, t / (e - 1)),
          c.copy(g).multiplyScalar(-1),
          M.tentacle,
          r,
        );
      }
    }
  };
function dn(e, t, n) {
  if (n === 0) return;
  let r = Math.cos(n),
    i = Math.sin(n),
    a = e.x * r + t.x * i,
    o = e.y * r + t.y * i,
    s = e.z * r + t.z * i;
  t.set(t.x * r - e.x * i, t.y * r - e.y * i, t.z * r - e.z * i),
    e.set(a, o, s);
}
var fn = new o(),
  pn = new o(),
  mn = new o();
function hn(e, t, n, r, i) {
  let a = fn.subVectors(t.b, t.a),
    o = a.lengthSq(),
    s = pn,
    c = mn,
    l = t.r + n;
  for (let n = 1; n < e.length; n++) {
    let u = e[n];
    c.subVectors(u, e[n - 1]);
    let d = c.length();
    d > 1e-6 && u.copy(e[n - 1]).addScaledVector(c, i / d);
    let f = Math.min(1, Math.max(0, c.subVectors(u, t.a).dot(a) / o));
    s.copy(t.a).addScaledVector(a, f), c.subVectors(u, s);
    let p = c.length(),
      m = r * N(l * 3.2, l, p),
      h = p < l ? l : p + (l - p) * m;
    p > 1e-6 && u.copy(s).addScaledVector(c, h / p);
  }
}
var F = (e, t, n) => Math.min(n, Math.max(t, e)),
  gn = 0.6,
  I = (e, t, n) => {
    let r = F((n - e) / (t - e), 0, 1);
    return r * r * (3 - 2 * r);
  },
  _n = (e, t, n) => {
    let r = t - e;
    for (; r > Math.PI; ) r -= Math.PI * 2;
    for (; r < -Math.PI; ) r += Math.PI * 2;
    return e + r * n;
  },
  vn = [
    {
      label: `外套膜：縮む −25% 〜 ふくらむ +10%`,
      dur: 4,
      set: (e, t) => (e.mantle = t < 0 ? t * 0.25 : t * 0.1),
    },
    {
      label: `ひれ：波をいっぱいに（ゆっくり）`,
      dur: 4,
      set: (e) => ((e.finAmp = 2.2), (e.finFreq = 0.35), (e.finDir = 1)),
    },
    {
      label: `ひれ：付け根から上下`,
      dur: 4,
      set: (e, t) => ((e.finAmp = 0), (e.finLift = t * 0.6)),
    },
    {
      label: `ひれ：たたむ（胴に巻く）`,
      dur: 4,
      set: (e, t) => ((e.finAmp = 0.1), (e.finFold = (t + 1) / 2)),
    },
    {
      label: `腕：開く 0 〜 1.1 rad`,
      dur: 4,
      set: (e, t) => (
        (e.armPinch = 0),
        (e.armSpread = ((t + 1) / 2) * 1.1),
        (e.armGather = 0),
        (e.armIdle = 0),
        (e.armCurl = 0),
        (e.armTip = 0)
      ),
    },
    {
      label: `腕：外へ反る 〜 内へ巻く`,
      dur: 4,
      set: (e, t) => (
        (e.armPinch = 0),
        (e.armSpread = 0.35),
        (e.armGather = 0),
        (e.armIdle = 0),
        (e.armCurl = t > 0 ? t * 1.5 : t * 2.6),
        (e.armTip = t > 0 ? t * 0.6 : t * 1.2)
      ),
    },
    {
      label: `腕：横に揺らす`,
      dur: 4,
      set: (e) => (
        (e.armPinch = 0),
        (e.armWave = 1),
        (e.armSpread = 0.25),
        (e.armGather = 0)
      ),
    },
    {
      label: `腕：I 腕を立てる`,
      dur: 4,
      set: (e, t) => ((e.armPinch = 0), (e.armRaise = ((t + 1) / 2) * 1.1)),
    },
    {
      label: `腕：束ねる（逃げるとき）`,
      dur: 3,
      set: (e, t) => (
        (e.armPinch = 0),
        (e.armGather = (t + 1) / 2),
        (e.armIdle = 0),
        (e.armPitch = 0),
        (e.armCurl = 0),
        (e.armTip = 0)
      ),
    },
    {
      label: `腕：下へ・上へ`,
      dur: 4,
      set: (e, t) => ((e.armPinch = 0), (e.armPitch = t * 0.6)),
    },
    {
      label: `腕：先をすぼめる（つぼみの形）`,
      dur: 4,
      set: (e, t) => ((e.armPinch = (t + 1) / 2), (e.armGather = 0.3)),
    },
    {
      label: `腕：だらんと垂らす`,
      dur: 4,
      set: (e, t) => (
        (e.armPinch = 0), (e.armDroop = (t + 1) / 2), (e.armGather = 0)
      ),
    },
    {
      label: `触腕：いっぱいに伸ばす（胴長の倍まで）`,
      dur: 4,
      set: (e, t) => (e.tentOut = (t + 1) / 2),
    },
    {
      label: `漏斗：前（腕の方）〜 後ろ（胴の下）`,
      dur: 4,
      set: (e, t) => ((e.funnelAim = ((t + 1) / 2) * 2.6), (e.funnelOpen = 1)),
    },
    {
      label: `頭：上下・左右`,
      dur: 4,
      set: (e, t, n) => (
        (e.headPitch = Math.sin(n * Math.PI * 4) * 0.25),
        (e.headYaw = Math.cos(n * Math.PI * 2) * 0.2)
      ),
    },
    {
      label: `目：見回す・瞳の開き`,
      dur: 4,
      set: (e, t, n) => (
        (e.eyeYaw = 0.15 + 0.5 * Math.sin(n * Math.PI * 4)),
        (e.eyePitch = 0.35 * Math.cos(n * Math.PI * 4)),
        (e.pupil = (t + 1) / 2)
      ),
    },
    {
      label: `色：濃く 〜 白く抜ける`,
      dur: 4,
      set: (e, t) => (
        (e.dark = t > 0 ? 0.25 + t * 0.75 : 0.25 * (1 + t)),
        (e.pale = t < 0 ? -t : 0)
      ),
    },
    {
      label: `色：流れる雲・ちらつき`,
      dur: 4,
      set: (e) => ((e.cloud = 1), (e.flicker = 1), (e.dark = 0.45)),
    },
  ],
  yn = class {
    squid;
    fx;
    egi;
    mode = `hover`;
    label = ``;
    home = new o();
    floorY = 0;
    yaw = 0;
    pitch = 0;
    roll = 0;
    vel = new o();
    anchor = new o();
    manual = { ...wt };
    holding = !1;
    inAir = !1;
    surfaceY = 0;
    showSurface = !1;
    egiShown = !1;
    t = 0;
    phase = ``;
    pt = 0;
    jetT = -1;
    jetStr = 0;
    jets = 0;
    nextLook = 0;
    lookYaw = 0.15;
    lookPitch = 0;
    circle = 0;
    tmp = new o();
    tmp2 = new o();
    fwd = new o();
    egiVel = new o();
    egiT = 0;
    constructor(e, t, n, r) {
      (this.squid = e),
        (this.fx = t),
        (this.egi = n),
        this.home.copy(r),
        this.anchor.copy(r).add(new o(0, 3, 6)),
        (this.surfaceY = r.y + 0.5),
        e.direct.add(`mantle`),
        e.direct.add(`tentOut`),
        this.reset();
    }
    get ml() {
      return this.squid.ml;
    }
    forward(e = this.fwd) {
      return e.set(
        Math.sin(this.yaw) * Math.cos(this.pitch),
        -Math.sin(this.pitch),
        Math.cos(this.yaw) * Math.cos(this.pitch),
      );
    }
    reset() {
      this.squid.root.position.copy(this.home),
        (this.yaw = 0),
        (this.pitch = 0),
        (this.roll = 0),
        this.vel.set(0, 0, 0),
        this.release(),
        this.fx.clear(),
        (this.circle = 0);
    }
    setMode(e) {
      let t = this.mode;
      (this.mode = e),
        (this.t = 0),
        (this.pt = 0),
        (this.phase = ``),
        (this.jets = 0),
        (this.jetT = -1);
      let n = this.squid;
      n.target.tentOut = 0;
      let r = (e) => e === `lifted` || e === `landed`,
        i = (e) => e === `hooked` || e === `surface` || e === `lifted`;
      (this.inAir = r(e)),
        (this.fx.hard = e === `landed`),
        (this.showSurface = e === `surface` || e === `lifted`),
        (r(t) ||
          t === `bury` ||
          (t === `surface` && e !== `lifted`) ||
          (i(t) && !i(e))) &&
          this.reset(),
        i(e) || this.release(),
        (e === `attack` || e === `follow` || e === `refuse`) && this.reset(),
        i(e) && !this.holding && this.grabNow(),
        (e === `attack` || e === `refuse`) && this.placeEgi(),
        e === `follow` && (this.placeEgi(0.7, 0.3), (this.egiT = 0)),
        e === `lifted` && ((this.pitch = -Math.PI / 2), (n.pose.sag = 1)),
        (n.ground =
          e === `landed`
            ? this.floorY
            : e === `rest` || e === `bury`
              ? this.floorY - (e === `bury` ? 0.03 : 0)
              : null),
        (this.egiShown =
          e === `attack` || e === `follow` || e === `refuse` || i(e)),
        (this.egi.obj.visible = this.egiShown);
    }
    release() {
      (this.holding = !1),
        (this.squid.hold = null),
        (this.squid.target.wrap = 0);
    }
    grabNow() {
      (this.holding = !0),
        this.setHold(),
        (this.squid.pose.wrap = this.squid.target.wrap = 1);
    }
    egiZ() {
      return this.squid.armBaseZ + this.egi.len * 0.5 - 0.004;
    }
    setHold() {
      let e = this.squid.armBaseZ;
      this.squid.hold = {
        a: new o(0, 0, e + 0.004),
        b: new o(0, 0, e + this.egi.len * 0.98),
        r: this.egi.r,
      };
    }
    placeEgi(e = 0.75, t = 0.1) {
      let n = this.forward(this.tmp);
      this.egi.obj.position
        .copy(this.squid.root.position)
        .addScaledVector(n, e)
        .add(new o(0.12, t, 0)),
        this.egi.obj.rotation.set(0.35, this.yaw + 1.2, 0, `YXZ`),
        this.egiVel.set(0, -0.025, 0);
    }
    inkyJet() {
      let e = Math.round(P.airEvery);
      return e > 0 && this.jets % e === 0;
    }
    spitInk() {
      let e = this.squid,
        t = new o(),
        n = new o();
      e.funnelOut(t, n),
        this.inAir
          ? (this.mode === `landed` && (n.y = Math.max(n.y, 0.45)),
            this.fx.squirt(t, n.normalize(), !0, 1))
          : (this.jet(0.8),
            this.fx.ink(
              t,
              n,
              e.ml * (e.sp.inkSpread > 0.5 ? 0.35 : 0.55),
              e.sp.inkSpread,
            ));
    }
    jet(e) {
      (this.jetT = 0), (this.jetStr = e), this.jets++;
    }
    updateJet(e) {
      let t = this.squid,
        n = this.jetStr * t.sp.jet;
      if (this.jetT < 0) return (t.target.mantle = 0), !1;
      let r = this.jetT;
      this.jetT += e;
      let i = this.jetT;
      if (i < 0.14)
        t.target.mantle = 0.09 * I(0, 0.14, i) * Math.min(1, n + 0.3);
      else if (i < 0.27) {
        if (
          ((t.target.mantle =
            0.09 * Math.min(1, n + 0.3) -
            (0.09 + 0.24 * Math.min(1.1, n)) * I(0.14, 0.24, i)),
          r < 0.14)
        ) {
          let e = this.tmp,
            r = this.tmp2;
          t.funnelOut(e, r), this.vel.addScaledVector(r, -2.4 * n);
        }
      } else
        i < 0.75
          ? (t.target.mantle =
              -(0.24 * Math.min(1.1, n)) * (1 - I(0.27, 0.75, i)))
          : ((t.target.mantle = 0), (this.jetT = -1));
      return this.jetT >= 0 && i < 0.3;
    }
    face(e, t, n, r = 0.7) {
      if (e.lengthSq() < 1e-8) return;
      let i = this.tmp2.copy(e).normalize(),
        a = Math.atan2(i.x, i.z),
        o = F(-Math.asin(F(i.y, -1, 1)), -r, r),
        s = 1 - Math.exp(-t * n);
      (this.yaw = _n(this.yaw, a, s)), (this.pitch += (o - this.pitch) * s);
    }
    level(e, t = 1.5) {
      (this.pitch += (0 - this.pitch) * (1 - Math.exp(-t * e))),
        (this.roll += (0 - this.roll) * (1 - Math.exp(-t * e)));
    }
    lookAt(e, t = 0.3) {
      let n = this.squid,
        r = this.tmp.copy(e);
      n.root.worldToLocal(r), (r.z -= n.armBaseZ * 0.4), r.normalize();
      let i = n.target;
      (i.eyeYaw = F(Math.atan2(r.z, Math.abs(r.x) + 1e-4), -0.4, 0.7)),
        (i.eyePitch = F(Math.asin(r.y), -0.4, 0.4)),
        (i.headYaw = F(Math.atan2(r.x, Math.max(0.05, r.z)) * t, -0.2, 0.2)),
        (i.headPitch = F(Math.asin(r.y) * t, -0.2, 0.2));
    }
    idleLook(e) {
      (this.nextLook -= e),
        this.nextLook < 0 &&
          ((this.nextLook = 0.8 + Math.random() * 2.2),
          (this.lookYaw = -0.1 + Math.random() * 0.6),
          (this.lookPitch = (Math.random() - 0.5) * 0.4));
      let t = this.squid.target;
      (t.eyeYaw = this.lookYaw),
        (t.eyePitch = this.lookPitch),
        (t.headYaw = 0),
        (t.headPitch = 0);
    }
    steer(e, t, n) {
      this.vel.lerp(e, 1 - Math.exp(-t * n));
    }
    update(e) {
      let t = this.squid,
        n = t.target;
      (this.t += e), (this.pt += e);
      let r = t.root.position,
        i = this.t;
      this.mode !== `manual` &&
        Object.assign(n, wt, {
          mantle: n.mantle,
          tentOut: n.tentOut,
          wrap: +!!this.holding,
        }),
        this.mode !== `manual` &&
          ![
            `hover`,
            `forward`,
            `backward`,
            `turn`,
            `follow`,
            `refuse`,
            `attack`,
          ].includes(this.mode) &&
          (n.armPinch = 0),
        t.sp.id === `kouika` &&
          ((n.dark = 0.45),
          (n.tentShow = 0),
          (n.armSpread = 0.06),
          (n.armGather = 0.35),
          (n.armPitch = 0.18));
      let a = 1.6,
        s = this.ml;
      switch (this.mode) {
        case `hover`: {
          let t = this.armPosture(i);
          this.label = `ひれを波打たせて、その場にとどまる（腕：` + t + `）`;
          let n = this.tmp
            .set(
              Math.sin(i * 0.31) * 0.04,
              Math.sin(i * 0.43) * 0.02,
              Math.cos(i * 0.27) * 0.03,
            )
            .add(this.home)
            .sub(r);
          this.steer(n.multiplyScalar(0.8), 2, e),
            this.level(e),
            (this.yaw = _n(
              this.yaw,
              Math.sin(i * 0.2) * 0.3,
              1 - Math.exp(-0.5 * e),
            )),
            this.idleLook(e);
          break;
        }
        case `forward`:
        case `backward`: {
          n.armPinch = 0.9;
          let a = this.mode === `backward`,
            s = (t.sp.id === `aori` ? 0.16 : 0.08) * (a ? 1.3 : 1),
            c = 0.7;
          this.circle += (s / c) * e;
          let l = this.circle,
            u = this.tmp
              .set(
                Math.sin(l) * c,
                Math.sin(l * 2) * 0.06,
                -Math.cos(l) * c + c,
              )
              .add(this.home),
            d = new o(Math.cos(l) * c, Math.cos(l * 2) * 0.12, Math.sin(l) * c)
              .normalize()
              .clone()
              .multiplyScalar(s)
              .add(u.sub(r).multiplyScalar(1.2));
          if (
            (this.steer(d, 3, e),
            this.face(a ? this.vel.clone().negate() : this.vel, 2.5, e),
            (this.roll = (a ? -1 : 1) * 0.12),
            this.idleLook(e),
            a)
          )
            (this.label = `ひれの波を後ろから前へ、弱いジェットを足して胴の先から進む`),
              (n.finDir = -1),
              (n.finAmp = 1.5),
              (n.finFreq = 1.3),
              (n.armGather = 0.85),
              (n.armSpread = 0),
              (n.armCurl = 0),
              (n.armTip = 0.1),
              (n.armPitch = 0.04),
              (n.armWave = 0.08),
              (n.funnelAim = 0.05),
              (n.funnelOpen = 0.6),
              this.pt > 1.4 && ((this.pt = 0), this.jet(0.25));
          else {
            (n.finDir = 1),
              (n.finAmp = 1.6),
              (n.finFreq = 1.25),
              (n.armGather = 0.55),
              (n.armPitch = 0.06),
              (n.funnelAim = 1.6);
            let e = i % 16,
              t = I(2, 3.5, e) * (1 - I(11, 12.5, e));
            (n.armBundle = gn * t),
              (n.armPinch *= 1 - t),
              (n.armPitch *= 1 - t),
              (n.armWave *= 1 - t),
              (this.label =
                `ひれの波を前から後ろへ流して、腕の方へ進む` +
                (t > 0.5 ? `（腕：根元から束ねる）` : ``));
          }
          break;
        }
        case `escape`: {
          let o = t.sp;
          if (i < 2.4) {
            if (
              ((this.label =
                i < 0.15
                  ? `驚いて白く抜ける`
                  : i < 0.4
                    ? `墨を吐いて、ひれをたたみ、一気に縮んで噴く`
                    : `胴の先から飛ぶように離れる`),
              (n.pale = 1),
              (n.dark = 0),
              (n.pupil = 1),
              (n.eyeYaw = 0.5),
              (n.finFold = +(i > 0.1)),
              (n.finAmp = 0.15),
              (n.armGather = 1),
              (n.armSpread = 0),
              (n.armCurl = 0),
              (n.armTip = 0),
              (n.armPitch = 0),
              (n.armIdle = 0),
              (n.armWave = 0),
              (n.funnelAim = 0),
              (n.funnelOpen = 1),
              this.jets === 0 && i > 0.12)
            ) {
              this.jet(1);
              let e = this.tmp,
                n = this.tmp2;
              t.funnelOut(e, n),
                this.fx.ink(
                  e,
                  n,
                  s * (o.inkSpread > 0.5 ? 0.35 : 0.55),
                  o.inkSpread,
                );
            } else
              this.jets === 1 && i > 0.85
                ? this.jet(0.75)
                : this.jets === 2 && i > 1.55 && this.jet(0.55);
            this.level(e, 0.6), (a = 1.3);
          } else {
            (this.label = `向きを変えて、ひれで戻る`), (n.dark = 0.35);
            let t = this.tmp.copy(this.home).sub(r),
              a = t.length();
            this.face(t, 1.6, e),
              (n.finDir = 1),
              (n.finAmp = 1.5),
              (n.finFreq = 1.2),
              (n.armGather = 0.5),
              this.steer(
                t
                  .normalize()
                  .multiplyScalar(Math.min(0.15, a * 0.6) * I(2.4, 3.6, i)),
                2,
                e,
              ),
              a < 0.06 && i > 4 && this.setMode(`hover`);
          }
          break;
        }
        case `attack`:
          a = this.updateAttack(e);
          break;
        case `hooked`: {
          this.label = `糸に引かれ、胴の先の方へジェットで何度も逆らう`;
          let c = this.tmp.copy(this.anchor).sub(r).normalize();
          if (
            (this.face(c, 3, e),
            this.steer(c.clone().multiplyScalar(0.22), 1.2, e),
            (n.finDir = -1),
            (n.finAmp = 1.8),
            (n.finFreq = 1.7),
            (n.funnelAim = 0),
            (n.funnelOpen = 1),
            (n.dark = 0.55 + 0.4 * Math.sin(i * 3.1)),
            (n.flicker = 1),
            (n.cloud = t.sp.id === `aori` ? 0.5 : 0),
            (n.pupil = 1),
            (n.eyeYaw = 0.4),
            this.pt > 0.85 &&
              ((this.pt = 0), this.jet(0.8), this.jets % 4 == 3))
          ) {
            let e = this.tmp2,
              n = new o();
            t.funnelOut(e, n),
              this.fx.ink(e.clone(), n, s * 0.3, t.sp.inkSpread);
          }
          r.distanceTo(this.home) > 1.1 &&
            (r.copy(this.home).addScaledVector(c, -0.3), this.vel.set(0, 0, 0)),
            (a = 1);
          break;
        }
        case `lifted`:
          this.updateLifted(e);
          break;
        case `rest`: {
          let i = t.sp.id === `kouika`;
          this.label = i
            ? `砂の上に腕を下ろして座り、ひれのふちだけ波打たせる`
            : `海底近くで止まる（アオリは座らない）`;
          let a = this.floorY + (i ? t.bellyDepth * 0.95 : 0.12);
          this.steer(
            this.tmp
              .set(this.home.x - r.x, a - r.y, this.home.z - r.z)
              .multiplyScalar(2.5),
            3,
            e,
          ),
            this.level(e),
            this.idleLook(e),
            (n.finAmp = i ? 0.3 : 0.45),
            (n.finFreq = i ? 1.3 : 0.8),
            (n.finDir = 1),
            (n.breathe = 0.7),
            i &&
              ((n.armPitch = 0.38),
              (n.armSpread = 0.16),
              (n.armCurl = 0.4),
              (n.armTip = 0.2),
              (n.armGather = 0.15),
              (n.armIdle = 0.3),
              (n.dark = 0.6),
              (n.finLift = 0.05));
          break;
        }
        case `turn`: {
          n.armPinch = 0.75;
          let t = (Math.floor(i / 3.2) % 2 ? -1 : 1) * Math.PI * 0.5,
            a = _n(this.yaw, t, 1) - this.yaw;
          this.label = `その場で向きを変える（左右のひれで波を逆に流す。目と頭が先に回る）`;
          let o = F(a * 1.4, -0.9, 0.9);
          (this.yaw += o * e),
            (n.finTurn = F(a * 1.5, -0.9, 0.9)),
            (n.finAmp = 1.2 + 0.5 * Math.min(1, Math.abs(a))),
            (n.finFreq = 1.2),
            (n.headYaw = F(a * 0.25, -0.2, 0.2)),
            (n.eyeYaw = 0.35),
            (n.armWave = 0.25),
            this.steer(
              this.tmp.copy(this.home).sub(r).multiplyScalar(0.8),
              2,
              e,
            ),
            this.level(e);
          break;
        }
        case `follow`:
          a = this.updateFollow(e);
          break;
        case `refuse`:
          a = this.updateRefuse(e);
          break;
        case `surface`:
          a = this.updateSurface(e);
          break;
        case `landed`:
          this.updateLanded(e);
          break;
        case `bury`:
          a = this.updateBury(e);
          break;
        case `range`: {
          let a = i % vn.reduce((e, t) => e + t.dur, 0),
            o = 0;
          for (; a > vn[o].dur; ) a -= vn[o++].dur;
          let c = vn[o],
            l = a / c.dur,
            u = Math.sin(l * Math.PI * 2);
          (n.armIdle = 0.2),
            (n.finAmp = 0.2),
            (n.breathe = 0),
            (n.mantle = 0),
            (n.tentOut = 0),
            c.set(n, u, l, t),
            (this.label = `${o + 1}/${vn.length} ${c.label}`),
            t.tentTarget.set(0, -0.05 * s, t.armBaseZ + t.tentReach * 1.1),
            this.steer(this.tmp.copy(this.home).sub(r).multiplyScalar(2), 4, e),
            this.level(e, 3),
            (this.yaw = _n(this.yaw, 0, 1 - Math.exp(-3 * e)));
          break;
        }
        case `manual`:
          (this.label = `つまみで部品を動かす`),
            Object.assign(n, this.manual),
            t.tentTarget.set(0, -0.05 * s, t.armBaseZ + t.tentReach * 1.1),
            this.steer(this.tmp.copy(this.home).sub(r).multiplyScalar(2), 4, e),
            this.level(e, 3),
            (this.yaw = _n(this.yaw, 0, 1 - Math.exp(-3 * e)));
      }
      if (
        (this.mode !== `range` &&
          this.mode !== `manual` &&
          this.mode !== `lifted` &&
          this.mode !== `landed` &&
          this.updateJet(e),
        this.mode !== `lifted` &&
          this.mode !== `landed` &&
          (this.vel.multiplyScalar(
            Math.exp(-a * e * (this.jetT >= 0 ? 0.5 : 1)),
          ),
          r.addScaledVector(this.vel, e),
          this.mode !== `bury` && (r.y = Math.max(this.floorY + 0.03, r.y))),
        t.root.rotation.set(this.pitch, this.yaw, this.roll, `YXZ`),
        t.root.updateMatrixWorld(!0),
        this.holding)
      ) {
        let e = this.egi.obj;
        e.position.set(0, 0, this.egiZ()).applyMatrix4(t.root.matrixWorld),
          e.quaternion.copy(t.root.quaternion);
      }
    }
    updateAttack(e) {
      let t = this.squid,
        n = t.target,
        r = this.ml,
        i = t.sp.id === `kouika`,
        a = this.egi.obj,
        s = t.root.position,
        c = (e) => {
          (this.phase = e), (this.pt = 0);
        };
      this.phase || c(`notice`),
        (this.phase === `notice` ||
          this.phase === `approach` ||
          this.phase === `aim`) &&
          ((this.egiVel.y = -0.02),
          a.position.addScaledVector(this.egiVel, e),
          (a.position.x += Math.sin(this.t * 1.7) * 0.01 * e),
          (a.position.y = Math.max(this.floorY + 0.15, a.position.y)));
      let l = new o().subVectors(a.position, s),
        u = t.armBaseZ + t.armMax * 0.85 + (i ? 0.35 : 0.55) * r;
      switch (((n.armIdle = 0.5), this.phase)) {
        case `notice`:
          (this.label =
            `気づく：目と頭をエギへ、色が濃くなる` +
            (i ? `、I 腕を立てる` : ``)),
            this.face(l, 2.2, e),
            this.lookAt(a.position),
            this.steer(new o(), 3, e),
            (n.pupil = 1),
            (n.dark = i ? 0.6 : 0.5),
            (n.armRaise = i ? 0.75 : 0),
            (n.cloud = i ? 0 : 0.35),
            (n.armBundle = gn),
            this.pt > 0.9 && c(`approach`);
          break;
        case `approach`: {
          (this.label = `腕から近寄る（ひれで、ゆっくり）`),
            this.face(l, 3, e),
            this.lookAt(a.position);
          let t = l.length(),
            r = l
              .clone()
              .normalize()
              .multiplyScalar(F((t - u) * 1.5, -0.05, i ? 0.13 : 0.22));
          this.steer(r, 2.5, e),
            (n.finDir = 1),
            (n.finAmp = 1.5),
            (n.finFreq = 1.1),
            (n.armGather = 0.7),
            (n.armSpread = 0.04),
            (n.armPitch = 0),
            (n.armCurl = 0),
            (n.armTip = 0.1),
            (n.armWave = 0.3),
            (n.armRaise = i ? 0.6 : 0),
            (n.dark = i ? 0.65 : 0.6),
            (n.cloud = i ? 0 : 0.4),
            (n.pupil = 1),
            (n.armBundle = gn),
            (n.armWave = 0.15),
            (Math.abs(t - u) < 0.025 || this.pt > 8) && c(`aim`);
          break;
        }
        case `aim`: {
          (n.armPinch = 0.35),
            (this.label = `止まって間をはかる（腕先が揺れる）`),
            this.face(l, 4, e),
            this.lookAt(a.position, 0.5);
          let t = l.length();
          this.steer(
            l
              .clone()
              .normalize()
              .multiplyScalar((t - u) * 1.5),
            3,
            e,
          ),
            (n.finAmp = 1.2),
            (n.finDir = 1),
            (n.armGather = 0.75),
            (n.armSpread = 0.02),
            (n.armPitch = -0.02),
            (n.armCurl = 0),
            (n.armWave = 0.55),
            (n.armRaise = i ? 0.4 : 0),
            (n.dark = 0.75),
            (n.flicker = 0.4),
            (n.pupil = 1),
            (n.armBundle = gn),
            (n.armWave = 0.3),
            this.pt > 0.7 && c(`strike`);
          break;
        }
        case `strike`: {
          (n.armPinch = 0),
            (this.label = `触腕を一瞬で伸ばす（本物は 20〜40 ms。スローで見る）`);
          let r = i ? 0.045 : 0.035;
          (n.tentOut = I(0, r, this.pt)),
            t.tentTarget.copy(a.position),
            t.root.worldToLocal(t.tentTarget),
            this.lookAt(a.position, 0.5),
            (n.armGather = 0),
            (n.armSpread = 0.4),
            (n.armCurl = -0.2),
            (n.armPitch = -0.05),
            (n.dark = 0.85),
            (n.pupil = 1),
            this.pt < e * 1.5 && this.vel.addScaledVector(this.forward(), 0.2),
            this.pt > r && c(`grab`);
          break;
        }
        case `grab`:
          (n.armPinch = 0),
            (this.label = `掌部でつかむ`),
            (n.tentOut = 1),
            (n.armGather = 0),
            (n.armSpread = 0.45),
            (n.armCurl = -0.3),
            (n.dark = 0.9),
            this.lookAt(a.position, 0.5),
            t.tentTarget.copy(a.position),
            t.root.worldToLocal(t.tentTarget),
            this.pt > 0.06 && c(`pull`);
          break;
        case `pull`: {
          (n.armPinch = 0), (this.label = `触腕を縮めて、腕の所まで引き寄せる`);
          let r = I(0, 0.38, this.pt);
          (n.tentOut = 1 - r),
            (n.armGather = 0),
            (n.armSpread = 0.45 * (1 - r) + 0.25 * r),
            (n.armCurl = -0.3),
            (n.dark = 0.9),
            (n.flicker = 0.6);
          let i = new o(0, 0, this.egiZ()),
            s = t.clubCenter(new o());
          t.tentTarget.lerp(i, 1 - Math.exp(-e * 6));
          let l = s.clone().lerp(i, r * r);
          a.position.copy(l.applyMatrix4(t.root.matrixWorld)),
            a.quaternion.slerp(t.root.quaternion, 1 - Math.exp(-e * 8)),
            this.steer(new o(), 3, e),
            this.pt > 0.4 && ((this.holding = !0), this.setHold(), c(`hold`));
          break;
        }
        case `hold`:
          (n.armPinch = 0),
            (this.label = `8 本の腕で抱く（色がちらちら変わる）`),
            (n.wrap = 1),
            (n.tentOut = 0),
            (n.dark = 0.75 + 0.15 * Math.sin(this.t * 2)),
            (n.flicker = 1),
            (n.cloud = i ? 0 : 0.5),
            (n.finAmp = 1.3),
            (n.finFreq = 1.2),
            (n.pupil = 0.9),
            (n.eyeYaw = 0.45),
            this.steer(new o(Math.sin(this.t) * 0.02, 0, 0), 2, e),
            this.level(e, 0.8);
      }
      return 1.6;
    }
    updateFollow(e) {
      let t = this.squid,
        n = t.target,
        r = this.egi.obj,
        i = t.root.position,
        a = t.sp.id === `kouika`;
      this.egiT += e;
      let s = this.egiT % 3.6,
        c = s < 0.35;
      c
        ? (this.egiVel.set(
            Math.sin(this.egiT * 0.7) * 0.12,
            1.15 * (1 - s / 0.35),
            0,
          ),
          (r.rotation.x += (-0.7 - r.rotation.x) * (1 - Math.exp(-12 * e))))
        : (this.egiVel.lerp(
            this.tmp.set(Math.sin(this.t * 1.3) * 0.04, -0.09, 0),
            1 - Math.exp(-3 * e),
          ),
          (r.rotation.x += (0.4 - r.rotation.x) * (1 - Math.exp(-2 * e)))),
        r.position.addScaledVector(this.egiVel, e),
        (r.position.x +=
          (this.home.x + 0.15 - r.position.x) * (1 - Math.exp(-0.3 * e))),
        (r.position.z +=
          (this.home.z + 0.4 - r.position.z) * (1 - Math.exp(-0.3 * e))),
        (r.position.y = F(
          r.position.y,
          this.floorY + 0.25,
          this.surfaceY - 0.15,
        ));
      let l = new o().subVectors(r.position, i),
        u = l.clone().setY(0);
      u.lengthSq() < 1e-6 && u.set(0, 0, 1), u.normalize();
      let d = (a ? 0.38 : 0.55) + this.armReach() * 0.5,
        f = r.position
          .clone()
          .addScaledVector(u, -d)
          .add(new o(0, -0.12, 0))
          .sub(i);
      return (
        this.steer(
          f
            .clone()
            .multiplyScalar(1.4)
            .clampLength(0, a ? 0.18 : 0.32),
          2.5,
          e,
        ),
        this.face(l, 3, e),
        this.lookAt(r.position, 0.45),
        (this.label = c
          ? `エギが跳ねる：目で追い、間を保ってついていく`
          : `エギが沈む：後ろ下から間合いを詰める`),
        c && s < e * 1.5 && l.length() > d + 0.25
          ? ((n.funnelAim = 2.4), this.jet(0.45))
          : (n.funnelAim = this.jetT >= 0 ? 2.4 : 1.4),
        (n.finDir = 1),
        (n.finAmp = 1.5),
        (n.finFreq = 1.25),
        (n.armGather = 0.6),
        (n.armSpread = 0.05),
        (n.armPitch = 0.02),
        (n.armWave = 0.35),
        (n.armRaise = a ? 0.35 : 0),
        (n.armBundle = gn),
        (n.armPinch = 0.3),
        (n.armWave = 0.15),
        (n.dark = (a ? 0.55 : 0.45) + 0.12 * Math.sin(this.t * 1.7)),
        (n.cloud = a ? 0 : 0.3),
        (n.pupil = 0.95),
        1.6
      );
    }
    airFins(e, t) {
      let n = this.squid.target,
        r =
          I(
            0.15,
            0.7,
            Math.sin(e * 0.55) * 0.6 + Math.sin(e * 0.23 + 1.3) * 0.5,
          ) * I(3, 6, this.t);
      return (
        (n.finAmp = wt.finAmp * (1 - 0.45 * r)),
        (n.finFreq = wt.finFreq * (1 - 0.2 * r)),
        (n.finDir = wt.finDir),
        (n.finFold = t * r),
        r > 0.5 ? `（ひれ：弱めている）` : `（ひれ：ホバリングと同じ波）`
      );
    }
    armPosture(e) {
      let t = this.squid.target,
        n = e % 22;
      return n < 10
        ? ((t.armPinch = 1),
          (t.armDroop = 0),
          (t.armGather = 0.3),
          (t.armWave = 0.08),
          `先をすぼめる`)
        : n < 17
          ? ((t.armPinch = 0.12),
            (t.armDroop = 0.85),
            (t.armPitch = 0.25),
            (t.armGather = 0),
            (t.armSpread = 0.1),
            (t.armCurl = 0),
            (t.armTip = 0.15),
            (t.armWave = 0.12),
            `だらんと垂らす`)
          : ((t.armPinch = 0.45), (t.armDroop = 0.2), `少しゆるめる`);
    }
    armReach() {
      return this.squid.armBaseZ + this.squid.armMax;
    }
    updateRefuse(e) {
      let t = this.squid,
        n = t.target,
        r = this.egi.obj,
        i = t.root.position,
        a = t.sp.id === `kouika`,
        s = (e) => {
          (this.phase = e), (this.pt = 0);
        };
      this.phase || s(`approach`);
      let c = new o().subVectors(r.position, i),
        l = c.length(),
        u = this.armReach() + (a ? 0.3 : 0.45) * this.ml + 0.1;
      switch (this.phase) {
        case `approach`:
          (this.label = `腕からエギへ寄る`),
            this.face(c, 3, e),
            this.lookAt(r.position),
            this.steer(
              c
                .clone()
                .normalize()
                .multiplyScalar(F((l - u) * 1.5, -0.05, a ? 0.13 : 0.2)),
              2.5,
              e,
            ),
            (n.finDir = 1),
            (n.finAmp = 1.5),
            (n.armGather = 0.6),
            (n.armWave = 0.15),
            (n.armBundle = gn),
            (n.dark = 0.5),
            (n.pupil = 1),
            (Math.abs(l - u) < 0.03 || this.pt > 7) && s(`doubt`);
          break;
        case `doubt`: {
          (this.label = `止まって迷う（色が白と濃いのを行き来する）`),
            (n.armPinch = 0.3),
            this.lookAt(r.position, 0.5),
            this.steer(new o(), 3, e);
          let t = Math.sin(this.pt * 7);
          (n.dark = 0.45 + 0.3 * t),
            (n.pale = Math.max(0, -t) * 0.5),
            (n.cloud = a ? 0 : 0.8),
            (n.armWave = 0.55),
            (n.armGather = 0.45),
            (n.finDir = 1),
            (n.finAmp = 1.2),
            this.pt > 1.4 && s(`back`);
          break;
        }
        case `back`:
          (this.label = `ひれの波を逆にして、後ろへ下がる`),
            this.lookAt(r.position, 0.4),
            this.steer(
              this.forward(this.tmp).clone().multiplyScalar(-0.14),
              2.5,
              e,
            ),
            (n.finDir = -1),
            (n.finAmp = 1.5),
            (n.funnelAim = 0),
            (n.armGather = 0.8),
            (n.dark = 0.3),
            (n.pale = 0.2),
            this.pt < e * 1.5 && this.jet(0.3),
            this.pt > 1.3 && s(`leave`);
          break;
        case `leave`: {
          this.label = `向きを変えて離れていく（見切った）`;
          let t = c.clone().setY(0).negate().normalize();
          this.face(t, 2, e),
            this.steer(
              this.forward(this.tmp)
                .clone()
                .multiplyScalar(a ? 0.08 : 0.14),
              2,
              e,
            ),
            (n.finDir = 1),
            (n.finAmp = 1.5),
            (n.dark = 0.25),
            this.idleLook(e),
            this.pt > 3 && (this.reset(), this.placeEgi(), s(`approach`));
          break;
        }
      }
      return 1.6;
    }
    updateSurface(e) {
      let t = this.squid,
        n = t.target,
        r = t.root.position,
        i = (e) => {
          (this.phase = e), (this.pt = 0);
        };
      this.phase || i(`up`);
      let a = new o(this.home.x + 0.1, this.surfaceY, this.home.z + 0.15),
        s = new o(0, 0, this.egiZ() + this.egi.len * 0.5).applyMatrix4(
          t.root.matrixWorld,
        );
      if (
        ((n.flicker = 1),
        (n.pupil = 1),
        (n.eyeYaw = 0.35),
        (n.funnelAim = 0),
        (n.funnelOpen = 1),
        this.phase === `up`)
      ) {
        this.label = `上へ引かれ、胴の先の方（下）へジェットで逆らう。墨も吐く`;
        let r = a.clone().sub(s);
        this.face(r, 2.5, e, 1.25);
        let c = 0.22 + 0.1 * Math.max(0, Math.sin(this.t * 2.3));
        if (
          (this.steer(r.clone().normalize().multiplyScalar(c), 2.5, e),
          (n.finDir = -1),
          (n.finAmp = 1.8),
          (n.finFreq = 1.6),
          (n.dark = 0.55 + 0.4 * Math.sin(this.t * 3.4)),
          (n.cloud = t.sp.id === `aori` ? 0.6 : 0),
          this.pt > 0.9 && ((this.pt = 0), this.jet(0.12), this.jets === 2))
        ) {
          let e = new o(),
            n = new o();
          t.funnelOut(e, n), this.fx.ink(e, n, this.ml * 0.35, t.sp.inkSpread);
        }
        return (
          s.y > this.surfaceY - 0.02 &&
            (i(`top`), this.fx.splash(new o(s.x, this.surfaceY, s.z), 0.8)),
          1
        );
      }
      if (
        ((this.label = `水面で暴れ、漏斗から水を噴く`),
        this.face(new o(0, 1, 0.3), 2, e, 1.25),
        this.steer(new o(0, (this.surfaceY - 0.02 - s.y) * 2, 0), 3, e),
        (n.finAmp = 2),
        (n.finFreq = 1.9),
        (n.dark = 0.5 + 0.45 * Math.sin(this.t * 4.1)),
        (n.pale = Math.max(0, Math.sin(this.t * 2.2) - 0.5)),
        this.pt > 0.25 && this.pt % 0.6 < e)
      ) {
        this.jet(0.6);
        let e = new o(),
          n = new o();
        t.funnelOut(e, n),
          e.y > this.surfaceY - 0.05 && this.fx.squirt(e, n, !1, 0.6),
          this.fx.splash(new o(r.x, this.surfaceY, r.z), 0.35);
      }
      return this.pt > 1.6 && this.setMode(`lifted`), 1.2;
    }
    updateLanded(e) {
      let t = this.squid,
        n = t.target,
        r = this.t,
        i = t.sp.id === `kouika`;
      if (
        ((this.label = `陸に置いた：体が平たくつぶれ、腕が地面に付く。ときどき水や墨を噴き、色がめまぐるしく変わる`),
        (this.pitch = 0),
        (this.roll = 0.04 * Math.sin(r * 0.9)),
        t.root.position.set(
          this.home.x,
          this.floorY + t.bellyDepth * (1 - 0.32 * t.pose.flat) + 0.002,
          this.home.z,
        ),
        t.root.rotation.set(this.pitch, this.yaw, this.roll, `YXZ`),
        (n.flat = 1),
        (n.sag = 1),
        (this.label += this.airFins(r + 2, 0)),
        (n.armSpread = 0.35),
        (n.armGather = 0),
        (n.armPitch = 0.1),
        (n.armCurl = 0.3),
        (n.armTip = 0.4),
        (n.armWave = 0.45),
        (n.armIdle = 1.3),
        (n.breathe = 2.3),
        (n.funnelAim = 0.3),
        (n.funnelOpen = 1),
        (n.dark = 0.5 + 0.4 * Math.sin(r * 1.9)),
        (n.pale = Math.max(0, Math.sin(r * 0.8) - 0.55) * 1.6),
        (n.flicker = 1),
        (n.cloud = i ? 0 : 0.7),
        (n.pupil = 1),
        this.idleLook(e),
        this.pt > 2.2 + (this.jets % 3) * 0.8)
      ) {
        (this.pt = 0), this.jet(0.5);
        let e = new o(),
          n = new o();
        t.funnelOut(e, n),
          (n.y = Math.max(n.y, 0.45)),
          this.fx.squirt(e, n.normalize(), this.inkyJet(), 1);
      }
      this.updateJet(e), this.vel.set(0, 0, 0);
    }
    updateBury(e) {
      let t = this.squid,
        n = t.target,
        r = t.root.position,
        i = t.sp.id === `kouika`,
        a = (e) => {
          (this.phase = e), (this.pt = 0);
        };
      this.phase || a(`settle`);
      let s = this.floorY + (i ? t.bellyDepth * 0.95 : 0.12);
      if (
        (this.level(e),
        (this.yaw = _n(this.yaw, 0, 1 - Math.exp(-e))),
        (n.armPitch = 0.42),
        (n.armSpread = 0.2),
        (n.armCurl = 0.35),
        (n.armGather = 0.2),
        (n.armIdle = 0.2),
        (n.breathe = 0.6),
        (n.dark = 0.55),
        !i)
      )
        return (
          (this.label = `アオリイカは砂に潜らない（海底近くで止まる）`),
          this.steer(
            this.tmp
              .set(this.home.x - r.x, s - r.y, this.home.z - r.z)
              .multiplyScalar(2.5),
            3,
            e,
          ),
          this.idleLook(e),
          1.6
        );
      let c = s - t.bellyDepth * 1.25,
        l = () => {
          for (let e of [1, -1]) {
            let n = -t.mantleLen * (0.15 + Math.random() * 0.75),
              r = new o(e * t.halfWidth * 1.15, 0, n).applyMatrix4(
                t.root.matrixWorld,
              );
            (r.y = this.floorY + 0.01), this.fx.sand(r, t.ml * 0.25);
          }
        };
      switch (this.phase) {
        case `settle`:
          (this.label = `砂の上に下りて座る`),
            this.steer(
              this.tmp
                .set(this.home.x - r.x, s - r.y, this.home.z - r.z)
                .multiplyScalar(2.5),
              3,
              e,
            ),
            (n.finAmp = 0.4),
            this.pt > 1.6 && a(`dig`);
          break;
        case `dig`: {
          this.label = `ひれで砂を巻き上げながら沈む`;
          let t = I(0, 3, this.pt);
          this.vel.set(0, 0, 0),
            r.set(this.home.x, s + (c - s) * t, this.home.z),
            (n.finAmp = 1.3),
            (n.finFreq = 1.6),
            (n.finLift = -0.25),
            (n.finDir = 0),
            (n.dark = 0.6),
            this.pt % 0.18 < e && l(),
            this.pt > 3.2 && a(`hidden`);
          break;
        }
        case `hidden`:
          (this.label = `目と背中だけ出して隠れる`),
            this.vel.set(0, 0, 0),
            r.set(this.home.x, c, this.home.z),
            (n.finAmp = 0),
            (n.breathe = 0.4),
            (n.armIdle = 0),
            (n.dark = 0.65),
            this.idleLook(e),
            this.pt > 4 && a(`emerge`);
          break;
        case `emerge`: {
          this.label = `砂から出てくる`;
          let t = I(0, 1.4, this.pt);
          this.vel.set(0, 0, 0),
            r.set(this.home.x, c + (s + 0.05 - c) * t, this.home.z),
            (n.finAmp = 1.1),
            (n.finFreq = 1.4),
            this.pt < 0.6 && this.pt % 0.15 < e && l(),
            this.pt > 1.8 && a(`settle`);
          break;
        }
      }
      return 1.6;
    }
    updateLifted(e) {
      let t = this.squid,
        n = t.target,
        r = this.t;
      (this.label = `エギに腕で吊り下がり、胴が垂れる。ときどき漏斗から水や墨を噴く`),
        (this.pitch = -Math.PI / 2 + 0.1 * Math.sin(r * 2.1)),
        (this.yaw = Math.sin(r * 0.35) * 1.2),
        (this.roll = 0.08 * Math.sin(r * 1.7)),
        t.root.rotation.set(this.pitch, this.yaw, this.roll, `YXZ`),
        t.root.updateMatrixWorld(!0);
      let i = this.tmp.set(
          this.home.x,
          this.surfaceY + t.mantleLen + t.armBaseZ + this.egi.len + 0.2,
          this.home.z,
        ),
        a = new o(0, 0, this.egiZ() + this.egi.len * 0.5).applyQuaternion(
          t.root.quaternion,
        );
      if (
        (t.root.position.copy(i).sub(a),
        (n.sag = 1),
        (this.label += this.airFins(r, 0.2)),
        (n.breathe = 2.2),
        (n.funnelAim = 0.35),
        (n.funnelOpen = 0.8),
        (n.dark = 0.5 + 0.45 * Math.sin(r * 2.3)),
        (n.pale = Math.max(0, Math.sin(r * 0.7) - 0.6) * 2),
        (n.flicker = 1),
        (n.cloud = t.sp.id === `aori` ? 0.6 : 0),
        (n.pupil = 1),
        (n.eyeYaw = 0.3),
        r % 0.35 < e)
      ) {
        let e = new o(0, 0, -t.mantleLen * 0.98).applyMatrix4(
          t.root.matrixWorld,
        );
        this.fx.squirt(e, new o(0, -1, 0), !1, 0.05);
      }
      let s = this.jets === 0 && r > 0.25;
      if (s || this.pt > 1.6 + (this.jets % 3) * 0.7) {
        (this.pt = 0), this.jet(s ? 0.9 : 0.6);
        let e = new o(),
          n = new o();
        t.funnelOut(e, n),
          this.fx.squirt(
            e,
            n,
            s ? t.sp.id === `aori` && P.airEvery > 0 : this.inkyJet(),
            s ? 1.3 : 1,
          );
      }
      this.updateJet(e), this.vel.set(0, 0, 0);
    }
  },
  bn = null;
function xn(e) {
  if (!bn) {
    let t = e ?? ((e) => `./egi/` + e),
      n = new me(),
      r = async (e) => {
        let r = await n.loadAsync(t(`${e}.webp`));
        return (r.colorSpace = g), (r.anisotropy = 8), r;
      };
    bn = (async () => {
      try {
        let e = await fetch(t(`egi.json`));
        if (!e.ok) return null;
        let n = await e.json(),
          [i, a, o, s] = await Promise.all([
            r(`egi_side`),
            r(`egi_full`),
            r(`egi_top`),
            r(`egi_topfull`),
          ]);
        return { shape: n, side: i, full: a, top: o, topFull: s };
      } catch {
        return null;
      }
    })();
  }
  return bn;
}
var Sn = (e, t) => {
    let n = Math.min(1, Math.max(0, t)) * (e.length - 1),
      r = Math.min(e.length - 2, Math.floor(n));
    return e[r] + (e[r + 1] - e[r]) * (n - r);
  },
  Cn = `
attribute vec2 aUvS; attribute vec2 aUvT; attribute float aWT;
varying vec2 vUvS; varying vec2 vUvT; varying float vWT;
`;
function wn(e, t, n) {
  let r = new ne(e);
  return (
    (r.onBeforeCompile = (e) => {
      (e.uniforms.uTexS = { value: t }),
        (e.uniforms.uTexT = { value: n ?? t }),
        (e.vertexShader =
          Cn +
          e.vertexShader.replace(
            `#include <begin_vertex>`,
            `#include <begin_vertex>
vUvS = aUvS; vUvT = aUvT; vWT = aWT;`,
          )),
        (e.fragmentShader =
          `uniform sampler2D uTexS; uniform sampler2D uTexT;
varying vec2 vUvS; varying vec2 vUvT; varying float vWT;
` +
          e.fragmentShader.replace(
            `#include <color_fragment>`,
            `#include <color_fragment>
diffuseColor.rgb = mix(texture2D(uTexS, vUvS).rgb, texture2D(uTexT, vUvT).rgb, vWT);`,
          ));
    }),
    (r.customProgramCacheKey = () => `egi-photo`),
    r
  );
}
function Tn(e, t, n = !0) {
  let r = e.attributes.position,
    i = e.attributes.normal,
    a = r.count,
    o = new Float32Array(a * 2),
    s = new Float32Array(a * 2),
    c = new Float32Array(a),
    { side: l, top: u, len: d } = t;
  for (let e = 0; e < a; e++) {
    let t = r.getX(e),
      a = r.getY(e),
      f = r.getZ(e);
    (o[e * 2] = (l.x0 + (d / 2 - f) * l.k) / l.w),
      (o[e * 2 + 1] = 1 - (l.yc - a * l.k) / l.h),
      (s[e * 2] = (u.x0 + (d / 2 - f) * u.k) / u.w),
      (s[e * 2 + 1] = 1 - (u.yc + t * u.k) / u.h);
    let p = i.getY(e);
    c[e] = n ? Math.max(0, p) ** 2.5 : 0;
  }
  e.setAttribute(`aUvS`, new D(o, 2)),
    e.setAttribute(`aUvT`, new D(s, 2)),
    e.setAttribute(`aWT`, new D(c, 1));
}
function En(e, t, n, r, i = 0.5, a = -0.5) {
  let o = [],
    s = [];
  for (let s = 0; s <= t; s++) {
    let c = s / t,
      l = (i + (a - i) * c) * e,
      u = r(c),
      d = u.y ?? 0;
    for (let e = 0; e <= n; e++) {
      let t = -Math.PI / 2 + (e / n) * Math.PI * 2,
        r = Math.sin(t);
      o.push(u.w * Math.cos(t), d + (r >= 0 ? u.top : u.bot) * r, l);
    }
  }
  for (let e = 0; e < t; e++)
    for (let t = 0; t < n; t++) {
      let r = e * (n + 1) + t,
        i = r + n + 1;
      s.push(r, i, r + 1, r + 1, i, i + 1);
    }
  let c = new j();
  return (
    c.setAttribute(`position`, new Se(o, 3)),
    c.setIndex(s),
    c.computeVertexNormals(),
    c
  );
}
var Dn = null;
function On() {
  if (Dn) return Dn;
  let e = document.createElement(`canvas`);
  (e.width = 512), (e.height = 192);
  let t = e.getContext(`2d`),
    n = 7,
    r = () => (n = (n * 16807) % 2147483647) / 2147483647;
  for (let e of [-0.16, 0.02, 0.15]) {
    let n = (e) => 14 + e * 482,
      i = (t) => 96 + Math.sin(e) * t * 482 + Math.sin(t * 3) * 4;
    for (let e = 0; e < 700; e++) {
      let e = 0.05 + 0.93 * r(),
        a = n(e),
        o = i(e),
        s = Math.sin(Math.PI * Math.min(1, e * 1.1)) ** 0.7,
        c = (18 + r() * 34) * s,
        l = r() < 0.5 ? -1 : 1,
        u = l * (0.35 + r() * 0.35);
      (t.strokeStyle = `hsla(${18 + r() * 14}, 95%, ${50 + r() * 14}%, ${0.55 + 0.4 * (1 - e)})`),
        (t.lineWidth = 1.1 + r() * 1.3),
        t.beginPath(),
        t.moveTo(a, o),
        t.quadraticCurveTo(
          a + c * 0.6,
          o + l * c * Math.sin(Math.abs(u)) * 0.5,
          a + c * Math.cos(u),
          o + c * Math.sin(u),
        ),
        t.stroke();
    }
    (t.strokeStyle = `rgba(255, 190, 150, 0.85)`),
      (t.lineWidth = 2),
      t.beginPath();
    for (let e = 0; e <= 1; e += 0.02)
      (e === 0 ? t.moveTo : t.lineTo).call(t, n(e), i(e));
    t.stroke();
  }
  return (Dn = new O(e)), (Dn.colorSpace = g), Dn;
}
function kn(e, t) {
  let n = new ge(e, 36, t, 5, !1),
    r = n.attributes.position,
    i = new o(),
    a = new o();
  for (let t = 0; t <= 36; t++) {
    let n = t / 36,
      o = n > 0.8 ? Math.max(0.05, (1 - n) / 0.2) : 1;
    e.getPointAt(n, i);
    for (let e = 0; e <= 5; e++) {
      let n = t * 6 + e;
      a.fromBufferAttribute(r, n).sub(i).multiplyScalar(o).add(i),
        r.setXYZ(n, a.x, a.y, a.z);
    }
  }
  return n.computeVertexNormals(), n;
}
var An = class {
    obj = new f();
    len;
    r;
    eyeLocal = new o();
    bottom;
    hull = { c: new o(), h: new o() };
    fins = [];
    time = 0;
    flutter = 0.5;
    floorY = -1e9;
    water = !0;
    rig = null;
    bodySrc = null;
    constructor(e) {
      let t = e?.shape;
      (this.len = t?.len ?? 0.105),
        !t || !e
          ? ((this.r = 0.011), this.simple())
          : (this.r = this.build(t, e));
      let n = new ce().setFromObject(this.obj);
      this.bottom = -n.min.y;
    }
    setWeight(e) {
      this.rig && this.obj.remove(this.rig.group),
        (this.rig = e > 0 ? new Bn(e) : null),
        this.rig && this.obj.add(this.rig.group);
    }
    get weight() {
      return this.rig;
    }
    build(e, t) {
      let n = this.len,
        r = e.body,
        i = 0;
      for (let e = 0; e < r.w.length; e++)
        i = Math.max(i, r.w[e], (r.top[e] + r.bot[e]) / 2);
      let a = En(n, 72, 32, (e) => ({
        top: Sn(r.top, e),
        bot: Sn(r.bot, e),
        w: Sn(r.w, e),
      }));
      Tn(a, e),
        a.computeBoundingBox(),
        a.boundingBox.getCenter(this.hull.c),
        a.boundingBox.getSize(this.hull.h).multiplyScalar(0.5);
      let o = wn(
        {
          roughness: 0.78,
          metalness: 0,
          sheen: 0.8,
          sheenRoughness: 0.45,
          sheenColor: new E(1, 0.75, 0.5),
        },
        t.side,
        t.top,
      );
      if (
        (this.add(new u(a, o)), (this.bodySrc = { geo: a, look: t }), e.sinker)
      ) {
        let r = e.sinker,
          a = Math.min(0.0035, i * 0.35),
          o = En(
            n,
            30,
            16,
            (e) => {
              let t = Sn(r.top, e) + 0.002,
                n = -Sn(r.bot, e),
                i = Math.max(4e-4, (t - n) / 2),
                o = Math.sin(Math.PI * Math.min(1, Math.max(0, e))) ** 0.35;
              return {
                top: i * o,
                bot: i * o,
                w: a * Math.max(0.3, o),
                y: (t + n) / 2,
              };
            },
            0.5 - r.u0,
            0.5 - r.u1,
          );
        Tn(o, e, !1);
        let s = wn({ roughness: 0.42, metalness: 0.55 }, t.full, null);
        this.add(new u(o, s));
      }
      if (e.eye) {
        let i = e.eye,
          a = (0.5 - i.u) * n,
          o = Sn(r.w, i.u),
          s = Math.max(1e-4, i.y >= 0 ? Sn(r.top, i.u) : Sn(r.bot, i.u)),
          c = o * Math.sqrt(Math.max(0, 1 - (i.y / s) ** 2)),
          l = 0.62,
          d = i.r / Math.sin(l);
        for (let n of [1, -1]) {
          let r = new ee(d, 32, 10, 0, Math.PI * 2, 0, l);
          r.translate(0, -d * Math.cos(l), 0),
            r.rotateZ(-n * (Math.PI / 2)),
            r.translate(n * (c - 4e-4), i.y, a),
            Tn(r, e, !1);
          let o = wn(
            {
              roughness: 0.05,
              metalness: 0,
              clearcoat: 1,
              clearcoatRoughness: 0.03,
            },
            t.full,
            null,
          );
          this.add(new u(r, o));
        }
      }
      let s = e.feather;
      if (s) {
        let e = Math.max(0.015, s.z0 - s.z1),
          t = Math.max(0.008, s.y1 - s.y0),
          n = (s.y0 + s.y1) / 2 + t * 0.12,
          i = Math.max(0, Math.min(1, s.u0)),
          a = Sn(r.w, i),
          o = On();
        for (let r of [1, -1]) {
          let i = new f();
          (i.rotation.order = `YZX`), i.position.set(r * (a + 6e-4), n, s.z0);
          let c = new p(e, t, 8, 2);
          c.rotateY(Math.PI / 2), c.translate(0, 0, -e / 2);
          let l = new _({
              map: o,
              transparent: !0,
              alphaTest: 0.04,
              roughness: 0.7,
              side: 2,
              depthWrite: !1,
            }),
            d = new u(c, l);
          (d.renderOrder = 2), (d.castShadow = !0), i.add(d);
          let m = new u(
            new ee(0.0015, 12, 8),
            new _({
              color: 14256238,
              roughness: 0.15,
              transparent: !0,
              opacity: 0.8,
            }),
          );
          m.position.set(r * 6e-4, 0, 0),
            i.add(m),
            (i.userData.side = r),
            this.obj.add(i),
            this.fins.push(i);
        }
      }
      return this.addKanna(e.kanna), this.addEye(e), i;
    }
    add(e) {
      (e.castShadow = !0), this.obj.add(e);
    }
    addKanna(e) {
      let t = this.len / 0.105,
        n = (e) => e * 0.001 * t,
        r = -this.len / 2,
        i = e?.y ?? 0,
        a = [],
        s = (e, t, a, o = 16) => {
          let s = new ve(n(e), n(e), n(Math.abs(a - t)), o, 1);
          return (
            s.rotateX(Math.PI / 2), s.translate(0, i, r + n((t + a) / 2)), s
          );
        };
      a.push(s(1.5, -1.5, -20.2)), a.push(s(1.8, -10.4, -12.6));
      let c = [
        { zf: -1.5, zb: -10.4, tip: -0.7, rot: 0 },
        { zf: -12.6, zb: -20, tip: -11, rot: Math.PI / 12 },
      ];
      for (let e of c) {
        let t = [
          [2.2, e.zf - e.zb],
          [2.2, (e.zf - e.zb) * 0.5],
          [2.2, 2],
          [2.35, 0.7],
          [2.9, -0.15],
          [4, -0.45],
          [5.3, -0.05],
          [7, 1.6],
          [8.7, 4.4],
          [9.9, 7.2],
          [10.5, e.tip - e.zb],
        ];
        for (let s = 0; s < 12; s++) {
          let c = e.rot + (s / 12) * Math.PI * 2,
            l = Math.cos(c),
            u = Math.sin(c),
            d = t.map(
              ([t, a]) => new o(l * n(t), i + u * n(t), r + n(e.zb + a)),
            );
          a.push(kn(new ue(d, !1, `centripetal`), n(0.3)));
        }
      }
      this.add(
        new u(
          Xe(a),
          new _({ color: 13686234, metalness: 0.95, roughness: 0.2 }),
        ),
      );
      let l = new u(
        s(2.6, 3.3, -1.5, 24),
        new _({
          color: 15913656,
          roughness: 0.25,
          transparent: !0,
          opacity: 0.75,
        }),
      );
      this.add(l);
    }
    addEye(e) {
      let t = this.len,
        n = e?.sinker,
        r = n ? (0.5 - n.u0) * t + 0.0015 : t / 2 + 0.002,
        i = n ? -Sn(n.bot, 0.05) * 0.6 : -this.r * 0.3,
        a = new re(0.0022, 45e-5, 8, 20);
      a.rotateY(Math.PI / 2),
        a.translate(0, i, r),
        this.eyeLocal.set(0, i, r),
        this.add(
          new u(a, new _({ color: 14212578, metalness: 0.95, roughness: 0.2 })),
        );
    }
    simple() {
      let e = this.len,
        t = this.r,
        n = new u(
          new ee(1, 24, 14),
          new _({ color: 16742958, roughness: 0.75 }),
        );
      n.scale.set(t, t * 1.15, e / 2),
        this.add(n),
        (this.bodySrc = {
          geo: n.geometry.clone().scale(t, t * 1.15, e / 2),
          look: null,
        }),
        this.hull.h.set(t, t * 1.15, e / 2),
        this.addKanna(null),
        this.addEye(null);
    }
    makeGhost() {
      let e = this.bodySrc,
        t = e.look,
        n = { value: 0 },
        r = { value: 0 },
        i = new w({
          uniforms: {
            uTexS: { value: t?.side ?? null },
            uTexT: { value: t?.top ?? null },
            uPhoto: { value: +!!t },
            uBase: { value: new E(16742958) },
            uTint: { value: new E(2912120) },
            uOpacity: n,
            uTintK: r,
          },
          vertexShader: `
        attribute vec2 aUvS; attribute vec2 aUvT; attribute float aWT;
        varying vec2 vUvS; varying vec2 vUvT; varying float vWT; varying float vUp;
        void main() {
          #ifdef PHOTO
          vUvS = aUvS; vUvT = aUvT; vWT = aWT;
          #endif
          vUp = normalize(mat3(modelMatrix) * normal).y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
          fragmentShader: `
        uniform sampler2D uTexS; uniform sampler2D uTexT; uniform vec3 uBase; uniform vec3 uTint;
        uniform float uOpacity; uniform float uTintK;
        varying vec2 vUvS; varying vec2 vUvT; varying float vWT; varying float vUp;
        void main() {
          #ifdef PHOTO
          vec3 c = mix(texture2D(uTexS, vUvS).rgb, texture2D(uTexT, vUvT).rgb, vWT);
          #else
          vec3 c = uBase;
          #endif
          // 上から光が当たったように（背中は明るく、腹は少し暗く）
          c *= 0.62 + 0.5 * clamp(vUp * 0.5 + 0.5, 0.0, 1.0);
          c = mix(c, uTint, uTintK);
          gl_FragColor = vec4(c, uOpacity);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
          defines: t ? { PHOTO: `` } : {},
          transparent: !0,
          depthWrite: !1,
          polygonOffset: !0,
          polygonOffsetFactor: -4,
          polygonOffsetUnits: -8,
        }),
        a = new u(e.geo, i);
      return (
        (a.renderOrder = 10),
        (a.frustumCulled = !1),
        { mesh: a, opacity: n, tintK: r }
      );
    }
    update(e) {
      (this.time += e),
        this.rig && (this.obj.updateMatrixWorld(!0), this.rig.step(e, this));
      for (let e of this.fins) {
        let t = e.userData.side,
          n =
            Math.sin(this.time * 11 + t) * 0.16 +
            Math.sin(this.time * 4.3 + t * 2) * 0.07;
        (e.rotation.y = -t * (0.38 + n * this.flutter)),
          (e.rotation.z =
            t * (0.7 + 0.08 * Math.sin(this.time * 7.7) * this.flutter));
      }
    }
  },
  jn = 3.75,
  Mn = 11.34,
  Nn = new o(0, -1, 0),
  L = 0.001,
  Pn = 0.0022,
  Fn = (e) =>
    Math.max(0.2 * (1 - e), Math.sin(Math.PI * Math.min(1, e) ** 1.8) ** 0.5),
  In = 2.3,
  Ln = 0.68,
  Rn = null;
function zn() {
  if (Rn) return Rn;
  let e = document.createElement(`canvas`);
  e.width = e.height = 256;
  let t = e.getContext(`2d`);
  (t.fillStyle = `#808080`), t.fillRect(0, 0, 256, 256);
  let n = 11,
    r = () => (n = (n * 16807) % 2147483647) / 2147483647;
  for (let e = 0; e < 520; e++) {
    let e = r() * 256,
      n = r() * 256,
      i = 3 + r() * 10,
      a = r() < 0.7;
    for (let r of [-256, 0, 256]) {
      let o = t.createRadialGradient(e + r, n, 0, e + r, n, i);
      o.addColorStop(0, a ? `rgba(30,30,30,0.6)` : `rgba(215,215,215,0.45)`),
        o.addColorStop(1, `rgba(128,128,128,0)`),
        (t.fillStyle = o),
        t.beginPath(),
        t.arc(e + r, n, i, 0, Math.PI * 2),
        t.fill();
    }
  }
  return (Rn = new O(e)), (Rn.wrapS = Rn.wrapT = Ce), Rn;
}
var Bn = class {
    group = new f();
    go;
    gram;
    leadLen;
    leadDia;
    reach;
    parts = [];
    links;
    nodes;
    ready = !1;
    ring = new o();
    ringPrev = new o();
    ringN = new o();
    inv = new C();
    c = new o();
    d = new o();
    e = new o();
    n = new o();
    c2 = new o();
    u = new o();
    constructor(e) {
      (this.go = e), (this.gram = e * jn);
      let t = 0;
      for (let e = 0; e < 400; e++) t += Fn((e + 0.5) / 400) ** 2 / 400;
      let n = (this.gram / Mn) * 1e3,
        r = Math.cbrt(n / (2 * Math.PI * In * t)),
        i = 2 * In * r;
      (this.leadLen = i * L), (this.leadDia = 2 * r * L);
      let a = new _({ color: 13817820, metalness: 0.95, roughness: 0.22 }),
        s = new _({ color: 8159366, metalness: 0.92, roughness: 0.28 }),
        c = zn(),
        l = new _({
          color: new E().setRGB(0.5, 0.51, 0.53, g),
          metalness: 0.45,
          roughness: 1,
          roughnessMap: c,
          bumpMap: c,
          bumpScale: 1.5,
        }),
        d = (e, t, n, r = 48) =>
          new ge(
            new ue(
              e.map(([e, t, n]) => new o(e * L, t * L, (n ?? 0) * L)),
              n,
              `centripetal`,
            ),
            r,
            t * L,
            6,
            n,
          ),
        p = (e, t, n, r) => {
          let i = new re(e * L, t * L, 8, 24);
          return r && i.rotateY(Math.PI / 2), i.translate(0, n * L, 0), i;
        },
        m = [];
      for (let e = 0; e <= 8; e++) {
        let t = Math.PI * (1 - e / 8);
        m.push([Math.cos(t) * 1, -0.22999999999999998 + Math.sin(t) * 1]);
      }
      for (let e = 1; e < 12; e++) {
        let t = -(e / 12) * Math.PI;
        m.push([Math.cos(t) * 1.6, -9.23 + 1.6 + Math.sin(t) * 1.6]);
      }
      let h = Xe([
          d(m, 0.32, !0, 72),
          d(
            [
              [-1.6, -7.630000000000001, 0.25],
              [-1.25, -4.73, 0.35],
              [-0.6, -1.83, 0.3],
              [-0.2, -0.9299999999999999, 0.1],
            ],
            0.3,
            !1,
            16,
          ),
        ]),
        v = new he(
          [0, 0.25, 0.5, 0.75, 1].map(
            (e) =>
              new S(
                (0.8 + 0.4 * Math.sin(Math.PI * e)) * L,
                -(6.2 - 5 * e) * L,
              ),
          ),
          16,
        ),
        y = Xe(
          [p(1, 0.3, -0.38, !0), v, p(1, 0.3, -7, !1)].map((e) =>
            e.toNonIndexed(),
          ),
        ),
        b = p(1.2, 0.35, -0.55, !0),
        x = 1.4,
        C = [];
      for (let e = 0; e <= 40; e++) {
        let t = 1 - e / 40;
        C.push(new S(Math.max(1e-5, Fn(t) * r) * L, -(x + t * i) * L));
      }
      C.push(new S(1e-5, -1.25 * L));
      let w = new he(C, 28),
        T = x + Ln * i,
        D = new u(h, a),
        O = new u(y, s),
        ee = new f();
      ee.add(
        new u(b, new _({ color: 13218426, metalness: 0.9, roughness: 0.3 })),
        new u(w, l),
      );
      for (let e of [D, O, ee])
        e.traverse((e) => (e.castShadow = !0)),
          this.group.add(e),
          this.parts.push(e);
      (this.links = [9.23 * L, 8 * L, T * L]), (this.reach = (18.63 + i) * L);
      let k = (e, t, n) => ({
        p: new o(),
        q: new o(),
        w: 1 / e,
        r: t,
        k: n,
        touch: !1,
      });
      (this.nodes = [
        k(1, 0, 0),
        k(0.25, 0.0012, 25),
        k(0.35, 0.0013, 25),
        k(this.gram, r * L, 8),
      ]),
        (this.nodes[0].w = 0),
        (this.group.visible = !1);
    }
    get sinkerPos() {
      return this.nodes[3].p;
    }
    onFloor(e) {
      return this.nodes[3].p.y <= e + this.nodes[3].r + 5e-4;
    }
    reset() {
      this.ready = !1;
    }
    shift(e) {
      for (let t of this.nodes) t.p.add(e), t.q.add(e);
      this.ringPrev.add(e);
    }
    step(e, t) {
      let n = t.obj.matrixWorld,
        r = this.nodes;
      if (
        (this.ring.copy(t.eyeLocal).applyMatrix4(n),
        this.ringN.setFromMatrixColumn(n, 0).normalize(),
        this.inv.copy(n).invert(),
        !this.ready || this.ring.distanceTo(this.ringPrev) > 0.3)
      ) {
        this.ringPrev.copy(this.ring), r[0].p.copy(this.ring), (r[0].p.y -= Pn);
        for (let e = 1; e < r.length; e++)
          r[e].p.copy(r[e - 1].p),
            (r[e].p.y -= this.links[e - 1]),
            (r[e].p.y = Math.max(r[e].p.y, t.floorY + r[e].r)),
            r[e].q.copy(r[e].p);
        this.ready = !0;
      }
      if (e > 0) {
        let i = Math.max(1, Math.ceil(e / (1 / 240))),
          a = e / i,
          o = t.water ? -8.82 : -9.8,
          s = t.floorY,
          c = this.u.subVectors(this.ring, this.ringPrev).divideScalar(i),
          l = Math.exp(-30 * a);
        for (let e = 1; e <= i; e++) {
          this.c.lerpVectors(this.ringPrev, this.ring, e / i);
          for (let e = 1; e < r.length; e++) {
            let n = r[e];
            n.touch = !1;
            let i = this.d.subVectors(n.p, n.q);
            if (
              (i.multiplyScalar(Math.exp(-(t.water ? n.k : 0.3) * a)),
              n.p.y <= s + n.r + 1e-4)
            ) {
              let e = Math.exp(-25 * a);
              (i.x *= e), (i.z *= e);
            }
            n.q.copy(n.p), n.p.add(i), (n.p.y += o * a * a);
          }
          for (let e = 0; e < 6; e++) {
            this.pin(this.c, r[1].p, r[0].p);
            for (let e = 0; e < this.links.length; e++) {
              let t = r[e],
                n = r[e + 1],
                i = this.d.subVectors(n.p, t.p),
                a = i.length();
              if (a < 1e-9) continue;
              let o = (a - this.links[e]) / (a * (t.w + n.w));
              t.p.addScaledVector(i, o * t.w), n.p.addScaledVector(i, -o * n.w);
            }
            for (let e = 1; e < r.length; e++) {
              let i = r[e];
              e >= 2 && this.pushOut(i, t, n),
                i.p.y < s + i.r && ((i.p.y = s + i.r), (i.q.y = i.p.y));
            }
          }
          this.pin(this.c, r[1].p, r[0].p);
          for (let e = 0; e < this.links.length; e++) {
            let t = r[e],
              n = r[e + 1],
              i = this.d.subVectors(n.p, t.p),
              a = i.length();
            a < 1e-9 ||
              (n.p.copy(t.p).addScaledVector(i, this.links[e] / a),
              n.p.y < s + n.r &&
                ((n.p.y = s + n.r), (n.q.y = Math.min(n.q.y, n.p.y))));
          }
          for (let e = 1; e < r.length; e++) {
            let t = r[e];
            if (!t.touch) continue;
            let n = this.d.subVectors(t.p, t.q).sub(c).multiplyScalar(l).add(c);
            t.q.subVectors(t.p, n);
          }
        }
      }
      this.ringPrev.copy(this.ring),
        this.pin(this.ring, r[1].p, r[0].p),
        (this.group.visible = !0);
      for (let e = 0; e < this.parts.length; e++) {
        let t = this.d.copy(r[e].p).applyMatrix4(this.inv),
          n = this.e.copy(r[e + 1].p).applyMatrix4(this.inv),
          i = this.parts[e];
        i.position.copy(t),
          i.quaternion.setFromUnitVectors(Nn, n.sub(t).normalize());
      }
    }
    pin(e, t, n) {
      let r = this.e.subVectors(t, e);
      r.addScaledVector(this.ringN, -r.dot(this.ringN)),
        r.lengthSq() < 1e-12 &&
          r.set(0, -1, 0).addScaledVector(this.ringN, this.ringN.y),
        n.copy(e).addScaledVector(r.normalize(), Pn);
    }
    pushOut(e, t, n) {
      let { c: r, h: i } = t.hull,
        a = this.e.copy(e.p).applyMatrix4(this.inv).sub(r),
        o = i.x + e.r,
        s = i.y + e.r,
        c = i.z * 0.92 + e.r,
        l = Math.sqrt((a.x / o) ** 2 + (a.y / s) ** 2 + (a.z / c) ** 2);
      if ((l < 1.03 && (e.touch = !0), l >= 1)) return;
      let u = this.n.set(a.x / (o * o), a.y / (s * s), a.z / (c * c)),
        d = u.length();
      l < 0.05 || d < 1e-9
        ? (u.set(0, -1, 0), (d = 1 / s))
        : ((d /= l), u.normalize());
      let f = Math.min((1 - l) / d, 2 * s);
      this.c2.copy(e.p),
        e.p.copy(
          a
            .addScaledVector(u, f * 1.02)
            .add(r)
            .applyMatrix4(n),
        ),
        e.q.add(this.c2.subVectors(e.p, this.c2));
    }
  },
  Vn = [
    {
      id: `aori`,
      ja: `アオリイカ`,
      en: `Bigfin reef squid`,
      mantleCm: Math.round(Ct.aori.ml * 100),
    },
    {
      id: `kouika`,
      ja: `コウイカ`,
      en: `Golden cuttlefish`,
      mantleCm: Math.round(Ct.kouika.ml * 100),
    },
  ],
  Hn = [
    {
      id: `hover`,
      ja: `ホバリング`,
      en: `Hover`,
      noteJa: `ひれを波打たせてその場にとどまる。息で胴がゆっくりふくらみ、腕先をすぼめる・垂らすと構えがときどき変わる。`,
      noteEn: `Holds still with waves running along the fins. The mantle breathes and the arms pinch or droop now and then.`,
      place: `water`,
    },
    {
      id: `forward`,
      ja: `前へ泳ぐ`,
      en: `Swim forward`,
      noteJa: `ひれの波を前から後ろへ流して、腕の方へ進む。ときどき腕を根元から束ねる。`,
      noteEn: `Fin waves run head to tail and the squid swims arms first, sometimes bundling its arms.`,
      place: `water`,
    },
    {
      id: `backward`,
      ja: `後ろへ泳ぐ`,
      en: `Swim backward`,
      noteJa: `ひれの波を逆に流し、漏斗から弱いジェットを足して、胴の先から進む。`,
      noteEn: `Fin waves reverse and a gentle jet from the funnel pushes it mantle first.`,
      place: `water`,
    },
    {
      id: `turn`,
      ja: `向きを変える`,
      en: `Turn`,
      noteJa: `左右のひれで波を逆に流して、その場で回る。目と頭が先に回る。`,
      noteEn: `The two fins wave in opposite directions to turn on the spot; eyes and head lead.`,
      place: `water`,
    },
    {
      id: `escape`,
      ja: `逃げる（墨とジェット）`,
      en: `Escape (ink and jet)`,
      noteJa: `白く抜ける → ふくらむ → ひれをたたんで一気に縮み、墨を吐いて胴の先から飛ぶように離れる。`,
      noteEn: `Blanches, inflates, folds the fins and squeezes hard, inks and shoots away mantle first.`,
      place: `water`,
    },
    {
      id: `follow`,
      ja: `エギを追う`,
      en: `Follow the lure`,
      noteJa: `しゃくって跳ね上がり、沈むエギに、後ろ下から間を保ってついていく。目と頭でエギを追う。`,
      noteEn: `Trails a jigged squid lure (egi) from behind and below, tracking it with eyes and head.`,
      place: `water`,
    },
    {
      id: `refuse`,
      ja: `見切る`,
      en: `Refuse`,
      noteJa: `エギへ寄って止まり、迷って白と濃い色を行き来し、ひれの波を逆にして下がって離れる。`,
      noteEn: `Approaches, hesitates flashing pale and dark, then backs off and turns away.`,
      place: `water`,
    },
    {
      id: `attack`,
      ja: `エギを抱く`,
      en: `Grab the lure`,
      noteJa: `腕から近寄って止まり、触腕を一瞬で伸ばしてつかみ、8 本の腕で抱く。スローで見ると触腕が伸びるのがわかる。`,
      noteEn: `Closes in, shoots its two tentacles out in a blink, then wraps all eight arms around the lure. Try slow-mo.`,
      place: `water`,
    },
    {
      id: `hooked`,
      ja: `掛かった`,
      en: `Hooked`,
      noteJa: `エギごと引かれて、胴の先の方へ何度もジェットで逆らう。墨も吐く。`,
      noteEn: `Pulled by the line, it jets backward again and again and inks.`,
      place: `water`,
    },
    {
      id: `surface`,
      ja: `水面へ寄せる`,
      en: `At the surface`,
      noteJa: `上へ引かれながらジェットで逆らい、水面で暴れて水を噴く。`,
      noteEn: `Reeled up, it fights with jets and splashes water at the surface.`,
      place: `surface`,
    },
    {
      id: `lifted`,
      ja: `吊り上げた（水の外）`,
      en: `Lifted out`,
      noteJa: `エギに腕で吊り下がり、胴とひれが重さで垂れる。水や墨を噴き、色がめまぐるしく変わる。`,
      noteEn: `Hangs from the lure by its arms, body sagging. Squirts water and ink while its colour flickers.`,
      place: `air`,
    },
    {
      id: `landed`,
      ja: `陸に置いた`,
      en: `On the pier`,
      noteJa: `自分の重さで平たくつぶれ、あえぐように息をし、ときどき水や墨を噴く。墨は地面に跡になる。`,
      noteEn: `Flattens under its own weight, gasps, and squirts water and ink that stains the ground.`,
      place: `land`,
    },
    {
      id: `rest`,
      ja: `海底で休む`,
      en: `Rest on the bottom`,
      noteJa: `コウイカは砂の上に腕を下ろして座り、ひれのふちだけ波打たせる。アオリイカは座らず海底近くで止まる。`,
      noteEn: `The cuttlefish sits on the sand rippling its fin edges; the reef squid hovers just above.`,
      place: `floor`,
    },
    {
      id: `bury`,
      ja: `砂に潜る`,
      en: `Bury in sand`,
      noteJa: `ひれで砂を巻き上げながら沈み、目と背中だけ出して隠れ、しばらくして出てくる。`,
      noteEn: `Fins kick up sand as it sinks in until only eyes and back show, then comes out again.`,
      place: `floor`,
      only: `kouika`,
    },
    {
      id: `range`,
      ja: `可動域`,
      en: `Range of motion`,
      noteJa: `部品ごとに、動く範囲のいっぱいまで順に動かす（胴・ひれ・腕・触腕・漏斗・目・色）。`,
      noteEn: `Moves each part through its full range in turn: mantle, fins, arms, tentacles, funnel, eyes, colour.`,
      place: `water`,
    },
  ],
  Un = new Map(),
  Wn = null;
async function Gn(e, t = [`aori`, `kouika`]) {
  let n = typeof e == `string` ? (t) => e.replace(/\/?$/, `/`) + t : e,
    [r, i] = await Promise.all([
      Promise.all(t.map((e) => Dt(e, (e) => n(`squid/${e}`)))),
      xn((e) => n(`egi/${e}`)),
    ]);
  t.forEach((e, t) => {
    if (!r[t]) throw Error(`squid-kit: could not load squid/${e}.json`);
    Un.set(e, r[t]);
  }),
    (Wn = i);
}
var Kn = class {
  object = new f();
  squid;
  fx;
  brain;
  egi;
  line;
  motion = `hover`;
  egiRef;
  prevEgi = new o();
  tmp = new o();
  up = new o();
  constructor(e, t = {}) {
    if (!Un.has(e))
      throw Error(`squid-kit: call loadSquids() for "${e}" first`);
    (this.object.name = `squid-${e}`),
      (this.squid = new un(e, Un.get(e), t.detail === `low` ? `lite` : `full`)),
      (this.fx = new cn()),
      (this.egi = new An(Wn));
    let n = t.floorY ?? 0;
    (this.egi.floorY = n),
      (this.egiRef = { obj: this.egi.obj, len: this.egi.len, r: this.egi.r }),
      (this.brain = new yn(
        this.squid,
        this.fx,
        this.egiRef,
        t.home ?? new o(0, n + 1, 0),
      )),
      (this.brain.floorY = n),
      (this.fx.floorY = n + 0.005),
      (this.line = new ie(
        new j().setFromPoints([new o(), new o()]),
        new _e({ color: 15265524, transparent: !0, opacity: 0.6 }),
      )),
      (this.line.frustumCulled = !1),
      this.object.add(this.squid.root, this.fx.group, this.egi.obj, this.line),
      this.setMotion(`hover`);
  }
  get id() {
    return this.squid.sp.id;
  }
  get mantleLength() {
    return this.squid.ml;
  }
  get triangles() {
    return this.squid.triangles;
  }
  get floorY() {
    return this.brain.floorY;
  }
  get surfaceY() {
    return this.brain.surfaceY;
  }
  get showSurface() {
    return this.brain.showSurface;
  }
  get inAir() {
    return this.brain.inAir;
  }
  get label() {
    return this.brain.label;
  }
  setMotion(e) {
    (this.motion = e), this.brain.setMode(e);
  }
  spitInk() {
    this.brain.spitInk();
  }
  getCenter(e = new o()) {
    return (
      this.squid.root.updateMatrixWorld(),
      e
        .set(0, 0, -this.squid.ml * 0.2)
        .applyMatrix4(this.squid.root.matrixWorld)
    );
  }
  update(e) {
    let t = this.brain;
    t.update(e), this.squid.update(e), this.fx.update(e);
    let n = this.egi.obj,
      r = n.position.distanceTo(this.prevEgi) / Math.max(e, 1e-4);
    if (
      (this.prevEgi.copy(n.position),
      (this.egi.flutter = Math.min(1.5, 0.35 + r * 3)),
      (this.egi.water = !t.inAir),
      this.egi.update(e),
      n.updateMatrixWorld(),
      (this.line.visible = t.egiShown),
      this.line.visible)
    ) {
      let e = this.line.geometry.attributes.position,
        r = this.tmp.copy(this.egi.eyeLocal).applyMatrix4(n.matrixWorld),
        i = t.mode === `hooked` ? t.anchor : this.up.set(r.x, r.y + 4, r.z);
      e.setXYZ(0, r.x, r.y, r.z),
        e.setXYZ(1, i.x, i.y, i.z),
        (e.needsUpdate = !0);
    }
  }
  dispose() {
    this.object.removeFromParent(),
      this.squid.dispose(),
      this.fx.dispose(),
      this.egi.obj.traverse((e) => {
        e instanceof u && e.geometry.dispose();
      }),
      this.line.geometry.dispose(),
      this.line.material.dispose();
  }
};
function qn(e, t) {
  return new Kn(e, t);
}
var Jn = class {
    url;
    ids;
    scene = new h();
    actor = null;
    floor;
    floorMat;
    surface;
    center = new o();
    move = new o();
    loading = null;
    constructor(e, t, r) {
      (this.url = t), (this.ids = r);
      let i = this.scene,
        a = new n(e);
      (i.environment = a.fromScene(new Te(), 0.04).texture),
        (i.environmentIntensity = 0.6),
        a.dispose(),
        i.add(new fe(14085375, 6974040, 0.9));
      let o = new v(16774368, 2);
      o.position.set(1.5, 4, 1), i.add(o);
      let s = new v(12573951, 0.6);
      s.position.set(-1, 1.5, -3), i.add(s);
      let l = document.createElement(`canvas`);
      l.width = l.height = 256;
      let d = l.getContext(`2d`),
        f = d.createRadialGradient(128, 128, 0, 128, 128, 128);
      f.addColorStop(0, `rgba(255,255,255,1)`),
        f.addColorStop(0.55, `rgba(255,255,255,0.85)`),
        f.addColorStop(1, `rgba(255,255,255,0)`),
        (d.fillStyle = f),
        d.fillRect(0, 0, 256, 256);
      let p = new O(l);
      (p.colorSpace = g),
        (this.floorMat = new c({ map: p, transparent: !0, alphaTest: 0.02 })),
        (this.floor = new u(new ae(1, 64), this.floorMat)),
        (this.floor.rotation.x = -Math.PI / 2),
        (this.floor.renderOrder = -1),
        i.add(this.floor),
        (this.surface = new u(
          new ae(1, 64),
          new _({
            color: 2912136,
            roughness: 0.15,
            transparent: !0,
            opacity: 0.6,
            side: 2,
            depthWrite: !1,
          }),
        )),
        (this.surface.rotation.x = -Math.PI / 2),
        i.add(this.surface);
    }
    load() {
      return (this.loading ??= Gn(this.url, this.ids));
    }
    get loaded() {
      return this.actor !== null;
    }
    async spawn(e, t, n) {
      await this.load(), this.actor?.dispose();
      let r = qn(e, { detail: n });
      r.setMotion(t), this.scene.add(r.object), (this.actor = r);
      for (let e = 0; e < 30; e++) r.update(1 / 60);
      return this.place(), r;
    }
    setMotion(e) {
      this.actor?.setMotion(e), this.place();
    }
    place() {
      let e = this.actor;
      if (!e) return;
      let t = Hn.find((t) => t.id === e.motion)?.place ?? `water`;
      (this.floor.visible = t === `floor` || t === `land`),
        this.floorMat.color.set(t === `land` ? 10131600 : 11970180),
        (this.floor.position.y = e.floorY),
        this.floor.scale.setScalar(e.mantleLength * 3),
        this.surface.scale.setScalar(e.mantleLength * 4);
    }
    get inAir() {
      return this.actor?.inAir ?? !1;
    }
    update(e, t, n, r) {
      let i = this.actor;
      i &&
        (i.update(e),
        (this.surface.visible = i.showSurface),
        (this.surface.position.y = i.surfaceY),
        this.focus(i),
        this.move
          .copy(this.center)
          .sub(r)
          .multiplyScalar(1 - Math.exp(-4 * t)),
        r.add(this.move),
        n.position.add(this.move));
    }
    focus(e) {
      e.getCenter(this.center),
        e.brain.egiShown &&
          !e.brain.holding &&
          this.center.lerp(e.egi.obj.position, 0.4);
    }
    snap(e, t) {
      this.actor &&
        (this.focus(this.actor),
        e.position.add(this.move.copy(this.center).sub(t)),
        t.copy(this.center));
    }
  },
  Yn = [
    {
      id: `redbee`,
      ja: `レッドビーシュリンプ`,
      en: `Red bee shrimp`,
      lengthMm: 26,
    },
    { id: `tenaga`, ja: `テナガエビ`, en: `Long-armed prawn`, lengthMm: 70 },
  ],
  Xn = [
    {
      id: `auto`,
      ja: `おまかせ`,
      en: `Auto`,
      noteJa: `食べる・歩く・泳ぐを、ときどき跳ねながら、自分で切り替える。`,
      noteEn: `Switches by itself between grazing, walking and swimming, with an occasional flip.`,
    },
    {
      id: `graze`,
      ja: `食べる`,
      en: `Graze`,
      noteJa: `止まって、小さなはさみで底の餌をつまんで口へ運ぶ。触角はゆれ、腹肢はゆっくりあおぐ。`,
      noteEn: `Stands still and picks at the floor with its small claws, bringing food to the mouth.`,
    },
    {
      id: `walk`,
      ja: `歩く`,
      en: `Walk`,
      noteJa: `歩脚を順に運んで、底をゆっくり歩き回る。`,
      noteEn: `Walks around on the floor, stepping its walking legs in turn.`,
    },
    {
      id: `swim`,
      ja: `泳ぐ`,
      en: `Swim`,
      noteJa: `腹肢をこいで浮き上がり、脚をたたんで前へ泳ぐ。`,
      noteEn: `Paddles its swimmerets to rise, folds its legs and swims forward.`,
    },
    {
      id: `flip`,
      ja: `跳ねる`,
      en: `Flip`,
      noteJa: `腹を勢いよく曲げて、尾扇で後ろへ跳ねる（驚いたときの逃げ方）。`,
      noteEn: `Snaps its abdomen and tail fan to dart backwards (the escape reflex).`,
    },
  ],
  Zn = class {
    id;
    body;
    h0;
    object;
    motion = `auto`;
    far = !1;
    constructor(e, t, n) {
      (this.id = e),
        (this.body = t),
        (this.h0 = n),
        (this.object = t.object),
        (this.object.name = `shrimp-${e}`);
    }
    get length() {
      return Yn.find((e) => e.id === this.id).lengthMm / 1e3;
    }
    get triangles() {
      let e = 0;
      return (
        this.object.traverseVisible((t) => {
          let n = t;
          if (!n.isMesh) return;
          let r = n.geometry,
            i = r.index ? r.index.count : r.attributes.position.count;
          e += Math.min(i, r.drawRange.count) / 3;
        }),
        Math.round(e)
      );
    }
    get lift() {
      return this.body.lift * 0.001;
    }
    setMotion(e) {
      (this.motion = e), this.body.setMode(e);
    }
    setDetail(e) {
      (this.far = e === `low`), this.body.merged?.setFar(this.far);
    }
    getCenter(e = new o()) {
      let t = this.object;
      return (
        t.updateMatrixWorld(),
        e
          .set(-0.15 * this.length * 1e3, this.h0 + this.body.lift, 0)
          .applyMatrix4(t.matrixWorld)
      );
    }
    update(e) {
      this.body.update(e);
    }
    dispose() {
      this.object.removeFromParent();
      let e = new Set();
      this.object.traverse((t) => {
        let n = t;
        if (n.geometry) {
          n.geometry.dispose();
          for (let t of Array.isArray(n.material) ? n.material : [n.material])
            t && e.add(t);
        }
      }),
        e.forEach((e) => e.dispose());
    }
  };
async function Qn(e, t = {}) {
  let n = t.folder ?? `./`,
    r = typeof n == `string` ? (e) => n.replace(/\/?$/, `/`) + e : n,
    i;
  if (e === `tenaga`) {
    let e = new Ze();
    $e(e), et(e), (e.merged = Le(e)), tt(e, await Qe(e, r)), (i = e);
  } else if (e === `redbee`) {
    let e = new je();
    Fe(e), Me(e), (e.merged = Le(e)), Ne(e, await Ae(e, r)), (i = e);
  } else throw Error(`shrimp-kit: unknown shrimp "${e}"`);
  t.home && i.home.copy(t.home), t.range && (i.range = t.range);
  let a = t.floorY ?? 0;
  i.groundAt = t.groundAt ?? (() => a);
  let o = i.object;
  return (
    o.position.set(i.home.x, i.groundAt(i.home.x, i.home.y), i.home.y),
    o.traverse((e) => {
      e.isMesh && (e.castShadow = e.receiveShadow = !0);
    }),
    new Zn(e, i, e === `tenaga` ? 14 : Ie)
  );
}
function $n(e) {
  let t = new f(),
    n = Re(11),
    i = [];
  for (let e = 0; e < 6; e++) {
    let e = Ye(new m(1, 3).deleteAttribute(`normal`).deleteAttribute(`uv`)),
      t = e.getAttribute(`position`),
      r = new o(),
      a = [n() * 6, n() * 6, n() * 6];
    for (let e = 0; e < t.count; e++) {
      r.fromBufferAttribute(t, e);
      let n =
        1 +
        0.18 * Math.sin(r.x * 3.1 + a[0]) * Math.sin(r.y * 2.7 + a[1]) +
        0.1 * Math.sin(r.z * 4.3 + a[2]) +
        0.05 * Math.sin(r.x * 11 + a[1]) * Math.sin(r.z * 13 + a[0]) +
        0.035 * Math.sin(r.y * 17 + a[2]);
      r.multiplyScalar(n), (r.y *= 0.72), t.setXYZ(e, r.x, r.y, r.z);
    }
    e.computeVertexNormals(), i.push(e);
  }
  let a = new _({ color: 16777215, roughness: 0.9 });
  a.onBeforeCompile = (e) => {
    (e.vertexShader = e.vertexShader
      .replace(
        `#include <common>`,
        `#include <common>
varying vec3 vSoilP;`,
      )
      .replace(
        `#include <begin_vertex>`,
        `#include <begin_vertex>
#ifdef USE_INSTANCING
vSoilP = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
#else
vSoilP = (modelMatrix * vec4(transformed, 1.0)).xyz;
#endif`,
      )),
      (e.fragmentShader = e.fragmentShader
        .replace(
          `#include <common>`,
          `#include <common>
varying vec3 vSoilP;
${Pe}`,
        )
        .replace(
          `#include <color_fragment>`,
          `#include <color_fragment>
float sp = shNoise(vSoilP * 9000.0);
diffuseColor.rgb *= 0.75 + 0.5 * shNoise(vSoilP * 2500.0) + 1.8 * smoothstep(0.88, 0.97, sp);`,
        )
        .replace(
          `#include <normal_fragment_maps>`,
          `#include <normal_fragment_maps>
normal = shBump(normal, shNoise(vSoilP * 3000.0) * 0.6 + shNoise(vSoilP * 9000.0) * 0.4, 0.00006);`,
        ));
  };
  let s = new u(
    new ae(e * 1.15, 64).rotateX(-Math.PI / 2),
    new c({ color: new E().setRGB(0.002, 0.0018, 0.0015) }),
  );
  (s.position.y = -8e-4), (s.receiveShadow = !0), t.add(s);
  let l = 7e3,
    p = new C(),
    h = new pe(),
    g = new d(),
    v = new E();
  for (let s of i) {
    let i = new r(s, a, l);
    for (let t = 0; t < l; t++) {
      let r = n() * Math.PI * 2,
        a = Math.sqrt(n()) * e,
        s = 38e-5 + n() * 4e-4;
      g.set(n() * 0.6, n() * 6.3, n() * 0.6),
        h.setFromEuler(g),
        p.compose(
          new o(Math.cos(r) * a, -s * 0.35 + n() * 4e-4, Math.sin(r) * a),
          h,
          new o(s, s, s * (0.8 + n() * 0.4)),
        ),
        i.setMatrixAt(t, p);
      let c = 0.008 + n() * 0.016;
      v.setRGB(c * 1.15, c * 0.95, c * 0.75), i.setColorAt(t, v);
    }
    (i.castShadow = !1), (i.receiveShadow = !0), t.add(i);
  }
  return t;
}
var er = { redbee: 6e-4, tenaga: 8e-4 },
  tr = { redbee: 0.035, tenaga: 0.08 },
  nr = class {
    url;
    scene = new h();
    actor = null;
    soil = new Map();
    key;
    center = new o();
    move = new o();
    token = 0;
    constructor(e, t) {
      this.url = t;
      let r = this.scene,
        i = new n(e);
      (r.environment = i.fromScene(new Te(), 0.04).texture),
        (r.environmentIntensity = 0.35),
        i.dispose();
      let a = new se(new E().setRGB(1, 0.97, 0.92), 3.2, 0, 0.5, 0.9, 0);
      (a.castShadow = !0),
        a.shadow.mapSize.set(2048, 2048),
        (a.shadow.bias = -5e-5),
        (a.shadow.normalBias = 4e-5),
        (this.key = a);
      let o = new v(new E().setRGB(0.55, 0.7, 1), 0.35);
      o.position.set(0.3, 0.15, 0.5),
        r.add(
          a,
          a.target,
          o,
          new fe(
            new E().setRGB(0.6, 0.7, 0.9),
            new E().setRGB(0.06, 0.05, 0.04),
            0.35,
          ),
        );
    }
    get loaded() {
      return this.actor !== null;
    }
    async spawn(e, t, n) {
      let r = ++this.token,
        i = await Qn(e, { folder: this.url, range: tr[e], floorY: er[e] });
      if (r !== this.token) return i.dispose(), null;
      this.actor?.dispose(),
        i.setMotion(t),
        i.setDetail(n),
        this.scene.add(i.object),
        (this.actor = i);
      for (let [t, n] of this.soil) n.visible = t === e;
      if (!this.soil.has(e)) {
        let t = $n(e === `tenaga` ? 0.2 : 0.075);
        this.soil.set(e, t), this.scene.add(t);
      }
      let a = i.length / 0.026;
      this.key.position.set(-0.08 * a, 0.32 * a, -0.06 * a),
        (this.key.shadow.camera.near = 0.2 * a),
        (this.key.shadow.camera.far = 0.5 * a),
        this.key.shadow.camera.updateProjectionMatrix();
      for (let e = 0; e < 30; e++) i.update(1 / 60);
      return i;
    }
    setMotion(e) {
      this.actor?.setMotion(e);
    }
    setDetail(e) {
      this.actor?.setDetail(e);
    }
    update(e, t, n, r) {
      let i = this.actor;
      i &&
        (i.update(e),
        i.getCenter(this.center),
        this.move
          .copy(this.center)
          .sub(r)
          .multiplyScalar(1 - Math.exp(-2.5 * t)),
        r.add(this.move),
        n.position.add(this.move));
    }
    snap(e, t) {
      this.actor &&
        (this.actor.getCenter(this.center),
        e.position.add(this.move.copy(this.center).sub(t)),
        t.copy(this.center));
    }
  },
  rr = (e) => Yn.find((t) => t.id === e).lengthMm / 1e3,
  R = {
    squidTetra: {
      ja: `イカ・カージナルテトラの水槽`,
      en: `Squid and cardinal tetra tanks`,
    },
    tetra: { ja: `カージナルテトラの水槽`, en: `Cardinal tetra tank` },
    river: { ja: `日本淡水魚の水槽`, en: `Japanese freshwater fish tank` },
  },
  ir = [
    {
      id: `r0`,
      group: `rock`,
      ja: `大きな岩`,
      en: `Large crag`,
      tank: R.squidTetra,
    },
    {
      id: `r1`,
      group: `rock`,
      ja: `平たい岩`,
      en: `Flat slab`,
      tank: R.squidTetra,
    },
    {
      id: `r2`,
      group: `rock`,
      ja: `丸い岩`,
      en: `Boulder`,
      tank: R.squidTetra,
    },
    {
      id: `r3`,
      group: `rock`,
      ja: `角ばった岩`,
      en: `Block`,
      tank: R.squidTetra,
    },
    ...[1, 2, 3, 4].map((e) => ({
      id: `k${e}`,
      group: `rock`,
      ja: `風山石 ${e}`,
      en: `Fuzan stone ${e}`,
      tank: R.river,
    })),
    {
      id: `sword`,
      group: `plant`,
      ja: `アマゾンソード（広がる株）`,
      en: `Amazon sword (rosette)`,
      tank: R.tetra,
    },
    {
      id: `sword_upright`,
      group: `plant`,
      ja: `アマゾンソード（立つ株）`,
      en: `Amazon sword (upright)`,
      tank: R.tetra,
    },
    {
      id: `sword_photo`,
      group: `plant`,
      ja: `アマゾンソード（広がる株・写真らしい）`,
      en: `Amazon sword (rosette, photoreal)`,
      tank: R.tetra,
    },
    {
      id: `sword_upright_photo`,
      group: `plant`,
      ja: `アマゾンソード（立つ株・写真らしい）`,
      en: `Amazon sword (upright, photoreal)`,
      tank: R.tetra,
    },
    {
      id: `coral_sand`,
      group: `sand`,
      ja: `サンゴ砂`,
      en: `Coral sand`,
      tank: R.squidTetra,
    },
    {
      id: `river_sand`,
      group: `sand`,
      ja: `川砂`,
      en: `River sand`,
      tank: R.river,
    },
  ],
  ar = {
    r0: `coral_sand`,
    r1: `coral_sand`,
    r2: `coral_sand`,
    r3: `coral_sand`,
    k1: `river_sand`,
    k2: `river_sand`,
    k3: `river_sand`,
    k4: `river_sand`,
    sword: `coral_sand`,
    sword_upright: `coral_sand`,
    sword_photo: `coral_sand`,
    sword_upright_photo: `coral_sand`,
    coral_sand: `coral_sand`,
    river_sand: `river_sand`,
  },
  or = (e) =>
    e
      .replace(/^rocks\//, `aquarium/`)
      .replace(/^stones\//, `stones/lite/`)
      .replace(/^sand\//, `aquarium/`),
  sr = (e) =>
    it.flatMap((t) =>
      [``, `_n`, `_h`].map((n) => `rocks/rock_${e}_${t.name}${n}.webp`),
    ),
  cr = (e) => [
    `stones/${e}.stq`,
    ...ct.flatMap((t) =>
      [``, `_n`, `_h`].map((n) => `stones/${e}_${t.name}${n}.avif`),
    ),
  ],
  lr = [
    `plants/sword_leaf.webp`,
    `plants/sword_leaf_n.webp`,
    `plants/skin_sword_petiole.webp`,
    `plants/skin_sword_petiole_n.webp`,
  ],
  ur = [...lr, `plants/sword_leaf_flat.webp`],
  dr = {
    sword: { style: `rosette`, look: `cg`, seed: 206 },
    sword_upright: { style: `upright`, look: `cg`, seed: 208 },
    sword_photo: { style: `rosette`, look: `photo`, seed: 206 },
    sword_upright_photo: { style: `upright`, look: `photo`, seed: 208 },
  },
  fr = (e) => [
    `sand/${e}sand_top.webp`,
    `sand/${e}sand_top_nrm.avif`,
    `sand/${e}sand_side.webp`,
  ],
  pr = ir.map((e) => ({
    ...e,
    files:
      e.group === `rock`
        ? e.id.startsWith(`k`)
          ? cr(e.id)
          : sr(e.id)
        : e.group === `plant`
          ? dr[e.id]?.look === `photo`
            ? ur
            : lr
          : fr(e.id === `river_sand` ? `river_` : ``),
  }));
function mr(e, t) {
  let n = typeof e == `function` ? e : (t) => e + t,
    r = { value: 0 },
    i = new Map(),
    a = (e, t) => (i.has(e) || i.set(e, t()), i.get(e)),
    o = (e) =>
      a(`img:${e}`, async () => {
        let t = await fetch(n(e));
        if (!t.ok) throw Error(`${e}: ${t.status}`);
        let r = await t.blob(),
          i = new Image();
        return (
          await new Promise((t, n) => {
            (i.onload = t),
              (i.onerror = () => n(Error(`${e}: cannot decode`))),
              (i.src = URL.createObjectURL(r));
          }),
          i
        );
      }),
    s = (e, t, n) =>
      a(`tex:${e}`, async () => {
        let r = new le(await o(e));
        return (
          (r.colorSpace = t ? g : ``),
          (r.wrapS = r.wrapT = n),
          (r.anisotropy = 16),
          (r.needsUpdate = !0),
          r
        );
      }),
    c = (e) =>
      a(`rock:${e}`, async () => {
        let t = ot.find((t) => t.id === e),
          n = (t, n) =>
            Promise.all(
              it.map((r) => s(`rocks/rock_${e}_${r.name}${t}.webp`, n, A)),
            ),
          [r, i, a] = await Promise.all([
            n(``, !0),
            n(`_n`, !1),
            Promise.all(it.map((t) => o(`rocks/rock_${e}_${t.name}_h.webp`))),
          ]),
          c = rt(t);
        return at(c, t, a), { def: t, g: c, col: r, nrm: i };
      }),
    d = async (e, t, n, r) => {
      let i = await Promise.all(
          ct.map((n) => o(`stones/${e}_${n.name}${t}.avif`)),
        ),
        a = i[0].naturalWidth,
        s = i[0].naturalHeight,
        c = new Uint8Array(a * s * 4 * i.length),
        u = document.createElement(`canvas`);
      (u.width = a), (u.height = s);
      let d = u.getContext(`2d`, { willReadFrequently: !0 }),
        f = [];
      i.forEach((e, t) => {
        d.clearRect(0, 0, a, s),
          d.save(),
          d.translate(0, s),
          d.scale(1, -1),
          d.drawImage(e, 0, 0, a, s),
          d.restore(),
          c.set(d.getImageData(0, 0, a, s).data, t * a * s * 4),
          r &&
            (d.clearRect(0, 0, a, s),
            d.drawImage(e, 0, 0, a, s),
            f.push(d.getImageData(0, 0, a, s)));
      });
      let p = new l(c, a, s, i.length);
      return (
        (p.colorSpace = n ? g : ``),
        (p.minFilter = te),
        (p.magFilter = oe),
        (p.generateMipmaps = !0),
        (p.anisotropy = 8),
        (p.needsUpdate = !0),
        { tex: p, data: f }
      );
    },
    m = (e) =>
      a(`stone:${e}`, async () => {
        let r = await fetch(n(`stones/${e}.stq`));
        if (!r.ok) throw Error(`stones/${e}.stq: ${r.status}`);
        let i = await st(await r.arrayBuffer()),
          a = ft(i),
          o = ct.map((e) => ut(i.pos, e)),
          [s, c, l] = await Promise.all([
            d(e, ``, !0, !1),
            d(e, `_n`, !1, !1),
            d(e, `_h`, !1, !0),
          ]);
        return (
          dt(t, a, o),
          pt(a, o, l.data, 0.005),
          { g: a, cams: o, col: s.tex, nrm: c.tex }
        );
      }),
    h = () =>
      a(`sword`, async () => {
        let [e, t, n, r] = await Promise.all([
          s(`plants/sword_leaf.webp`, !0, A),
          s(`plants/sword_leaf_n.webp`, !1, A),
          s(`plants/skin_sword_petiole.webp`, !0, Ce),
          s(`plants/skin_sword_petiole_n.webp`, !1, Ce),
        ]);
        for (let n of [e, t]) n.anisotropy = 8;
        return { map: e, normal: t, petiole: n, petioleN: r };
      }),
    v = () =>
      a(`sword-flat`, async () => {
        let e = await s(`plants/sword_leaf_flat.webp`, !0, A);
        return (e.anisotropy = 8), e;
      }),
    b = (e) =>
      a(`sand:${e}`, async () => {
        let t = e === `river_sand` ? `river_` : ``,
          [n, r, i] = await Promise.all([
            s(`sand/${t}sand_top.webp`, !0, Ce),
            s(`sand/${t}sand_top_nrm.avif`, !1, Ce),
            s(`sand/${t}sand_side.webp`, !0, Ce),
          ]);
        i.wrapT = y;
        let a = new _({
          map: n,
          normalMap: r,
          normalScale: new S(0.8, 0.8),
          roughness: 0.95,
          metalness: 0,
        });
        return (
          a.color.setRGB(
            ...(e === `coral_sand` ? [0.92, 0.92, 0.82] : [0.95, 0.95, 0.95]),
          ),
          (a.onBeforeCompile = (e) => {
            (e.vertexShader =
              `varying vec3 vWp;
` +
              e.vertexShader.replace(
                `#include <worldpos_vertex>`,
                `#include <worldpos_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`,
              )),
              (e.fragmentShader =
                `varying vec3 vWp;
          float sdH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          float sdN(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(mix(sdH(i), sdH(i + vec2(1, 0)), u.x), mix(sdH(i + vec2(0, 1)), sdH(i + vec2(1, 1)), u.x), u.y); }
` +
                e.fragmentShader.replace(
                  `#include <map_fragment>`,
                  `#include <map_fragment>
            diffuseColor.rgb *= 0.95 + 0.1 * sdN(vWp.xz * 1.7 + 3.0) + 0.06 * (sdN(vWp.xz * 6.5 - 2.0) - 0.5);
            diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.04, 1.0, 0.9), sdN(vWp.xz * 2.6 + 9.0) * 0.6);`,
                ));
          }),
          (a.customProgramCacheKey = () => `kit-sand-top`),
          {
            topMat: a,
            sideMat: new _({ map: i, roughness: 0.95, metalness: 0 }),
          }
        );
      }),
    x = async (e, t, n, r) => {
      let { topMat: i, sideMat: a } = await b(e),
        o = (e, t) => {
          let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
          return n - Math.floor(n);
        },
        s = (e, t) => {
          let n = Math.floor(e),
            r = Math.floor(t),
            i = e - n,
            a = t - r,
            s = i * i * (3 - 2 * i),
            c = a * a * (3 - 2 * a),
            l = o(n, r),
            u = o(n + 1, r),
            d = o(n, r + 1),
            f = o(n + 1, r + 1);
          return l + (u - l) * s + (d - l) * c + (l - u - d + f) * s * c;
        },
        c = (e, t) =>
          0.006 * (s(e * 9 + 3, t * 9) - 0.5) +
          0.002 * (s(e * 30, t * 30 + 7) - 0.5),
        l = new f(),
        d = Math.max(8, Math.round(t / 0.006)),
        m = Math.max(8, Math.round(n / 0.006)),
        h = new p(t, n, d, m);
      h.rotateX(-Math.PI / 2);
      let g = h.attributes.position,
        _ = h.attributes.uv;
      for (let e = 0; e < g.count; e++)
        g.setY(e, c(g.getX(e), g.getZ(e))),
          _.setXY(e, g.getX(e) / 0.1, -g.getZ(e) / 0.1);
      h.computeVertexNormals();
      let v = new u(h, i);
      (v.receiveShadow = !0), l.add(v);
      let y = (e, t, n) => {
        let i = [],
          o = [],
          s = [];
        for (let a = 0; a <= e; a++) {
          let l = a / e,
            [u, d] = t(l),
            f = c(u, d);
          i.push(u, -r, d, u, f, d),
            o.push((l * n) / 0.08, 0, (l * n) / 0.08, (f + r) / 0.08),
            a < e &&
              s.push(
                a * 2,
                a * 2 + 2,
                a * 2 + 1,
                a * 2 + 1,
                a * 2 + 2,
                a * 2 + 3,
              );
        }
        let d = new j();
        d.setAttribute(`position`, new Se(i, 3)),
          d.setAttribute(`uv`, new Se(o, 2)),
          d.setIndex(s),
          d.computeVertexNormals(),
          l.add(new u(d, a));
      };
      return (
        y(d, (e) => [-t / 2 + e * t, n / 2], t),
        y(m, (e) => [t / 2, n / 2 - e * n], n),
        y(d, (e) => [t / 2 - e * t, -n / 2], t),
        y(m, (e) => [-t / 2, -n / 2 + e * n], n),
        l
      );
    },
    C = (e, t) => {
      let n = e.geometry.boundingBox;
      e.position.set(
        -(n.min.x + n.max.x) / 2,
        -n.min.y - (n.max.y - n.min.y) * t,
        -(n.min.z + n.max.z) / 2,
      );
      let r = new f();
      return r.add(e), r;
    };
  async function w(e, t = {}) {
    if (!pr.find((t) => t.id === e)) throw Error(`no object "${e}"`);
    let n;
    if (e === `coral_sand` || e === `river_sand`)
      n = await x(e, t.width ?? 0.4, t.depth ?? 0.4, t.thickness ?? 0.06);
    else if (dr[e]) {
      let { style: i, look: a, seed: o } = dr[e],
        s = { time: r, gain: { value: t.gain ?? 1.2 }, sway: { value: 1 } },
        c = a === `photo` ? { ...(await h()), flat: await v() } : await h();
      n = mt(s, c, t.seed ?? o, t.scale ?? 1, i, a);
    } else if (e.startsWith(`r`)) {
      let i = await c(e),
        a = new u(
          i.g,
          nt(i.def, i.col, i.nrm, t.gain ?? 1.5, r, t.caustics ?? !1),
        );
      (a.castShadow = a.receiveShadow = !0),
        (n = C(
          a,
          (t.bury ?? i.def.bury) *
            ((2 * i.def.ry) / (i.g.boundingBox.max.y - i.g.boundingBox.min.y)),
        ));
    } else {
      let i = await m(e),
        a = new u(
          i.g,
          lt(i.cams, i.col, i.nrm, {
            gain: { value: t.gain ?? 0.8 },
            time: r,
            caustics: t.caustics ?? !1,
          }),
        );
      (a.castShadow = a.receiveShadow = !0), (n = C(a, t.bury ?? 0.15));
    }
    return (n.name = e), n;
  }
  return {
    load: w,
    time: r,
    update(e) {
      r.value += e;
    },
  };
}
function hr(e) {
  let t = 0;
  return (
    e.traverse((e) => {
      let n = e.geometry;
      n && (t += (n.index ? n.index.count : n.attributes.position.count) / 3);
    }),
    Math.round(t)
  );
}
var gr = class {
    has;
    scene = new h();
    kit;
    current = null;
    token = 0;
    constructor(e, t, r = () => !0) {
      (this.has = r), (this.kit = mr(t, e));
      let i = this.scene,
        a = new n(e);
      (i.environment = a.fromScene(new Te(), 0.04).texture),
        (i.environmentIntensity = 0.45),
        a.dispose(),
        i.add(new fe(15003391, 4867132, 0.7));
      let o = new v(16774376, 2);
      o.position.set(-1.2, 3, 2), i.add(o);
      let s = new v(12573951, 0.5);
      s.position.set(1.5, 1.2, -2.5), i.add(s);
    }
    async show(e) {
      let t = ++this.token,
        n = pr.find((t) => t.id === e),
        r = new f(),
        i = 0;
      if (n.group === `sand`) {
        let t = await this.kit.load(e, {
          width: 0.4,
          depth: 0.4,
          thickness: 0.06,
        });
        r.add(t), (i = hr(t));
      } else {
        let t = await this.kit.load(e);
        i = hr(t);
        let n = new ce().setFromObject(t),
          a = Math.max(0.3, (n.max.x - n.min.x) * 1.5 + 0.06),
          o = Math.max(0.3, (n.max.z - n.min.z) * 1.5 + 0.06);
        r.add(t),
          this.has(ar[e]) &&
            r.add(
              await this.kit.load(ar[e], {
                width: a,
                depth: o,
                thickness: 0.05,
              }),
            );
      }
      if (t !== this.token) return !1;
      this.current && this.scene.remove(this.current.group), this.scene.add(r);
      let a = new ce().setFromObject(r.children[0]);
      return (
        (a.min.y = Math.max(a.min.y, n.group === `sand` ? -0.06 : 0)),
        (this.current = {
          id: e,
          group: r,
          triangles: i,
          size: a.getSize(new o()),
          center: a.getCenter(new o()),
        }),
        !0
      );
    }
    update(e) {
      this.kit.update(e);
    }
  },
  _r = `fish-gallery.download`,
  vr = {
    ja: {
      pick: (e) => `${e}をダウンロードに入れる`,
      all: `すべて選ぶ`,
      none: `すべて外す`,
      idle: `チェックしたものをダウンロード`,
      go: `まとめてダウンロード`,
      count: (e, t) => `${e} 件・${t}`,
      busy: (e) => `まとめています… ${e}%`,
      done: `ダウンロードしました`,
      fail: `うまくいきませんでした。もう一度押してください`,
      clear: `選択を外す`,
      more: (e) => ` ほか ${e} 件`,
      making: `魚の作り方（作るときに使ったスクリプト）も入れる`,
      howto: `<b>使い方</b>：解凍したフォルダを Claude Code や Codex などの AI エージェントに渡し、「README.md を読んで、このプロジェクトのシーンに入れて」のように頼んでください。three.js ならそのまま動き、README にはほかのエンジン（Unity・Godot など）へ移すときの手がかりもあります。`,
    },
    en: {
      pick: (e) => `Add ${e} to the download`,
      all: `Select all`,
      none: `Clear all`,
      idle: `Download what you check`,
      go: `Download`,
      count: (e, t) => `${e} item${e === 1 ? `` : `s`} · ${t}`,
      busy: (e) => `Packing… ${e}%`,
      done: `Downloaded`,
      fail: `Something went wrong. Please try again`,
      clear: `Clear`,
      more: (e) => ` and ${e} more`,
      making: `Also include how to make fish (the scripts used to make them)`,
      howto: `<b>How to use</b>: hand the unzipped folder to an AI agent such as Claude Code or Codex and ask, for example, “Read README.md and add these to this project’s scene.” It runs as-is with three.js, and the README also has pointers for porting to other engines (Unity, Godot, …).`,
    },
  },
  yr = () => (document.documentElement.lang === `en` ? `en` : `ja`),
  br = () => vr[yr()],
  z = (e) => document.getElementById(e),
  xr = (e) => `${(e / 1024 / 1024).toFixed(1)} MB`,
  Sr = `
#fishList > button, #objList button { position: relative; padding-right: 38px; }
.pick { position: absolute; right: 9px; top: 50%; width: 22px; height: 22px; margin-top: -11px; border-radius: 6px;
  border: 1.5px solid #5d7699; background: #0f1824; display: flex; align-items: center; justify-content: center; cursor: pointer;
  transition: background .12s, border-color .12s; }
.pick svg { width: 14px; height: 14px; opacity: 0; }
.pick:hover { border-color: #b9cbe0; }
.pick.on { background: var(--accent); border-color: var(--accent); }
.pick.on svg { opacity: 1; }
button.on .pick:not(.on) { border-color: #cfe0f7; background: #1d5fbf; }
#fishList > button.picked:not(.on), #objList button.picked:not(.on) { box-shadow: inset 0 0 0 1.5px #ffd16680; }
.pick-all { position: absolute; right: 0; top: -3px; padding: 3px 9px; font-size: 12px; background: none; color: #8fc1ff; border-radius: 7px; }
.pick-all:hover { background: var(--chip); }
#secFish, #secObjects { position: relative; }
/* タブの選んだ数：タブの右上の角に重ねる小さな丸（文字の横に並べると、狭いタブで名前とぶつかった） */
#tabs button { position: relative; }
#tabs button[data-count]::after { content: attr(data-count); position: absolute; top: -5px; right: -3px; z-index: 1; min-width: 16px; height: 16px;
  padding: 0 4px; box-sizing: border-box; border-radius: 8px; background: var(--accent); color: #13202e; font-size: 10.5px; font-weight: 700;
  line-height: 16px; text-align: center; box-shadow: 0 0 0 2px #0f1824; pointer-events: none; }
#dlBar { position: sticky; bottom: -28px; z-index: 5; margin: 16px -16px -28px; padding: 12px 16px 16px; background: var(--panel);
  border-top: 1px solid var(--line); box-shadow: 0 -8px 16px #0e162299; }
#dlSelRow { display: flex; align-items: baseline; gap: 8px; margin-bottom: 8px; font-size: 12.5px; color: #c6d4e1; }
#dlSel { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
#dlClear { flex: none; padding: 2px 8px; font-size: 12px; background: none; color: var(--muted); }
#dlClear:hover { background: var(--chip); color: var(--text); }
#dlMakingRow { display: flex; gap: 8px; align-items: flex-start; margin-bottom: 9px; font-size: 12.5px; color: #c6d4e1; cursor: pointer; line-height: 1.5; }
#dlMakingRow input { margin: 2px 0 0; accent-color: var(--accent); flex: none; }
#dlMakingRow small { color: var(--muted); }
#dlGo { position: relative; overflow: hidden; width: 100%; padding: 11px 12px; text-align: center; font-weight: 600; background: var(--blue); color: #fff; }
#dlGo:hover { background: #4a93f2; }
#dlGo:disabled { background: var(--chip); color: var(--muted); cursor: default; font-weight: 400; }
#dlGo small { display: block; color: #dce9fb; font-weight: 400; }
#dlGo .fill { position: absolute; inset: 0 auto 0 0; width: 0; background: #ffffff2e; transition: width .2s; }
#dlGo span { position: relative; }
@media (max-width: 760px) { #dlBar { order: 10; } }
`,
  Cr = `<svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#13202e" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
async function wr(e, t) {
  let n = new URL(`${e}kit/`, location.href),
    r = new URL(e, location.href),
    i;
  try {
    i = await fetch(new URL(`manifest.json`, n)).then((e) => e.json());
  } catch (e) {
    console.warn(`ダウンロードの一覧を読めませんでした`, e);
    return;
  }
  let a = new Set(),
    o = !1,
    s = !1;
  try {
    let e = JSON.parse(localStorage.getItem(_r) ?? `{}`);
    for (let t of e.items ?? []) i.items[t] && a.add(t);
    o = !!e.making;
  } catch {}
  let c = () => {
      try {
        localStorage.setItem(_r, JSON.stringify({ items: [...a], making: o }));
      } catch {}
    },
    l = Object.keys(i.items),
    u = (e) => l.filter((n) => t(n) === e),
    d = () =>
      [
        ...document.querySelectorAll(
          `#fishList > button[data-key], #objList button[data-key]`,
        ),
      ].filter((e) => i.items[e.dataset.key]);
  function f() {
    for (let e of d()) {
      let t = e.dataset.key,
        n = e.querySelector(`:scope > .pick`);
      n ||
        ((n = document.createElement(`span`)),
        (n.className = `pick`),
        n.setAttribute(`role`, `checkbox`),
        (n.innerHTML = Cr),
        n.addEventListener(`click`, (e) => {
          e.stopPropagation(), e.preventDefault(), p([t], !a.has(t));
        }),
        e.append(n));
      let r = a.has(t);
      n.classList.contains(`on`) !== r && n.classList.toggle(`on`, r),
        e.classList.contains(`picked`) !== r && e.classList.toggle(`picked`, r),
        n.getAttribute(`aria-checked`) !== String(r) &&
          n.setAttribute(`aria-checked`, String(r));
      let o = br().pick(i.items[t].name[yr()]);
      n.title !== o && (n.title = o);
    }
    for (let e of [`secFish`, `secObjects`]) {
      let t = z(e).querySelector(`:scope > .pick-all`);
      t ||
        ((t = document.createElement(`button`)),
        (t.className = `pick-all`),
        t.addEventListener(`click`, () => {
          let e = u(document.body.dataset.tab ?? ``);
          p(e, !e.every((e) => a.has(e)));
        }),
        z(e).prepend(t));
      let n = u(document.body.dataset.tab ?? ``),
        r = n.length && n.every((e) => a.has(e)) ? br().none : br().all;
      t.textContent !== r && (t.textContent = r),
        t.classList.toggle(`hidden`, !n.length);
    }
    for (let e of document.querySelectorAll(`#tabs button[data-tab]`)) {
      let n = [...a].filter((n) => t(n) === e.dataset.tab).length;
      n ? (e.dataset.count = String(n)) : delete e.dataset.count;
    }
  }
  function p(e, t) {
    for (let n of e) t ? a.add(n) : a.delete(n);
    c(), f(), _();
  }
  function m() {
    let e = new Map();
    for (let t of l)
      a.has(t) && e.set(i.items[t].kit, [...(e.get(i.items[t].kit) ?? []), t]);
    let t = Object.keys(i.kits);
    return [...e]
      .sort((e, n) => t.indexOf(e[0]) - t.indexOf(n[0]))
      .map(([e, t]) => {
        let n = i.kits[e],
          r = new Map(),
          a = (e) => e.forEach((e) => r.set(e.path, e));
        a(n.common);
        for (let e of t) {
          let t = i.items[e];
          t.group && n.groups?.[t.group] && a(n.groups[t.group]), a(t.files);
        }
        let s = !!n.extras?.making && o;
        return (
          s && a(n.extras.making),
          {
            kit: e,
            folder: n.folder,
            ids: t,
            files: [...r.values()],
            making: s,
          }
        );
      });
  }
  let h = document.createElement(`style`);
  (h.textContent = Sr), document.head.append(h);
  let g = document.createElement(`div`);
  (g.id = `dlBar`),
    (g.innerHTML = `
    <div id="dlSelRow"><span id="dlSel"></span><button id="dlClear"></button></div>
    <label id="dlMakingRow"><input type="checkbox" id="dlMaking" /><span><span id="dlMakingText"></span> <small id="dlMakingSize"></small></span></label>
    <button id="dlGo"></button>`),
    document.querySelector(`aside`).append(g),
    z(`dlClear`).addEventListener(`click`, () => p([...a], !1)),
    z(`dlMaking`).addEventListener(`change`, (e) => {
      (o = e.target.checked), c(), _();
    }),
    z(`dlGo`).addEventListener(`click`, () => void b());
  function _() {
    let e = br(),
      t = l.filter((e) => a.has(e));
    z(`dlSelRow`).classList.toggle(`hidden`, !t.length);
    let n = t.map((e) => i.items[e].name[yr()]);
    (z(`dlSel`).textContent =
      n.length > 4
        ? n.slice(0, 4).join(`・`) + e.more(n.length - 4)
        : n.join(`・`)),
      (z(`dlSel`).title = n.join(`・`)),
      (z(`dlClear`).textContent = e.clear);
    let r = i.kits.fish?.extras?.making;
    if (
      (z(`dlMakingRow`).classList.toggle(
        `hidden`,
        !r || !t.some((e) => i.items[e].kit === `fish`),
      ),
      (z(`dlMaking`).checked = o),
      (z(`dlMakingText`).textContent = e.making),
      (z(`dlMakingSize`).textContent = r
        ? `+${xr(r.reduce((e, t) => e + t.size, 0))}`
        : ``),
      (z(`dlHowto`).innerHTML = e.howto),
      s)
    )
      return;
    let c = z(`dlGo`);
    c.disabled = !t.length;
    let u = m().reduce(
      (e, t) => e + t.files.reduce((e, t) => e + t.size, 0),
      0,
    );
    c.innerHTML = t.length
      ? `<span class="fill"></span><span>${e.go}<small>${e.count(t.length, xr(u))}</small></span>`
      : `<span>${e.idle}</span>`;
  }
  function v(e, t) {
    let n = t.ids.map((e) => ({ id: e, ...i.items[e] })),
      r = n.filter((e) => e.group === `squid`),
      a = n.filter((e) => e.group === `shrimp`),
      o = {
        making: t.making,
        squid: r.length > 0,
        shrimp: a.length > 0,
        ...Object.fromEntries(t.ids.map((e) => [e, !0])),
      },
      s = n.map((e) => `- \`${e.id}\` — ${e.name.ja} / ${e.name.en}`).join(`
`);
    return e
      .replace(/<!--if:(\w+)-->\r?\n([\s\S]*?)<!--\/if-->\r?\n/g, (e, t, n) =>
        o[t] ? n : ``,
      )
      .replaceAll(`{{ITEMS}}`, t.ids.join(` `))
      .replaceAll(
        `{{PARTS}}`,
        [...new Set(n.map((e) => e.group).filter(Boolean))].join(` `),
      )
      .replaceAll(`{{LIST}}`, s)
      .replaceAll(`{{FIRST}}`, t.ids[0])
      .replaceAll(`{{SQUIDS}}`, r.map((e) => `'${e.id}'`).join(`, `))
      .replaceAll(`{{SQUID}}`, r[0]?.id ?? ``)
      .replaceAll(`{{SHRIMP}}`, a[0]?.id ?? ``)
      .replaceAll(`{{LOADS}}`, y(n));
  }
  function y(e) {
    let t = [-0.3, 0.25, 0],
      n = [];
    return (
      e.slice(0, 3).forEach((e, r) => {
        if (e.group === `sand`)
          n.push(
            `  scene.add(await kit.load('${e.id}', { width: 1.2, depth: 0.6 }));`,
          );
        else {
          let i = e.id.replace(/[^a-z0-9_]/gi, `_`);
          n.push(
            `  const ${i} = await kit.load('${e.id}'${e.group === `plant` ? `, { seed: 3 }` : ``});`,
            `  ${i}.position.set(${t[r]}, 0, -0.1);`,
            `  scene.add(${i});`,
          );
        }
      }),
      e.length > 3 &&
        n.push(
          `  // ${e
            .slice(3)
            .map((e) => `'${e.id}'`)
            .join(`, `)}: the same way`,
        ),
      n.join(`
`)
    );
  }
  async function b() {
    if (s || !a.size) return;
    s = !0;
    let e = z(`dlGo`);
    e.disabled = !0;
    let t = m(),
      i = t.flatMap((e) => e.files.map((t) => ({ k: e, f: t }))),
      o = i.reduce((e, t) => e + t.f.size, 0),
      c = 0,
      l = () => {
        let t = Math.min(99, Math.floor((c / o) * 100));
        e.innerHTML = `<span class="fill" style="width:${t}%"></span><span>${br().busy(t)}</span>`;
      };
    l();
    try {
      let a = Array(i.length),
        o = 0;
      await Promise.all(
        Array.from({ length: 6 }, async () => {
          for (; o < i.length; ) {
            let e = o++,
              { k: t, f: s } = i[e],
              u = await fetch(
                s.url ? new URL(s.url, r) : new URL(`${t.kit}/${s.path}`, n),
              );
            if (!u.ok)
              throw Error(`${u.status} ${s.url ?? `${t.kit}/${s.path}`}`);
            let d = new Uint8Array(await u.arrayBuffer());
            (s.path === `README.md` || s.path === `example.html`) &&
              (d = new TextEncoder().encode(v(new TextDecoder().decode(d), t))),
              (a[e] = await Or(`${t.folder}/${s.path}`, d)),
              (c += s.size),
              l();
          }
        }),
      );
      let s = document.createElement(`a`);
      (s.href = URL.createObjectURL(kr(a))),
        (s.download =
          t.length === 1 ? `${t[0].folder}.zip` : `nachat-aquarium-models.zip`),
        document.body.append(s),
        s.click(),
        s.remove(),
        setTimeout(() => URL.revokeObjectURL(s.href), 6e4),
        (e.innerHTML = `<span class="fill" style="width:100%"></span><span>${br().done}</span>`);
    } catch (t) {
      console.warn(`ダウンロードできませんでした`, t),
        (e.innerHTML = `<span>${br().fail}</span>`);
    }
    setTimeout(() => {
      (s = !1), _();
    }, 2200);
  }
  let x = !1,
    S = () => {
      x ||
        ((x = !0),
        requestAnimationFrame(() => {
          (x = !1), f();
        }));
    };
  for (let e of [`fishList`, `objList`])
    new MutationObserver(S).observe(z(e), { childList: !0 });
  new MutationObserver(() => {
    f(), _();
  }).observe(document.documentElement, {
    attributes: !0,
    attributeFilter: [`lang`],
  }),
    new MutationObserver(S).observe(document.body, {
      attributes: !0,
      attributeFilter: [`data-tab`],
    }),
    f(),
    _();
}
var Tr = (() => {
  let e = new Uint32Array(256);
  for (let t = 0; t < 256; t++) {
    let n = t;
    for (let e = 0; e < 8; e++) n = n & 1 ? 3988292384 ^ (n >>> 1) : n >>> 1;
    e[t] = n >>> 0;
  }
  return e;
})();
function Er(e) {
  let t = -1;
  for (let n = 0; n < e.length; n++) t = Tr[(t ^ e[n]) & 255] ^ (t >>> 8);
  return ~t >>> 0;
}
var Dr = /\.(js|md|txt|html|json|glb|sh|py)$/i;
async function Or(e, t) {
  let n = Er(t);
  if (Dr.test(e) && typeof CompressionStream < `u`) {
    let r = new Uint8Array(
      await new Response(
        new Blob([t])
          .stream()
          .pipeThrough(new CompressionStream(`deflate-raw`)),
      ).arrayBuffer(),
    );
    if (r.length < t.length)
      return { name: e, method: 8, crc: n, size: t.length, data: r };
  }
  return { name: e, method: 0, crc: n, size: t.length, data: t };
}
function kr(e) {
  let t = new TextEncoder(),
    n = new Date(),
    r = (n.getHours() << 11) | (n.getMinutes() << 5) | (n.getSeconds() >> 1),
    i =
      ((n.getFullYear() - 1980) << 9) | ((n.getMonth() + 1) << 5) | n.getDate(),
    a = [],
    o = [],
    s = 0;
  for (let n of e) {
    let e = t.encode(n.name),
      c = new DataView(new ArrayBuffer(30));
    c.setUint32(0, 67324752, !0),
      c.setUint16(4, 20, !0),
      c.setUint16(6, 2048, !0),
      c.setUint16(8, n.method, !0),
      c.setUint16(10, r, !0),
      c.setUint16(12, i, !0),
      c.setUint32(14, n.crc, !0),
      c.setUint32(18, n.data.length, !0),
      c.setUint32(22, n.size, !0),
      c.setUint16(26, e.length, !0),
      a.push(c, e, n.data);
    let l = new DataView(new ArrayBuffer(46));
    l.setUint32(0, 33639248, !0),
      l.setUint16(4, 788, !0),
      l.setUint16(6, 20, !0),
      l.setUint16(8, 2048, !0),
      l.setUint16(10, n.method, !0),
      l.setUint16(12, r, !0),
      l.setUint16(14, i, !0),
      l.setUint32(16, n.crc, !0),
      l.setUint32(20, n.data.length, !0),
      l.setUint32(24, n.size, !0),
      l.setUint16(28, e.length, !0),
      l.setUint32(
        38,
        ((n.name.endsWith(`.sh`) ? 33261 : 33188) << 16) >>> 0,
        !0,
      ),
      l.setUint32(42, s, !0),
      o.push(l, e),
      (s += 30 + e.length + n.data.length);
  }
  let c = o.reduce((e, t) => e + t.byteLength, 0),
    l = new DataView(new ArrayBuffer(22));
  return (
    l.setUint32(0, 101010256, !0),
    l.setUint16(8, e.length, !0),
    l.setUint16(10, e.length, !0),
    l.setUint32(12, c, !0),
    l.setUint32(16, s, !0),
    new Blob([...a, ...o, l], { type: `application/zip` })
  );
}
var Ar = (document.documentElement.dataset.items ?? ``)
    .split(/\s+/)
    .filter(Boolean),
  jr = (e) => !Ar.length || Ar.includes(e.id),
  Mr = Vn.filter(jr),
  Nr = Yn.filter(jr),
  Pr = pr.filter(jr),
  Fr = [`sea`, `reef`, `fresh`, `tropical`, `plush`],
  B = (e) => Fr.includes(e),
  Ir = (e) => (B(e) ? `fish` : e),
  Lr = (e) => e.flatMap((e) => [e, e + `3d`]),
  Rr = {
    reef: new Set([
      `gamingchinanago`,
      `nishikianago`,
      `chinanago`,
      `hakofugu`,
      `utsubo`,
      `tsubameuo`,
      `mandarin`,
      `harisenbon`,
      `minokasago`,
      `tsunodashi`,
      `akanehanagoi`,
      `royalgramma`,
      `honsomewake`,
      `somewake`,
      `napoleon`,
      `mongara`,
      `hatatate`,
      `debasuzume`,
      `fueyakko`,
      `togecho`,
      `rurisuzume`,
      `tatejima`,
      `kiirohagi`,
      `nanyouhagi`,
      `kakurekumanomi`,
    ]),
    tropical: new Set([
      `hatchet`,
      `apisto`,
      `pearlgourami`,
      `polypterus`,
      `asianarowana`,
      `bristlenose`,
      `swordtail`,
      `congotetra`,
      `silverarowana`,
      `angelfish`,
      `betta`,
      `guppy`,
      `neonrainbow`,
      `discus_pigeon`,
      `otocinclus`,
      `cherrybarb`,
      `akahire`,
      `penguintetra`,
      `abeny`,
      `electricyellow`,
      `germanram`,
      `oscar`,
      `clownloach`,
      `sterbai`,
      `sumatra`,
      `zebradanio`,
      `espei`,
      `dwarfgourami`,
      `blackmolly`,
      `glowlight`,
      `piranha`,
      `cardinal`,
      `discus_blue`,
      `discus_red`,
      `discus_turq`,
      ...Lr([`neontetra`, `ramynose`, `platy`, `pandacory`]),
    ]),
    fresh: new Set([
      `azumanishiki`,
      `shubunkin`,
      `miyuki`,
      `gar`,
      `garra`,
      `baratanago`,
      `herabuna`,
      `oranda`,
      `bluegill`,
      `itou`,
      `magoi`,
      `unagi`,
      `comet`,
      `demekin`,
      `ranchu`,
      `ryukin`,
      `kamuruchi`,
      `shimadojou`,
      `kamatsuka`,
      `donko`,
      `kawamutsu`,
      `ugui`,
      `amago`,
      `youkihi`,
      `koi_ogon`,
      `koi_showa`,
      `wakasagi`,
      `oyanirami`,
      `iwana`,
      `koi_kohaku`,
      `nijimasu`,
      `oikawa_male`,
      `oikawa_female`,
      ...Lr([
        `ayu`,
        `nishikigoi`,
        `medaka`,
        `motsugo`,
        `yaritanago`,
        `yoshinobori`,
        `ginbuna`,
        `wakin`,
        `yamame`,
        `blackbass`,
        `namazu`,
        `dojou`,
      ]),
    ]),
    plush: new Set([`plush_tetra`, `plush_turq`, `plush_blue`]),
  },
  zr = (e) =>
    [`reef`, `fresh`, `tropical`, `plush`].find((t) => Rr[t].has(e)) ?? `sea`,
  Br = 20,
  Vr = `fish-gallery.view`,
  Hr = `fish-gallery.squid-view`,
  Ur = `fish-gallery.shrimp-view`,
  Wr = `fish-gallery.object-view`,
  Gr = `fish-gallery.pick`,
  Kr = {
    get(e) {
      try {
        return localStorage.getItem(e);
      } catch {
        return null;
      }
    },
    set(e, t) {
      try {
        localStorage.setItem(e, t);
      } catch {}
    },
  },
  V = vt(),
  qr = {
    from: `From the game <a href="https://cda-social.github.io/fish/">Real Fishing Simulator VR</a>`,
    tabSea: `Saltwater`,
    tabReef: `Reef`,
    tabFresh: `Freshwater`,
    tabTropical: `Tropical`,
    tabPlush: `Plush`,
    tabOther: `Others`,
    tabObjects: `Objects`,
    slow: `Slow-mo`,
    resetView: `Reset view`,
    loading: `Loading…`,
    hMotion: `Motion`,
    hDetail: `Mesh`,
    detailHigh: `Detailed`,
    detailLow: `Light (for distance)`,
    license: `<b>CC0 1.0 (public domain)</b><br />Models, textures and motion code are all free to modify, redistribute and use commercially. No permission or credit needed.<br /><span class="caution">* Biological accuracy is not guaranteed. These are 3D models in the style of each species, not exact replicas.</span><br /><small>three.js is a separate library and is not covered by CC0 (MIT License, © three.js authors; it is not included in the kits, which use your own copy).</small>`,
  },
  Jr = {
    rock: { ja: `石`, en: `Stones` },
    plant: { ja: `水草`, en: `Plants` },
    sand: { ja: `砂`, en: `Sand` },
  },
  Yr = {};
document
  .querySelectorAll(`[data-i18n]`)
  .forEach((e) => (Yr[e.dataset.i18n] = e.innerHTML));
var Xr = {
    sea: {
      ja: { title: `海水魚のモデル`, list: `海水魚` },
      en: { title: `Saltwater Fish Models`, list: `Saltwater fish` },
    },
    reef: {
      ja: { title: `熱帯海水魚のモデル`, list: `熱帯海水魚` },
      en: {
        title: `Tropical Marine Fish Models`,
        list: `Tropical marine fish`,
      },
    },
    fresh: {
      ja: { title: `淡水魚のモデル`, list: `淡水魚` },
      en: { title: `Freshwater Fish Models`, list: `Freshwater fish` },
    },
    tropical: {
      ja: { title: `熱帯淡水魚のモデル`, list: `熱帯淡水魚` },
      en: {
        title: `Tropical Freshwater Fish Models`,
        list: `Tropical freshwater fish`,
      },
    },
    plush: {
      ja: { title: `ぬいぐるみのモデル`, list: `ぬいぐるみ` },
      en: { title: `Plush Fish Models`, list: `Plush fish` },
    },
    other: {
      ja: { title: `イカ・エビのモデル`, list: `イカ・エビ` },
      en: { title: `Squid & Shrimp Models`, list: `Squid & shrimp` },
    },
    objects: {
      ja: { title: `石・水草・砂のモデル`, list: `` },
      en: { title: `Stone, Plant & Sand Models`, list: `` },
    },
  },
  H = (e) => document.getElementById(e),
  Zr = `./`,
  Qr = {
    fish: [`sea`, `reef`, `fresh`, `tropical`, `plush`],
    other: [`other`],
    objects: [`objects`],
  }[document.documentElement.dataset.kit ?? ``],
  $r = document.documentElement.dataset.check === `1`,
  ei = qe;
$r &&
  ((Yr.license = `<b>このページは開発中で未公開です。</b>`),
  (qr.license = `<b>This page is under development and not public.</b>`),
  document
    .querySelectorAll(`[data-i18n="license"]`)
    .forEach((e) => (e.innerHTML = Yr.license)));
var ti = !!Qr;
ti || (Ge(), De());
var ni = `https://cda-social.github.io/fish/`,
  ri = (e) => (!Qr || Qr.includes(zr(e.id))) && jr(e) && (!ei || ii.has(e.id)),
  ii = new Set(xt);
async function ai(e, t) {
  try {
    let n = await fetch(`__passed`, {
      method: `POST`,
      headers: { "Content-Type": `application/json` },
      body: JSON.stringify({ add: e, remove: t }),
    });
    if (!n.ok) throw Error(`${n.status} ${await n.text()}`);
    ii.clear();
    for (let e of await n.json()) ii.add(e);
    return !0;
  } catch (e) {
    return console.warn(`合格の印を書けませんでした`, e), !1;
  }
}
var oi = (e) => {
    let t = Be.filter((t) => zr(t.id) === e && ri(t));
    return $r
      ? [...t.filter((e) => ii.has(e.id)), ...t.filter((e) => !ii.has(e.id))]
      : t;
  },
  si = (
    Qr ?? [`sea`, `reef`, `fresh`, `tropical`, `plush`, `other`, `objects`]
  ).filter((e) => !B(e) || oi(e).length > 0);
ti ? document.body.classList.add(`local`) : (gt(), ht()),
  document
    .querySelectorAll(`#tabs button`)
    .forEach((e) => e.classList.toggle(`hidden`, !si.includes(e.dataset.tab)));
for (let e of [
  [`sea`, `reef`, `fresh`, `tropical`],
  [`plush`, `other`, `objects`],
]) {
  let t = e.filter((e) => si.includes(e));
  for (let e of t)
    document.querySelector(`#tabs button[data-tab="${e}"]`).style.gridColumn =
      `span ${12 / t.length}`;
}
si.length < 2 && H(`tabs`).classList.add(`hidden`);
var ci = H(`stage`),
  U = new e({ antialias: !0, alpha: !0 });
U.setPixelRatio(Math.min(devicePixelRatio, 2)),
  U.setClearColor(0, 0),
  (U.shadowMap.enabled = !0),
  (U.shadowMap.type = 2),
  ci.prepend(U.domElement);
var li = new h();
li.add(new fe(14085375, 5660778, 1.1));
var ui = new v(16773596, 1.9);
ui.position.set(-1.5, 3, 4), li.add(ui);
var di = new v(12573951, 0.7);
di.position.set(1, 1.5, -3), li.add(di);
var W = new a(35, 1, 0.01, 50),
  G = new we(W, U.domElement);
(G.enableDamping = !0), G.addEventListener(`end`, Ki);
var fi = new f();
(fi.rotation.y = -Math.PI / 2), li.add(fi);
var pi = (() => {
    let e = document.createElement(`canvas`);
    e.width = e.height = 128;
    let t = e.getContext(`2d`),
      n = t.createRadialGradient(64, 64, 0, 64, 64, 64);
    n.addColorStop(0, `rgba(150,140,125,0.85)`),
      n.addColorStop(0.6, `rgba(120,112,100,0.5)`),
      n.addColorStop(1, `rgba(120,112,100,0)`),
      (t.fillStyle = n),
      t.fillRect(0, 0, 128, 128);
    let r = new O(e);
    return (r.colorSpace = g), r;
  })(),
  mi = new u(
    new ae(1.1, 48),
    new c({ map: pi, transparent: !0, depthWrite: !1 }),
  );
(mi.rotation.x = -Math.PI / 2), (mi.visible = !1), li.add(mi);
var hi = new j().setFromPoints([new o(), new o()]),
  gi = new ie(hi, new _e({ color: 15265524, transparent: !0, opacity: 0.55 }));
(gi.frustumCulled = !1), (gi.visible = !1), li.add(gi);
var K = new Jn(
    U,
    ti ? (e) => e : (e) => `${Zr}${e}`,
    Mr.map((e) => e.id),
  ),
  _i = new nr(U, ti ? (e) => e : (e) => `${Zr}${e}`),
  q = new gr(U, ti ? (e) => e : (e) => `${Zr}${or(e)}`, (e) =>
    Pr.some((t) => t.id === e),
  ),
  J = (() => {
    try {
      return JSON.parse(Kr.get(Gr) ?? `{}`);
    } catch {
      return {};
    }
  })(),
  vi = (e) =>
    e === `fish`
      ? `sea`
      : e === `squid`
        ? `other`
        : e === `native`
          ? `fresh`
          : e,
  yi = vi(location.hash.slice(1)),
  Y = si.includes(yi) ? yi : si.includes(vi(J.tab)) ? vi(J.tab) : si[0],
  bi = {
    sea: `seabass`,
    reef: `kakurekumanomi`,
    fresh: `oikawa_male`,
    tropical: `cardinal`,
    plush: `plush_tetra`,
  },
  xi = Object.fromEntries(
    Fr.map((e) => {
      let t = [
          J.fishPicks?.[e],
          e === `sea` ? J.fish : void 0,
          J.freshFish,
        ].find((t) => t && oi(e).some((e) => e.id === t)),
        n = oi(e);
      return [
        e,
        t ?? (n.some((t) => t.id === bi[e]) ? bi[e] : (n[0]?.id ?? bi[e])),
      ];
    }),
  ),
  Si = xi[B(Y) ? Y : `sea`],
  Ci = (e, t) =>
    Math.max(0, Math.floor(oi(e).findIndex((e) => e.id === t) / Br)),
  wi = Object.fromEntries(Fr.map((e) => [e, Ci(e, xi[e])])),
  Ti = Oe.some((e) => e.id === J.motion) ? J.motion : `swim`,
  Ei = (e) => Nr.some((t) => t.id === e),
  Di = (e) => Mr.some((t) => t.id === e),
  X =
    Ei(J.other ?? ``) || Di(J.other)
      ? J.other
      : Di(J.squid)
        ? J.squid
        : ([...Mr, ...Nr][0]?.id ?? `aori`),
  Oi = Di(X) ? X : Di(J.squid) ? J.squid : (Mr[0]?.id ?? `aori`),
  ki = () => Ei(X),
  Ai = Hn.some((e) => e.id === J.squidMotion) ? J.squidMotion : `hover`,
  ji = Xn.some((e) => e.id === J.shrimpMotion) ? J.shrimpMotion : `auto`,
  Mi = Pr.some((e) => e.id === J.obj) ? J.obj : (Pr[0]?.id ?? `k1`),
  Ni = `high`,
  Pi = !1,
  Z = null,
  Fi = () => {
    B(Y) && (xi[Y] = Si),
      Kr.set(
        Gr,
        JSON.stringify({
          fish: xi.sea,
          fishPicks: xi,
          motion: Ti,
          tab: Y,
          squid: Oi,
          other: X,
          squidMotion: Ai,
          shrimpMotion: ji,
          obj: Mi,
        }),
      );
  },
  Ii = (e, t) => {
    let n = Hn.find((t) => t.id === e);
    return !!n && (!n.only || n.only === t);
  };
Ii(Ai, Oi) || (Ai = `hover`);
var Li = () => Mr.find((e) => e.id === Oi).mantleCm / 100,
  Ri = () => (Ei(X) ? rr(X) : Li() * 2),
  zi = () => (ki() ? _i : K),
  Bi = new o(1.922, 2.661, 2.453).normalize(),
  Vi = new o(0.05, 0.029, 0.07).normalize(),
  Hi = new o(0.35, 0.5, 1).normalize(),
  Ui = () => {
    let e = q.current;
    return e ? Math.max(e.size.x, e.size.y, e.size.z) : 0.4;
  };
function Wi(e) {
  let t = s.degToRad(W.fov / 2);
  return e * Math.max(0.8 / (Math.tan(t) * W.aspect), 0.62 / Math.tan(t));
}
function Gi() {
  if (Y === `objects`)
    G.target.copy(q.current?.center ?? new o()),
      W.position.copy(G.target).addScaledVector(Hi, Wi(Ui()) * 0.9);
  else if (Ir(Y) === `fish`) {
    let e = Wi(1);
    G.target.set(0, 0, 0), W.position.set(0, e * 0.22, e);
  } else if (ki())
    _i.snap(W, G.target),
      W.position.copy(G.target).addScaledVector(Vi, Wi(Ri() * 1.1));
  else {
    let e = Wi(Li() * 2) * 0.79;
    K.snap(W, G.target), W.position.copy(G.target).addScaledVector(Bi, e);
  }
  G.update();
}
function Ki() {
  Y === `objects`
    ? q.current &&
      Kr.set(
        Wr,
        JSON.stringify({
          o: W.position.clone().sub(G.target).divideScalar(Ui()).toArray(),
        }),
      )
    : Ir(Y) === `fish`
      ? Kr.set(
          Vr,
          JSON.stringify({ p: W.position.toArray(), t: G.target.toArray() }),
        )
      : ki()
        ? Kr.set(
            Ur,
            JSON.stringify({
              o: W.position.clone().sub(G.target).divideScalar(Ri()).toArray(),
            }),
          )
        : Kr.set(
            Hr,
            JSON.stringify({
              o: W.position.clone().sub(G.target).divideScalar(Li()).toArray(),
            }),
          );
}
function qi() {
  try {
    if (Y === `objects`) {
      let e = JSON.parse(Kr.get(Wr) ?? `null`);
      if (!e) return !1;
      G.target.copy(q.current?.center ?? new o()),
        W.position
          .copy(G.target)
          .add(new o().fromArray(e.o).multiplyScalar(Ui()));
    } else if (Ir(Y) === `fish`) {
      let e = JSON.parse(Kr.get(Vr) ?? `null`);
      if (!e) return !1;
      W.position.fromArray(e.p), G.target.fromArray(e.t);
    } else {
      let e = ki(),
        t = JSON.parse(Kr.get(e ? Ur : Hr) ?? `null`);
      if (!t) return !1;
      zi().snap(W, G.target),
        W.position
          .copy(G.target)
          .add(new o().fromArray(t.o).multiplyScalar(e ? Ri() : Li()));
    }
    return G.update(), !0;
  } catch {
    return !1;
  }
}
function Ji() {
  let e = Y === `objects` ? Ui() : Ir(Y) === `fish` ? 1 : Ri();
  (G.minDistance = 0.4 * e), (G.maxDistance = 8 * e), qi() || Gi();
}
function Yi() {
  let e = ci.clientWidth,
    t = ci.clientHeight;
  U.setSize(e, t, !1),
    (W.aspect = e / Math.max(t, 1)),
    W.updateProjectionMatrix();
}
Yi(), new ResizeObserver(Yi).observe(ci);
var Q = (e) => (V === `ja` ? e.ja : e.en),
  Xi = (e) => (V === `ja` ? e.en : e.ja);
function Zi() {
  let e = H(`fishList`);
  e.innerHTML = ``;
  let t = H(`motionList`);
  t.innerHTML = ``;
  let n = (e, t, n, r) => {
      let i = document.createElement(`button`);
      (i.dataset.key = t), (i.innerHTML = n), (i.onclick = r), e.append(i);
    },
    r = H(`pager`);
  if (((r.innerHTML = ``), B(Y))) {
    let i = oi(Y),
      a = Math.ceil(i.length / Br),
      o = (wi[Y] = Math.min(wi[Y], Math.max(0, a - 1)));
    for (let t of i.slice(o * Br, (o + 1) * Br)) {
      let r =
          Je && !ei
            ? [
                Ve.has(t.id) ? `作りかけ` : ``,
                We(t.id) ? `glb 版` : He(t.id) ? `組み立て` : `glb`,
              ]
                .filter(Boolean)
                .join(`・`)
            : ``,
        i = `${Q(t)}<small>${Xi(t)}${r ? `（${r}）` : ``}</small>`;
      if (!$r) {
        n(e, t.id, i, () => ha(t.id));
        continue;
      }
      let a = document.createElement(`div`);
      (a.className = `fish-item` + (ii.has(t.id) ? ` passed` : ``)),
        n(a, t.id, i, () => ha(t.id));
      let o = document.createElement(`input`);
      (o.type = `checkbox`),
        (o.className = `pass`),
        (o.checked = ii.has(t.id)),
        (o.disabled = !0),
        (o.title =
          V === `ja`
            ? `合格（変えられるのは手元の開発サーバーだけ）`
            : `Passed (editable only on the local dev server)`),
        o.setAttribute(
          `aria-label`,
          `${Q(t)} ${V === `ja` ? `合格` : `passed`}`,
        ),
        (o.onchange = async () => {
          (o.disabled = !0),
            (await ai(o.checked ? [t.id] : [], o.checked ? [] : [t.id])) ||
              alert(
                V === `ja`
                  ? `合格の印を書けませんでした（このパソコンの開発サーバーで開いてください）。`
                  : `Could not save the mark (open this page on the local dev server).`,
              ),
            Zi(),
            Qi();
        }),
        e.append(a),
        a.append(o);
    }
    if ((Qi(), a > 1)) {
      let e = (e, t, n, i) => {
        let s = document.createElement(`button`);
        (s.textContent = e),
          (s.dataset.page = n),
          i && s.setAttribute(`aria-label`, i),
          (s.disabled = t < 0 || t >= a),
          s.classList.toggle(`on`, n === String(o)),
          (s.onclick = () => ea(t)),
          r.append(s);
      };
      e(`‹`, o - 1, `prev`, V === `ja` ? `前の 20 匹` : `Previous 20`);
      for (let t = 0; t < a; t++) e(String(t + 1), t, String(t));
      e(`›`, o + 1, `next`, V === `ja` ? `次の 20 匹` : `Next 20`);
      let t = document.createElement(`span`);
      t.className = `count`;
      let n = o * Br + 1,
        s = Math.min(i.length, (o + 1) * Br);
      (t.textContent =
        V === `ja`
          ? `${i.length} 種中 ${n}〜${s}`
          : `${n}–${s} of ${i.length}`),
        r.append(t);
    }
    for (let e of Oe) n(t, e.id, Q(e), () => ga(e.id));
    if (va) {
      let e = document.createElement(`h2`);
      (e.textContent =
        V === `ja` ? `胸びれの実験室の動き` : `Pectoral lab motions`),
        (e.style.gridColumn = `1 / -1`),
        t.append(e);
      for (let e of va.LAB_MOTIONS) n(t, `lab-` + e.id, Q(e), () => _a(e.id));
    }
  } else if (Y === `other`) {
    for (let t of [...Mr, ...Nr])
      n(e, t.id, `${Q(t)}<small>${Xi(t)}</small>`, () => ya(t.id));
    if (ki()) for (let e of Xn) n(t, e.id, Q(e), () => ba(e.id));
    else for (let e of Hn) Ii(e.id, Oi) && n(t, e.id, Q(e), () => xa(e.id));
  }
  let i = H(`objList`);
  if (((i.innerHTML = ``), Y === `objects`))
    for (let e of Object.keys(Jr).filter((e) =>
      Pr.some((t) => t.group === e),
    )) {
      let t = document.createElement(`h2`);
      t.textContent = Jr[e][V];
      let r = document.createElement(`div`);
      (r.className = `grid`), i.append(t, r);
      for (let t of Pr)
        t.group === e &&
          n(r, t.id, `${Q(t)}<small>${Xi(t)}</small>`, () => ma(t.id));
    }
  $i();
}
function Qi() {
  let e = Xr[Y][V];
  if (!$r || !B(Y)) {
    H(`hList`).textContent = e.list;
    return;
  }
  let t = oi(Y),
    n = t.filter((e) => ii.has(e.id)).length;
  H(`hList`).textContent =
    `${e.list}（${V === `ja` ? `合格 ${n} / ${t.length}` : `${n} / ${t.length} passed`}）`;
}
function $i() {
  let e = Ir(Y) === `fish` ? Si : X,
    t = va?.labMode(),
    n = Ir(Y) === `fish` ? (t ? `lab-` + t : Ti) : ki() ? ji : Ai;
  document
    .querySelectorAll(`#fishList button`)
    .forEach((t) => t.classList.toggle(`on`, t.dataset.key === e)),
    document
      .querySelectorAll(`#motionList button`)
      .forEach((e) => e.classList.toggle(`on`, e.dataset.key === n)),
    document
      .querySelectorAll(`#objList button`)
      .forEach((e) => e.classList.toggle(`on`, e.dataset.key === Mi)),
    document
      .querySelectorAll(`#detailList button`)
      .forEach((e) => e.classList.toggle(`on`, e.dataset.detail === Ni)),
    document
      .querySelectorAll(`#tabs button`)
      .forEach((e) => e.classList.toggle(`on`, e.dataset.tab === Y)),
    H(`slow`).classList.toggle(`on`, Pi);
}
function ea(e) {
  B(Y) && ((wi[Y] = e), Zi(), ta());
}
async function ta() {
  if (!B(Y)) return;
  let e = Y;
  for (let t of oi(e).slice(wi[e] * Br, (wi[e] + 1) * Br)) await sa(t.id);
}
var na = {
  other: { ja: `イカ・エビ`, en: `squid and shrimp` },
  objects: { ja: `オブジェクト`, en: `objects` },
};
function ra() {
  let e = na[Y];
  H(`modelNote`).innerHTML =
    !e || $r
      ? ``
      : V === `ja`
        ? `<b>${e.ja}には、glb・FBX のモデルがありません。</b><br />three.js ならキットのコードでそのまま動きます。ほかのエンジンやプロジェクトでは、AI エージェントにコードを移植してもらってください。`
        : `<b>There are no glb / FBX models for ${e.en}.</b><br />With three.js, the kit’s code runs as-is. For other engines and projects, have an AI agent port the code.`;
}
function $() {
  let e = Xr[Y][V];
  if (
    ((H(`pageTitle`).textContent = e.title),
    Qi(),
    (document.title = ti ? e.title : `${e.title}｜${yt[V]}`),
    (document.body.dataset.tab = Y),
    (document.body.dataset.mode = Ir(Y)),
    H(`from`).classList.toggle(
      `hidden`,
      (B(Y) && Y !== `sea`) || Y === `objects` || (Y === `other` && ki()),
    ),
    ra(),
    Y === `objects`)
  ) {
    let e = Pr.find((e) => e.id === Mi),
      t = e.files.filter((e) => !e.endsWith(`.stq`)).length;
    H(`nowName`).innerHTML = `${Q(e)}<small>${e.tank[V]}</small>`;
    let n = q.current?.id === Mi ? q.current : null,
      r = (e) => (e * 100).toFixed(0);
    H(`objStats`).textContent = n
      ? V === `ja`
        ? `${n.triangles.toLocaleString()} 三角形・画像 ${t} 枚${e.group === `sand` ? `（くり返して敷く）` : ``}・砂の上の大きさ ${r(n.size.x)} × ${r(n.size.y)} × ${r(n.size.z)} cm`
        : `${n.triangles.toLocaleString()} tris · ${t} images${e.group === `sand` ? ` (tiled)` : ``} · ${r(n.size.x)} × ${r(n.size.y)} × ${r(n.size.z)} cm above the sand`
      : ``;
    return;
  }
  if (Y === `other` && Ei(X)) {
    let e = Nr.find((e) => e.id === X);
    H(`nowName`).textContent = Q(e);
    let t = _i.actor?.id === X ? _i.actor : null;
    H(`stats`).textContent = t
      ? V === `ja`
        ? `${Ni === `high` ? `細かい形` : `軽い形`} ${t.triangles.toLocaleString()} 三角形・全長 ${e.lengthMm} mm・画像 2 枚を寸法から作った形に貼る`
        : `${Ni === `high` ? `Detailed` : `Light`} ${t.triangles.toLocaleString()} tris · ${e.lengthMm} mm long · 2 images on a shape built from measurements`
      : ``;
    return;
  }
  if (Y === `other`) {
    let e = Mr.find((e) => e.id === Oi);
    H(`nowName`).textContent = Q(e);
    let t = K.actor;
    H(`stats`).textContent = t
      ? V === `ja`
        ? `${Ni === `high` ? `細かい形` : `軽い形`} ${t.triangles.toLocaleString()} 三角形・画像 3 枚（背中・お腹・横）から毎フレーム形を作る`
        : `${Ni === `high` ? `Detailed` : `Light`} ${t.triangles.toLocaleString()} tris · built every frame from 3 images (back, belly, side)`
      : ``;
    return;
  }
  let t = Be.find((e) => e.id === Si);
  H(`nowName`).textContent = Q(t);
  let n = ze(Si);
  H(`stats`).textContent = n
    ? V === `ja`
      ? `細かい形 ${n.hiTris.toLocaleString()} 三角形・軽い形 ${n.loTris.toLocaleString()} 三角形・テクスチャ ${n.texture}`
      : `Detailed ${n.hiTris.toLocaleString()} tris · light ${n.loTris.toLocaleString()} tris · texture ${n.texture}`
    : ``;
}
function ia(e) {
  H(`loading`).classList.toggle(`hidden`, !e);
}
function aa() {
  ia(!0),
    (H(`loading`).textContent =
      V === `ja`
        ? `読み込めませんでした。ページを読み直してください`
        : `Could not load. Please reload the page.`);
}
var oa = new Map(),
  sa = (e) => {
    let t = oa.get(e);
    return t || oa.set(e, (t = ke(ti ? `fish/` : Ke(`${Zr}fish/`), [e]))), t;
  },
  ca = new Set([`makogarei`]),
  la = 0;
async function ua() {
  let e = ++la,
    t = Si;
  if ((ze(t) || ia(!0), await sa(t), e !== la || Ir(Y) !== `fish`)) return;
  ia(!1), Z?.dispose(), (Z = null);
  try {
    Z = Ee(t);
  } catch {
    aa();
    return;
  }
  Z.setMotion(Ti), Z.setDetail(Ni);
  let n = ca.has(t) && !!Ue(t)?.swim?.blindSide;
  (fi.rotation.y = n ? Math.PI / 2 : -Math.PI / 2),
    fi.scale.setScalar(1 / Z.length),
    n && (fi.scale.x *= -1),
    fi.add(Z.object);
  for (let e = 0; e < 30; e++) Z.update(1 / 60);
  $();
}
async function da(e = !1) {
  let t = ++la,
    n = X;
  if (Ei(n)) {
    ia(!0);
    let e;
    try {
      e = await _i.spawn(n, ji, Ni);
    } catch {
      t === la && aa();
      return;
    }
    if (!e || t !== la || Y !== `other`) return;
    ia(!1);
  } else {
    K.loaded || ia(!0);
    try {
      await K.load();
    } catch {
      t === la && aa();
      return;
    }
    if (t !== la || Y !== `other`) return;
    ia(!1), await K.spawn(n, Ai, Ni);
  }
  e ? Ji() : zi().snap(W, G.target), $();
}
var fa = () => (ki() ? _i.actor : K.actor)?.id === X;
async function pa() {
  let e = ++la;
  q.current?.id !== Mi && ia(!0);
  try {
    if (!(await q.show(Mi))) return;
  } catch {
    e === la && aa();
    return;
  }
  e === la && Y === `objects` && (ia(!1), Ji(), $());
}
function ma(e) {
  (e !== Mi || q.current?.id !== e) && (Ki(), (Mi = e), Fi(), $i(), $(), pa());
}
function ha(e) {
  (e === Si && Z) ||
    ((Si = e),
    B(Y) && zr(e) === Y && Ci(Y, e) !== wi[Y] && ((wi[Y] = Ci(Y, e)), Zi()),
    Fi(),
    ua(),
    $i(),
    $());
}
function ga(e) {
  va?.labOff(Z), (Ti = e), Fi(), Z?.setMotion(e), $i(), $();
}
function _a(e) {
  va && ((Ti = `swim`), Z?.setMotion(`swim`), va.setLab(e), $i(), $());
}
var va = null;
$r &&
  bt(
    () =>
      import(`./pect-motions.js`).then((e) => {
        (va = e), Zi(), $i();
      }),
    __vite__mapDeps([0, 1, 2]),
    import.meta.url,
  );
function ya(e) {
  (e === X && fa()) ||
    (Ki(),
    (X = e),
    Di(e) && ((Oi = e), Ii(Ai, e) || (Ai = `hover`)),
    Fi(),
    Zi(),
    da(!0),
    $());
}
function ba(e) {
  (ji = e), Fi(), _i.setMotion(e), $i(), $();
}
function xa(e) {
  (Ai = e), Fi(), K.setMotion(e), $i(), $();
}
function Sa(e) {
  if (!si.includes(e)) return;
  e !== Y && Ki();
  let t = Y;
  Y = e;
  let n = B(e) && Si !== xi[e];
  B(e) && (Si = xi[e]),
    Fi(),
    history.replaceState(
      null,
      ``,
      e === `sea` ? location.pathname + location.search : `#${e}`,
    ),
    Zi(),
    $(),
    (gi.visible = !1),
    ci.classList.remove(`air`),
    e === `objects`
      ? q.current?.id === Mi
        ? Ji()
        : pa()
      : B(e)
        ? (B(t) || Ji(), (!Z || n) && ua(), ta())
        : fa()
          ? Ji()
          : da(!0);
}
document
  .querySelectorAll(`#tabs button`)
  .forEach((e) => (e.onclick = () => Sa(e.dataset.tab))),
  document.querySelectorAll(`#detailList button`).forEach((e) => {
    e.onclick = () => {
      (Ni = e.dataset.detail),
        Ir(Y) === `fish` ? Z?.setDetail(Ni) : ki() ? _i.setDetail(Ni) : da(),
        $i(),
        $();
    };
  }),
  (H(`slow`).onclick = () => {
    (Pi = !Pi), $i();
  }),
  (H(`resetView`).onclick = () => {
    Gi(), Ki();
  });
function Ca(e) {
  (V = e),
    document.querySelectorAll(`[data-i18n]`).forEach((e) => {
      let t = e.dataset.i18n;
      e.innerHTML = (V === `en` ? qr[t] : Yr[t]) ?? e.innerHTML;
    }),
    ti &&
      H(`title`)
        .querySelectorAll(`a`)
        .forEach((e) => (e.href = ni)),
    Zi(),
    $();
}
var wa = new o(),
  Ta = new o(),
  Ea = new k();
U.setAnimationLoop(() => {
  let e = Math.min(Ea.getDelta(), 0.05),
    t = e * (Pi ? 0.25 : 1);
  if (((U.toneMapping = Y === `other` && ki() ? 7 : 0), Y === `objects`))
    q.update(t), G.update(), U.render(q.scene, W);
  else if (Y === `other` && ki())
    _i.update(t, e, W, G.target),
      ci.classList.remove(`air`),
      G.update(),
      U.render(_i.scene, W);
  else if (Y === `other`)
    K.update(t, e, W, G.target),
      ci.classList.toggle(`air`, K.inAir),
      G.update(),
      U.render(K.scene, W);
  else {
    if (Z) {
      va?.labBefore(Z, t), Z.update(t), va?.labAfter(Z);
      let e = Oe.find((e) => e.id === Ti);
      if (((gi.visible = e.onLine), e.onLine)) {
        fi.updateMatrixWorld(),
          fi.localToWorld(Z.getMouth(wa)),
          Ta.set(
            Ti === `air` ? 0 : -0.55,
            1,
            Ti === `air` ? 0 : 0.25,
          ).normalize();
        let e = hi.attributes.position;
        e.setXYZ(0, wa.x, wa.y, wa.z),
          e.setXYZ(1, wa.x + Ta.x * 4, wa.y + Ta.y * 4, wa.z + Ta.z * 4),
          (e.needsUpdate = !0);
      }
      (mi.visible = Ti === `landed`),
        (mi.position.y = Z.floorY / Z.length - 0.002);
    }
    G.update(), U.render(li, W);
  }
}),
  _t(Ca),
  Ir(Y) === `fish` ? (Ji(), ua().then(ta)) : Y === `other` ? da(!0) : pa(),
  ei &&
    wr(Zr, (e) =>
      Be.some((t) => t.id === e)
        ? zr(e)
        : pr.some((t) => t.id === e)
          ? `objects`
          : `other`,
    );
