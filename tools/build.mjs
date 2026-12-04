#!/usr/bin/env node
/**
 * 构建：把「原站快照 + 我们的源码」拼成可部署的 dist/。
 *
 *   _origin/            原站快照（tools/mirror.py 拉下来的，git 里不放）
 *   vendor/js/          原站 3D 运行时（tools/prep-vendor.mjs 改名 + 格式化过）
 *   src/js/             我们自己写的可读代码（i18n、页头小部件）
 *   src/i18n/*.json     三种语言的词表 + 原文出处表
 *   src/pages/          中文默认文案的页面（由 _origin 的 HTML 转换而来，可手改）
 *   src/styles/         从页面里抽出来的 CSS（可手改）
 *   → dist/             静态站，直接丢到任何 http 服务器就能跑
 *
 * 用法： node tools/build.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ORIGIN = "_origin";
const DIST = "dist";
const CJK = /[\u3040-\u30ff\u4e00-\u9fff]/;

const renameNewToOld = JSON.parse(fs.readFileSync("vendor/rename.json", "utf8"));
const oldToNew = new Map(Object.entries(renameNewToOld).map(([n, o]) => [o, n]));

const dict = {
  "zh-CN": JSON.parse(fs.readFileSync("src/i18n/zh-CN.json", "utf8")),
  en: JSON.parse(fs.readFileSync("src/i18n/en.json", "utf8")),
  ja: JSON.parse(fs.readFileSync("src/i18n/ja.json", "utf8")),
};
const sources = JSON.parse(fs.readFileSync("src/i18n/sources.json", "utf8"));
const pageText = JSON.parse(fs.readFileSync("src/i18n/_part-d.json", "utf8")); // [ja, key, zh, en]
const extra = JSON.parse(fs.readFileSync("src/i18n/_part-e.json", "utf8")); // 由 JS 生成的页面文案

const log = (...a) => console.log(...a);
const problems = [];

/* ------------------------------------------------------------------ */
/* 1. dist 骨架 + 静态资源                                              */
/* ------------------------------------------------------------------ */
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, "assets"), { recursive: true });
fs.mkdirSync(path.join(DIST, "styles"), { recursive: true });

// 贴图 / 模型 / 音频等原样搬
const ASSET_DIRS = [
  "fish", "aquarium", "stones", "plants", "plush", "squid", "egi", "shrimp",
  "tenaga", "ikesu", "audio", "kit", "layouts", "home",
];
for (const dir of ASSET_DIRS) {
  const from = path.join(ORIGIN, dir);
  if (fs.existsSync(from)) fs.cpSync(from, path.join(DIST, dir), { recursive: true });
}
for (const f of ["favicon.ico", "apple-touch-icon.png", "site.webmanifest"]) {
  if (fs.existsSync(path.join(ORIGIN, f))) fs.copyFileSync(path.join(ORIGIN, f), path.join(DIST, f));
}

/* ------------------------------------------------------------------ */
/* 2. JS：vendor（改名后的 3D 运行时）+ 我们自己的模块                  */
/* ------------------------------------------------------------------ */
for (const f of fs.readdirSync("vendor/js")) {
  fs.copyFileSync(path.join("vendor/js", f), path.join(DIST, "assets", f));
}
for (const f of fs.readdirSync("src/js")) {
  fs.copyFileSync(path.join("src/js", f), path.join(DIST, "assets", f));
}

// i18n 数据：把三份 JSON 打成一个 ES 模块（离线可用，不发请求）
const dataJs = `// 由 tools/build.mjs 生成，别手改。
// 改文案请改 src/i18n/zh-CN.json / en.json / ja.json
export const FALLBACK_LANG = "zh-CN";
export const DICT = ${JSON.stringify(dict)};
`;
fs.writeFileSync(path.join(DIST, "assets/i18n.data.js"), dataJs);

/* ------------------------------------------------------------------ */
/* 3. 打补丁：把 vendor 里的日文换成 t("key")，并修正语言判断           */
/* ------------------------------------------------------------------ */
/** 3a. 自动补丁：sources.json 里记录的每个字面量 → __t("key") */
const patchedFiles = new Set();
for (const [key, info] of Object.entries(sources)) {
  for (const site of info.sites || []) {
    const file = path.join(DIST, "assets", site.file);
    // 原站的 site.js 已被 src/js/site-chrome.js 取代，它的词条由我们自己的代码直接用
    if (!fs.existsSync(file)) continue;
    let src = fs.readFileSync(file, "utf8");
    const needle = site.raw;
    if (!src.includes(needle)) {
      problems.push(`找不到字面量 ${site.file}: ${needle.slice(0, 40)}`);
      continue;
    }
    src = src.replace(needle, `__t(${JSON.stringify(key)})`);
    fs.writeFileSync(file, src);
    patchedFiles.add(site.file);
  }
}

