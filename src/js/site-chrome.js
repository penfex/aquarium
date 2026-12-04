/**
 * 全站公共的「页头小部件」：左上角返回首页的圆角按钮 + 右上角语言切换。
 *
 * 原站这块逻辑在编译产物 assets/site.js 里（只有日语/英语两个按钮）。
 * 我们重新写一份：三语言、文案全部走 i18n，样式也放在这个文件里，方便二次修改。
 *
 * 模块对外导出的是原站那份的「同名接口」（a/i/n/o/r/t 这些字母是原打包产物的导出名），
 * 这样 vendor 里的 3D 代码不用改就能直接用我们这一份。
 */
import { LANGS, currentLang, onLangChange, setLang, t } from "./i18n.js";

const STYLE_ID = "site-chrome-style";

const CSS = `
/* 左上：返回首页 */
.site-home,
.site-lang {
  position: fixed; top: 14px; z-index: 50;
  font: 500 13px/1 system-ui, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  transition: opacity 0.8s;
}
.site-home {
  left: 14px; display: inline-flex; align-items: center; gap: 6px;
  padding: 8px 12px 8px 10px; border-radius: 999px;
  color: #dfe6ff; text-decoration: none; letter-spacing: 0.04em;
  background: rgba(6, 10, 26, 0.55); border: 1px solid rgba(170, 190, 255, 0.22);
  backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
}
.site-home:hover { background: rgba(20, 28, 60, 0.75); border-color: rgba(190, 205, 255, 0.5); }
.site-home svg { width: 14px; height: 14px; flex: none; }
/* 右上：语言切换 */
.site-lang {
  right: 14px; display: inline-flex; padding: 3px; border-radius: 999px;
  background: rgba(6, 10, 26, 0.55); border: 1px solid rgba(170, 190, 255, 0.22);
  backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
}
.site-lang button {
  font: inherit; font-size: 12.5px; padding: 6px 12px; border: 0; border-radius: 999px;
  background: none; color: #9fadd8; cursor: pointer; letter-spacing: 0.03em;
}
.site-lang button:hover { color: #fff; }
.site-lang button[aria-pressed='true'] { background: rgba(140, 160, 255, 0.28); color: #fff; }
/* 水槽 UI 自动隐藏时，这两块也跟着淡出（可点区域一起关掉，避免点到看不见的按钮） */
.site-chrome-hide { opacity: 0; pointer-events: none; }
.site-chrome-gone { display: none !important; }
`;

function ensureStyle() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = CSS;
  document.head.append(style);
}

const CHEVRON = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg>`;

/**
 * 左上角「返回首页」按钮。
 * @param {{href?: string}} [options]
 */
export function createHomeLink(options = {}) {
  ensureStyle();
  const link = document.createElement("a");
  link.className = "site-home";
  link.id = "home";
  link.href = options.href ?? "./";
  const label = document.createElement("span");
  link.innerHTML = CHEVRON;
  link.append(label);
  document.body.append(link);

  onLangChange(() => {
    label.textContent = t("site.name");
    link.title = t("site.back-home");
  });
  return link;
}

/**
 * 右上角语言切换（中文 / English / 日本語）。
 * 语言列表来自 i18n.js 的 LANGS，加语言只改那一处。
 */
export function createLangSwitch() {
  ensureStyle();
  const box = document.createElement("div");
  box.className = "site-lang";
  box.id = "langSwitch";
  box.setAttribute("role", "group");
  box.setAttribute("aria-label", t("site.lang-group"));

  const buttons = LANGS.map(({ code, label, htmlLang }) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.lang = htmlLang;
    button.dataset.lang = code;
    button.onclick = () => setLang(code);
    box.append(button);
    return [code, button];
  });

  document.body.append(box);
  onLangChange((lang) => {
    box.setAttribute("aria-label", t("site.lang-group"));
    for (const [code, button] of buttons) {
      button.setAttribute("aria-pressed", String(code === lang));
    }
  });
  return box;
}

/**
 * 让页头小部件跟着水槽 UI 的显隐走（原站行为）。
 * @param {HTMLElement[]} chrome 页头元素
 * @param {HTMLElement} ui       水槽的 #ui
 */
export function syncVisibility(chrome, ui) {
  const update = () => {
    for (const el of chrome) {
      el.classList.toggle("site-chrome-hide", ui.classList.contains("hide"));
      el.classList.toggle("site-chrome-gone", ui.classList.contains("gone"));
    }
  };
  new MutationObserver(update).observe(ui, { attributes: true, attributeFilter: ["class"] });
  update();
}

/**
 * 站名：按当前语言返回。
 * 原打包产物是 { ja, en } 字典并按语言取键，这里用 Proxy 让它对任何语言都返回当前语言的名字。
 */
export const siteName = new Proxy(
  {},
  {
    get: () => t("site.name"),
  },
);

// 与原站 assets/site.js 相同的导出名（a/i/n/o/r/t），vendor 代码直接沿用
export {
  createLangSwitch as a,
  createHomeLink as i,
  syncVisibility as n,
  onLangChange as o,
  currentLang as r,
  siteName as t,
};
