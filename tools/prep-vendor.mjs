#!/usr/bin/env node
/**
 * vendor 整理：把原站编译产物变成「可读的第三方库」。
 *
 * 1. 文件名去 content hash（tetraTank-B1-NTmK1.js → tetra-tank.js），camelCase → kebab-case
 * 2. 页面入口 chunk 单独命名（entry-index.js / entry-tetra-tank.js …）
 * 3. 改写模块间相对 import（含 HTML 里的引用）
 * 4. prettier 统一排版（原产物没压缩，注释与 CSS 都保留，格式化后基本能读）
 *
 * 用法： node tools/prep-vendor.mjs
 * 输入： _origin/            （原站快照，tools/mirror.py 生成）
 * 输出： vendor/js/          （可读的 3D 运行时模块）
 *        vendor/rename.json  （新名字 → 原文件名的对应表）
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ORIGIN = "_origin";
const OUT = "vendor/js";
const ASSETS = path.join(ORIGIN, "assets");

const files = fs.readdirSync(ASSETS).filter((f) => f.endsWith(".js")).sort();
const sources = new Map(files.map((f) => [f, fs.readFileSync(path.join(ASSETS, f), "utf8")]));

/** 谁被谁 import —— 没有任何人 import 的就是页面入口 */
const importers = new Map(files.map((f) => [f, new Set()]));
for (const [f, src] of sources) {
  for (const m of src.matchAll(/(["'`])\.\/([A-Za-z0-9_.-]+\.js)\1/g)) {
    if (importers.has(m[2])) importers.get(m[2]).add(f);
  }
}

/** 入口 chunk → 用到它的页面（一个 chunk 可能被多页共用，如画廊页） */
const pagesOfEntry = new Map();
for (const page of fs.readdirSync(ORIGIN).filter((f) => f.endsWith(".html")).sort()) {
  const html = fs.readFileSync(path.join(ORIGIN, page), "utf8");
  for (const m of html.matchAll(/src="\.?\/?assets\/([A-Za-z0-9_.-]+\.js)"/g)) {
    const chunk = m[1];
    if (!importers.has(chunk) || importers.get(chunk).size > 0) continue;
    const name = page.replace(/\.html$/, "");
    const set = pagesOfEntry.get(chunk) ?? new Set();
    set.add(name);
    pagesOfEntry.set(chunk, set);
  }
}

/** 多页共用的入口取共同词：check-gallery + models-gallery → gallery */
function entryBase(pages) {
  const list = [...pages].sort();
  if (list.length === 1) return `entry-${list[0]}`;
  const tokenLists = list.map((p) => p.split("-"));
  const common = tokenLists[0].filter((tok) => tokenLists.every((t) => t.includes(tok)));
  return `entry-${common.length ? common.join("-") : list[0]}`;
}

function readableName(file) {
  const stem = file.replace(/\.js$/, "").replace(/-[A-Za-z0-9_-]{8}$/, "");
  return (
    stem
      .replace(/\./g, "__dot__")
      .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
      .replace(/__dot__/g, ".")
      .toLowerCase() + ".js"
  );
}

// 入口先占名字，其余按可读名分配，冲突时加 -2、-3
const rename = new Map();
const used = new Set();
for (const [chunk, pages] of pagesOfEntry) {
  const base = entryBase(pages);
  let to = `${base}.js`;
  let n = 2;
  while (used.has(to)) to = `${base}-${n++}.js`;
  used.add(to);
  rename.set(chunk, to);
}
for (const f of files) {
  if (rename.has(f)) continue;
  const base = readableName(f).replace(/\.js$/, "");
  let to = `${base}.js`;
  let n = 2;
  while (used.has(to)) to = `${base}-${n++}.js`;
  used.add(to);
  rename.set(f, to);
}

function rewriteImports(src) {
  return src.replace(/(["'`])\.\/([A-Za-z0-9_.-]+\.js)\1/g, (m, q, name) => {
    const to = rename.get(name);
    return to ? `${q}./${to}${q}` : m;
  });
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const written = [];
for (const f of files) {
  const dst = path.join(OUT, rename.get(f));
  fs.writeFileSync(dst, rewriteImports(sources.get(f)));
  written.push(dst);
}

const npxEnv = {
  ...process.env,
  npm_config_cache: process.env.npm_config_cache || "/tmp/npmcache",
  HOME: process.env.HOME || "/tmp/npmhome",
  https_proxy: process.env.https_proxy || "http://192.168.2.251:7890",
  http_proxy: process.env.http_proxy || "http://192.168.2.251:7890",
  npm_config_proxy: process.env.npm_config_proxy || "http://192.168.2.251:7890",
  npm_config_https_proxy: process.env.npm_config_https_proxy || "http://192.168.2.251:7890",
};
try {
  execFileSync("npx", ["--yes", "prettier@3.3.3", "--write", "--log-level", "warn", ...written], {
    env: npxEnv,
    stdio: "inherit",
  });
  console.log(`prettier: 已格式化 ${written.length} 个文件`);
} catch (e) {
  console.warn("prettier 跳过（没网/没装）——", e.message);
}

fs.writeFileSync(
  "vendor/rename.json",
  JSON.stringify(Object.fromEntries([...rename].map(([k, v]) => [v, k])), null, 2)
);
console.log(`vendor/js: ${files.length} 个模块，入口 ${pagesOfEntry.size} 个`);