/** 3b. 手写补丁：语言判断、页面级拼装文案（每条都要能看懂为什么） */
const PATCHES = [
  {
    file: "entry-index.js",
    find: "document.title = e === `ja` ? `${n.ja}｜${n.en}` : `${n.en} | ${n.ja}`",
    replace: 'document.title = __t("page.index.title")',
    why: "首页标题改成按当前语言取词",
  },
  {
    file: "vr-entry.js",
    find: "k[O === `ja` ? 0 : 1] + `…`",
    replace: "k[0] + `…`",
    why: "加载进度文案：原站 ja/en 二选一，改成只取译文",
  },
  {
    file: "vr-entry.js",
    find: "`${O === `ja` ? __t(\"vr.file\") : `Files`} ${_.size} / ${t}",
    replace: "`${__t(\"vr.file\")} ${_.size} / ${t}",
    why: "同上：Files 计数器",
  },
  {
    file: "vr-entry.js",
    find: "a.textContent = t[e === `ja` ? 0 : 1]",
    replace: "a.textContent = t[0]",
    why: "加载画面里的水槽名",
  },
  {
    file: "vr-entry.js",
    find: /e === `ja`\s*\? __t\("vr\.low-quality"\)\s*: `Low quality mode \(toggle “Low quality” at the bottom\)`/,
    replace: '__t("vr.low-quality")',
    why: "低画质提示",
  },
  {
    file: "vr-entry.js",
    find: /e === `ja`\s*\? __t\("vr\.reload"\)\s*: `Reload`/,
    replace: '__t("vr.reload")',
    why: "重新加载按钮",
  },
  {
    file: "vr-entry.js",
    find: /\(O === `ja`[\s\S]{0,120}?Failed to load \(\$\{k\[1\]\}\)\.\s*`\)/,
    replace: '__t("vr.load-failed", { name: k[0] })',
    why: "加载失败提示",
  },
  {
    file: "entry-gallery.js",
    find: /V === `ja`\s*\n\s*\? `<b>\$\{e\.ja\}には[\s\S]{0,400}?port the code\.`/,
    replace: '__t("gallery.dev.no-model", { name: Q(e) })',
    why: "「这个分类没有 glb 模型」的提示：原站 ja/en 二选一，改成词表 + 占位符",
  },
  {
    file: "entry-gallery.js",
    find: "br = () => vr[yr()]",
    replace: "br = () => vr[yr()] ?? vr.ja",
    why: "下载条的多语文案表只有 ja/en 两套，中文界面回退到 ja（我们已把 ja 那套换成中文词表）",
  },
  {
    file: "entry-gallery.js",
    find: "yr = () => (document.documentElement.lang === `en` ? `en` : `ja`)",
    replace: "yr = () => document.documentElement.lang || `zh-CN`",
    why: "名字表按语言取键：原来是二选一，现在三语言都按 <html lang> 取",
  },
  {
    file: "entry-gallery.js",
    find: "e.innerHTML = (V === `en` ? qr[t] : Yr[t]) ?? e.innerHTML;",
    replace: "e.innerHTML = __t(t) ?? e.innerHTML;",
    why: "页面上 data-i18n 的文案统一走我们的词表（原站是 ja/en 两套表）",
  },
  {
    file: "entry-gallery.js",
    find: "Q = (e) => (V === `ja` ? e.ja : e.en)",
    replace: "Q = (e) => e[V] ?? e.ja",
    why: "对象名按语言取（kit 清单里已注入 zh-CN 名字）",
  },
  {
    file: "entry-gallery.js",
    find: "Xi = (e) => (V === `ja` ? e.en : e.ja)",
    replace: "Xi = (e) => (V === `en` ? e.ja : e.en)",
    why: "副标题显示「另一种语言」，中文界面下显示英文",
  },
  {
    file: "entry-gallery.js",
    find: "let e = Xr[Y][V];",
    replace: 'let e = Xr[Y][V] ?? { title: __t(`gallery.page.${Y}`), list: `` };',
    why: "各分类的页面标题：原站只有 ja/en 两把椅子，缺中文时回退到我们的词表",
  },
  {
    file: "entry-gallery.js",
    find: "H(`nowName`).innerHTML = `${Q(e)}<small>${e.tank[V]}</small>`;",
    replace: 'H(`nowName`).innerHTML = `${Q(e)}<small>${e.tank[V] ?? e.tank.ja}</small>`;',
    why: "石头/水草所属水槽名，缺中文时回退",
  },
];

for (const p of PATCHES) {
  const file = path.join(DIST, "assets", p.file);
  let src = fs.readFileSync(file, "utf8");
  const hit = p.find instanceof RegExp ? p.find.test(src) : src.includes(p.find);
  if (!hit) {
    problems.push(`补丁未命中 ${p.file}: ${String(p.find).slice(0, 60)}`);
    continue;
  }
  fs.writeFileSync(
    file,
    p.find instanceof RegExp ? src.replace(p.find, p.replace) : src.replaceAll(p.find, p.replace),
  );
  patchedFiles.add(p.file);
}

/** 3c. 所有打过补丁的模块顶部加一行 import（拿 __t） */
for (const file of patchedFiles) {
  const p = path.join(DIST, "assets", file);
  let src = fs.readFileSync(p, "utf8");
  if (!src.includes('from "./i18n.js"')) {
    src = `import { t as __t } from "./i18n.js";\n` + src;
    fs.writeFileSync(p, src);
  }
}

/** 3c-2. 原站按钮用「日语<small>英语</small>」双写，改成只显示当前语言 */
const singleLabel = [
  ["${t}<small>${n}</small>", "${t}"],
  ["${S.feed[0]}<small>${S.feed[1]}</small>", "${S.feed[0]}"],
];
for (const f of fs.readdirSync(path.join(DIST, "assets"))) {
  if (!f.endsWith(".js")) continue;
  const p = path.join(DIST, "assets", f);
  let src = fs.readFileSync(p, "utf8");
  let touched = false;
  for (const [find, to] of singleLabel) {
    if (src.includes(find)) {
      src = src.replaceAll(find, to);
      touched = true;
    }
  }
  if (touched) fs.writeFileSync(p, src);
}

/** 3d. 原站的 site.js 由我们自己重写的 site-chrome.js 取代 */
fs.rmSync(path.join(DIST, "assets/site.js"), { force: true });
for (const f of fs.readdirSync(path.join(DIST, "assets"))) {
  if (!f.endsWith(".js")) continue;
  const p = path.join(DIST, "assets", f);
  const src = fs.readFileSync(p, "utf8");
  if (src.includes('"./site.js"')) {
    fs.writeFileSync(p, src.replaceAll('"./site.js"', '"./site-chrome.js"'));
  }
}

/** 3e. 模型清单：给每个模型名补上中文（gallery 用 name[lang] 取键） */
const manifestPath = path.join(DIST, "kit/manifest.json");
if (fs.existsSync(manifestPath)) {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  let n = 0;
  for (const [id, item] of Object.entries(manifest.items || {})) {
    const zh = dict["zh-CN"][`names.${id}`];
    if (item.name && zh) {
      item.name["zh-CN"] = zh;
      n++;
    }
  }
  fs.writeFileSync(manifestPath, JSON.stringify(manifest));
  log(`模型清单：注入中文名 ${n} 条`);
}

/* ------------------------------------------------------------------ */
/* 3f. 纯静态附加文件（404 页、robots 等）原样拷到站点根                  */
/* ------------------------------------------------------------------ */
if (fs.existsSync("src/static")) {
  for (const f of fs.readdirSync("src/static")) {
    fs.copyFileSync(path.join("src/static", f), path.join(DIST, f));
  }
}

/* ------------------------------------------------------------------ */
/* 4. 页面与样式                                                        */
/* ------------------------------------------------------------------ */
// 页面文案表：日文原文 → { key, zh, en }
const textMap = new Map();
for (const [ja, key, zh, en] of pageText) textMap.set(ja, { key, zh, en });
for (const [key, v] of Object.entries(extra)) textMap.set(v.ja, { key, zh: v.zh, en: v.en });

// 长句先替换，避免短词吃掉长词
const textKeys = [...textMap.keys()].sort((a, b) => b.length - a.length);

const FONT_STACK =
  "font-family:'PingFang SC','Hiragino Sans GB','Microsoft YaHei',system-ui,sans-serif";

function transformHtml(name) {
  let html = fs.readFileSync(path.join(ORIGIN, name), "utf8");
  const leftovers = [];

  // 4a. 资源文件名去 hash
  html = html.replace(/(?:src|href)="\.?\/?assets\/([A-Za-z0-9_.-]+\.js)"/g, (m, old) => {
    let renamed = oldToNew.get(old);
    if (!renamed) {
      leftovers.push(`未改名的引用 ${old}`);
      return m;
    }
    // 原站的语言切换模块由我们自己重写的 site-chrome.js 取代
    if (renamed === "site.js") renamed = "site-chrome.js";
    return m.replace(`assets/${old}`, `assets/${renamed}`);
  });

  // 4b. 抽 CSS：<style>…</style> → styles/<page>.css
  const styleName = name.replace(/\.html$/, "") + ".css";
  html = html.replace(/<style>([\s\S]*?)<\/style>/, (m, css) => {
    let out = css
      .replace(/font-family:Zen Maru Gothic[^;}]*/g, FONT_STACK)
      .replace(
        /font-family:system-ui,Hiragino Sans[^;}]*/g,
        FONT_STACK,
      );
    fs.writeFileSync(path.join(DIST, "styles", styleName), out);
    return `<link rel="stylesheet" href="styles/${styleName}" />`;
  });

  // 4c. 去掉 Google Fonts（国内连不上）和原站的语言判断脚本
  html = html.replace(/<link rel="preconnect"[^>]*>\s*/g, "");
  html = html.replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>\s*/g, "");
  html = html.replace(/<script>\s*\/\/[^\n]*\n[\s\S]*?<\/script>\s*/, "");

  // 4d. 首页的「日文槽 / 英文槽」双写块 → 单语言 + data-i18n
  html = html.replace(
    /<h1><span class="ja-only">([^<]*)<\/span><span class="en-only">[^<]*<\/span><\/h1>/g,
    (m, ja) => {
      const hit = textMap.get(ja.trim());
      return hit ? `<h1 data-i18n="${hit.key}">${hit.zh}</h1>` : m;
    },
  );
  html = html.replace(
    /<p class="eyebrow">[\s\S]*?<\/p>/,
    `<p class="eyebrow" data-i18n="page.index.eyebrow">Aquarium</p>`,
  );
  html = html.replace(
    /<p class="lead">[\s\S]*?<\/p>/,
    `<p class="lead" data-i18n-html="page.index.lead">可以直接在浏览器里逛水族馆。<br />这些游动的鱼，3D 模型全部免费提供下载。<br />以后有空会继续加新的水槽。</p>`,
  );
  // 首页里余下的 .ja-only / .en-only（卡片标题、区块标题等）
  html = html.replace(
    /<span class="ja-only">([^<]*)<\/span><span class="en-only">[^<]*<\/span>/g,
    (m, ja) => {
      const hit = textMap.get(ja.trim());
      return hit ? `<span data-i18n="${hit.key}">${hit.zh}</span>` : m;
    },
  );

  // 4e. 标题 / meta 属性
  html = html.replace(/<title>([^<]*)<\/title>/, (m, text) => {
    const hit = textMap.get(text.trim());
    if (!hit) {
      leftovers.push(`title 未翻译：${text}`);
      return m;
    }
    return `<title data-i18n="${hit.key}">${hit.zh}</title>`;
  });
  for (const attr of ["content", "alt"]) {
    html = html.replace(new RegExp(`${attr}="([^"]*)"`, "g"), (m, value) => {
      if (!CJK.test(value)) return m;
      const hit = textMap.get(value.trim());
      if (!hit) return m;
      return `${attr}="${escapeAttr(hit.zh)}" data-i18n-${attr}="${hit.key}"`;
    });
  }

  // 4f. 正文文本节点：>日本語< →  data-i18n="key">中文<
  //     跳过 <style>/<script> 内部，以及已经是 data-i18n 的元素内部（那些文案由 JS 生成）

  // 原页面里已有的短 key（slow / resetView / tabSea …）换成我们词表里的全名
  html = html.replace(/data-i18n="([A-Za-z][\w-]*)"/g, (m, name) => {
    const key = `gallery.ui.${name}`;
    return dict["zh-CN"][key] ? `data-i18n="${key}"` : m;
  });

  const guarded = [];
  html = html.replace(
    /<(style|script)[\s\S]*?<\/\1>|<([a-zA-Z][a-zA-Z0-9]*)\b[^>]*?\bdata-i18n(?:-html)?="([^"]*)"[^>]*>[\s\S]*?<\/\2>/g,
    (m, rawTag, tagName, key) => {
      // data-i18n 管理的元素：顺手把首屏文案也写成中文，避免 JS 跑起来之前闪一下日文
      const zhText = dict["zh-CN"][key];
      if (zhText && rawTag === undefined && tagName) {
        const needsHtml = /<[a-z]/i.test(zhText) || m.includes("data-i18n-html");
        const open = m.slice(0, m.indexOf(">") + 1).replace(/data-i18n(?:-html)?="[^"]*"/, needsHtml ? `data-i18n-html="${key}"` : `data-i18n="${key}"`);
        const close = m.slice(m.lastIndexOf("</"));
        guarded.push(open + zhText + close);
      } else {
        guarded.push(m);
      }
      return `\u0000${guarded.length - 1}\u0000`;
    },
  );

  for (const ja of textKeys) {
    if (!CJK.test(ja)) continue;
    const hit = textMap.get(ja);
    const needle = `>${ja}<`;
    if (html.includes(needle)) {
      html = html.replaceAll(needle, ` data-i18n="${hit.key}">${hit.zh}<`);
    }
  }

  html = html.replace(/\u0000(\d+)\u0000/g, (m, i) => guarded[Number(i)]);

  // 4g. 水槽页的标题块：#title 里还嵌着 <span class="en">，整块换掉
  html = html.replace(/<div id="title">[\s\S]*?<\/div>/, (m) => {
    const ja = (m.match(/>\s*([^<>]*[\u3040-\u30ff][^<>]*?)\s*<span/) || [])[1];
    const hit = ja ? textMap.get(ja.trim()) : null;
    return hit
      ? `<div id="title"><span data-i18n="${hit.key}">${hit.zh}</span><span id="cap"></span></div>`
      : m;
  });

  // 4h. 3D 页面在 JS 里生成按钮文案，切语言需要重新加载
  if (name !== "index.html") {
    html = html.replace(/<body([^>]*)>/, (m, attrs) =>
      attrs.includes("data-i18n-runtime") ? m : `<body${attrs} data-i18n-runtime="dom">`,
    );
  }

  // 4i. 剩下的日文 = 还没覆盖的文案，报告出来
  const stripped = html
    .replace(/<style[\s\S]*?<\/style>/g, "")
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "");
  for (const m of stripped.matchAll(/>([^<>]*[\u3040-\u30ff][^<>]*)</g)) {
    leftovers.push(`页面文案未翻译：${m[1].trim().slice(0, 60)}`);
  }

  fs.writeFileSync(path.join(DIST, name), html);
  return { leftovers, styleName };
}

