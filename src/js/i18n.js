/**
 * 多语言运行时（简体中文 / English / 日本語）。
 *
 * 设计：
 *   - 词表在 src/i18n/{zh-CN,en,ja}.json，构建时打包成 assets/i18n.data.js
 *   - 页面上的静态文案用 data-i18n="key" 标记，切换语言时直接改 DOM
 *   - 3D 场景里由 JS 生成的按钮/提示，用 t("key") 取词（vendor 代码里被构建脚本换成了 __t(...)）
 *   - 语言选择存在 localStorage，同时写 <html lang="…">
 *
 * 想加一种语言：在 src/i18n/ 加一个 xx.json，然后登记到下面 LANGS 里即可。
 */
import { DICT, FALLBACK_LANG } from "./i18n.data.js";

/** 支持的语言（顺序 = 语言切换按钮的顺序） */
export const LANGS = [
  { code: "zh-CN", label: "中文", htmlLang: "zh-CN" },
  { code: "en", label: "English", htmlLang: "en" },
  { code: "ja", label: "日本語", htmlLang: "ja" },
];

const STORAGE_KEY = "aquarium.lang";
const listeners = [];

let lang = detectLang();

/** 初始语言：localStorage → 浏览器语言 → 回退到中文 */
function detectLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && DICT[saved]) return saved;
  } catch {
    /* 隐私模式下 localStorage 可能不可用，忽略 */
  }
  const nav = (navigator.languages && navigator.languages[0]) || navigator.language || "";
  const lower = nav.toLowerCase();
  if (lower.startsWith("zh")) return "zh-CN";
  if (lower.startsWith("ja")) return "ja";
  if (lower.startsWith("en")) return "en";
  return FALLBACK_LANG;
}

/** 当前语言代码 */
export function currentLang() {
  return lang;
}

/**
 * 取词。
 * @param {string} key    词条 key（例如 "ui.feed"）
 * @param {Record<string, string|number>} [vars] 可选的占位符替换：t("a.b", { n: 3 }) 替换 {n}
 * @returns {string}
 */
export function t(key, vars) {
  const table = DICT[lang] || DICT[FALLBACK_LANG] || {};
  let text = table[key];
  if (text === undefined) text = (DICT[FALLBACK_LANG] || {})[key];
  if (text === undefined) {
    // 缺词时把 key 本身显示出来，方便一眼看出漏翻
    console.warn("[i18n] 缺词条:", key);
    return key;
  }
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (whole, name) => (name in vars ? String(vars[name]) : whole));
}

/**
 * 切换语言。
 * 3D 水槽页的按钮是页面加载时用 t() 生成的，改不了已有的 DOM 文本，
 * 所以这些页面（body[data-i18n-runtime="dom"]）切换后重新加载一次。
 */
export function setLang(next, { reload = document.body?.dataset.i18nRuntime === "dom" } = {}) {
  if (!DICT[next] || next === lang) {
    if (next === lang) applyDom();
    return;
  }
  lang = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* 忽略 */
  }
  document.documentElement.lang = htmlLangOf(next);
  applyDom();
  for (const fn of listeners) fn(next);
  if (reload) location.reload();
}

function htmlLangOf(code) {
  return (LANGS.find((l) => l.code === code) || LANGS[0]).htmlLang;
}

/** 订阅语言变化 */
export function onLangChange(fn) {
  listeners.push(fn);
  fn(lang);
}

/**
 * 把 data-i18n 文案刷到 DOM 上。支持的写法：
 *   <h1 data-i18n="key">默认文案</h1>              改文字（纯文本）
 *   <p data-i18n-html="key">…</p>                  改 innerHTML（词条里带 <b> 之类的）
 *   <title data-i18n="key">…</title>               页面标题
 *   <meta content="…" data-i18n-content="key">     属性：content
 *   <img alt="…" data-i18n-alt="key">              属性：alt
 *   <a title="…" data-i18n-title="key">            属性：title
 *   <button aria-label="…" data-i18n-aria-label="key">
 */
export function applyDom(root = document) {
  root.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  root.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  for (const attr of ["content", "alt", "title", "aria-label", "placeholder"]) {
    const name = "data-i18n-" + attr;
    root.querySelectorAll(`[${name}]`).forEach((el) => {
      el.setAttribute(attr, t(el.getAttribute(name)));
    });
  }
  const title = root.querySelector("title[data-i18n]");
  if (title) document.title = title.textContent;
}

/** 页面一加载就套用（脚本注入位置在 body 之后也能生效） */
export function initDomI18n() {
  document.documentElement.lang = htmlLangOf(lang);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => applyDom(), { once: true });
  } else {
    applyDom();
  }
}

initDomI18n();
