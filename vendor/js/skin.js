import {
  Cr as e,
  Ct as t,
  D as n,
  Et as r,
  K as i,
  O as a,
  _ as o,
  _t as s,
  mt as c,
  tn as l,
} from "./three.core.js";
import { l as u } from "./fish-shadow.js";
function d(e) {
  let n = JSON.parse(JSON.stringify(e.shape)),
    r = n.fin.w.length,
    i = Math.max(...n.fin.w);
  return (
    (n.fin.w = n.fin.w.map((e, n) => {
      let a = n / (r - 1),
        o = t.smoothstep(a, 0.38, 0.72),
        s = a < 0.72 ? 1 : 1 - (a - 0.72) / 0.28;
      return i * 1.08 * o ** 1.2 * Math.max(0, s) ** 0.9;
    })),
    (n.mantle.w = n.mantle.w.map((e) => e * 0.84)),
    (n.mantle.top = n.mantle.top.map((e) => e * 0.9)),
    (n.mantle.bot = n.mantle.bot.map((e) => e * 0.9)),
    { shape: n, tex: e.tex }
  );
}
var f = {
    glass: new o().setRGB(0.11, 0.19, 0.74),
    rim: new o().setRGB(0.4, 0.48, 0.85),
    organ: new o().setRGB(0.9, 0.55, 0.35),
    glow: { value: 0.45 },
    core: { value: 0.45 },
    time: { value: 0 },
  },
  p = `
  // ---- 水槽：透けた乳白色の体、まばらな濃い粒、ふちが光る、真ん中に内臓 ----
  {
    vec3 vn2 = normalize(vNormal);
    vec3 vv2 = normalize(vViewPosition);
    // 計算の誤差で 1 をわずかに超えると、下の pow(1 - facing2) が負の数のべき乗になり、GPU によっては壊れた値（NaN）になる
    float facing2 = min(1.0, abs(dot(vn2, vv2)));
    float L = lum(col);
    // 写真の地（明るい茶色）と粒（暗い茶色）を分ける：暗いほど粒
    float dots = smoothstep(0.13, 0.065, L);
    // 色素胞が広がったとき（uDark が上がる・流れる雲）は、粒を多く・濃く
    dots = max(dots, smoothstep(0.13, 0.05, L) * clamp((uDark - 0.3) * 1.6 + uCloud * 0.5, 0.0, 1.0));
    // 色素胞の粒を足す（写真の粒は細かすぎて、画面ではつぶれる）。色が濃くなると粒が広がる
    if (part < 1.5 && !(part > 3.5)) {
      // 流れる雲（band）が通る所は粒が広がって濃くなる。ちらつき（uFlicker）は chromo の中で粒が脈打つ
      float grow2 = 0.35 + 0.9 * clamp(uDark - 0.15, 0.0, 1.0) + 0.9 * band + 0.25 * uFlicker;
      float cd = chromo(p * 40.0, grow2, 3.0) * smoothstep(-0.5, 0.3, side) * (1.0 - 0.7 * uPale * (1.0 - band));
      dots = max(dots, cd * 0.85);
    }
    bool isFin = part > 3.5 && part < 4.5;
    bool isLimb = part > 1.5 && part < 3.5;
    float hue = 0.12;
    // 写真の明るさの濃淡は残す（透けた体の中の筋や粒が見える）
    vec3 base = mix(uAqGlass * (0.35 + 2.3 * L), col * 2.0, hue);
    // 背中側はほんの少し温かく（茶色の地がうすく残る）
    base = mix(base, base * vec3(1.06, 0.97, 0.9), smoothstep(0.0, 0.8, side) * 0.6);
    vec3 dotc = vec3(0.13, 0.055, 0.025) * (0.6 + 1.5 * L);
    vec3 c2 = mix(base, dotc, dots * (isFin ? 0.25 : 0.9));
    // 白く抜けると、もっと透けて白く
    c2 = mix(c2, uAqGlass * 1.15, uPale * 0.35 * (1.0 - dots));
    // 内臓：胴の真ん中（正面に見える所）の奥に、赤みのある影
    float sb = (p.x - uDashS.x) / uDashS.y;
    float organ = (part < 0.5) ? smoothstep(0.08, 0.3, sb) * (1.0 - smoothstep(0.62, 0.85, sb)) * smoothstep(0.55, 0.95, facing2) : 0.0;
    // 内臓は胴の中の 3D（yari/squid.ts の buildOrgans）が透けて見える。ここでは描かない
    organ *= 0.0;
    // 頭と胴の前の方に、黄色〜緑の小さなきらめき（黄色の色素胞・虹色素胞）
    float yel = 0.0;
    if (part < 1.5 && !isFin) {
      vec2 qy = p * vec2(38.0, 46.0);
      vec2 cy = floor(qy);
      float ry = sqH(cy + 31.0);
      float dy2 = length(fract(qy) - 0.5 - (vec2(sqH(cy + 2.0), sqH(cy + 9.0)) - 0.5) * 0.5);
      float front = part > 0.5 ? 1.0 : smoothstep(0.35, 0.12, sb);
      yel = smoothstep(0.2, 0.08, dy2) * step(0.86, ry) * front * smoothstep(-0.2, 0.4, side);
      c2 = mix(c2, vec3(0.75, 0.62, 0.12), yel * 0.8);
    }
    col = c2;
    // 透け方：ふちは濃く白く、正面は透ける
    float rimF = pow(max(0.0, 1.0 - facing2), 2.2);
    float a2 = mix(uAqCore, 0.97, smoothstep(0.0, 0.75, 1.0 - facing2));
    a2 = mix(a2, 1.0, dots * 0.8);
    if (isFin) a2 = mix(0.42, 0.88, rimF) + dots * 0.15;
    if (isLimb) a2 = min(a2, alpha + 0.1);
    alpha = clamp(a2, 0.05, 1.0);
    aqRim = rimF * (isFin ? 0.9 : 1.0);
    aqGlow = (1.0 - dots) * (isFin ? 0.85 : 1.0) + yel * 1.4;
  }
  diffuseColor.rgb = col;
  diffuseColor.a = alpha;
`,
  m = `
  #include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * uAqGlow * aqGlow + uAqRim * aqRim * 0.55;
  // 水面を通った光の網目は、上からの光に掛ける（fish-shadow.ts の receiveSurfaceShade。砂・岩・水草と同じ網目）
`,
  h = 1.61,
  g = {
    dir: new e(0.45, 0.8, 0.75).normalize(),
    color: new o().setRGB(1, 0.9, 0.78).multiplyScalar(h),
  },
  _ = {
    spec: { value: 0 },
    env: { value: 1 },
    iri: { value: 0 },
    iriMix: { value: 0.6 },
    iriEdge: { value: 0.3 },
    iriA: { value: new o().setRGB(0.85, 0.95, 1) },
    iriB: { value: new o().setRGB(0.3, 0.8, 0.9) },
    iriC: { value: new o().setRGB(0.35, 0.3, 0.9) },
    glint: { value: 0 },
    glintSize: { value: 0.02 },
    glow: { value: 0 },
    dash: { value: 1 },
    lift: { value: 0 },
  };
