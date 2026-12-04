import {
  B as e,
  Cr as t,
  Dr as n,
  Et as r,
  Jn as i,
  Mt as a,
  Pt as o,
  Tt as s,
  Yn as c,
  _ as l,
  c as u,
  l as d,
  zt as f,
} from "./three.core.js";
var p = `charcoal grey and brownish grey with a few rusty brown stains, slightly lighter dust on the upper surfaces and ledges`,
  m = `a natural black-grey volcanic lava rock (aquarium lava stone): rounded but irregular lump, rough porous surface full of small pits and vesicles, colour: very dark charcoal to black with neutral grey patches and a few tiny light grey and dull ochre specks, NOT brown overall, not reddish, low saturation`,
  h = `a natural dark grey-black limestone rock used in aquascaping (like ryuoh stone / black mountain stone): angular with many sharp fractured faces and fine layered grain, colour: neutral dark charcoal grey to blue-black, low saturation, with a few thin white calcite veins and light grey weathered streaks, no brown or rust`,
  g = `a natural Fuzan stone (fuzan-seki, a porous brown volcanic stone used for aquascaping in Japan) in a Japanese freshwater river-fish aquarium, exactly like the rock in the colour reference photo: an angular block with several large flat fractured faces and blunt edges, a finely rough, gritty porous surface (pores only 1 to 3 mm, no big holes), colour: dull dark olive-brown and earthy brown, with mottled patches of greyish mauve and dusty pink, speckles and films of olive-green algae on the upper faces, darker brown in the recesses, matte and natural, not glossy, not red, not purple overall`,
  _ = [
    {
      id: `b1`,
      kind: `tower`,
      ja: `塔の岩`,
      en: `Tower`,
      rx: 0.34,
      ry: 0.42,
      rz: 0.28,
      seed: 21,
      material: `a tall, leaning, craggy dark volcanic basalt rock used as rockwork in a Japanese public aquarium: sharp fractured facets, faint horizontal layering, rough weathered surface with fine pits, ${p}`,
    },
    {
      id: `b2`,
      kind: `ledge`,
      ja: `段の岩`,
      en: `Ledges`,
      rx: 0.5,
      ry: 0.26,
      rz: 0.33,
      seed: 32,
      material: `a wide, flat-topped layered dark grey rock (stratified volcanic tuff / shale) used in a Japanese public aquarium: stacked layers forming overhanging ledges and steps, split edges, rough grainy surface, ${p}`,
    },
    {
      id: `b3`,
      kind: `split`,
      ja: `割れた岩`,
      en: `Split`,
      rx: 0.44,
      ry: 0.33,
      rz: 0.34,
      seed: 43,
      material: `a big rounded but angular dark basalt boulder with a deep crack splitting its top, used in a Japanese public aquarium: weathered surface with fine pits and small chips, darker inside the crack, ${p}`,
    },
    {
      id: `b4`,
      kind: `ridge`,
      ja: `尾根の岩`,
      en: `Ridge`,
      rx: 0.54,
      ry: 0.3,
      rz: 0.24,
      seed: 54,
      material: `a long jagged dark volcanic rock with a sharp uneven ridge along its top, used as rockwork in a Japanese public aquarium: many fractured faces and steep slopes, rough porous surface with small holes, ${p}`,
    },
    {
      id: `b5`,
      kind: `lava`,
      ja: `溶岩の岩`,
      en: `Lava`,
      rx: 0.44,
      ry: 0.32,
      rz: 0.35,
      seed: 65,
      material: `a lumpy porous black-brown lava rock (scoria) used in a Japanese public aquarium: rounded lumps, many gas holes from 5 mm to 6 cm across, sharp rough vesicular texture, dark charcoal with reddish brown and rusty tones, a little lighter dust on top`,
    },
    {
      id: `b6`,
      kind: `lump`,
      ja: `溶岩石`,
      en: `Lava rock`,
      rx: 0.44,
      ry: 0.3,
      rz: 0.34,
      seed: 76,
      material: m,
    },
    {
      id: `b7`,
      kind: `lump`,
      ja: `溶岩石 2`,
      en: `Lava rock 2`,
      rx: 0.48,
      ry: 0.33,
      rz: 0.3,
      seed: 87,
      material: m,
    },
    {
      id: `b8`,
      kind: `block`,
      ja: `黒い石`,
      en: `Black stone`,
      rx: 0.46,
      ry: 0.3,
      rz: 0.32,
      seed: 98,
      material: h,
    },
    {
      id: `b9`,
      kind: `block`,
      ja: `黒い石 2`,
      en: `Black stone 2`,
      rx: 0.42,
      ry: 0.34,
      rz: 0.3,
      seed: 109,
      material: h,
    },
    {
      id: `k1`,
      kind: `chunky`,
      ja: `風山石 1`,
      en: `Fuzan stone 1`,
      rx: 0.25,
      ry: 0.2,
      rz: 0.19,
      seed: 301,
      material: g,
      ref: `refs/oikawa/video_rock.jpg`,
    },
    {
      id: `k2`,
      kind: `chunky`,
      ja: `風山石 2`,
      en: `Fuzan stone 2`,
      rx: 0.21,
      ry: 0.16,
      rz: 0.17,
      seed: 302,
      material: g,
      ref: `refs/oikawa/video_rock.jpg`,
    },
    {
      id: `k3`,
      kind: `chunky`,
      ja: `風山石 3`,
      en: `Fuzan stone 3`,
      rx: 0.18,
      ry: 0.15,
      rz: 0.15,
      seed: 303,
      material: g,
      ref: `refs/oikawa/video_rock.jpg`,
    },
    {
      id: `k4`,
      kind: `chunky`,
      ja: `風山石 4`,
      en: `Fuzan stone 4`,
      rx: 0.15,
      ry: 0.12,
      rz: 0.13,
      seed: 314,
      material: g,
      ref: `refs/oikawa/video_rock.jpg`,
    },
    {
      id: `k5`,
      kind: `chunky`,
      ja: `風山石 5`,
      en: `Fuzan stone 5`,
      rx: 0.11,
      ry: 0.085,
      rz: 0.1,
      seed: 305,
      material: g,
      ref: `refs/oikawa/video_rock.jpg`,
    },
  ],
  v = (20 * Math.PI) / 180,
  y = (e, n, r) => {
    let i = (n * Math.PI) / 180,
      a = new t(
        Math.sin(i) * Math.cos(v),
        Math.sin(v),
        Math.cos(i) * Math.cos(v),
      );
    return {
      name: e,
      dir: a,
      up: new t(0, 1, 0).addScaledVector(a, -a.y).normalize(),
      say: `seen ${r}, from slightly above (about 20 degrees down)`,
    };
  },
  b = [
    {
      name: `top`,
      dir: new t(0, 1, 0),
      up: new t(0, 0, -1),
      say: `seen straight down from directly above (its upper side)`,
    },
    y(`f`, 0, `from the front`),
    y(`fr`, 45, `from the front-right`),
    y(`r`, 90, `from the right side`),
    y(`br`, 135, `from the back-right`),
    y(`b`, 180, `from the back`),
    y(`bl`, 225, `from the back-left`),
    y(`l`, 270, `from the left side`),
    y(`fl`, 315, `from the front-left`),
  ],
  x = 1672;