function escapeAttr(s) {
  return s.replace(/"/g, "&quot;");
}

const pages = fs.readdirSync(ORIGIN).filter((f) => f.endsWith(".html")).sort();
const report = [];
for (const page of pages) {
  const { leftovers, styleName } = transformHtml(page);
  report.push({ page, styleName, leftovers });
}

/* ------------------------------------------------------------------ */
/* 5. 格式化（可读性）                                                  */
/* ------------------------------------------------------------------ */
const npxEnv = { ...process.env, npm_config_cache: process.env.npm_config_cache || "/tmp/npmcache" };
try {
  execFileSync(
    "npx",
    ["--yes", "prettier@3.3.3", "--write", "--log-level", "warn",
      ...fs.readdirSync(DIST).filter((f) => f.endsWith(".html")).map((f) => path.join(DIST, f)),
      ...fs.readdirSync(path.join(DIST, "styles")).map((f) => path.join(DIST, "styles", f))],
    { env: npxEnv, stdio: "inherit" },
  );
} catch {
  console.warn("prettier 跳过（没网/没装）");
}

/* ------------------------------------------------------------------ */
/* 6. 报告                                                             */
/* ------------------------------------------------------------------ */
log("\n=== 构建完成 ===");
for (const r of report) {
  log(` ${r.page.padEnd(24)} ${r.leftovers.length ? `${r.leftovers.length} 处待补` : "OK"}`);
  for (const l of r.leftovers.slice(0, 6)) log(`     - ${l}`);
}
if (problems.length) {
  log(`\n补丁问题 ${problems.length} 条：`);
  for (const p of problems.slice(0, 20)) log("  !", p);
}
const bytes = (() => {
  let total = 0;
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else total += fs.statSync(p).size;
    }
  };
  walk(DIST);
  return total;
})();
log(`\ndist/ ${(bytes / 1048576).toFixed(1)} MB`);