function v(e) {
  let t = e.bodyMaterial,
    n = t.onBeforeCompile,
    r = _;
  (t.onBeforeCompile = (e, i) => {
    n.call(t, e, i),
      (e.uniforms.uSqLDir = { value: g.dir }),
      (e.uniforms.uSqLCol = { value: g.color }),
      Object.assign(e.uniforms, {
        uSqSpecK: r.spec,
        uSqEnvK: r.env,
        uSqIri: r.iri,
        uSqIriMix: r.iriMix,
        uSqIriEdge: r.iriEdge,
        uSqIriA: r.iriA,
        uSqIriB: r.iriB,
        uSqIriC: r.iriC,
        uSqGlint: r.glint,
        uSqGlintSize: r.glintSize,
        uSqIriGlow: r.glow,
        uSqDashK: r.dash,
        uSqLift: r.lift,
      }),
      (e.fragmentShader =
        `uniform vec3 uSqLDir; uniform vec3 uSqLCol;
uniform float uSqSpecK; uniform float uSqEnvK; uniform float uSqIri; uniform float uSqIriMix; uniform float uSqIriEdge;
uniform vec3 uSqIriA; uniform vec3 uSqIriB; uniform vec3 uSqIriC; uniform float uSqGlint; uniform float uSqGlintSize; uniform float uSqIriGlow;
uniform float uSqDashK; uniform float uSqLift;
` +
        e.fragmentShader
          .replace(
            `#include <emissivemap_fragment>`,
            `#include <emissivemap_fragment>
  sqDash *= uSqDashK;
  {
    vec3 sqL = normalize((viewMatrix * vec4(uSqLDir, 0.0)).xyz);
    // 裏側にも少し回り込む光（透けた体なので、影の側も真っ暗にしない）
    float sqW = max(0.0, (dot(normal, sqL) + 0.35) / 1.35);
    totalEmissiveRadiance += diffuseColor.rgb * uSqLCol * sqW;
  }`,
          )
          .replace(
            `#include <aomap_fragment>`,
            `#include <aomap_fragment>
  reflectedLight.directSpecular *= uSqSpecK;
  reflectedLight.indirectSpecular *= uSqEnvK;
  totalEmissiveRadiance += diffuseColor.rgb * uSqLift;
  if (uSqIri > 0.0 || uSqIriGlow > 0.0) {
    // 光沢の強さ：胴・頭・ひれ 1、腕・触腕 0.3、漏斗・甲の針 0
    float sqPart = vSkin.w;
    float sqM = sqPart < 1.5 ? 1.0 : sqPart < 3.5 ? 0.3 : sqPart < 4.5 ? 1.0 : 0.0;
    // 当たっている光の強さ（水槽の光 ＋ イカにだけ当たる暖かい光）
    vec3 sqL = normalize((viewMatrix * vec4(uSqLDir, 0.0)).xyz);
    float sqW = max(0.0, (dot(normal, sqL) + 0.35) / 1.35);
    vec3 E = (reflectedLight.directDiffuse + reflectedLight.indirectDiffuse) / max(diffuseColor.rgb, vec3(0.04)) + uSqLCol * sqW;
    float e = dot(E, vec3(0.2126, 0.7152, 0.0722));
    float nv = clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0);
    vec3 iri = nv > 0.5 ? mix(uSqIriB, uSqIriA, (nv - 0.5) / 0.5) : mix(uSqIriC, uSqIriB, nv / 0.5);
    iri = mix(diffuseColor.rgb, iri, uSqIriMix);
    float sparkle = 1.0;
    if (uSqGlint > 0.0) {
      vec2 sc = floor(vSkin.xy / uSqGlintSize);
      float o = fract(sin(dot(sc, vec2(12.9898, 78.233))) * 43758.5453);
      sparkle += uSqGlint * pow(max(0.0, cos(18.0 * (nv - 0.45 - 0.5 * o))), 6.0);
    }
    totalEmissiveRadiance += sqM * iri * ((uSqIriEdge + (1.0 - uSqIriEdge) * pow(nv, 0.6)) * sparkle * e * uSqIri + uSqIriGlow);
  }`,
          ));
  }),
    (t.customProgramCacheKey = () => `squid-skin2-light2`),
    (t.needsUpdate = !0);
}
function y(e) {
  let t = e.bodyMaterial,
    n = t.onBeforeCompile;
  (t.onBeforeCompile = (e, r) => {
    n.call(t, e, r),
      (e.uniforms.uAqGlass = { value: f.glass }),
      (e.uniforms.uAqRim = { value: f.rim }),
      (e.uniforms.uAqOrgan = { value: f.organ }),
      (e.uniforms.uAqGlow = f.glow),
      (e.uniforms.uAqCore = f.core),
      (e.uniforms.uAqTime = f.time),
      (e.vertexShader =
        `varying vec3 vAqW;
` +
        e.vertexShader.replace(
          `#include <project_vertex>`,
          `#include <project_vertex>
vAqW = (modelMatrix * vec4(transformed, 1.0)).xyz;`,
        )),
      (e.fragmentShader =
        `uniform vec3 uAqGlass; uniform vec3 uAqRim; uniform vec3 uAqOrgan; uniform float uAqGlow; uniform float uAqCore; uniform float uAqTime; varying vec3 vAqW;
float aqRim = 0.0; float aqGlow = 0.0;
` +
        e.fragmentShader
          .replace(
            /diffuseColor\.rgb = col;\s*diffuseColor\.a \*= alpha;/,
            () => p,
          )
          .replace(`#include <emissivemap_fragment>`, m));
  }),
    (t.customProgramCacheKey = () => `squid-skin2-aquarium2`),
    (e.uniforms.uDash.value = 0.25),
    (t.roughness = 0.5),
    (t.needsUpdate = !0),
    u(t, f.time, !0);
  let r = e.eyeMaterial,
    i = r.onBeforeCompile;
  (r.onBeforeCompile = (e, t) => {
    i.call(r, e, t),
      (e.fragmentShader = e.fragmentShader.replace(
        `#include <emissivemap_fragment>`,
        `#include <emissivemap_fragment>
      {
        vec3 d3 = normalize(vEyeP);
        float r3 = length(d3.xy);
        // 黒目は大きく、金色〜緑の細い輪
        float pupil = smoothstep(0.4, 0.36, r3);
        float ring = smoothstep(0.36, 0.42, r3) * (1.0 - smoothstep(0.55, 0.66, r3)) * smoothstep(0.3, 0.6, d3.z);
        vec3 gold = mix(vec3(0.62, 0.5, 0.12), vec3(0.3, 0.62, 0.35), 0.5 + 0.5 * d3.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.004, 0.005, 0.01), pupil * smoothstep(0.5, 0.8, d3.z));
        diffuseColor.rgb = mix(diffuseColor.rgb, gold * 0.6, ring * 0.75);
        // 目のまわりは体と同じ透けた青
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.25, 0.55), smoothstep(0.62, 0.75, r3) * 0.7);
        totalEmissiveRadiance += gold * ring * 0.22;
      }`,
      ));
  }),
    (r.customProgramCacheKey = () => `squid-eye-aquarium`),
    (r.needsUpdate = !0);
}
var b = {
  tint: new o().setRGB(0.78, 0.87, 1.06),
  ambient: new o().setRGB(0.012, 0.02, 0.07),
  rim: { value: 0.22 },
  warm: { value: 0 },
  lift: { value: 0 },
  roughness: null,
};
function x(e) {
  let t = e;
  b.roughness !== null &&
    t.isMeshStandardMaterial &&
    (t.roughness = b.roughness);
  let n = e.onBeforeCompile;
  e.onBeforeCompile = (t, r) => {
    n.call(e, t, r),
      (t.uniforms.uFsTint = { value: b.tint }),
      (t.uniforms.uFsAmb = { value: b.ambient }),
      (t.uniforms.uFsRim = b.rim),
      (t.uniforms.uFsWarm = b.warm),
      (t.uniforms.uFsLift = b.lift),
      (t.uniforms.uSqLDir = { value: g.dir }),
      (t.uniforms.uSqLCol = { value: g.color }),
      (t.uniforms.uFsRimC = { value: f.rim }),
      (t.uniforms.uAqTime = f.time),
      (t.vertexShader =
        `varying vec3 vAqW;
` +
        t.vertexShader.replace(
          `#include <project_vertex>`,
          `#include <project_vertex>
#ifdef USE_INSTANCING
vAqW = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
#else
vAqW = (modelMatrix * vec4(transformed, 1.0)).xyz;
#endif`,
        )),
      (t.fragmentShader =
        `uniform vec3 uFsTint; uniform vec3 uFsAmb; uniform float uFsRim; uniform vec3 uFsRimC; uniform float uAqTime; varying vec3 vAqW;
uniform float uFsWarm; uniform vec3 uSqLDir; uniform vec3 uSqLCol; uniform float uFsLift;
` +
        t.fragmentShader.replace(
          `#include <emissivemap_fragment>`,
          `#include <emissivemap_fragment>
        {
          diffuseColor.rgb *= uFsTint;
          vec3 fsN = normalize(vNormal);
          if (!gl_FrontFacing) fsN = -fsN;
          float fsFacing = min(1.0, abs(dot(fsN, normalize(vViewPosition))));
          float fsRimF = pow(1.0 - fsFacing, 2.5);
          totalEmissiveRadiance += uFsAmb + uFsRimC * fsRimF * uFsRim + diffuseColor.rgb * uFsLift;
          // イカと同じ暖かい光（裏側へも少し回り込む。イカの squidLight と同じ当たり方）
          if (uFsWarm > 0.0) {
            vec3 fsL = normalize((viewMatrix * vec4(uSqLDir, 0.0)).xyz);
            totalEmissiveRadiance += diffuseColor.rgb * uSqLCol * uFsWarm * max(0.0, (dot(fsN, fsL) + 0.35) / 1.35);
          }
        }`,
        ));
  };
  let r = e.customProgramCacheKey.bind(e);
  (e.customProgramCacheKey = () => r() + `-aquarium`),
    (e.needsUpdate = !0),
    u(e, f.time, !0);
}
var S = {
    metal: { value: 0.92 },
    rough: { value: 0.3 },
    bright: { value: 1.3 },
    flat: { value: 0.2 },
    env: { value: 1.4 },
    facet: { value: 0.12 },
    spec: { value: 0.15 },
  },
  C = { tex: null };