function S(e, n) {
  let r = new t().crossVectors(n.up, n.dir).normalize(),
    i = 1 / 0,
    a = -1 / 0,
    o = 1 / 0,
    s = -1 / 0;
  for (let t = 0; t < e.length; t += 3) {
    let c = e[t] * r.x + e[t + 1] * r.y + e[t + 2] * r.z,
      l = e[t] * n.up.x + e[t + 1] * n.up.y + e[t + 2] * n.up.z;
    (i = Math.min(i, c)),
      (a = Math.max(a, c)),
      (o = Math.min(o, l)),
      (s = Math.max(s, l));
  }
  let c = Math.max(a - i, ((s - o) * x) / 941) * 1.06,
    l = (c * 941) / x,
    u = (i + a) / 2,
    d = (o + s) / 2,
    p = new f(u - c / 2, u + c / 2, d + l / 2, d - l / 2, 0.01, 4);
  return (
    p.position.copy(n.dir).multiplyScalar(2),
    p.up.copy(n.up),
    p.lookAt(0, 0, 0),
    p.updateMatrixWorld(!0),
    p.updateProjectionMatrix(),
    p
  );
}
function C(a, s, d) {
  let f = s.attributes.position,
    p = s.attributes.normal,
    m = f.count,
    h = 1024,
    g = Math.round((h * 941) / x),
    _ = new n(h, g, { type: e, minFilter: o, magFilter: o }),
    v = new c({
      vertexShader: `varying float vD; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying float vD; void main(){ gl_FragColor = vec4(vD, 0.0, 0.0, 1.0); }`,
      side: 2,
    }),
    y = new r(s, v),
    S = new i();
  S.add(y);
  let C = new Float32Array(h * g * 4),
    w = new Float32Array(m * 9),
    T = new t(),
    E = a.getRenderTarget(),
    D = a.getClearColor(new l()),
    O = a.getClearAlpha();
  a.setClearColor(0, 1),
    d.forEach((e, t) => {
      a.setRenderTarget(_),
        a.setClearColor(new l(100, 0, 0), 1),
        a.clear(),
        a.render(S, e),
        a.readRenderTargetPixels(_, 0, 0, h, g, C);
      let n = b[t].dir;
      for (let r = 0; r < m; r++) {
        T.fromBufferAttribute(f, r);
        let i = T.clone().applyMatrix4(e.matrixWorldInverse).z * -1;
        T.project(e);
        let a = (T.x * 0.5 + 0.5) * h,
          o = (T.y * 0.5 + 0.5) * g,
          s = -1 / 0;
        for (let e = -1; e <= 1; e++)
          for (let t = -1; t <= 1; t++) {
            let n = Math.min(1023, Math.max(0, Math.floor(a) + t)),
              r = Math.min(575, Math.max(0, Math.floor(o) + e));
            s = Math.max(s, C[(r * h + n) * 4]);
          }
        let c = Math.min(1, Math.max(0, (i - s - 0.004) / 0.015)),
          l = Math.max(0, p.getX(r) * n.x + p.getY(r) * n.y + p.getZ(r) * n.z);
        w[r * 9 + t] = (1 - c) * l ** 4 * (t === 0 ? 1.3 : 1);
      }
    }),
    a.setRenderTarget(E),
    a.setClearColor(D, O),
    _.dispose(),
    v.dispose();
  let k = new Float32Array(m * 4),
    A = new Float32Array(m * 4),
    j = new Float32Array(m),
    M = new Float32Array(m);
  for (let e = 0; e < m; e++) {
    let t = 0;
    for (let n = 0; n < 9; n++) t += w[e * 9 + n];
    if (((M[e] = 1 - Math.min(1, t / 0.02)), t < 1e-5)) {
      for (let t = 0; t < 9; t++) {
        let n = b[t].dir;
        w[e * 9 + t] =
          Math.max(0, p.getX(e) * n.x + p.getY(e) * n.y + p.getZ(e) * n.z) **
            4 +
          1e-4;
      }
      t = 0;
      for (let n = 0; n < 9; n++) t += w[e * 9 + n];
    }
    for (let n = 0; n < 4; n++) k[e * 4 + n] = w[e * 9 + n] / t;
    for (let n = 0; n < 4; n++) A[e * 4 + n] = w[e * 9 + 4 + n] / t;
    j[e] = w[e * 9 + 8] / t;
  }
  return (
    s.setAttribute(`aW0`, new u(k, 4)),
    s.setAttribute(`aW1`, new u(A, 4)),
    s.setAttribute(`aW2`, new u(j, 1)),
    s.setAttribute(`aHid`, new u(M, 1)),
    w
  );
}
function w(e, n, r, i) {
  let a = e.attributes.position,
    o = e.attributes.normal,
    s = a.count,
    c = new Float32Array(a.array),
    l = new Float32Array(o.array);
  e.setAttribute(`aP0`, new u(c, 3)), e.setAttribute(`aN0`, new u(l, 3));
  let d = e.attributes.aW0.array,
    f = e.attributes.aW1.array,
    p = e.attributes.aW2.array,
    m = new t(),
    h = (e, t, n) => {
      let r = Math.min(e.width - 1.001, Math.max(0, t * e.width - 0.5)),
        i = Math.min(e.height - 1.001, Math.max(0, (1 - n) * e.height - 0.5)),
        a = Math.floor(r),
        o = Math.floor(i),
        s = r - a,
        c = i - o,
        l = 0,
        u = 0,
        d = [
          [0, 0, (1 - s) * (1 - c)],
          [1, 0, s * (1 - c)],
          [0, 1, (1 - s) * c],
          [1, 1, s * c],
        ];
      for (let [t, n, r] of d) {
        let i = ((o + n) * e.width + a + t) * 4;
        (l += (e.data[i] / 255) * r), (u += (e.data[i + 1] / 255) * r);
      }
      return [(l - 0.5) * 2, u];
    };
  for (let e = 0; e < s; e++) {
    let t = 0,
      o = 0;
    for (let i = 0; i < 9; i++) {
      let a = i < 4 ? d[e * 4 + i] : i < 8 ? f[e * 4 + i - 4] : p[e],
        s = r[i];
      if (!s || a < 0.001) continue;
      m.set(c[e * 3], c[e * 3 + 1], c[e * 3 + 2]).project(n[i]);
      let [l, u] = h(s, m.x * 0.5 + 0.5, m.y * 0.5 + 0.5);
      (t += l * u * a), (o += a * u);
    }
    let s = o > 0.001 ? (t / o) * Math.min(1, o * 2) : 0;
    a.setXYZ(
      e,
      c[e * 3] + l[e * 3] * s * i,
      c[e * 3 + 1] + l[e * 3 + 1] * s * i,
      c[e * 3 + 2] + l[e * 3 + 2] * s * i,
    );
  }
  e.computeVertexNormals(), e.computeBoundingBox(), e.computeBoundingSphere();
}
function T(e, n, r, i) {
  let o = e.map((e) =>
      new s().multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse),
    ),
    c = b.map((e) => new t().crossVectors(e.up, e.dir).normalize()),
    u = b.map((e) => e.up.clone()),
    d = new a({ color: 16777215, roughness: 0.9, metalness: 0, side: 2 });
  return (
    (d.onBeforeCompile = (e) => {
      (e.uniforms.tCol = { value: n }),
        (e.uniforms.tNrm = { value: r }),
        (e.uniforms.uM = { value: o }),
        (e.uniforms.uR = { value: c }),
        (e.uniforms.uU = { value: u }),
        (e.uniforms.uGain = i.gain),
        (e.uniforms.uTime = i.time),
        (e.uniforms.uCaustic = { value: +!!i.caustics }),
        (e.uniforms.uAoAlb = { value: i.aoAlbedo ?? 0 }),
        (e.uniforms.uHidCol = { value: i.hidden ?? new l(0, 0, 0) }),
        (e.uniforms.uHidOn = { value: +!!i.hidden }),
        (e.vertexShader =
          `attribute vec3 aP0; attribute vec3 aN0; attribute vec4 aW0; attribute vec4 aW1; attribute float aW2; attribute float aAO; attribute float aHid;
varying vec3 vP; varying vec3 vWr; varying vec3 vNd; varying vec4 vW0; varying vec4 vW1; varying float vW2; varying float vAO; varying float vHid; varying vec3 vMX; varying vec3 vMY; varying vec3 vMZ;
` +
          e.vertexShader
            .replace(
              `#include <beginnormal_vertex>`,
              `#include <beginnormal_vertex>
vNd = objectNormal; vW0 = aW0; vW1 = aW1; vW2 = aW2; vAO = aAO; vHid = aHid;
vMX = normalize(normalMatrix * vec3(1.0, 0.0, 0.0)); vMY = normalize(normalMatrix * vec3(0.0, 1.0, 0.0)); vMZ = normalize(normalMatrix * vec3(0.0, 0.0, 1.0));`,
            )
            .replace(
              `#include <begin_vertex>`,
              `#include <begin_vertex>
vP = aP0;`,
            )
            .replace(
              `#include <project_vertex>`,
              `#include <project_vertex>
vWr = (modelMatrix * vec4(transformed, 1.0)).xyz;`,
            )),
        (e.fragmentShader =
          `
      precision highp sampler2DArray;
      uniform sampler2DArray tCol; uniform sampler2DArray tNrm;
      uniform mat4 uM[9]; uniform vec3 uR[9]; uniform vec3 uU[9]; uniform float uGain; uniform float uTime; uniform float uCaustic; uniform float uAoAlb; uniform vec3 uHidCol; uniform float uHidOn;
      varying vec3 vP; varying vec3 vWr; varying vec3 vNd; varying vec4 vW0; varying vec4 vW1; varying float vW2; varying float vAO; varying float vHid; varying vec3 vMX; varying vec3 vMY; varying vec3 vMZ;
      vec3 stoneBump;
      float aqCaustic(vec2 p, float t) {
        float c = 0.0;
        vec2 q = p;
        for (int i = 0; i < 3; i++) {
          q += vec2(sin(q.y * 1.7 + t * 0.6 + float(i)), cos(q.x * 1.9 - t * 0.5 + float(i) * 1.7)) * 0.45;
          c += abs(sin(q.x * 2.2) * cos(q.y * 2.3));
        }
        c /= 3.0;
        return pow(1.0 - c, 5.0);
      }
      void takeView(int k, float w, inout vec4 acc, inout vec3 bump) {
        if (w < 0.002) return;
        vec4 c = uM[k] * vec4(vP, 1.0);
        vec2 uv = c.xy / c.w * 0.5 + 0.5;
        vec3 col = texture(tCol, vec3(uv, float(k))).rgb;
        // 写真の背景（石の外。真っ黒）は使わない
        float ok = smoothstep(0.0003, 0.002, dot(col, vec3(0.333)));
        float ww = w * ok;
        acc += vec4(col * ww, ww);
        vec3 nm = texture(tNrm, vec3(uv, float(k))).rgb * 2.0 - 1.0;
        bump += (nm.x * uR[k] + nm.y * uU[k]) * ww;
      }
      ` +
          e.fragmentShader
            .replace(
              `#include <map_fragment>`,
              `
          {
            vec4 acc = vec4(0.0);
            vec3 bump = vec3(0.0);
            takeView(0, vW0.x, acc, bump); takeView(1, vW0.y, acc, bump); takeView(2, vW0.z, acc, bump); takeView(3, vW0.w, acc, bump);
            takeView(4, vW1.x, acc, bump); takeView(5, vW1.y, acc, bump); takeView(6, vW1.z, acc, bump); takeView(7, vW1.w, acc, bump);
            takeView(8, vW2, acc, bump);
            vec3 col = acc.a > 0.0005 ? acc.rgb / acc.a : vec3(0.03);
            // どこからも写らない所は、引き伸ばした写真の代わりに決めた色（流木だけ。石は uHidOn = 0）
            if (uHidOn > 0.5) col = mix(col, uHidCol, vHid);
            stoneBump = acc.a > 0.0005 ? bump / acc.a : vec3(0.0);
            if (uHidOn > 0.5) stoneBump *= 1.0 - vHid;
            diffuseColor.rgb *= col * uGain;
            // 奥まった所（穴の中など）の色も暗く（流木だけ。石は 0 で変わらない）
            diffuseColor.rgb *= mix(1.0 - uAoAlb, 1.0, vAO * vAO);
          }`,
            )
            .replace(
              `#include <normal_fragment_maps>`,
              `#include <normal_fragment_maps>
          {
            vec3 nl = normalize(normalize(vNd) + stoneBump * 0.55);
            normal = normalize(nl.x * vMX + nl.y * vMY + nl.z * vMZ);
          }`,
            )
            .replace(
              `#include <aomap_fragment>`,
              `#include <aomap_fragment>
          {
            // 隙間・割れ目・張り出しの下は、まわりの光が届きにくい
            float occ = mix(0.25, 1.0, vAO);
            reflectedLight.indirectDiffuse *= occ;
            reflectedLight.directDiffuse *= mix(1.0, occ, 0.4);
          }`,
            )
            .replace(
              `#include <emissivemap_fragment>`,
              `#include <emissivemap_fragment>
          if (uCaustic > 0.5) {
            float up = max(0.0, dot(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz)));
            float k = aqCaustic(vWr.xz * 7.0 + vec2(0.3, 1.7), uTime * 0.55) * 0.6 + aqCaustic(vWr.xz * 13.0 + 3.0, uTime * 0.9) * 0.4;
            totalEmissiveRadiance += diffuseColor.rgb * k * 0.35 * up * up * vAO;
          }`,
            ));
    }),
    (d.customProgramCacheKey = () => `stone-9view`),
    d
  );
}
function E(e = 9079434) {
  let t = new a({ color: e, roughness: 0.9, metalness: 0, side: 2 });
  return (
    (t.onBeforeCompile = (e) => {
      (e.vertexShader =
        `attribute float aAO; varying float vAO;
` +
        e.vertexShader.replace(
          `#include <begin_vertex>`,
          `#include <begin_vertex>
vAO = aAO;`,
        )),
        (e.fragmentShader =
          `varying float vAO;
` +
          e.fragmentShader.replace(
            `#include <aomap_fragment>`,
            `#include <aomap_fragment>
reflectedLight.indirectDiffuse *= mix(0.25, 1.0, vAO); reflectedLight.directDiffuse *= mix(0.55, 1.0, vAO);`,
          ));
    }),
    (t.customProgramCacheKey = () => `stone-clay`),
    t
  );
}
var D = (e) => {
    let t = (e * 9301 + 49297) % 2147483647 || 1;
    return () => ((t = (t * 16807) % 2147483647), t / 2147483647);
  },
  O = (e, t, n, r) => {
    let i =
      Math.imul(e, 374761393) ^
      Math.imul(t, 668265263) ^
      Math.imul(n, 2147483647) ^
      Math.imul(r, 1274126177);
    return (
      (i = Math.imul(i ^ (i >>> 13), 1274126177)),
      ((i ^ (i >>> 16)) >>> 0) / 4294967296
    );
  };
