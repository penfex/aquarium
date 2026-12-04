#!/usr/bin/env node
/**
 * 逐页体检：用无头 Chromium 真的打开 dist/ 的每个页面，检查
 *   - 有没有 404 / 加载失败（贴图、模型、模块）
 *   - 有没有 JS 异常
 *   - 中文界面下 DOM 里还有没有残留的日文假名
 *   - WebGL 画布有没有真的画出来
 *
 * 用法： node tools/verify.mjs [http://127.0.0.1:8813]
 */
import { spawn } from "node:child_process";
import fs from "node:fs";

const BASE = process.argv[2] || "http://127.0.0.1:8813";
const LANG = process.env.LANG_FOR_TEST || "zh-CN";
const CHROME =
  `${process.env.HOME}/Library/Caches/ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-mac-arm64/chrome-headless-shell`;
const PORT = 9500 + Math.floor(Math.random() * 300);
const PAGES = [
  "index.html",
  "tetra-tank.html",
  "oikawa-tank.html",
  "ikesu-tank.html",
  "chinanago-tank.html",
  "squid-baby-tank.html",
  "squid-adult-tank.html",
  "plush-tank.html",
  "models-gallery.html",
  "check-gallery.html",
];
// 原站本来就缺的可选文件，不算错
const ALLOWED_MISSING = [/layouts\/[a-z-]+\.json$/];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = fs.mkdtempSync("/tmp/verify-");

const chrome = spawn(CHROME, [
  "--no-sandbox",
  "--headless",
  "--no-first-run",
  "--use-angle=swiftshader",
  "--enable-unsafe-swiftshader",
  "--window-size=1440,900",
  `--user-data-dir=${profile}`,
  `--remote-debugging-port=${PORT}`,
  "about:blank",
], { stdio: "ignore" });

async function cdp(pathname, method = "GET") {
  for (let i = 0; i < 100; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}${pathname}`, { method });
      return await r.json();
    } catch {
      await sleep(200);
    }
  }
  throw new Error("devtools 没起来");
}

async function openPage(url) {
  const tab = await cdp(`/json/new?url=about:blank`, "PUT");
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r));
  let id = 0;
  const pending = new Map();
  const state = { bad: [], exceptions: [], console: [] };
  const send = (method, params = {}) =>
    new Promise((res, rej) => {
      const mid = ++id;
      pending.set(mid, { res, rej });
      ws.send(JSON.stringify({ id: mid, method, params }));
    });
  ws.addEventListener("message", (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const p = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? p.rej(new Error(JSON.stringify(msg.error))) : p.res(msg.result);
      return;
    }
    if (msg.method === "Network.responseReceived") {
      const { status, url } = msg.params.response;
      if (status >= 400 && !ALLOWED_MISSING.some((re) => re.test(url))) {
        state.bad.push(`${status} ${url.replace(BASE, "")}`);
      }
    }
    if (msg.method === "Network.loadingFailed") {
      const text = msg.params.errorText;
      if (text !== "net::ERR_ABORTED") state.bad.push(`FAIL ${text}`);
    }
    if (msg.method === "Runtime.exceptionThrown") {
      const d = msg.params.exceptionDetails;
      state.exceptions.push((d.exception?.description || d.text || "").slice(0, 200));
    }
    if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
      state.console.push(
        msg.params.args.map((a) => a.value ?? a.description ?? "").join(" ").slice(0, 160),
      );
    }
  });
  await send("Page.addScriptToEvaluateOnNewDocument", {
    source: `try { localStorage.setItem("aquarium.lang", ${JSON.stringify(LANG)}); } catch {}`,
  });
  await send("Network.enable");
  await send("Runtime.enable");
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url });
  await sleep(Number(process.env.WAIT_MS || 9000));

  const probe = await send("Runtime.evaluate", {
    returnByValue: true,
    expression: `(() => {
      const c = document.querySelector('canvas');
      const gl = c && (c.getContext('webgl2') || c.getContext('webgl'));
      const text = document.body.innerText || '';
      return {
        lang: document.documentElement.lang,
        title: document.title,
        webgl: gl ? gl.getParameter(gl.VERSION) : 'no-canvas',
        kana: (text.match(/[\\u3040-\\u30ff]/g) || []).length,
        kanaSample: (text.match(/[^\\n]*[\\u3040-\\u30ff][^\\n]*/g) || []).slice(0, 3),
        textHead: text.replace(/\\s+/g, ' ').slice(0, 120),
        buttons: [...document.querySelectorAll('#shots button, .site-lang button')].map((b) => b.textContent.trim()).slice(0, 12),
      };
    })()`,
  });
  ws.close();
  return { ...state, ...probe.result.value };
}

console.log(`基线：${BASE}\n`);
const results = [];
const only = process.env.ONLY ? process.env.ONLY.split(",") : null;
for (const page of PAGES.filter((p) => !only || only.includes(p))) {
  const r = await openPage(`${BASE}/${page}`);
  results.push({ page, ...r });
  const flag = r.bad.length || r.exceptions.length || r.kana ? "!" : "OK";
  const line = (
    `${flag.padEnd(2)} ${page.padEnd(24)} lang=${r.lang} webgl=${r.webgl}` +
      ` 假名=${r.kana} 问题=${r.bad.length} 异常=${r.exceptions.length}`
  );
  console.log(line);
  fs.appendFileSync("/tmp/verify-progress.log", line + "\n");
  if (r.textHead) console.log(`     「${r.textHead}」`);
  if (r.buttons?.length) console.log(`     按钮: ${r.buttons.join(" / ")}`);
  for (const b of r.bad.slice(0, 5)) console.log(`     ! ${b}`);
  for (const e of r.exceptions.slice(0, 3)) console.log(`     ! 异常 ${e}`);
  for (const k of r.kanaSample || []) console.log(`     ! 残留日文: ${k.trim().slice(0, 90)}`);
}

chrome.kill("SIGKILL");
fs.writeFileSync("dist/_verify.json", JSON.stringify(results, null, 1));
const failed = results.filter((r) => r.bad.length || r.exceptions.length || r.kana);
console.log(`\n${PAGES.length - failed.length}/${PAGES.length} 页通过`);
process.exit(failed.length ? 1 : 0);
