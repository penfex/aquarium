# 水族馆 · Aquarium（中文 / English / 日本語）

浏览器里的 3D 水族馆，简体中文复刻版，支持三种语言。

- 原作：[なちゃっと水族館 / Nachat's Aquarium](https://cda-social.github.io/aquarium/)（模型、贴图、动作代码都是 **CC0 1.0** 公有领域）
- 线上：**<https://aquarium.penfex.top/>**（自建服务器，Caddy）｜ <https://penfex.github.io/aquarium/>（GitHub Pages）
- 仓库：<https://github.com/penfex/aquarium>
- 本站：把原站整站资源搬到本地，重做了**多语言（i18n）**与**可维护的工程结构**，代码可读、可二次修改

> 授权提示：原站素材是 CC0，可自由复制、修改、再分发、商用，**不要求署名**。本站仍保留原作链接与 CC0 说明（见页脚 / 模型画廊）。
> `three.js` 不在此 CC0 范围内，是 MIT 许可（已随包分发）。

---

## 目录结构

```
aquarium/
├─ src/                      ★ 我们自己写的代码（都可读、可改）
│  ├─ js/
│  │  ├─ i18n.js             多语言运行时：t() / setLang() / data-i18n 上屏
│  │  └─ site-chrome.js      页头小部件（返回首页 + 中文/English/日本語 切换）
│  ├─ i18n/
│  │  ├─ zh-CN.json          中文词表（★ 改文案就改这里）
│  │  ├─ en.json             英文词表
│  │  ├─ ja.json             日文词表（原站原文）
│  │  ├─ sources.json        每条词在 vendor 代码里的原文与位置（构建据此替换）
│  │  └─ _part-*.json        词表的「原料」：人工翻译稿、鱼名中文、页面文案
│  └─ pages/                 页面源码（构建时会由 _origin 的 HTML + 词表生成到 dist/）
├─ vendor/
│  ├─ js/                    原站 3D 运行时（CC0）：已去掉文件哈希、camelCase→kebab-case、prettier 格式化
│  └─ rename.json            改名对照表
├─ tools/
│  ├─ mirror.py              从原站拉全量素材（含模型清单里声明的每个文件，逐个校验大小）
│  ├─ prep-vendor.mjs        去哈希改名 + 格式化 vendor/js
│  ├─ extract-i18n.mjs       用 acorn 解析 vendor，抽出所有用户可见文案
│  ├─ i18n-merge.mjs         合并翻译稿 → 三份语言词表 + sources.json
│  ├─ build.mjs              生成 dist/（打补丁、注入 __t()、转换页面）
│  ├─ serve.mjs              本地预览服务器
│  └─ verify.mjs             无头浏览器逐页体检（404 / 异常 / 残留日文 / WebGL）
├─ docs/                     调研数据、预览截图
├─ _origin/                  ★ 原站素材快照（1114 个文件 / 168 MB，已入库）
│                             fish/ 349 个 glb + 贴图、aquarium/、stones/、plants/、
│                             plush/、squid/、egi/、shrimp/、tenaga/、ikesu/、
│                             audio/、home/、kit/（官方模型分发包）、assets/（原站编译产物）
└─ dist/                     构建产物（git 忽略）→ 静态托管即可上线
```

## 快速开始

```bash
npm install                 # 只装 prettier / acorn（工具用）

# 1. 素材已经在 _origin/ 里，不用再拉。想更新到原站最新素材时：
#    MIRROR_PROXY=http://192.168.2.251:7890 python3 tools/mirror.py _origin
node tools/prep-vendor.mjs        # 2. 整理 3D 运行时（改名 + 格式化）
node tools/extract-i18n.mjs       # 3. 抽文案（改了 vendor 之后才需要）
node tools/i18n-merge.mjs         # 4. 合并词表
node tools/build.mjs              # 5. 生成 dist/
node tools/serve.mjs 8813         # 6. 预览 http://127.0.0.1:8813/
node tools/verify.mjs http://127.0.0.1:8813   # 7. 逐页体检（默认按中文检查）
```

## 怎么改东西

**改文案（最常见）**
只改 `src/i18n/zh-CN.json` / `en.json` / `ja.json`，然后 `node tools/build.mjs`。
词表的 key 带命名空间，看一眼就知道是哪块：

| 前缀 | 用途 |
|---|---|
| `site.*` | 站名、返回首页、语言切换 |
| `page.index.*` / `page.tetra.*` / … | 各页面的标题、描述、正文 |
| `ui.*` | 水槽里的按钮、提示（投喂、敲玻璃、低画质、视角…） |
| `tank.*` | 各水槽的标题、加载进度文案、视角名 |
| `gallery.*` | 模型画廊：分类、动作说明、下载条 |
| `names.*` | 鱼 / 虾 / 石头 / 水草 / 动作名（`names.aji` = 竹荚鱼） |
| `env.*` / `dev.*` | 开发校验页（check-gallery）的环境参数与性能说明 |

**加一种语言**
1. 复制 `src/i18n/zh-CN.json` 为 `src/i18n/ko.json` 并翻译；
2. 在 `src/js/i18n.js` 的 `LANGS` 里加一行 `{ code: "ko", label: "한국어", htmlLang: "ko" }`；
3. 在 `tools/build.mjs` 读取词表的地方加进 `dict`；
4. `node tools/build.mjs`。
（页面 HTML 用 `data-i18n="key"` 标记文案，JS 部分用 `t("key")`，都不需要动。）

**改页面结构 / 样式**
`tools/build.mjs` 是从 `_origin/*.html` 生成页面的（把日文换成 `data-i18n` + 中文、把 `<style>` 抽到 `dist/styles/*.css`）。
想长期改版：把生成结果拷进 `src/pages/`（`src/styles/` 同理），然后在 `build.mjs` 里改成「直接拷贝 src/pages」，就能像普通静态站那样维护了。

**改 3D 效果**
`vendor/js/` 是原站的编译产物，**没有压缩**、注释和 CSS 都在、已 prettier 格式化，局部变量名是短名但可读。
想调参数请找对应模块：`entry-tetra-tank.js`（宝莲灯场景）、`swim-style.js`（鱼怎么游）、`plants.js`/`sword.js`（水草）、`tank-ui.js`（底部按钮）、`main.js`（共用运行时）。
注意：`vendor/js` 是「生成物 + 手工调」的混合，改完请连同 `tools/prep-vendor.mjs` 的输入一起考虑；只想改数值的话直接改 `vendor/js` 再 `node tools/build.mjs` 即可。

## 当前状态

已通过 `node tools/verify.mjs`（无头 Chromium，中文界面，逐页检查 404 / JS 异常 / 残留日文 / WebGL）：

| 页面 | 状态 |
|---|---|
| index / tetra / oikawa / ikesu / chinanago / squid-baby / squid-adult / plush | ✅ WebGL 正常、无异常、假名残留 0 |
| models-gallery / check-gallery | ✅ 分类页签、模型名（中英对照）、下载条、动作说明均为中文 |

- 三语言切换（右上角：中文 / English / 日本語），语言记在 localStorage，`<html lang>` 同步
- 词表 651 条：`names.*` 326（鱼/虾/石头/水草/动作名）、`ui.*`+`tank.*` 269、页面文案约 100
- 加载画面（进度 %、文件计数、水槽名）、敲玻璃提示、投喂、低画质、VR 提示全部走词表

已知待办（不影响使用）：

- `check-gallery.html` 里少数联动数值文案（如 `（74 / 77 PASSED）`）仍是英文；
- 模型画廊「下载 zip」内嵌的 README 是原站英文/日文（属于模型包内容，未动）；
- 部分鱼名仍是「中文正名 + 英文俗名」对照显示（这是原站设计，不是漏翻）；
- VR(WebXR) 需要 https + Quest 3 真机验证，本地 http 只能确认入口按钮存在。

## 部署

素材（`_origin/`）已随仓库提交，`dist/`（构建产物）不入库，需要时一条命令生成。

1. **GitHub Pages + Actions（已配好，线上就是这套）**：`.github/workflows/pages.yml` 每次 push 到 `main`
   都会「用仓库里的素材 → 整理运行时 → 校对词表 → 构建 → 发布」，全程不依赖外网。
   线上地址：`https://<用户名>.github.io/<仓库>/`（Settings → Pages → Source = GitHub Actions）。
2. **自建服务器（已配好，线上主站走这套）**：`tools/deploy-remote.sh`
   在服务器上 git pull → 构建 → `sudo rsync` 到站点目录 → 校验 HTTPS。
   默认目标 `dskj@34.97.142.145:22222`，源码 `/opt/aquarium`，站点 `/var/www/subdomains/aquarium`，
   线上 <https://aquarium.penfex.top/>（Caddy 通配子域 + 按需证书，无需改 Caddyfile/DNS）。
   可覆盖：`DEPLOY_HOST / DEPLOY_PORT / DEPLOY_USER / DEPLOY_KEY / DEPLOY_PATH / SRC_DIR`。
3. **本地存档**：`npm run build && npm run serve` → http://127.0.0.1:8813/ 。

## 许可

- 本站新增的代码（`src/`、`tools/`）：随你使用，建议同原站一样按 CC0 处理。
- 原站素材与 3D 运行时（`vendor/`、`_origin/` 里的 fish/ stones/ aquarium/ 等）：**CC0 1.0**，见 `docs/kit-LICENSE.txt`。
- three.js：MIT。