function k(e) {
  let t = new Uint8Array(512),
    n = D(e),
    r = Array.from({ length: 256 }, (e, t) => t);
  for (let e = 255; e > 0; e--) {
    let t = Math.floor(n() * (e + 1));
    [r[e], r[t]] = [r[t], r[e]];
  }
  for (let e = 0; e < 512; e++) t[e] = r[e & 255];
  let i = [
      1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1,
      0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1,
    ],
    a = (e, t, n, r) => {
      let a = (e % 12) * 3;
      return i[a] * t + i[a + 1] * n + i[a + 2] * r;
    },
    o = (e) => e * e * e * (e * (e * 6 - 15) + 10),
    s = (e, t, n) => e + (t - e) * n;
  return (e, n, r) => {
    let i = Math.floor(e),
      c = Math.floor(n),
      l = Math.floor(r);
    (e -= i), (n -= c), (r -= l);
    let u = i & 255,
      d = c & 255,
      f = l & 255,
      p = o(e),
      m = o(n),
      h = o(r),
      g = t[u] + d,
      _ = t[g] + f,
      v = t[g + 1] + f,
      y = t[u + 1] + d,
      b = t[y] + f,
      x = t[y + 1] + f;
    return s(
      s(
        s(a(t[_], e, n, r), a(t[b], e - 1, n, r), p),
        s(a(t[v], e, n - 1, r), a(t[x], e - 1, n - 1, r), p),
        m,
      ),
      s(
        s(a(t[_ + 1], e, n, r - 1), a(t[b + 1], e - 1, n, r - 1), p),
        s(a(t[v + 1], e, n - 1, r - 1), a(t[x + 1], e - 1, n - 1, r - 1), p),
        m,
      ),
      h,
    );
  };
}
var A = (e, t, n) => {
    let r = Math.max(n - Math.abs(e - t), 0) / n;
    return Math.max(e, t) + r * r * n * 0.25;
  },
  j = (e, t, n) => {
    let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
    return r * r * (3 - 2 * r);
  },
  M = (e, t, n) => {
    let r = Math.max(n - Math.abs(e - t), 0) / n;
    return Math.min(e, t) - r * r * n * 0.25;
  };