function w(r) {
  if (C.tex) return C.tex;
  let u = new Uint16Array(131072),
    d = new e(-0.3, 1, -0.12).normalize(),
    f = new o(),
    p = new o().setRGB(0.045, 0.075, 0.16),
    m = new o().setRGB(0.2, 0.27, 0.42),
    h = new o().setRGB(1.1, 1.25, 1.6),
    g = new o().setRGB(0.16, 0.155, 0.14),
    _ = new o().setRGB(0.86, 0.9, 1);
  for (let e = 0; e < 128; e++) {
    let n = Math.sin(((e + 0.5) / 128 - 0.5) * Math.PI),
      r = Math.sqrt(Math.max(0, 1 - n * n));
    for (let i = 0; i < 256; i++) {
      let o = ((i + 0.5) / 256 - 0.5) * 2 * Math.PI,
        s = Math.cos(o) * r,
        c = Math.sin(o) * r;
      f.copy(p),
        n > 0 && f.lerp(m, Math.min(1, n / 0.6)),
        f.lerp(h, t.smoothstep(n, 0.6, 0.72)),
        n < -0.05 && f.lerp(g, Math.min(1, ((-n - 0.05) / 0.5) ** 0.8));
      let l = Math.max(0, s * d.x + n * d.y + c * d.z),
        v = 14 * l ** 300 + 1.2 * l ** 12,
        y = (e * 256 + i) * 4;
      (u[y] = a.toHalfFloat(f.r + _.r * v)),
        (u[y + 1] = a.toHalfFloat(f.g + _.g * v)),
        (u[y + 2] = a.toHalfFloat(f.b + _.b * v)),
        (u[y + 3] = a.toHalfFloat(1));
    }
  }
  let v = new n(u, 256, 128, l, i);
  return (
    (v.mapping = 303),
    (v.colorSpace = s),
    (v.magFilter = c),
    (v.minFilter = c),
    (v.needsUpdate = !0),
    (C.tex = r.fromEquirectangular(v).texture),
    v.dispose(),
    C.tex
  );
}
function T(e) {
  let t = e;
  if (!t.isMeshStandardMaterial) return;
  C.tex && (t.envMap = C.tex);
  let n = e.onBeforeCompile;
  e.onBeforeCompile = (t, r) => {
    n.call(e, t, r);
    let i = S;
    Object.assign(t.uniforms, {
      uSilverMetal: i.metal,
      uSilverRough: i.rough,
      uSilverBright: i.bright,
      uSilverEnv: i.env,
      uSilverFacet: i.facet,
      uSilverFlat: i.flat,
      uSilverSpec: i.spec,
    }),
      (t.fragmentShader =
        `uniform float uSilverMetal; uniform float uSilverRough; uniform float uSilverBright; uniform float uSilverEnv; uniform float uSilverFacet; uniform float uSilverFlat; uniform float uSilverSpec;
float silverHash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float silverNoise(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(silverHash(i), silverHash(i + vec2(1.0, 0.0)), f.x), mix(silverHash(i + vec2(0.0, 1.0)), silverHash(i + vec2(1.0, 1.0)), f.x), f.y); }
` +
        t.fragmentShader
          .replace(
            `#include <metalnessmap_fragment>`,
            `#include <metalnessmap_fragment>
          float sSilver = 0.0;
          {
            float sPart = (vPart < 0.5 || (vPart > 6.5 && vPart < 9.5)) && gl_FrontFacing ? 1.0 : 0.0;
            vec3 sc0 = diffuseColor.rgb;
            float sLum = dot(sc0, vec3(0.2126, 0.7152, 0.0722));
            float sHi = max(sc0.r, max(sc0.g, sc0.b));
            float sSat = (sHi - min(sc0.r, min(sc0.g, sc0.b))) / max(1e-3, sHi);
            // 写真の体には暗い青灰色のむら（撮ったときの映り込み）があり、そこが金属にならず黒い斑に見えたので、暗く青みのある所まで銀にする
            sSilver = sPart * smoothstep(0.02, 0.1, sLum) * (1.0 - smoothstep(0.35, 0.6, sSat));
            metalnessFactor = mix(metalnessFactor, uSilverMetal, sSilver);
            vec3 sMetal = mix(min(sc0 * uSilverBright, vec3(0.95)), vec3(0.86, 0.89, 0.93), uSilverFlat);
            diffuseColor.rgb = mix(diffuseColor.rgb, sMetal, sSilver);
          }`,
          )
          .replace(
            `#include <normal_fragment_maps>`,
            `#include <normal_fragment_maps>
          if (sSilver > 0.0) {
            // （このあと写真の魚の決まりで、体の輪郭をかすめる所はつやが消える）
            roughnessFactor = mix(roughnessFactor, uSilverRough, sSilver);
            // 体の面がなめらかに少し波打つ（映った景色がゆらぐ。小さな面ごとに向きを変えると、四角いタイルに見えた）
            vec2 sq = vMapUv * vec2(70.0, 7.0);
            normal = normalize(normal + uSilverFacet * sSilver * vec3(silverNoise(sq) - 0.5, silverNoise(sq + vec2(17.3, 5.1)) - 0.5, 0.0));
          }`,
          )
          .replace(
            `reflectedLight.indirectSpecular *= uEnvK;`,
            `reflectedLight.indirectSpecular *= mix(uEnvK, uSilverEnv, sSilver); reflectedLight.directSpecular *= mix(1.0, uSilverSpec, sSilver);`,
          ));
  };
  let r = e.customProgramCacheKey.bind(e);
  (e.customProgramCacheKey = () => r() + `-silver-metal`), (e.needsUpdate = !0);
}
var E = { alpha: { value: 0.45 } };
function D(e, t = 1) {
  let n = [];
  e.traverse((e) => {
    let t = e;
    t.isMesh && t.material.isMeshStandardMaterial && n.push(t);
  });
  let i = new Map(),
    a = `abs(vPart - ${t.toFixed(1)}) > 0.5`;
  for (let e of n) {
    let t = e.material,
      n = i.get(t);
    if (!n) {
      let e = t.onBeforeCompile,
        r = t.customProgramCacheKey.bind(t),
        o = t.clone();
      (o.clippingPlanes = t.clippingPlanes),
        (o.transparent = !0),
        (o.depthWrite = !1),
        (o.onBeforeCompile = (n, r) => {
          e.call(t, n, r),
            (n.uniforms.uClearFin = E.alpha),
            (n.fragmentShader =
              `uniform float uClearFin;
` +
              n.fragmentShader
                .replace(`void main() {`, `void main() {\n  if (${a}) discard;`)
                .replace(
                  `#include <opaque_fragment>`,
                  `diffuseColor.a = opacity * uClearFin;
#include <opaque_fragment>`,
                ));
        }),
        (o.customProgramCacheKey = () => r() + `-clearfin`),
        i.set(t, (n = o)),
        (t.onBeforeCompile = (n, r) => {
          e.call(t, n, r),
            (n.fragmentShader = n.fragmentShader.replace(
              `void main() {`,
              `void main() {\n  if (!(${a})) discard;`,
            ));
        }),
        (t.customProgramCacheKey = () => r() + `-nofin`),
        (t.needsUpdate = !0);
    }
    let o = new r(e.geometry, n);
    (o.frustumCulled = e.frustumCulled),
      (o.renderOrder = e.renderOrder),
      (o.userData.clearFin = !0),
      e.add(o);
  }
  return [...i.values()];
}
export {
  _ as a,
  y as c,
  T as d,
  v as f,
  h as i,
  D as l,
  f as n,
  x as o,
  g as r,
  d as s,
  b as t,
  w as u,
};
