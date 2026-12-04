#!/usr/bin/env node
/**
 * 合并成三份语言词表 + 一份「原文出处表」。
 *
 * 输入：
 *   src/i18n/raw-extract.json   机器抽出来的原文（key + 日文/英文 + 出现位置）
 *   src/i18n/_part-a|b|c.json   人工写的 UI 词条（autoKey → { key, zh, en?, ja? }）
 *   src/i18n/_names-zh.json     鱼/物件名的中文（id → 中文）
 *
 * 输出：
 *   src/i18n/zh-CN.json   中文（默认语言）
 *   src/i18n/en.json      英文（原站没有英文的地方回退为日文，跟原站表现一致）
 *   src/i18n/ja.json      日文（原文）
 *   src/i18n/sources.json 最终 key → 它在 vendor 代码里的原文与位置（构建时据此替换）
 */
import fs from "node:fs";
import path from "node:path";

const raw = JSON.parse(fs.readFileSync("src/i18n/raw-extract.json", "utf8"));
const overrides = {};
for (const part of ["_part-a", "_part-b", "_part-c"]) {
  Object.assign(overrides, JSON.parse(fs.readFileSync(`src/i18n/${part}.json`, "utf8")));
}
const namesZh = JSON.parse(fs.readFileSync("src/i18n/_names-zh.json", "utf8"));
const pageText = JSON.parse(fs.readFileSync("src/i18n/_part-d.json", "utf8"));
const pageJsText = JSON.parse(fs.readFileSync("src/i18n/_part-e.json", "utf8"));

const zh = {};
const en = {};
const ja = {};
const sources = {};
const problems = [];

for (const entry of raw) {
  const ov = overrides[entry.key];
  const isName = entry.key.startsWith("names.");
  let key, zhText, enText, jaText;

  if (isName) {
    key = entry.key;
    zhText = namesZh[entry.key.replace("names.", "")] || "";
    enText = entry.en;
    jaText = entry.ja;
  } else if (ov) {
    key = ov.key;
    zhText = ov.zh;
    enText = ov.en ?? entry.en;
    jaText = ov.ja ?? entry.ja;
  } else {
    problems.push(`未翻译：${entry.key} (${entry.ja})`);
    continue;
  }

  if (!zhText) problems.push(`缺中文：${key}`);

  // 同一个 key 可能在多个文件里出现（不同写法），取「真正翻译过」的那份，别被后来的日文覆盖
  if (!zh[key] || zh[key] === jaText) zh[key] = zhText;
  const enCandidate = enText || "";
  if (!en[key] || en[key] === ja[key] || en[key] === jaText) {
    en[key] = enCandidate || en[key] || jaText;
  }
  ja[key] = jaText || ja[key] || zhText;

  const src = sources[key] ?? { files: [], sites: [] };
  for (const site of entry.sites) {
    src.sites.push({ file: site.file, start: site.start, end: site.end, raw: site.raw });
    if (!src.files.includes(site.file)) src.files.push(site.file);
  }
  src.ja = src.ja || jaText;
  src.en = src.en || enText;
  sources[key] = src;
}

// 页面级文案（HTML 里的静态文本 + JS 拼出来的 HTML）也并进词表
for (const [jaText, key, zhText, enText] of pageText) {
  if (!zh[key]) zh[key] = zhText;
  if (!en[key] || en[key] === ja[key]) en[key] = enText || en[key];
  if (!ja[key]) ja[key] = jaText;
}
for (const [key, v] of Object.entries(pageJsText)) {
  zh[key] = v.zh;
  en[key] = v.en || v.ja;
  ja[key] = v.ja;
}

// 中文里如果还带着原站的「 / English」双语尾巴，砍掉（干净的单语界面）
for (const key of Object.keys(zh)) {
  const m = /^(.*?)\s\/\s([A-Za-z][A-Za-z0-9 ,.'’!?-]*)$/.exec(zh[key]);
  if (m && m[1].trim()) zh[key] = m[1].trim();
}

const sortObj = (o) => Object.fromEntries(Object.keys(o).sort().map((k) => [k, o[k]]));

fs.writeFileSync("src/i18n/zh-CN.json", JSON.stringify(sortObj(zh), null, 1) + "\n");
fs.writeFileSync("src/i18n/en.json", JSON.stringify(sortObj(en), null, 1) + "\n");
fs.writeFileSync("src/i18n/ja.json", JSON.stringify(sortObj(ja), null, 1) + "\n");
fs.writeFileSync("src/i18n/sources.json", JSON.stringify(sortObj(sources), null, 1) + "\n");

const enFallback = Object.keys(en).filter((k) => en[k] === ja[k]).length;
console.log(`词条 ${Object.keys(zh).length} 条 → zh-CN / en / ja / sources`);
console.log(`其中英文沿用日文（原站也没有英文）：${enFallback} 条`);
if (problems.length) {
  console.log(`\n有 ${problems.length} 个问题：`);
  for (const p of problems.slice(0, 30)) console.log("  !", p);
  process.exitCode = 1;
}