function N(e, t, n, r, i, a, o = !1) {
  let s = [],
    c = (e, t, r, i) => {
      let a = Math.hypot(e, t, r);
      (e /= a), (t /= a), (r /= a);
      let o = Math.hypot(e * n[0], t * n[1], r * n[2]);
      s.push({ nx: e, ny: t, nz: r, d: o * i });
    };
  for (let t = 0; t < r; t++) {
    let n = ((t + e() * 0.8) / r) * Math.PI * 2,
      s = o ? (e() - 0.5) * 0.25 : (e() * 2 - 1) * 0.75 + i;
    c(Math.cos(n), s, Math.sin(n), a + e() * (1 - a));
  }
  c((e() - 0.5) * 0.5, 1, (e() - 0.5) * 0.5, o ? 0.95 : a + e() * (1 - a)),
    c((e() - 0.5) * 0.3, -1, (e() - 0.5) * 0.3, 0.95);
  for (let t = 0; t < 4; t++) {
    let t = e() * Math.PI * 2;
    c(Math.cos(t), 0.8 + e() * 0.8, Math.sin(t), a + e() * (1 - a) * 0.9);
  }
  return { cx: t[0], cy: t[1], cz: t[2], planes: s };
}
function P(e) {
  let { rx: n, ry: r, rz: i } = e,
    a = D(e.seed),
    o = k(e.seed * 7 + 1),
    s = k(e.seed * 7 + 2),
    c = k(e.seed * 7 + 3),
    l = k(e.seed * 7 + 4),
    u = (e, t, n, r) => {
      let i = 0,
        a = 0.5,
        o = 1;
      for (let s = 0; s < r; s++)
        (i += a * l(e * o, t * o, n * o)), (o *= 2.03), (a *= 0.5);
      return i;
    },
    d = -r * 0.82,
    f = (e, t) => e + (t - e) * a(),
    p = [],
    m = 0.03,
    h = 0.025,
    g = 0.006,
    _ = null,
    v = !1,
    y = null,
    b = [],
    x = 4,
    S = 0.008,
    C = 0;
  if (e.kind === `tower`)
    p.push(
      N(a, [0, d + r * 0.62, 0], [n * 0.95, r * 0.68, i * 0.95], 9, 0, 0.8),
    ),
      p.push(
        N(
          a,
          [n * 0.22, d + r * 1.3, -i * 0.1],
          [n * 0.7, r * 0.62, i * 0.75],
          8,
          0.2,
          0.78,
        ),
      ),
      p.push(
        N(
          a,
          [-n * 0.45, d + r * 0.38, i * 0.3],
          [n * 0.55, r * 0.4, i * 0.6],
          7,
          0.1,
          0.8,
        ),
      ),
      (_ = { h: 0.11, inset: 0.012, tilt: 0.25 }),
      (m = 0.025),
      (x = 3);
  else if (e.kind === `ledge`) {
    let e = [f(0.7, 1.3), f(0.7, 1.3), f(0.6, 1.2), f(0.5, 1)],
      t = e.reduce((e, t) => e + t, 0),
      o = d;
    for (let s = 0; s < 4; s++) {
      let c = (e[s] / t) * r * 1.64,
        l = n * f(0.7, 1) * (1 - s * 0.08),
        u = i * f(0.7, 1) * (1 - s * 0.07);
      p.push(
        N(
          a,
          [f(-0.1, 0.1), o + c * 0.5, f(-0.08, 0.08)],
          [l, c * 0.62, u],
          9,
          0,
          0.78,
          !0,
        ),
      ),
        (o += c);
    }
    (m = 0.012), (_ = { h: 0.03, inset: 0.006, tilt: 0.05 }), (x = 4);
  } else if (e.kind === `split`)
    p.push(N(a, [0, d + r * 0.95, 0], [n, r * 0.98, i], 11, 0.15, 0.82)),
      p.push(
        N(
          a,
          [n * 0.35, d + r * 0.45, i * 0.35],
          [n * 0.6, r * 0.5, i * 0.6],
          7,
          0.1,
          0.82,
        ),
      ),
      (v = !0),
      (x = 2);
  else if (e.kind === `ridge`) {
    for (let e = 0; e < 3; e++) {
      let t = e - 1,
        o = N(
          a,
          [
            t * n * 0.55,
            d + r * (0.8 + f(-0.1, 0.25)),
            t * i * 0.12 + f(-0.03, 0.03),
          ],
          [n * 0.52, r * f(0.8, 1), i * 0.95],
          8,
          0,
          0.8,
        );
      for (let e of [-1, 1]) {
        let t = f(0.6, 1.1),
          a = f(-0.3, 0.3),
          s = Math.hypot(a, t, e);
        o.planes.push({
          nx: a / s,
          ny: t / s,
          nz: e / s,
          d:
            Math.hypot((a / s) * n * 0.52, (t / s) * r, (e / s) * i * 0.95) *
            f(0.62, 0.78),
        });
      }
      p.push(o);
    }
    (_ = { h: 0.085, inset: 0.01, tilt: 0.45 }), (m = 0.02), (x = 4);
  } else
    e.kind === `lump`
      ? (p.push(N(a, [0, d + r * 0.95, 0], [n, r * 0.98, i], 10, 0.1, 0.84)),
        p.push(
          N(
            a,
            [f(-0.4, 0.4) * n, d + r * 0.6, f(-0.4, 0.4) * i],
            [n * 0.55, r * 0.6, i * 0.55],
            8,
            0.1,
            0.84,
          ),
        ),
        (m = 0.06),
        (h = 0.035),
        (S = 0.035),
        (C = 0.02),
        (g = 0.008),
        (y = { cell: 0.035, r: [0.003, 0.012], p: 0.5 }),
        (x = 0))
      : e.kind === `chunky`
        ? (p.push(N(a, [0, d + r * 0.95, 0], [n, r * 0.98, i], 7, 0.05, 0.86)),
          p.push(
            N(
              a,
              [f(-0.35, 0.35) * n, d + r * 0.75, f(-0.25, 0.25) * i],
              [n * 0.6, r * 0.6, i * 0.62],
              6,
              0,
              0.86,
            ),
          ),
          (m = 0.015),
          (h = 0.018),
          (S = 0.016),
          (C = 0.005),
          (g = 0.003),
          (x = 0))
        : e.kind === `block`
          ? (p.push(
              N(a, [0, d + r * 0.95, 0], [n, r * 0.98, i], 12, 0.05, 0.86),
            ),
            (m = 0.02),
            (h = 0.02),
            (S = 0.012),
            (C = 0.006),
            (g = 0.004),
            (_ = { h: 0.022, inset: 0.004, tilt: 0.35 }),
            (x = 0))
          : ((b = Array.from({ length: 12 }, (e, t) => {
              let o = (t / 12) * Math.PI * 2 + a() * 0.8,
                s = t === 0 ? 0 : f(0.45, 0.85);
              return {
                c: [
                  Math.cos(o) * s * n * 0.75,
                  d + r * (t === 0 ? 0.75 : f(0.3, 1.25)),
                  Math.sin(o) * s * i * 0.75,
                ],
                s:
                  t === 0
                    ? [n * 0.7, r * 0.75, i * 0.7]
                    : [n * f(0.22, 0.42), r * f(0.25, 0.45), i * f(0.22, 0.42)],
              };
            })),
            (h = 0.045),
            (g = 0.012),
            (y = { cell: 0.055, r: [0.006, 0.03], p: 0.6 }),
            (x = 0));
  let w = Array.from({ length: x }, () => {
      let e = a() * Math.PI * 2,
        o = f(-0.15, 0.8),
        s = Math.cos(e) * Math.cos(o),
        c = Math.sin(o),
        l = Math.sin(e) * Math.cos(o),
        u = f(0.8, 0.95),
        p = s * n * u,
        m = d + r + c * r * u,
        h = l * i * u,
        g = new t(s, c, l),
        _ = new t(f(-1, 1), f(-1, 1), f(-1, 1)).cross(g).normalize(),
        v = g.applyAxisAngle(_, f(0.7, 1.2));
      return {
        cx: p,
        cy: m,
        cz: h,
        r: f(0.07, 0.14),
        nx: v.x,
        ny: v.y,
        nz: v.z,
        d: -f(0, 0.02),
      };
    }),
    T = Array.from({ length: 64 }, () => a()),
    E = a() * Math.PI * 2,
    P = a() * Math.PI,
    F = { nx: Math.cos(P), nz: Math.sin(P), off: f(-0.15, 0.15) * n },
    I = Math.min(n, r, i);
  return (t, n, i) => {
    let a = 2.6,
      f = t + h * o(t * a, n * a, i * a),
      x = n + h * 0.7 * s(t * a + 5, n * a, i * a),
      D = i + h * c(t * a, n * a + 9, i * a),
      k = 1 / 0;
    for (let e of p) {
      let t = -1 / 0;
      for (let n of e.planes) {
        let r = (f - e.cx) * n.nx + (x - e.cy) * n.ny + (D - e.cz) * n.nz - n.d;
        t = t === -1 / 0 ? r : A(t, r, S);
      }
      k = k === 1 / 0 ? t : M(k, t, m);
    }
    for (let e of b) {
      let t = (f - e.c[0]) / e.s[0],
        n = (x - e.c[1]) / e.s[1],
        r = (D - e.c[2]) / e.s[2],
        i = Math.hypot(t, n, r),
        a = Math.hypot(t / e.s[0], n / e.s[1], r / e.s[2]),
        o = a > 1e-6 ? (i * (i - 1)) / a : -I;
      k = k === 1 / 0 ? o : M(k, o, 0.035);
    }
    if ((C && (k -= C * u(f * 7, x * 7, D * 7, 2)), b.length)) {
      let e = 1 - Math.abs(c(f * 6, x * 6, D * 6));
      k -= 0.025 * u(f * 5, x * 5, D * 5, 3) + 0.02 * (e * e - 0.5);
    }
    if (k > 0.05) return k;
    if (_) {
      let e =
          (x +
            Math.cos(E) * _.tilt * f +
            Math.sin(E) * _.tilt * D +
            0.025 * s(f * 3, 1.7, D * 3)) /
          _.h,
        t = Math.floor(e),
        n = e - t,
        r = T[(t + 32) & 63] ** 2,
        i = T[(t + 33) & 63] ** 2,
        a = 0.5 + 0.5 * c(f * 4 + 2, x * 2, D * 4);
      k += _.inset * a * (r + (i - r) * j(0.7, 1, n));
    }
    for (let e of w) {
      let r = t - e.cx,
        a = n - e.cy,
        s = i - e.cz,
        c = r * e.nx + a * e.ny + s * e.nz - e.d,
        l = e.r * (1 + 0.35 * o(r * 9 + e.cx * 50, a * 9, s * 9)),
        u = A(-c, Math.hypot(r, a, s) - l, 0.015);
      k = A(k, -u, 0.008);
    }
    if (v) {
      let e =
          f * F.nx +
          D * F.nz -
          F.off +
          0.03 * o(f * 4, x * 4 + 3, D * 4) +
          0.008 * l(f * 16, x * 16, D * 16),
        t = 0.026 * j(-0.3, 0.9, ((x - d) / (2 * r)) * 2 - 0.4) - 0.004;
      k = A(k, t - Math.abs(e), 0.006);
    }
    if (y && k > -0.04) {
      let r = y,
        a = Math.floor(t / r.cell),
        o = Math.floor(n / r.cell),
        s = Math.floor(i / r.cell),
        c = 1;
      for (let l = -1; l <= 1; l++)
        for (let u = -1; u <= 1; u++)
          for (let d = -1; d <= 1; d++) {
            let f = a + l,
              p = o + u,
              m = s + d;
            if (O(f, p, m, e.seed) > r.p) continue;
            let h = (f + O(f, p, m, 1)) * r.cell,
              g = (p + O(f, p, m, 2)) * r.cell,
              _ = (m + O(f, p, m, 3)) * r.cell,
              v = r.r[0] + (r.r[1] - r.r[0]) * O(f, p, m, 4) ** 2;
            c = Math.min(c, Math.hypot(t - h, n - g, i - _) - v);
          }
      k = A(k, -c, 0.004);
    }
    return (
      (k +=
        0.008 * s(f * 8, x * 8 + 7, D * 8) + g * u(f * 22, x * 22, D * 22, 3)),
      (k = Math.max(k, d - n)),
      k
    );
  };
}
function F(e, t = 0.005) {
  let n = e.rx * 1.35 + 0.05,
    r = e.ry * 1.35 + 0.05,
    i = e.rz * 1.35 + 0.05;
  return I(P(e), [-n, -r, -i], [n, r, i], t);
}
function I(e, t, n, r, i = [0.008, 0.018, 0.032, 0.05, 0.075], a = 1) {
  let o = Math.ceil((n[0] - t[0]) / r) + 1,
    s = Math.ceil((n[1] - t[1]) / r) + 1,
    c = Math.ceil((n[2] - t[2]) / r) + 1,
    [l, f, p] = t,
    m = Math.ceil((o - 1) / 4) + 1,
    h = Math.ceil((s - 1) / 4) + 1,
    g = Math.ceil((c - 1) / 4) + 1,
    _ = new Float32Array(m * h * g);
  for (let t = 0; t < g; t++)
    for (let n = 0; n < h; n++)
      for (let i = 0; i < m; i++)
        _[(t * h + n) * m + i] = e(l + i * 4 * r, f + n * 4 * r, p + t * 4 * r);
  let v = 4 * r * 1.8 + 0.01,
    y = new Uint8Array((m - 1) * (h - 1) * (g - 1)),
    b = new Uint8Array(y.length);
  for (let e = 0; e < g - 1; e++)
    for (let t = 0; t < h - 1; t++)
      for (let n = 0; n < m - 1; n++) {
        let r = 1 / 0,
          i = 0;
        for (let a = 0; a < 8; a++) {
          let o =
            _[((e + (a >> 2)) * h + t + ((a >> 1) & 1)) * m + n + (a & 1)];
          (r = Math.min(r, Math.abs(o))), o < 0 && i++;
        }
        let a = (e * (h - 1) + t) * (m - 1) + n;
        (y[a] = +(r < v || (i > 0 && i < 8))), (b[a] = +(i === 8));
      }
  let x = new Float32Array(o * s * c);
  for (let t = 0; t < c; t++) {
    let n = Math.min(g - 2, Math.floor(t / 4));
    for (let i = 0; i < s; i++) {
      let a = Math.min(h - 2, Math.floor(i / 4));
      for (let c = 0; c < o; c++) {
        let u = Math.min(m - 2, Math.floor(c / 4)),
          d = (n * (h - 1) + a) * (m - 1) + u;
        x[(t * s + i) * o + c] = y[d]
          ? e(l + c * r, f + i * r, p + t * r)
          : b[d]
            ? -1
            : 1;
      }
    }
  }
  let S = (e, t, n) => x[(n * s + t) * o + e],
    C = new Int32Array((o - 1) * (s - 1) * (c - 1)).fill(-1),
    w = [],
    T = [
      [0, 1],
      [2, 3],
      [4, 5],
      [6, 7],
      [0, 2],
      [1, 3],
      [4, 6],
      [5, 7],
      [0, 4],
      [1, 5],
      [2, 6],
      [3, 7],
    ],
    E = new Float64Array(8);
  for (let e = 0; e < c - 1; e++)
    for (let t = 0; t < s - 1; t++)
      for (let n = 0; n < o - 1; n++) {
        let i = 0;
        for (let r = 0; r < 8; r++) {
          let a = S(n + (r & 1), t + ((r >> 1) & 1), e + (r >> 2));
          (E[r] = a), a < 0 && (i |= 1 << r);
        }
        if (i === 0 || i === 255) continue;
        let a = 0,
          c = 0,
          u = 0,
          d = 0;
        for (let [e, t] of T) {
          if (E[e] < 0 == E[t] < 0) continue;
          let n = E[e] / (E[e] - E[t]);
          (a += (e & 1) + n * ((t & 1) - (e & 1))),
            (c += ((e >> 1) & 1) + n * (((t >> 1) & 1) - ((e >> 1) & 1))),
            (u += (e >> 2) + n * ((t >> 2) - (e >> 2))),
            d++;
        }
        (C[(e * (s - 1) + t) * (o - 1) + n] = w.length / 3),
          w.push(l + (n + a / d) * r, f + (t + c / d) * r, p + (e + u / d) * r);
      }
  let D = (e, t, n) => C[(n * (s - 1) + t) * (o - 1) + e],
    O = [],
    k = w,
    A = (e, t, n, r, i, a, o) => {
      if (e < 0 || t < 0 || n < 0 || r < 0) return;
      let s = k[t * 3] - k[e * 3],
        c = k[t * 3 + 1] - k[e * 3 + 1],
        l = k[t * 3 + 2] - k[e * 3 + 2],
        u = k[n * 3] - k[e * 3],
        d = k[n * 3 + 1] - k[e * 3 + 1],
        f = k[n * 3 + 2] - k[e * 3 + 2];
      (c * f - l * d) * i + (l * u - s * f) * a + (s * d - c * u) * o < 0 &&
        ([t, r] = [r, t]),
        (k[e * 3] - k[n * 3]) ** 2 +
          (k[e * 3 + 1] - k[n * 3 + 1]) ** 2 +
          (k[e * 3 + 2] - k[n * 3 + 2]) ** 2 <=
        (k[t * 3] - k[r * 3]) ** 2 +
          (k[t * 3 + 1] - k[r * 3 + 1]) ** 2 +
          (k[t * 3 + 2] - k[r * 3 + 2]) ** 2
          ? O.push(e, t, n, e, n, r)
          : O.push(e, t, r, t, n, r);
    };
  for (let e = 1; e < c - 1; e++)
    for (let t = 1; t < s - 1; t++)
      for (let n = 1; n < o - 1; n++) {
        let r = S(n, t, e);
        if (n < o - 1) {
          let i = S(n + 1, t, e);
          if (r < 0 != i < 0) {
            let i = r < 0 ? 1 : -1;
            A(
              D(n, t - 1, e - 1),
              D(n, t, e - 1),
              D(n, t, e),
              D(n, t - 1, e),
              i,
              0,
              0,
            );
          }
        }
        if (t < s - 1) {
          let i = S(n, t + 1, e);
          if (r < 0 != i < 0) {
            let i = r < 0 ? 1 : -1;
            A(
              D(n - 1, t, e - 1),
              D(n, t, e - 1),
              D(n, t, e),
              D(n - 1, t, e),
              0,
              i,
              0,
            );
          }
        }
        if (e < c - 1) {
          let i = S(n, t, e + 1);
          if (r < 0 != i < 0) {
            let i = r < 0 ? 1 : -1;
            A(
              D(n - 1, t - 1, e),
              D(n, t - 1, e),
              D(n, t, e),
              D(n - 1, t, e),
              0,
              0,
              i,
            );
          }
        }
      }
  let j = new Float32Array(w),
    M = new Uint32Array(O),
    N = new d();
  N.setAttribute(`position`, new u(j, 3)),
    N.setIndex(new u(M, 1)),
    L(N, a, 0.3),
    N.computeVertexNormals();
  let P = N.attributes.normal,
    F = new Float32Array(j.length / 3),
    I = i;
  for (let t = 0; t < F.length; t++) {
    let n = j[t * 3],
      r = j[t * 3 + 1],
      i = j[t * 3 + 2],
      a = P.getX(t),
      o = P.getY(t),
      s = P.getZ(t),
      c = 0,
      l = 0;
    for (let t = 0; t < I.length; t++) {
      let u = I[t],
        d = e(n + a * u, r + o * u, i + s * u),
        f = 1 / (t + 1);
      (c += (Math.max(0, u - d) / u) * f), (l += f);
    }
    F[t] = Math.max(0, Math.min(1, 1 - (c / l) * 1.4));
  }
  let R = new Float32Array(F.length),
    z = new Uint16Array(F.length);
  for (let e = 0; e < M.length; e += 3)
    for (let t = 0; t < 3; t++) {
      let n = M[e + t],
        r = M[e + ((t + 1) % 3)];
      (R[n] += F[r]), z[n]++, (R[r] += F[n]), z[r]++;
    }
  for (let e = 0; e < F.length; e++) {
    let t = z[e] ? R[e] / z[e] : F[e];
    F[e] = Math.max(F[e], t - 0.12) * 0.5 + t * 0.5;
  }
  return { pos: j, index: M, ao: F };
}
function L(e, t, n) {
  let r = e.attributes.position,
    i = e.index,
    a = r.count;
  for (let e = 0; e < t; e++) {
    let e = new Float64Array(a * 3),
      t = new Uint16Array(a);
    for (let n = 0; n < i.count; n += 3) {
      let a = [i.getX(n), i.getX(n + 1), i.getX(n + 2)];
      for (let n = 0; n < 3; n++) {
        let i = a[n],
          o = a[(n + 1) % 3];
        (e[i * 3] += r.getX(o)),
          (e[i * 3 + 1] += r.getY(o)),
          (e[i * 3 + 2] += r.getZ(o)),
          t[i]++,
          (e[o * 3] += r.getX(i)),
          (e[o * 3 + 1] += r.getY(i)),
          (e[o * 3 + 2] += r.getZ(i)),
          t[o]++;
      }
    }
    for (let i = 0; i < a; i++)
      t[i] &&
        r.setXYZ(
          i,
          r.getX(i) + (e[i * 3] / t[i] - r.getX(i)) * n,
          r.getY(i) + (e[i * 3 + 1] / t[i] - r.getY(i)) * n,
          r.getZ(i) + (e[i * 3 + 2] / t[i] - r.getZ(i)) * n,
        );
  }
}
function R(e) {
  let t = e.pos.length / 3,
    n = Math.ceil(t / 4) * 4,
    r = new ArrayBuffer(8 + t * 12 + n + e.index.length * 4),
    i = new Uint32Array(r, 0, 2);
  (i[0] = t), (i[1] = e.index.length), new Float32Array(r, 8, t * 3).set(e.pos);
  let a = new Uint8Array(r, 8 + t * 12, t);
  for (let n = 0; n < t; n++) a[n] = Math.round(e.ao[n] * 255);
  return new Uint32Array(r, 8 + t * 12 + n, e.index.length).set(e.index), r;
}
function z(e) {
  let [t, n] = new Uint32Array(e, 0, 2),
    r = Math.ceil(t / 4) * 4,
    i = new Float32Array(e.slice(8, 8 + t * 12)),
    a = new Uint8Array(e, 8 + t * 12, t),
    o = new Float32Array(t);
  for (let e = 0; e < t; e++) o[e] = a[e] / 255;
  return {
    pos: i,
    index: new Uint32Array(e.slice(8 + t * 12 + r, 8 + t * 12 + r + n * 4)),
    ao: o,
  };
}
async function B(e) {
  let t = await new Response(
      new Blob([e]).stream().pipeThrough(new DecompressionStream(`gzip`)),
    ).arrayBuffer(),
    n = new Uint8Array(t);
  if (String.fromCharCode(...n.subarray(0, 4)) !== `STQ1`)
    throw Error(`石の軽い版の形ではない`);
  let r = new DataView(t),
    i = r.getUint32(4, !0),
    a = r.getUint32(8, !0),
    o = [0, 1, 2].map((e) => r.getFloat32(12 + e * 4, !0)),
    s = [0, 1, 2].map((e) => r.getFloat32(24 + e * 4, !0)),
    c = 36,
    l = new Float32Array(i * 3);
  for (let e = 0; e < 3; e++) {
    let t = 0,
      r = (s[e] - o[e]) / 65535;
    for (let a = 0; a < i; a++) {
      let s = e * i + a;
      (t = (t + (n[c + s] | (n[c + 3 * i + s] << 8))) & 65535),
        (l[a * 3 + e] = o[e] + t * r);
    }
  }
  c += 6 * i;
  let u = new Float32Array(i);
  for (let e = 0; e < i; e++) u[e] = n[c + e] / 255;
  c += i;
  let d = new Uint32Array(a),
    f = 0;
  for (let e = 0; e < a; e++)
    (f = (f + (n[c + e] | (n[c + a + e] << 8))) & 65535), (d[e] = f);
  return { pos: l, index: d, ao: u };
}
function V(e) {
  let t = new d();
  return (
    t.setAttribute(`position`, new u(e.pos.slice(), 3)),
    t.setAttribute(`aAO`, new u(e.ao, 1)),
    t.setIndex(new u(e.index, 1)),
    t.computeVertexNormals(),
    t.computeBoundingBox(),
    t.computeBoundingSphere(),
    t
  );
}
export {
  B as a,
  b as c,
  T as d,
  S as f,
  z as i,
  E as l,
  R as n,
  x as o,
  C as p,
  V as r,
  _ as s,
  F as t,
  w as u,
};
